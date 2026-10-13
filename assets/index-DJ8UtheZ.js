(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Na="149",Zh=0,Fl=1,Kh=2,Vc=1,Jh=2,ts=3,wi=0,un=1,vi=2,Si=0,gr=1,Ol=2,zl=3,Nl=4,Qh=5,fr=100,ef=101,tf=102,Ul=103,kl=104,nf=200,rf=201,sf=202,of=203,Wc=204,Hc=205,af=206,lf=207,cf=208,uf=209,hf=210,ff=0,df=1,pf=2,_a=3,mf=4,gf=5,_f=6,xf=7,Xc=0,vf=1,yf=2,oi=0,Mf=1,Sf=2,bf=3,wf=4,Tf=5,qc=300,Er=301,Cr=302,xa=303,va=304,po=306,ya=1e3,kn=1001,Ma=1002,qt=1003,Bl=1004,Qo=1005,En=1006,Ef=1007,fs=1008,$i=1009,Cf=1010,Af=1011,Yc=1012,Pf=1013,zi=1014,Ni=1015,ds=1016,Df=1017,Lf=1018,_r=1020,Rf=1021,Bn=1023,If=1024,Ff=1025,Wi=1026,Ar=1027,Of=1028,zf=1029,Nf=1030,Uf=1031,kf=1033,ea=33776,ta=33777,na=33778,ia=33779,Gl=35840,Vl=35841,Wl=35842,Hl=35843,Bf=36196,Xl=37492,ql=37496,Yl=37808,$l=37809,jl=37810,Zl=37811,Kl=37812,Jl=37813,Ql=37814,ec=37815,tc=37816,nc=37817,ic=37818,rc=37819,sc=37820,oc=37821,ra=36492,Gf=36283,ac=36284,lc=36285,cc=36286,ji=3e3,lt=3001,Vf=3200,Wf=3201,Hf=0,Xf=1,jn="srgb",ps="srgb-linear",sa=7680,qf=519,uc=35044,hc="300 es",Sa=1035;class Fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qa=Math.PI/180,Ru=180/Math.PI;function mo(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[a&255]+Vt[a>>8&255]+Vt[a>>16&255]+Vt[a>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Cn(a,e,t){return Math.max(e,Math.min(t,a))}function Bp(a,e){return(a%e+e)%e}function Ya(a,e,t){return(1-t)*a+t*e}function Iu(a){return(a&a-1)===0&&a!==0}function fc(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function vo(a,e){switch(e.constructor){case Float32Array:return a;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function yn(a,e){switch(e.constructor){case Float32Array:return a;case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class ot{constructor(e=0,t=0){ot.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cn{constructor(){cn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,r,o,s,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=s,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],s=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],f=i[0],m=i[3],_=i[6],S=i[1],y=i[4],M=i[7],v=i[2],C=i[5],E=i[8];return r[0]=o*f+s*S+l*v,r[3]=o*m+s*y+l*C,r[6]=o*_+s*M+l*E,r[1]=c*f+u*S+d*v,r[4]=c*m+u*y+d*C,r[7]=c*_+u*M+d*E,r[2]=h*f+p*S+g*v,r[5]=h*m+p*y+g*C,r[8]=h*_+p*M+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*s*c-n*r*u+n*s*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=u*o-s*c,h=s*l-u*r,p=c*r-o*l,g=t*d+n*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const f=1/g;return e[0]=d*f,e[1]=(i*c-u*n)*f,e[2]=(s*n-i*o)*f,e[3]=h*f,e[4]=(u*t-i*l)*f,e[5]=(i*r-s*t)*f,e[6]=p*f,e[7]=(n*l-c*t)*f,e[8]=(o*t-n*r)*f,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,s){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*s)+o+e,-i*c,i*l,-i*(-c*o+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply($a.makeScale(e,t)),this}rotate(e){return this.premultiply($a.makeRotation(-e)),this}translate(e,t){return this.premultiply($a.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $a=new cn;function Yf(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function ba(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function xr(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function oa(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const ja={[jn]:{[ps]:xr},[ps]:{[jn]:oa}},Wt={legacyMode:!0,get workingColorSpace(){return ps},set workingColorSpace(a){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(a,e,t){if(this.legacyMode||e===t||!e||!t)return a;if(ja[e]&&ja[e][t]!==void 0){const n=ja[e][t];return a.r=n(a.r),a.g=n(a.g),a.b=n(a.b),a}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(a,e){return this.convert(a,this.workingColorSpace,e)},toWorkingColorSpace:function(a,e){return this.convert(a,e,this.workingColorSpace)}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Et={r:0,g:0,b:0},Xn={h:0,s:0,l:0},yo={h:0,s:0,l:0};function Za(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}function Mo(a,e){return e.r=a.r,e.g=a.g,e.b=a.b,e}class ft{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Wt.workingColorSpace){if(e=Bp(e,1),t=Cn(t,0,1),n=Cn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Za(o,r,e+1/3),this.g=Za(o,r,e),this.b=Za(o,r,e-1/3)}return Wt.toWorkingColorSpace(this,i),this}setStyle(e,t=jn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],s=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,Wt.toWorkingColorSpace(this,t),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,Wt.toWorkingColorSpace(this,t),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)){const l=parseFloat(r[1])/360,c=parseFloat(r[2])/100,u=parseFloat(r[3])/100;return n(r[4]),this.setHSL(l,c,u,t)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,Wt.toWorkingColorSpace(this,t),this;if(o===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,Wt.toWorkingColorSpace(this,t),this}return e&&e.length>0?this.setColorName(e,t):this}setColorName(e,t=jn){const n=$f[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return Wt.fromWorkingColorSpace(Mo(this,Et),e),Cn(Et.r*255,0,255)<<16^Cn(Et.g*255,0,255)<<8^Cn(Et.b*255,0,255)<<0}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Mo(this,Et),t);const n=Et.r,i=Et.g,r=Et.b,o=Math.max(n,i,r),s=Math.min(n,i,r);let l,c;const u=(s+o)/2;if(s===o)l=0,c=0;else{const d=o-s;switch(c=u<=.5?d/(o+s):d/(2-o-s),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Mo(this,Et),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=jn){return Wt.fromWorkingColorSpace(Mo(this,Et),e),e!==jn?`color(${e} ${Et.r} ${Et.g} ${Et.b})`:`rgb(${Et.r*255|0},${Et.g*255|0},${Et.b*255|0})`}offsetHSL(e,t,n){return this.getHSL(Xn),Xn.h+=e,Xn.s+=t,Xn.l+=n,this.setHSL(Xn.h,Xn.s,Xn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(yo);const n=Ya(Xn.h,yo.h,t),i=Ya(Xn.s,yo.s,t),r=Ya(Xn.l,yo.l,t);return this.setHSL(n,i,r),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}ft.NAMES=$f;let zr;class $c{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zr===void 0&&(zr=ba("canvas")),zr.width=e.width,zr.height=e.height;const n=zr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ba("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=xr(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xr(t[n]/255)*255):t[n]=xr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class jc{constructor(e=null){this.isSource=!0,this.uuid=mo(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,s=i.length;o<s;o++)i[o].isDataTexture?r.push(Ka(i[o].image)):r.push(Ka(i[o]))}else r=Ka(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ka(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?$c.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gp=0;class hn extends Fr{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,n=kn,i=kn,r=En,o=fs,s=Bn,l=$i,c=hn.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=mo(),this.name="",this.source=new jc(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ya:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ya:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=qc;hn.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,n=0,i=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],f=l[2],m=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-f)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+f)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(p+1)/2,v=(_+1)/2,C=(u+h)/4,E=(d+f)/4,x=(g+m)/4;return y>M&&y>v?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=C/n,r=E/n):M>v?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=C/i,r=x/i):v<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(v),n=E/r,i=x/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(d-f)*(d-f)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-f)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zi extends Fr{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);const i={width:e,height:t,depth:1};this.texture=new hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:En,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new jc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zc extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=qt,this.minFilter=qt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jf extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=qt,this.minFilter=qt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,s){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3];const h=r[o+0],p=r[o+1],g=r[o+2],f=r[o+3];if(s===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(s===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=f;return}if(d!==f||l!==h||c!==p||u!==g){let m=1-s;const _=l*h+c*p+u*g+d*f,S=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){const v=Math.sqrt(y),C=Math.atan2(v,_*S);m=Math.sin(m*C)/v,s=Math.sin(s*C)/v}const M=s*S;if(l=l*m+h*M,c=c*m+p*M,u=u*m+g*M,d=d*m+f*M,m===1-s){const v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const s=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=s*g+u*d+l*p-c*h,e[t+1]=l*g+u*h+c*d-s*p,e[t+2]=c*g+u*p+s*h-l*d,e[t+3]=u*g-s*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const n=e._x,i=e._y,r=e._z,o=e._order,s=Math.cos,l=Math.sin,c=s(n/2),u=s(i/2),d=s(r/2),h=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],s=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+s+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>s&&n>d){const p=2*Math.sqrt(1+n-s-d);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(s>d){const p=2*Math.sqrt(1+s-n-d);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-n-s);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Cn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,s=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*s+i*c-r*l,this._y=i*u+o*l+r*s-n*c,this._z=r*u+o*c+n*l-i*s,this._w=o*u-n*s-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let s=o*e._w+n*e._x+i*e._y+r*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-s*s;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,s),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(e=0,t=0,n=0){j.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,s=e.z,l=e.w,c=l*t+o*i-s*n,u=l*n+s*t-r*i,d=l*i+r*n-o*t,h=-r*t-o*n-s*i;return this.x=c*l+h*-r+u*-s-d*-o,this.y=u*l+h*-o+d*-r-c*-s,this.z=d*l+h*-s+c*-o-u*-r,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,s=t.y,l=t.z;return this.x=i*l-r*s,this.y=r*o-n*l,this.z=n*s-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ja=new j,Fu=new Ss;class bs{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,s=-1/0;for(let l=0,c=e.length;l<c;l+=3){const u=e[l],d=e[l+1],h=e[l+2];u<t&&(t=u),d<n&&(n=d),h<i&&(i=h),u>r&&(r=u),d>o&&(o=d),h>s&&(s=h)}return this.min.set(t,n,i),this.max.set(r,o,s),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,s=-1/0;for(let l=0,c=e.count;l<c;l++){const u=e.getX(l),d=e.getY(l),h=e.getZ(l);u<t&&(t=u),d<n&&(n=d),h<i&&(i=h),u>r&&(r=u),d>o&&(o=d),h>s&&(s=h)}return this.min.set(t,n,i),this.max.set(r,o,s),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=nr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let o=0,s=r.count;o<s;o++)nr.fromBufferAttribute(r,o).applyMatrix4(e.matrixWorld),this.expandByPoint(nr)}else n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox),Qa.applyMatrix4(e.matrixWorld),this.union(Qa);const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,nr),nr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),So.subVectors(this.max,Cs),Nr.subVectors(e.a,Cs),Ur.subVectors(e.b,Cs),kr.subVectors(e.c,Cs),Pi.subVectors(Ur,Nr),Di.subVectors(kr,Ur),ir.subVectors(Nr,kr);let t=[0,-Pi.z,Pi.y,0,-Di.z,Di.y,0,-ir.z,ir.y,Pi.z,0,-Pi.x,Di.z,0,-Di.x,ir.z,0,-ir.x,-Pi.y,Pi.x,0,-Di.y,Di.x,0,-ir.y,ir.x,0];return!el(t,Nr,Ur,kr,So)||(t=[1,0,0,0,1,0,0,0,1],!el(t,Nr,Ur,kr,So))?!1:(bo.crossVectors(Pi,Di),t=[bo.x,bo.y,bo.z],el(t,Nr,Ur,kr,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return nr.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(nr).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const hi=[new j,new j,new j,new j,new j,new j,new j,new j],nr=new j,Qa=new bs,Nr=new j,Ur=new j,kr=new j,Pi=new j,Di=new j,ir=new j,Cs=new j,So=new j,bo=new j,rr=new j;function el(a,e,t,n,i){for(let r=0,o=a.length-3;r<=o;r+=3){rr.fromArray(a,r);const s=i.x*Math.abs(rr.x)+i.y*Math.abs(rr.y)+i.z*Math.abs(rr.z),l=e.dot(rr),c=t.dot(rr),u=n.dot(rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>s)return!1}return!0}const Vp=new bs,As=new j,tl=new j;class go{constructor(e=new j,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Vp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);const t=As.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(As,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(tl)),this.expandByPoint(As.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fi=new j,nl=new j,wo=new j,Li=new j,il=new j,To=new j,rl=new j;class Kc{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.direction).multiplyScalar(t).add(this.origin),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){nl.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(nl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(wo),s=Li.dot(this.direction),l=-Li.dot(wo),c=Li.lengthSq(),u=Math.abs(1-o*o);let d,h,p,g;if(u>0)if(d=o*l-s,h=o*s-l,g=r*u,d>=0)if(h>=-g)if(h<=g){const f=1/u;d*=f,h*=f,p=d*(d+o*h+2*s)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+s)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+s)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+s)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(o*r+s)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+s)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),i&&i.copy(wo).multiplyScalar(h).add(nl),p}intersectSphere(e,t){fi.subVectors(e.center,this.origin);const n=fi.dot(this.direction),i=fi.dot(fi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),s=n-o,l=n+o;return s<0&&l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,s,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(s=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(s=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||s>i)||((s>n||n!==n)&&(n=s),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,i,r){il.subVectors(t,e),To.subVectors(n,e),rl.crossVectors(il,To);let o=this.direction.dot(rl),s;if(o>0){if(i)return null;s=1}else if(o<0)s=-1,o=-o;else return null;Li.subVectors(this.origin,e);const l=s*this.direction.dot(To.crossVectors(Li,To));if(l<0)return null;const c=s*this.direction.dot(il.cross(Li));if(c<0||l+c>o)return null;const u=-s*Li.dot(rl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,r,o,s,l,c,u,d,h,p,g,f,m){const _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=s,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=h,_[3]=p,_[7]=g,_[11]=f,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),s=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=o*u,p=o*d,g=s*u,f=s*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=h-f*c,t[9]=-s*l,t[2]=f-h*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,p=l*d,g=c*u,f=c*d;t[0]=h+f*s,t[4]=g*s-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-s,t[2]=p*s-g,t[6]=f+h*s,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,p=l*d,g=c*u,f=c*d;t[0]=h-f*s,t[4]=-o*d,t[8]=g+p*s,t[1]=p+g*s,t[5]=o*u,t[9]=f-h*s,t[2]=-o*c,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,p=o*d,g=s*u,f=s*d;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+f,t[1]=l*d,t[5]=f*c+h,t[9]=p*c-g,t[2]=-c,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*c,g=s*l,f=s*c;t[0]=l*u,t[4]=f-h*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-s*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-f*d}else if(e.order==="XZY"){const h=o*l,p=o*c,g=s*l,f=s*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+f,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=s*u,t[10]=f*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wp,e,Hp)}lookAt(e,t,n){const i=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ri.crossVectors(n,Mn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ri.crossVectors(n,Mn)),Ri.normalize(),Eo.crossVectors(Mn,Ri),i[0]=Ri.x,i[4]=Eo.x,i[8]=Mn.x,i[1]=Ri.y,i[5]=Eo.y,i[9]=Mn.y,i[2]=Ri.z,i[6]=Eo.z,i[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],s=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],f=n[6],m=n[10],_=n[14],S=n[3],y=n[7],M=n[11],v=n[15],C=i[0],E=i[4],x=i[8],w=i[12],L=i[1],X=i[5],k=i[9],F=i[13],I=i[2],B=i[6],Z=i[10],W=i[14],G=i[3],te=i[7],D=i[11],ce=i[15];return r[0]=o*C+s*L+l*I+c*G,r[4]=o*E+s*X+l*B+c*te,r[8]=o*x+s*k+l*Z+c*D,r[12]=o*w+s*F+l*W+c*ce,r[1]=u*C+d*L+h*I+p*G,r[5]=u*E+d*X+h*B+p*te,r[9]=u*x+d*k+h*Z+p*D,r[13]=u*w+d*F+h*W+p*ce,r[2]=g*C+f*L+m*I+_*G,r[6]=g*E+f*X+m*B+_*te,r[10]=g*x+f*k+m*Z+_*D,r[14]=g*w+f*F+m*W+_*ce,r[3]=S*C+y*L+M*I+v*G,r[7]=S*E+y*X+M*B+v*te,r[11]=S*x+y*k+M*Z+v*D,r[15]=S*w+y*F+M*W+v*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],s=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],f=e[7],m=e[11],_=e[15];return g*(+r*l*d-i*c*d-r*s*h+n*c*h+i*s*p-n*l*p)+f*(+t*l*p-t*c*h+r*o*h-i*o*p+i*c*u-r*l*u)+m*(+t*c*d-t*s*p-r*o*d+n*o*p+r*s*u-n*c*u)+_*(-i*s*u-t*l*d+t*s*h+i*o*d-n*o*h+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],f=e[13],m=e[14],_=e[15],S=d*m*c-f*h*c+f*l*p-s*m*p-d*l*_+s*h*_,y=g*h*c-u*m*c-g*l*p+o*m*p+u*l*_-o*h*_,M=u*f*c-g*d*c+g*s*p-o*f*p-u*s*_+o*d*_,v=g*d*l-u*f*l-g*s*h+o*f*h+u*s*m-o*d*m,C=t*S+n*y+i*M+r*v;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/C;return e[0]=S*E,e[1]=(f*h*r-d*m*r-f*i*p+n*m*p+d*i*_-n*h*_)*E,e[2]=(s*m*r-f*l*r+f*i*c-n*m*c-s*i*_+n*l*_)*E,e[3]=(d*l*r-s*h*r-d*i*c+n*h*c+s*i*p-n*l*p)*E,e[4]=y*E,e[5]=(u*m*r-g*h*r+g*i*p-t*m*p-u*i*_+t*h*_)*E,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*_-t*l*_)*E,e[7]=(o*h*r-u*l*r+u*i*c-t*h*c-o*i*p+t*l*p)*E,e[8]=M*E,e[9]=(g*d*r-u*f*r-g*n*p+t*f*p+u*n*_-t*d*_)*E,e[10]=(o*f*r-g*s*r+g*n*c-t*f*c-o*n*_+t*s*_)*E,e[11]=(u*s*r-o*d*r-u*n*c+t*d*c+o*n*p-t*s*p)*E,e[12]=v*E,e[13]=(u*f*i-g*d*i+g*n*h-t*f*h-u*n*m+t*d*m)*E,e[14]=(g*s*i-o*f*i-g*n*l+t*f*l+o*n*m-t*s*m)*E,e[15]=(o*d*i-u*s*i+u*n*l-t*d*l-o*n*h+t*s*h)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,s=e.y,l=e.z,c=r*o,u=r*s;return this.set(c*o+n,c*s-i*l,c*l+i*s,0,c*s+i*l,u*s+n,u*l-i*o,0,c*l-i*s,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,s=t._z,l=t._w,c=r+r,u=o+o,d=s+s,h=r*c,p=r*u,g=r*d,f=o*u,m=o*d,_=s*d,S=l*c,y=l*u,M=l*d,v=n.x,C=n.y,E=n.z;return i[0]=(1-(f+_))*v,i[1]=(p+M)*v,i[2]=(g-y)*v,i[3]=0,i[4]=(p-M)*C,i[5]=(1-(h+_))*C,i[6]=(m+S)*C,i[7]=0,i[8]=(g+y)*E,i[9]=(m-S)*E,i[10]=(1-(h+f))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Br.set(i[0],i[1],i[2]).length();const o=Br.set(i[4],i[5],i[6]).length(),s=Br.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],qn.copy(this);const c=1/r,u=1/o,d=1/s;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,t.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=s,this}makePerspective(e,t,n,i,r,o){const s=this.elements,l=2*r/(t-e),c=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),h=-(o+r)/(o-r),p=-2*o*r/(o-r);return s[0]=l,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=c,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=h,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,i,r,o){const s=this.elements,l=1/(t-e),c=1/(n-i),u=1/(o-r),d=(t+e)*l,h=(n+i)*c,p=(o+r)*u;return s[0]=2*l,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*c,s[9]=0,s[13]=-h,s[2]=0,s[6]=0,s[10]=-2*u,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Br=new j,qn=new Dt,Wp=new j(0,0,0),Hp=new j(1,1,1),Ri=new j,Eo=new j,Mn=new j,Ou=new Dt,zu=new Ss;class _o{constructor(e=0,t=0,n=0,i=_o.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],s=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Cn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Cn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-Cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_o.DEFAULT_ORDER="XYZ";class Jc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xp=0;const Nu=new j,Gr=new Ss,di=new Dt,Co=new j,Ps=new j,qp=new j,Yp=new Ss,Uu=new j(1,0,0),ku=new j(0,1,0),Bu=new j(0,0,1),$p={type:"added"},Gu={type:"removed"};class on extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new j,t=new _o,n=new Ss,i=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new cn}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(Uu,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(Bu,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uu,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(Bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Ps,Co,this.up):di.lookAt(Co,Ps,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),Gr.setFromRotationMatrix(di),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent($p)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gu)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(Gu)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const s=i[r];s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(r(e.materials,this.material[l]));i.material=s}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];i.animations.push(r(e.animations,l))}}if(t){const s=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);s.length>0&&(n.geometries=s),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(s){const l=[];for(const c in s){const u=s[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}on.DEFAULT_UP=new j(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new j,pi=new j,sl=new j,mi=new j,Vr=new j,Wr=new j,Vu=new j,ol=new j,al=new j,ll=new j;class ni{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yn.subVectors(e,t),i.cross(Yn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Yn.subVectors(i,t),pi.subVectors(n,t),sl.subVectors(e,t);const o=Yn.dot(Yn),s=Yn.dot(pi),l=Yn.dot(sl),c=pi.dot(pi),u=pi.dot(sl),d=o*c-s*s;if(d===0)return r.set(-2,-1,-1);const h=1/d,p=(c*l-s*u)*h,g=(o*u-s*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mi),mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getUV(e,t,n,i,r,o,s,l){return this.getBarycoord(e,t,n,i,mi),l.set(0,0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(s,mi.z),l}static isFrontFacing(e,t,n,i){return Yn.subVectors(n,t),pi.subVectors(e,t),Yn.cross(pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return ni.getUV(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,s;Vr.subVectors(i,n),Wr.subVectors(r,n),ol.subVectors(e,n);const l=Vr.dot(ol),c=Wr.dot(ol);if(l<=0&&c<=0)return t.copy(n);al.subVectors(e,i);const u=Vr.dot(al),d=Wr.dot(al);if(u>=0&&d<=u)return t.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Vr,o);ll.subVectors(e,r);const p=Vr.dot(ll),g=Wr.dot(ll);if(g>=0&&p<=g)return t.copy(r);const f=p*c-l*g;if(f<=0&&c>=0&&g<=0)return s=c/(c-g),t.copy(n).addScaledVector(Wr,s);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Vu.subVectors(r,i),s=(d-u)/(d-u+(p-g)),t.copy(i).addScaledVector(Vu,s);const _=1/(m+f+h);return o=f*_,s=h*_,t.copy(n).addScaledVector(Vr,o).addScaledVector(Wr,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let jp=0;class ws extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=mo(),this.name="",this.type="Material",this.blending=gr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Wc,this.blendDst=Hc,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}const i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const s in r){const l=r[s];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Qc extends ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new j,Ao=new ot;class Jn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uc,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vo(t,this.array)),t}setX(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vo(t,this.array)),t}setY(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vo(t,this.array)),t}setW(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array),i=yn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array),i=yn(i,this.array),r=yn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class eu extends Jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class tu extends Jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Hi extends Jn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Zp=0;const Fn=new Dt,cl=new on,Hr=new j,Sn=new bs,Ds=new bs,It=new j;class Ci extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yf(e)?tu:eu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new cn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return cl.lookAt(e),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Hi(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new j,1/0);return}if(e){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const s=t[r];Ds.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(Sn.min,Ds.min),Sn.expandByPoint(It),It.addVectors(Sn.max,Ds.max),Sn.expandByPoint(It)):(Sn.expandByPoint(Ds.min),Sn.expandByPoint(Ds.max))}Sn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){const s=t[r],l=this.morphTargetsRelative;for(let c=0,u=s.count;c<u;c++)It.fromBufferAttribute(s,c),l&&(Hr.fromBufferAttribute(e,c),It.add(Hr)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,s=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*s),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let L=0;L<s;L++)c[L]=new j,u[L]=new j;const d=new j,h=new j,p=new j,g=new ot,f=new ot,m=new ot,_=new j,S=new j;function y(L,X,k){d.fromArray(i,L*3),h.fromArray(i,X*3),p.fromArray(i,k*3),g.fromArray(o,L*2),f.fromArray(o,X*2),m.fromArray(o,k*2),h.sub(d),p.sub(d),f.sub(g),m.sub(g);const F=1/(f.x*m.y-m.x*f.y);isFinite(F)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(p,-f.y).multiplyScalar(F),S.copy(p).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(F),c[L].add(_),c[X].add(_),c[k].add(_),u[L].add(S),u[X].add(S),u[k].add(S))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let L=0,X=M.length;L<X;++L){const k=M[L],F=k.start,I=k.count;for(let B=F,Z=F+I;B<Z;B+=3)y(n[B+0],n[B+1],n[B+2])}const v=new j,C=new j,E=new j,x=new j;function w(L){E.fromArray(r,L*3),x.copy(E);const X=c[L];v.copy(X),v.sub(E.multiplyScalar(E.dot(X))).normalize(),C.crossVectors(x,X);const F=C.dot(u[L])<0?-1:1;l[L*4]=v.x,l[L*4+1]=v.y,l[L*4+2]=v.z,l[L*4+3]=F}for(let L=0,X=M.length;L<X;++L){const k=M[L],F=k.start,I=k.count;for(let B=F,Z=F+I;B<Z;B+=3)w(n[B+0]),w(n[B+1]),w(n[B+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new j,r=new j,o=new j,s=new j,l=new j,c=new j,u=new j,d=new j;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),f=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,f),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),s.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,m),s.add(u),l.add(u),c.add(u),n.setXYZ(g,s.x,s.y,s.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(s,l){const c=s.array,u=s.itemSize,d=s.normalized,h=new c.constructor(l.length*u);let p=0,g=0;for(let f=0,m=l.length;f<m;f++){s.isInterleavedBufferAttribute?p=l[f]*s.data.stride+s.offset:p=l[f]*u;for(let _=0;_<u;_++)h[g++]=c[p++]}return new Jn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ci,n=this.index.array,i=this.attributes;for(const s in i){const l=i[s],c=e(l,n);t.setAttribute(s,c)}const r=this.morphAttributes;for(const s in r){const l=[],c=r[s];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let s=0,l=o.length;s<l;s++){const c=o[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wu=new Dt,Xr=new Kc,ul=new go,Ls=new j,Rs=new j,Is=new j,hl=new j,Po=new j,Do=new ot,Lo=new ot,Ro=new ot,fl=new j,Io=new j;class yi extends on{constructor(e=new Ci,t=new Qc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const s=this.morphTargetInfluences;if(r&&s){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=s[l],d=r[l];u!==0&&(hl.fromBufferAttribute(d,e),o?Po.addScaledVector(hl,u):Po.addScaledVector(hl.sub(t),u))}t.add(Po)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),e.ray.intersectsSphere(ul)===!1)||(Wu.copy(r).invert(),Xr.copy(e.ray).applyMatrix4(Wu),n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1))return;let o;const s=n.index,l=n.attributes.position,c=n.attributes.uv,u=n.attributes.uv2,d=n.groups,h=n.drawRange;if(s!==null)if(Array.isArray(i))for(let p=0,g=d.length;p<g;p++){const f=d[p],m=i[f.materialIndex],_=Math.max(f.start,h.start),S=Math.min(s.count,Math.min(f.start+f.count,h.start+h.count));for(let y=_,M=S;y<M;y+=3){const v=s.getX(y),C=s.getX(y+1),E=s.getX(y+2);o=Fo(this,m,e,Xr,c,u,v,C,E),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=f.materialIndex,t.push(o))}}else{const p=Math.max(0,h.start),g=Math.min(s.count,h.start+h.count);for(let f=p,m=g;f<m;f+=3){const _=s.getX(f),S=s.getX(f+1),y=s.getX(f+2);o=Fo(this,i,e,Xr,c,u,_,S,y),o&&(o.faceIndex=Math.floor(f/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let p=0,g=d.length;p<g;p++){const f=d[p],m=i[f.materialIndex],_=Math.max(f.start,h.start),S=Math.min(l.count,Math.min(f.start+f.count,h.start+h.count));for(let y=_,M=S;y<M;y+=3){const v=y,C=y+1,E=y+2;o=Fo(this,m,e,Xr,c,u,v,C,E),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=f.materialIndex,t.push(o))}}else{const p=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let f=p,m=g;f<m;f+=3){const _=f,S=f+1,y=f+2;o=Fo(this,i,e,Xr,c,u,_,S,y),o&&(o.faceIndex=Math.floor(f/3),t.push(o))}}}}function Kp(a,e,t,n,i,r,o,s){let l;if(e.side===un?l=n.intersectTriangle(o,r,i,!0,s):l=n.intersectTriangle(i,r,o,e.side===wi,s),l===null)return null;Io.copy(s),Io.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:a}}function Fo(a,e,t,n,i,r,o,s,l){a.getVertexPosition(o,Ls),a.getVertexPosition(s,Rs),a.getVertexPosition(l,Is);const c=Kp(a,e,t,n,Ls,Rs,Is,fl);if(c){i&&(Do.fromBufferAttribute(i,o),Lo.fromBufferAttribute(i,s),Ro.fromBufferAttribute(i,l),c.uv=ni.getUV(fl,Ls,Rs,Is,Do,Lo,Ro,new ot)),r&&(Do.fromBufferAttribute(r,o),Lo.fromBufferAttribute(r,s),Ro.fromBufferAttribute(r,l),c.uv2=ni.getUV(fl,Ls,Rs,Is,Do,Lo,Ro,new ot));const u={a:o,b:s,c:l,normal:new j,materialIndex:0};ni.getNormal(Ls,Rs,Is,u.normal),c.face=u}return c}class Ts extends Ci{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const s=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Hi(c,3)),this.setAttribute("normal",new Hi(u,3)),this.setAttribute("uv",new Hi(d,2));function g(f,m,_,S,y,M,v,C,E,x,w){const L=M/E,X=v/x,k=M/2,F=v/2,I=C/2,B=E+1,Z=x+1;let W=0,G=0;const te=new j;for(let D=0;D<Z;D++){const ce=D*X-F;for(let U=0;U<B;U++){const Q=U*L-k;te[f]=Q*S,te[m]=ce*y,te[_]=I,c.push(te.x,te.y,te.z),te[f]=0,te[m]=0,te[_]=C>0?1:-1,u.push(te.x,te.y,te.z),d.push(U/E),d.push(1-D/x),W+=1}}for(let D=0;D<x;D++)for(let ce=0;ce<E;ce++){const U=h+ce+B*D,Q=h+ce+B*(D+1),ie=h+(ce+1)+B*(D+1),le=h+(ce+1)+B*D;l.push(U,Q,le),l.push(Q,ie,le),G+=6}s.addGroup(p,G,w),p+=G,h+=W}}static fromJSON(e){return new Ts(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ms(a){const e={};for(const t in a){e[t]={};for(const n in a[t]){const i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jt(a){const e={};for(let t=0;t<a.length;t++){const n=ms(a[t]);for(const i in n)e[i]=n[i]}return e}function Jp(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Zf(a){return a.getRenderTarget()===null&&a.outputEncoding===lt?jn:ps}const Kf={clone:ms,merge:Jt};var Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class nu extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class zn extends nu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ru*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ru*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qr=-90,Yr=1;class Jf extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new zn(qr,Yr,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new zn(qr,Yr,e,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const o=new zn(qr,Yr,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const s=new zn(qr,Yr,e,t);s.layers=this.layers,s.up.set(0,0,1),s.lookAt(0,-1,0),this.add(s);const l=new zn(qr,Yr,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const c=new zn(qr,Yr,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,o,s,l,c]=this.children,u=e.getRenderTarget(),d=e.toneMapping,h=e.xr.enabled;e.toneMapping=oi,e.xr.enabled=!1;const p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,r),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,s),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=p,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(u),e.toneMapping=d,e.xr.enabled=h,n.texture.needsPMREMUpdate=!0}}class iu extends hn{constructor(e,t,n,i,r,o,s,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Er,super(e,t,n,i,r,o,s,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qf extends Zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new iu(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ts(5,5,5),r=new Ki({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Si});r.uniforms.tEquirect.value=t;const o=new yi(i,r),s=t.minFilter;return t.minFilter===fs&&(t.minFilter=En),new Jf(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const dl=new j,tm=new j,nm=new cn;class Oi{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=dl.subVectors(n,t).cross(tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){const n=e.delta(dl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(n).multiplyScalar(r).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||nm.getNormalMatrix(e),i=this.coplanarPoint(dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $r=new go,Oo=new j;class ru{constructor(e=new Oi,t=new Oi,n=new Oi,i=new Oi,r=new Oi,o=new Oi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(i),s[4].copy(r),s[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],r=n[1],o=n[2],s=n[3],l=n[4],c=n[5],u=n[6],d=n[7],h=n[8],p=n[9],g=n[10],f=n[11],m=n[12],_=n[13],S=n[14],y=n[15];return t[0].setComponents(s-i,d-l,f-h,y-m).normalize(),t[1].setComponents(s+i,d+l,f+h,y+m).normalize(),t[2].setComponents(s+r,d+c,f+p,y+_).normalize(),t[3].setComponents(s-r,d-c,f-p,y-_).normalize(),t[4].setComponents(s-o,d-u,f-g,y-S).normalize(),t[5].setComponents(s+o,d+u,f+g,y+S).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSprite(e){return $r.center.set(0,0,0),$r.radius=.7071067811865476,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Oo.x=i.normal.x>0?e.max.x:e.min.x,Oo.y=i.normal.y>0?e.max.y:e.min.y,Oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ed(){let a=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){a=r}}}function im(a,e){const t=e.isWebGL2,n=new WeakMap;function i(c,u){const d=c.array,h=c.usage,p=a.createBuffer();a.bindBuffer(u,p),a.bufferData(u,d,h),c.onUploadCallback();let g;if(d instanceof Float32Array)g=5126;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=5123;else if(d instanceof Int16Array)g=5122;else if(d instanceof Uint32Array)g=5125;else if(d instanceof Int32Array)g=5124;else if(d instanceof Int8Array)g=5120;else if(d instanceof Uint8Array)g=5121;else if(d instanceof Uint8ClampedArray)g=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function r(c,u,d){const h=u.array,p=u.updateRange;a.bindBuffer(d,c),p.count===-1?a.bufferSubData(d,0,h):(t?a.bufferSubData(d,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):a.bufferSubData(d,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(a.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const h=n.get(c);(!h||h.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);d===void 0?n.set(c,i(c,u)):d.version<c.version&&(r(d.buffer,c,u),d.version=c.version)}return{get:o,remove:s,update:l}}class Ua extends Ci{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,s=Math.floor(n),l=Math.floor(i),c=s+1,u=l+1,d=e/s,h=t/l,p=[],g=[],f=[],m=[];for(let _=0;_<u;_++){const S=_*h-o;for(let y=0;y<c;y++){const M=y*d-r;g.push(M,-S,0),f.push(0,0,1),m.push(y/s),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<s;S++){const y=S+c*_,M=S+c*(_+1),v=S+1+c*(_+1),C=S+1+c*_;p.push(y,M,C),p.push(M,v,C)}this.setIndex(p),this.setAttribute("position",new Hi(g,3)),this.setAttribute("normal",new Hi(f,3)),this.setAttribute("uv",new Hi(m,2))}static fromJSON(e){return new Ua(e.width,e.height,e.widthSegments,e.heightSegments)}}var rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um="vec3 transformed = vec3( position );",hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
#ifdef USE_IRIDESCENCE
	vec3 BRDF_GGX_Iridescence( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float iridescence, const in vec3 iridescenceFresnel, const in float roughness ) {
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = mix( F_Schlick( f0, f90, dotVH ), iridescenceFresnel, iridescence );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,dm=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,pm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,bm=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,Tm=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( PHYSICALLY_CORRECT_LIGHTS )
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#else
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,Ym=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= texture2D( specularColorMap, vUv ).rgb;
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
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,Qm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	#ifdef USE_IRIDESCENCE
		reflectedLight.directSpecular += irradiance * BRDF_GGX_Iridescence( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness );
	#else
		reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,eg=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,og=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,mg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,xg=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
  uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
  varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,$g=`#ifdef USE_TRANSMISSION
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
		float framebufferLod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		#ifdef texture2DLodEXT
			return texture2DLodEXT( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#else
			return texture2D( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#endif
	}
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,jg=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Zg=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Kg=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Jg=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Qg=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,e_=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,l_=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,c_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,u_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,h_=`#define DISTANCE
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,p_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,m_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g_=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,__=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,v_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,M_=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,b_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,w_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,T_=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,C_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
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
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,P_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,L_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R_=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,F_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,O_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Ye={alphamap_fragment:rm,alphamap_pars_fragment:sm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:lm,aomap_pars_fragment:cm,begin_vertex:um,beginnormal_vertex:hm,bsdfs:fm,iridescence_fragment:dm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:xm,color_fragment:vm,color_pars_fragment:ym,color_pars_vertex:Mm,color_vertex:Sm,common:bm,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Em,displacementmap_vertex:Cm,emissivemap_fragment:Am,emissivemap_pars_fragment:Pm,encodings_fragment:Dm,encodings_pars_fragment:Lm,envmap_fragment:Rm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Ym,envmap_vertex:zm,fog_vertex:Nm,fog_pars_vertex:Um,fog_fragment:km,fog_pars_fragment:Bm,gradientmap_pars_fragment:Gm,lightmap_fragment:Vm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:$m,lights_toon_pars_fragment:jm,lights_phong_fragment:Zm,lights_phong_pars_fragment:Km,lights_physical_fragment:Jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:eg,lights_fragment_maps:tg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:ug,metalnessmap_fragment:hg,metalnessmap_pars_fragment:fg,morphcolor_vertex:dg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:_g,normal_fragment_maps:xg,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:Mg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:Eg,output_fragment:Cg,packing:Ag,premultiplied_alpha_fragment:Pg,project_vertex:Dg,dithering_fragment:Lg,dithering_pars_fragment:Rg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:zg,shadowmap_vertex:Ng,shadowmask_pars_fragment:Ug,skinbase_vertex:kg,skinning_pars_vertex:Bg,skinning_vertex:Gg,skinnormal_vertex:Vg,specularmap_fragment:Wg,specularmap_pars_fragment:Hg,tonemapping_fragment:Xg,tonemapping_pars_fragment:qg,transmission_fragment:Yg,transmission_pars_fragment:$g,uv_pars_fragment:jg,uv_pars_vertex:Zg,uv_vertex:Kg,uv2_pars_fragment:Jg,uv2_pars_vertex:Qg,uv2_vertex:e_,worldpos_vertex:t_,background_vert:n_,background_frag:i_,backgroundCube_vert:r_,backgroundCube_frag:s_,cube_vert:o_,cube_frag:a_,depth_vert:l_,depth_frag:c_,distanceRGBA_vert:u_,distanceRGBA_frag:h_,equirect_vert:f_,equirect_frag:d_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:g_,meshbasic_frag:__,meshlambert_vert:x_,meshlambert_frag:v_,meshmatcap_vert:y_,meshmatcap_frag:M_,meshnormal_vert:S_,meshnormal_frag:b_,meshphong_vert:w_,meshphong_frag:T_,meshphysical_vert:E_,meshphysical_frag:C_,meshtoon_vert:A_,meshtoon_frag:P_,points_vert:D_,points_frag:L_,shadow_vert:R_,shadow_frag:I_,sprite_vert:F_,sprite_frag:O_},pe={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new cn},uv2Transform:{value:new cn},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new cn}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new cn}}},Zn={basic:{uniforms:Jt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Jt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new ft(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Jt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Jt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Jt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new ft(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Jt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Jt([pe.points,pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Jt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Jt([pe.common,pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Jt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Jt([pe.sprite,pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Jt([pe.common,pe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Jt([pe.lights,pe.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Zn.physical={uniforms:Jt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new ot(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const zo={r:0,b:0,g:0};function z_(a,e,t,n,i,r,o){const s=new ft(0);let l=r===!0?0:1,c,u,d=null,h=0,p=null;function g(m,_){let S=!1,y=_.isScene===!0?_.background:null;y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y));const M=a.xr,v=M.getSession&&M.getSession();v&&v.environmentBlendMode==="additive"&&(y=null),y===null?f(s,l):y&&y.isColor&&(f(y,1),S=!0),(a.autoClear||S)&&a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil),y&&(y.isCubeTexture||y.mapping===po)?(u===void 0&&(u=new yi(new Ts(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:ms(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=y.encoding!==lt,(d!==y||h!==y.version||p!==a.toneMapping)&&(u.material.needsUpdate=!0,d=y,h=y.version,p=a.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new yi(new Ua(2,2),new Ki({name:"BackgroundMaterial",uniforms:ms(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=y.encoding!==lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||h!==y.version||p!==a.toneMapping)&&(c.material.needsUpdate=!0,d=y,h=y.version,p=a.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function f(m,_){m.getRGB(zo,Zf(a)),n.buffers.color.setClear(zo.r,zo.g,zo.b,_,o)}return{getClearColor:function(){return s},setClearColor:function(m,_=1){s.set(m),l=_,f(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,f(s,l)},render:g}}function N_(a,e,t,n){const i=a.getParameter(34921),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,s={},l=m(null);let c=l,u=!1;function d(I,B,Z,W,G){let te=!1;if(o){const D=f(W,Z,B);c!==D&&(c=D,p(c.object)),te=_(I,W,Z,G),te&&S(I,W,Z,G)}else{const D=B.wireframe===!0;(c.geometry!==W.id||c.program!==Z.id||c.wireframe!==D)&&(c.geometry=W.id,c.program=Z.id,c.wireframe=D,te=!0)}G!==null&&t.update(G,34963),(te||u)&&(u=!1,x(I,B,Z,W),G!==null&&a.bindBuffer(34963,t.get(G).buffer))}function h(){return n.isWebGL2?a.createVertexArray():r.createVertexArrayOES()}function p(I){return n.isWebGL2?a.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?a.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function f(I,B,Z){const W=Z.wireframe===!0;let G=s[I.id];G===void 0&&(G={},s[I.id]=G);let te=G[B.id];te===void 0&&(te={},G[B.id]=te);let D=te[W];return D===void 0&&(D=m(h()),te[W]=D),D}function m(I){const B=[],Z=[],W=[];for(let G=0;G<i;G++)B[G]=0,Z[G]=0,W[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Z,attributeDivisors:W,object:I,attributes:{},index:null}}function _(I,B,Z,W){const G=c.attributes,te=B.attributes;let D=0;const ce=Z.getAttributes();for(const U in ce)if(ce[U].location>=0){const ie=G[U];let le=te[U];if(le===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(le=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(le=I.instanceColor)),ie===void 0||ie.attribute!==le||le&&ie.data!==le.data)return!0;D++}return c.attributesNum!==D||c.index!==W}function S(I,B,Z,W){const G={},te=B.attributes;let D=0;const ce=Z.getAttributes();for(const U in ce)if(ce[U].location>=0){let ie=te[U];ie===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor));const le={};le.attribute=ie,ie&&ie.data&&(le.data=ie.data),G[U]=le,D++}c.attributes=G,c.attributesNum=D,c.index=W}function y(){const I=c.newAttributes;for(let B=0,Z=I.length;B<Z;B++)I[B]=0}function M(I){v(I,0)}function v(I,B){const Z=c.newAttributes,W=c.enabledAttributes,G=c.attributeDivisors;Z[I]=1,W[I]===0&&(a.enableVertexAttribArray(I),W[I]=1),G[I]!==B&&((n.isWebGL2?a:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,B),G[I]=B)}function C(){const I=c.newAttributes,B=c.enabledAttributes;for(let Z=0,W=B.length;Z<W;Z++)B[Z]!==I[Z]&&(a.disableVertexAttribArray(Z),B[Z]=0)}function E(I,B,Z,W,G,te){n.isWebGL2===!0&&(Z===5124||Z===5125)?a.vertexAttribIPointer(I,B,Z,G,te):a.vertexAttribPointer(I,B,Z,W,G,te)}function x(I,B,Z,W){if(n.isWebGL2===!1&&(I.isInstancedMesh||W.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();const G=W.attributes,te=Z.getAttributes(),D=B.defaultAttributeValues;for(const ce in te){const U=te[ce];if(U.location>=0){let Q=G[ce];if(Q===void 0&&(ce==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),ce==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){const ie=Q.normalized,le=Q.itemSize,V=t.get(Q);if(V===void 0)continue;const Ce=V.buffer,Me=V.type,ve=V.bytesPerElement;if(Q.isInterleavedBufferAttribute){const _e=Q.data,We=_e.stride,Fe=Q.offset;if(_e.isInstancedInterleavedBuffer){for(let P=0;P<U.locationSize;P++)v(U.location+P,_e.meshPerAttribute);I.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let P=0;P<U.locationSize;P++)M(U.location+P);a.bindBuffer(34962,Ce);for(let P=0;P<U.locationSize;P++)E(U.location+P,le/U.locationSize,Me,ie,We*ve,(Fe+le/U.locationSize*P)*ve)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<U.locationSize;_e++)v(U.location+_e,Q.meshPerAttribute);I.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<U.locationSize;_e++)M(U.location+_e);a.bindBuffer(34962,Ce);for(let _e=0;_e<U.locationSize;_e++)E(U.location+_e,le/U.locationSize,Me,ie,le*ve,le/U.locationSize*_e*ve)}}else if(D!==void 0){const ie=D[ce];if(ie!==void 0)switch(ie.length){case 2:a.vertexAttrib2fv(U.location,ie);break;case 3:a.vertexAttrib3fv(U.location,ie);break;case 4:a.vertexAttrib4fv(U.location,ie);break;default:a.vertexAttrib1fv(U.location,ie)}}}}C()}function w(){k();for(const I in s){const B=s[I];for(const Z in B){const W=B[Z];for(const G in W)g(W[G].object),delete W[G];delete B[Z]}delete s[I]}}function L(I){if(s[I.id]===void 0)return;const B=s[I.id];for(const Z in B){const W=B[Z];for(const G in W)g(W[G].object),delete W[G];delete B[Z]}delete s[I.id]}function X(I){for(const B in s){const Z=s[B];if(Z[I.id]===void 0)continue;const W=Z[I.id];for(const G in W)g(W[G].object),delete W[G];delete Z[I.id]}}function k(){F(),u=!0,c!==l&&(c=l,p(c.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:k,resetDefaultState:F,dispose:w,releaseStatesOfGeometry:L,releaseStatesOfProgram:X,initAttributes:y,enableAttribute:M,disableUnusedAttributes:C}}function U_(a,e,t,n){const i=n.isWebGL2;let r;function o(c){r=c}function s(c,u){a.drawArrays(r,c,u),t.update(u,r,1)}function l(c,u,d){if(d===0)return;let h,p;if(i)h=a,p="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",h===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}h[p](r,c,u,d),t.update(u,r,d)}this.setMode=o,this.render=s,this.renderInstances=l}function k_(a,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");n=a.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(a.getShaderPrecisionFormat(35633,36338).precision>0&&a.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";E="mediump"}return E==="mediump"&&a.getShaderPrecisionFormat(35633,36337).precision>0&&a.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&a instanceof WebGL2RenderingContext;let s=t.precision!==void 0?t.precision:"highp";const l=r(s);l!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=a.getParameter(34930),h=a.getParameter(35660),p=a.getParameter(3379),g=a.getParameter(34076),f=a.getParameter(34921),m=a.getParameter(36347),_=a.getParameter(36348),S=a.getParameter(36349),y=h>0,M=o||e.has("OES_texture_float"),v=y&&M,C=o?a.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:s,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:h,maxTextureSize:p,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:v,maxSamples:C}}function B_(a){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Oi,s=new cn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||n!==0||i;return i=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,f=d.clipIntersection,m=d.clipShadows,_=a.get(d);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{const S=r?0:n,y=S*4;let M=_.clippingState||null;l.value=M,M=u(g,h,y,p);for(let v=0;v!==y;++v)M[v]=t[v];_.clippingState=M,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){const f=d!==null?d.length:0;let m=null;if(f!==0){if(m=l.value,g!==!0||m===null){const _=p+f*4,S=h.matrixWorldInverse;s.getNormalMatrix(S),(m===null||m.length<_)&&(m=new Float32Array(_));for(let y=0,M=p;y!==f;++y,M+=4)o.copy(d[y]).applyMatrix4(S,s),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,m}}function G_(a){let e=new WeakMap;function t(o,s){return s===xa?o.mapping=Er:s===va&&(o.mapping=Cr),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const s=o.mapping;if(s===xa||s===va)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Qf(l.height/2);return c.fromEquirectangularTexture(a,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const s=o.target;s.removeEventListener("dispose",i);const l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class td extends nu{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,s=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,s,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ns=4,Hu=[.125,.215,.35,.446,.526,.582],dr=20,pl=new td,Xu=new ft;let ml=null;const lr=(1+Math.sqrt(5))/2,jr=1/lr,qu=[new j(1,1,1),new j(-1,1,1),new j(1,1,-1),new j(-1,1,-1),new j(0,lr,jr),new j(0,lr,-jr),new j(jr,0,lr),new j(-jr,0,lr),new j(lr,jr,0),new j(-lr,jr,0)];class dc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ml=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ml),e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ml=this._renderer.getRenderTarget();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:ds,format:Bn,encoding:ji,depthBuffer:!1},i=Yu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V_(r)),this._blurMaterial=W_(r,e,t)}return i}_compileMaterial(e){const t=new yi(this._lodPlanes[0],e);this._renderer.compile(t,pl)}_sceneToCubeUV(e,t,n,i){const s=new zn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Xu),u.toneMapping=oi,u.autoClear=!1;const p=new Qc({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new yi(new Ts,p);let f=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,f=!0):(p.color.copy(Xu),f=!0);for(let _=0;_<6;_++){const S=_%3;S===0?(s.up.set(0,l[_],0),s.lookAt(c[_],0,0)):S===1?(s.up.set(0,0,l[_]),s.lookAt(0,c[_],0)):(s.up.set(0,l[_],0),s.lookAt(0,0,c[_]));const y=this._cubeSize;No(i,S*y,_>2?y:0,y,y),u.setRenderTarget(i),f&&u.render(g,s),u.render(e,s)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Er||e.mapping===Cr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new yi(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=e;const l=this._cubeSize;No(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,pl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=qu[(i-1)%qu.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,s){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new yi(this._lodPlanes[i],c),h=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*dr-1),f=r/g,m=isFinite(r)?1+Math.floor(u*f):dr;m>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${dr}`);const _=[];let S=0;for(let E=0;E<dr;++E){const x=E/f,w=Math.exp(-x*x/2);_.push(w),E===0?S+=w:E<m&&(S+=2*w)}for(let E=0;E<_.length;E++)_[E]=_[E]/S;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=_,h.latitudinal.value=o==="latitudinal",s&&(h.poleAxis.value=s);const{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;const M=this._sizeLods[i],v=3*M*(i>y-ns?i-y+ns:0),C=4*(this._cubeSize-M);No(t,v,C,3*M,2*M),l.setRenderTarget(t),l.render(d,pl)}}function V_(a){const e=[],t=[],n=[];let i=a;const r=a-ns+1+Hu.length;for(let o=0;o<r;o++){const s=Math.pow(2,i);t.push(s);let l=1/s;o>a-ns?l=Hu[o-a+ns-1]:o===0&&(l=0),n.push(l);const c=1/(s-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,f=3,m=2,_=1,S=new Float32Array(f*g*p),y=new Float32Array(m*g*p),M=new Float32Array(_*g*p);for(let C=0;C<p;C++){const E=C%3*2/3-1,x=C>2?0:-1,w=[E,x,0,E+2/3,x,0,E+2/3,x+1,0,E,x,0,E+2/3,x+1,0,E,x+1,0];S.set(w,f*g*C),y.set(h,m*g*C);const L=[C,C,C,C,C,C];M.set(L,_*g*C)}const v=new Ci;v.setAttribute("position",new Jn(S,f)),v.setAttribute("uv",new Jn(y,m)),v.setAttribute("faceIndex",new Jn(M,_)),e.push(v),i>ns&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yu(a,e,t){const n=new Zi(a,e,t);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function W_(a,e,t){const n=new Float32Array(dr),i=new j(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:su(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function $u(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function ju(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function H_(a){let e=new WeakMap,t=null;function n(s){if(s&&s.isTexture){const l=s.mapping,c=l===xa||l===va,u=l===Er||l===Cr;if(c||u)if(s.isRenderTargetTexture&&s.needsPMREMUpdate===!0){s.needsPMREMUpdate=!1;let d=e.get(s);return t===null&&(t=new dc(a)),d=c?t.fromEquirectangular(s,d):t.fromCubemap(s,d),e.set(s,d),d.texture}else{if(e.has(s))return e.get(s).texture;{const d=s.image;if(c&&d&&d.height>0||u&&d&&i(d)){t===null&&(t=new dc(a));const h=c?t.fromEquirectangular(s):t.fromCubemap(s);return e.set(s,h),s.addEventListener("dispose",r),h.texture}else return null}}}return s}function i(s){let l=0;const c=6;for(let u=0;u<c;u++)s[u]!==void 0&&l++;return l===c}function r(s){const l=s.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X_(a){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function q_(a,e,t,n){const i={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function s(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const g in h)e.update(h[g],34962);const p=d.morphAttributes;for(const g in p){const f=p[g];for(let m=0,_=f.length;m<_;m++)e.update(f[m],34962)}}function c(d){const h=[],p=d.index,g=d.attributes.position;let f=0;if(p!==null){const S=p.array;f=p.version;for(let y=0,M=S.length;y<M;y+=3){const v=S[y+0],C=S[y+1],E=S[y+2];h.push(v,C,C,E,E,v)}}else{const S=g.array;f=g.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const v=y+0,C=y+1,E=y+2;h.push(v,C,C,E,E,v)}}const m=new(Yf(h)?tu:eu)(h,1);m.version=f;const _=r.get(d);_&&e.remove(_),r.set(d,m)}function u(d){const h=r.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:s,update:l,getWireframeAttribute:u}}function Y_(a,e,t,n){const i=n.isWebGL2;let r;function o(h){r=h}let s,l;function c(h){s=h.type,l=h.bytesPerElement}function u(h,p){a.drawElements(r,p,s,h*l),t.update(p,r,1)}function d(h,p,g){if(g===0)return;let f,m;if(i)f=a,m="drawElementsInstanced";else if(f=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,p,s,h*l,g),t.update(p,r,g)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=d}function $_(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,s){switch(t.calls++,o){case 4:t.triangles+=s*(r/3);break;case 1:t.lines+=s*(r/2);break;case 3:t.lines+=s*(r-1);break;case 2:t.lines+=s*r;break;case 0:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function j_(a,e){return a[0]-e[0]}function Z_(a,e){return Math.abs(e[1])-Math.abs(a[1])}function K_(a,e,t){const n={},i=new Float32Array(8),r=new WeakMap,o=new Nt,s=[];for(let c=0;c<8;c++)s[c]=[c,0];function l(c,u,d,h){const p=c.morphTargetInfluences;if(e.isWebGL2===!0){const f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,m=f!==void 0?f.length:0;let _=r.get(u);if(_===void 0||_.count!==m){let Z=function(){I.dispose(),r.delete(u),u.removeEventListener("dispose",Z)};var g=Z;_!==void 0&&_.texture.dispose();const M=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,E=u.morphAttributes.position||[],x=u.morphAttributes.normal||[],w=u.morphAttributes.color||[];let L=0;M===!0&&(L=1),v===!0&&(L=2),C===!0&&(L=3);let X=u.attributes.position.count*L,k=1;X>e.maxTextureSize&&(k=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);const F=new Float32Array(X*k*4*m),I=new Zc(F,X,k,m);I.type=Ni,I.needsUpdate=!0;const B=L*4;for(let W=0;W<m;W++){const G=E[W],te=x[W],D=w[W],ce=X*k*4*W;for(let U=0;U<G.count;U++){const Q=U*B;M===!0&&(o.fromBufferAttribute(G,U),F[ce+Q+0]=o.x,F[ce+Q+1]=o.y,F[ce+Q+2]=o.z,F[ce+Q+3]=0),v===!0&&(o.fromBufferAttribute(te,U),F[ce+Q+4]=o.x,F[ce+Q+5]=o.y,F[ce+Q+6]=o.z,F[ce+Q+7]=0),C===!0&&(o.fromBufferAttribute(D,U),F[ce+Q+8]=o.x,F[ce+Q+9]=o.y,F[ce+Q+10]=o.z,F[ce+Q+11]=D.itemSize===4?o.w:1)}}_={count:m,texture:I,size:new ot(X,k)},r.set(u,_),u.addEventListener("dispose",Z)}let S=0;for(let M=0;M<p.length;M++)S+=p[M];const y=u.morphTargetsRelative?1:1-S;h.getUniforms().setValue(a,"morphTargetBaseInfluence",y),h.getUniforms().setValue(a,"morphTargetInfluences",p),h.getUniforms().setValue(a,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(a,"morphTargetsTextureSize",_.size)}else{const f=p===void 0?0:p.length;let m=n[u.id];if(m===void 0||m.length!==f){m=[];for(let v=0;v<f;v++)m[v]=[v,0];n[u.id]=m}for(let v=0;v<f;v++){const C=m[v];C[0]=v,C[1]=p[v]}m.sort(Z_);for(let v=0;v<8;v++)v<f&&m[v][1]?(s[v][0]=m[v][0],s[v][1]=m[v][1]):(s[v][0]=Number.MAX_SAFE_INTEGER,s[v][1]=0);s.sort(j_);const _=u.morphAttributes.position,S=u.morphAttributes.normal;let y=0;for(let v=0;v<8;v++){const C=s[v],E=C[0],x=C[1];E!==Number.MAX_SAFE_INTEGER&&x?(_&&u.getAttribute("morphTarget"+v)!==_[E]&&u.setAttribute("morphTarget"+v,_[E]),S&&u.getAttribute("morphNormal"+v)!==S[E]&&u.setAttribute("morphNormal"+v,S[E]),i[v]=x,y+=x):(_&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),S&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),i[v]=0)}const M=u.morphTargetsRelative?1:1-y;h.getUniforms().setValue(a,"morphTargetBaseInfluence",M),h.getUniforms().setValue(a,"morphTargetInfluences",i)}}return{update:l}}function J_(a,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);return i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),d}function o(){i=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const nd=new hn,id=new Zc,rd=new jf,sd=new iu,Zu=[],Ku=[],Ju=new Float32Array(16),Qu=new Float32Array(9),eh=new Float32Array(4);function Es(a,e,t){const n=a[0];if(n<=0||n>0)return a;const i=e*t;let r=Zu[i];if(r===void 0&&(r=new Float32Array(i),Zu[i]=r),e!==0){n.toArray(r,0);for(let o=1,s=0;o!==e;++o)s+=t,a[o].toArray(r,s)}return r}function Lt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function Rt(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function ka(a,e){let t=Ku[e];t===void 0&&(t=new Int32Array(e),Ku[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function Q_(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function e0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;a.uniform2fv(this.addr,e),Rt(t,e)}}function t0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;a.uniform3fv(this.addr,e),Rt(t,e)}}function n0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;a.uniform4fv(this.addr,e),Rt(t,e)}}function i0(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Lt(t,n))return;eh.set(n),a.uniformMatrix2fv(this.addr,!1,eh),Rt(t,n)}}function r0(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Lt(t,n))return;Qu.set(n),a.uniformMatrix3fv(this.addr,!1,Qu),Rt(t,n)}}function s0(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Lt(t,n))return;Ju.set(n),a.uniformMatrix4fv(this.addr,!1,Ju),Rt(t,n)}}function o0(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function a0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;a.uniform2iv(this.addr,e),Rt(t,e)}}function l0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;a.uniform3iv(this.addr,e),Rt(t,e)}}function c0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;a.uniform4iv(this.addr,e),Rt(t,e)}}function u0(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function h0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;a.uniform2uiv(this.addr,e),Rt(t,e)}}function f0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;a.uniform3uiv(this.addr,e),Rt(t,e)}}function d0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;a.uniform4uiv(this.addr,e),Rt(t,e)}}function p0(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||nd,i)}function m0(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||rd,i)}function g0(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||sd,i)}function _0(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||id,i)}function x0(a){switch(a){case 5126:return Q_;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return r0;case 35676:return s0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return u0;case 36294:return h0;case 36295:return f0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}function v0(a,e){a.uniform1fv(this.addr,e)}function y0(a,e){const t=Es(e,this.size,2);a.uniform2fv(this.addr,t)}function M0(a,e){const t=Es(e,this.size,3);a.uniform3fv(this.addr,t)}function S0(a,e){const t=Es(e,this.size,4);a.uniform4fv(this.addr,t)}function b0(a,e){const t=Es(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function w0(a,e){const t=Es(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function T0(a,e){const t=Es(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function E0(a,e){a.uniform1iv(this.addr,e)}function C0(a,e){a.uniform2iv(this.addr,e)}function A0(a,e){a.uniform3iv(this.addr,e)}function P0(a,e){a.uniform4iv(this.addr,e)}function D0(a,e){a.uniform1uiv(this.addr,e)}function L0(a,e){a.uniform2uiv(this.addr,e)}function R0(a,e){a.uniform3uiv(this.addr,e)}function I0(a,e){a.uniform4uiv(this.addr,e)}function F0(a,e,t){const n=this.cache,i=e.length,r=ka(t,i);Lt(n,r)||(a.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||nd,r[o])}function O0(a,e,t){const n=this.cache,i=e.length,r=ka(t,i);Lt(n,r)||(a.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||rd,r[o])}function z0(a,e,t){const n=this.cache,i=e.length,r=ka(t,i);Lt(n,r)||(a.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||sd,r[o])}function N0(a,e,t){const n=this.cache,i=e.length,r=ka(t,i);Lt(n,r)||(a.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||id,r[o])}function U0(a){switch(a){case 5126:return v0;case 35664:return y0;case 35665:return M0;case 35666:return S0;case 35674:return b0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return E0;case 35667:case 35671:return C0;case 35668:case 35672:return A0;case 35669:case 35673:return P0;case 5125:return D0;case 36294:return L0;case 36295:return R0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return N0}}class k0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=x0(t.type)}}class B0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=U0(t.type)}}class G0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const s=i[r];s.setValue(e,t[s.id],n)}}}const gl=/(\w+)(\])?(\[|\.)?/g;function th(a,e){a.seq.push(e),a.map[e.id]=e}function V0(a,e,t){const n=a.name,i=n.length;for(gl.lastIndex=0;;){const r=gl.exec(n),o=gl.lastIndex;let s=r[1];const l=r[2]==="]",c=r[3];if(l&&(s=s|0),c===void 0||c==="["&&o+2===i){th(t,c===void 0?new k0(s,a,e):new B0(s,a,e));break}else{let d=t.map[s];d===void 0&&(d=new G0(s),th(t,d)),t=d}}}class aa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);V0(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const s=t[r],l=n[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function nh(a,e,t){const n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}let W0=0;function H0(a,e){const t=a.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const s=o+1;n.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return n.join(`
`)}function X0(a){switch(a){case ji:return["Linear","( value )"];case lt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",a),["Linear","( value )"]}}function ih(a,e,t){const n=a.getShaderParameter(e,35713),i=a.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+H0(a.getShaderSource(e),o)}else return i}function q0(a,e){const t=X0(e);return"vec4 "+a+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function Y0(a,e){let t;switch(e){case Mf:t="Linear";break;case Sf:t="Reinhard";break;case bf:t="OptimizedCineon";break;case wf:t="ACESFilmic";break;case Tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function $0(a){return[a.extensionDerivatives||a.envMapCubeUVHeight||a.bumpMap||a.tangentSpaceNormalMap||a.clearcoatNormalMap||a.flatShading||a.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(a.extensionFragDepth||a.logarithmicDepthBuffer)&&a.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",a.extensionDrawBuffers&&a.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(a.extensionShaderTextureLOD||a.envMap||a.transmission)&&a.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ns).join(`
`)}function j0(a){const e=[];for(const t in a){const n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z0(a,e){const t={},n=a.getProgramParameter(e,35721);for(let i=0;i<n;i++){const r=a.getActiveAttrib(e,i),o=r.name;let s=1;r.type===35674&&(s=2),r.type===35675&&(s=3),r.type===35676&&(s=4),t[o]={type:r.type,location:a.getAttribLocation(e,o),locationSize:s}}return t}function Ns(a){return a!==""}function rh(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sh(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const K0=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(a){return a.replace(K0,J0)}function J0(a,e){const t=Ye[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return pc(t)}const Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(a){return a.replace(Q0,ex)}function ex(a,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ah(a){let e="precision "+a.precision+` float;
precision `+a.precision+" int;";return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tx(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===Jh?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===ts&&(e="SHADOWMAP_TYPE_VSM"),e}function nx(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Er:case Cr:e="ENVMAP_TYPE_CUBE";break;case po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ix(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Cr:e="ENVMAP_MODE_REFRACTION";break}return e}function rx(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Xc:e="ENVMAP_BLENDING_MULTIPLY";break;case vf:e="ENVMAP_BLENDING_MIX";break;case yf:e="ENVMAP_BLENDING_ADD";break}return e}function sx(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ox(a,e,t,n){const i=a.getContext(),r=t.defines;let o=t.vertexShader,s=t.fragmentShader;const l=tx(t),c=nx(t),u=ix(t),d=rx(t),h=sx(t),p=t.isWebGL2?"":$0(t),g=j0(r),f=i.createProgram();let m,_,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=[g].filter(Ns).join(`
`),m.length>0&&(m+=`
`),_=[p,g].filter(Ns).join(`
`),_.length>0&&(_+=`
`)):(m=[ah(t),"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),_=[p,ah(t),"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==oi?Y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.encodings_pars_fragment,q0("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),o=pc(o),o=rh(o,t),o=sh(o,t),s=pc(s),s=rh(s,t),s=sh(s,t),o=oh(o),s=oh(s),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",t.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const y=S+m+o,M=S+_+s,v=nh(i,35633,y),C=nh(i,35632,M);if(i.attachShader(f,v),i.attachShader(f,C),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),a.debug.checkShaderErrors){const w=i.getProgramInfoLog(f).trim(),L=i.getShaderInfoLog(v).trim(),X=i.getShaderInfoLog(C).trim();let k=!0,F=!0;if(i.getProgramParameter(f,35714)===!1){k=!1;const I=ih(i,v,"vertex"),B=ih(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,35715)+`

Program Info Log: `+w+`
`+I+`
`+B)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(L===""||X==="")&&(F=!1);F&&(this.diagnostics={runnable:k,programLog:w,vertexShader:{log:L,prefix:m},fragmentShader:{log:X,prefix:_}})}i.deleteShader(v),i.deleteShader(C);let E;this.getUniforms=function(){return E===void 0&&(E=new aa(i,f)),E};let x;return this.getAttributes=function(){return x===void 0&&(x=Z0(i,f)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.name=t.shaderName,this.id=W0++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=v,this.fragmentShader=C,this}let ax=0;class lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new cx(e),t.set(e,n)),n}}class cx{constructor(e){this.id=ax++,this.code=e,this.usedTimes=0}}function ux(a,e,t,n,i,r,o){const s=new Jc,l=new lx,c=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,h=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x,w,L,X,k){const F=X.fog,I=k.geometry,B=x.isMeshStandardMaterial?X.environment:null,Z=(x.isMeshStandardMaterial?t:e).get(x.envMap||B),W=Z&&Z.mapping===po?Z.image.height:null,G=g[x.type];x.precision!==null&&(p=i.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const te=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,D=te!==void 0?te.length:0;let ce=0;I.morphAttributes.position!==void 0&&(ce=1),I.morphAttributes.normal!==void 0&&(ce=2),I.morphAttributes.color!==void 0&&(ce=3);let U,Q,ie,le;if(G){const We=Zn[G];U=We.vertexShader,Q=We.fragmentShader}else U=x.vertexShader,Q=x.fragmentShader,l.update(x),ie=l.getVertexShaderID(x),le=l.getFragmentShaderID(x);const V=a.getRenderTarget(),Ce=x.alphaTest>0,Me=x.clearcoat>0,ve=x.iridescence>0;return{isWebGL2:u,shaderID:G,shaderName:x.type,vertexShader:U,fragmentShader:Q,defines:x.defines,customVertexShaderID:ie,customFragmentShaderID:le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,instancing:k.isInstancedMesh===!0,instancingColor:k.isInstancedMesh===!0&&k.instanceColor!==null,supportsVertexTextures:h,outputEncoding:V===null?a.outputEncoding:V.isXRRenderTarget===!0?V.texture.encoding:ji,map:!!x.map,matcap:!!x.matcap,envMap:!!Z,envMapMode:Z&&Z.mapping,envMapCubeUVHeight:W,lightMap:!!x.lightMap,aoMap:!!x.aoMap,emissiveMap:!!x.emissiveMap,bumpMap:!!x.bumpMap,normalMap:!!x.normalMap,objectSpaceNormalMap:x.normalMapType===Xf,tangentSpaceNormalMap:x.normalMapType===Hf,decodeVideoTexture:!!x.map&&x.map.isVideoTexture===!0&&x.map.encoding===lt,clearcoat:Me,clearcoatMap:Me&&!!x.clearcoatMap,clearcoatRoughnessMap:Me&&!!x.clearcoatRoughnessMap,clearcoatNormalMap:Me&&!!x.clearcoatNormalMap,iridescence:ve,iridescenceMap:ve&&!!x.iridescenceMap,iridescenceThicknessMap:ve&&!!x.iridescenceThicknessMap,displacementMap:!!x.displacementMap,roughnessMap:!!x.roughnessMap,metalnessMap:!!x.metalnessMap,specularMap:!!x.specularMap,specularIntensityMap:!!x.specularIntensityMap,specularColorMap:!!x.specularColorMap,opaque:x.transparent===!1&&x.blending===gr,alphaMap:!!x.alphaMap,alphaTest:Ce,gradientMap:!!x.gradientMap,sheen:x.sheen>0,sheenColorMap:!!x.sheenColorMap,sheenRoughnessMap:!!x.sheenRoughnessMap,transmission:x.transmission>0,transmissionMap:!!x.transmissionMap,thicknessMap:!!x.thicknessMap,combine:x.combine,vertexTangents:!!x.normalMap&&!!I.attributes.tangent,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUvs:!!x.map||!!x.bumpMap||!!x.normalMap||!!x.specularMap||!!x.alphaMap||!!x.emissiveMap||!!x.roughnessMap||!!x.metalnessMap||!!x.clearcoatMap||!!x.clearcoatRoughnessMap||!!x.clearcoatNormalMap||!!x.iridescenceMap||!!x.iridescenceThicknessMap||!!x.displacementMap||!!x.transmissionMap||!!x.thicknessMap||!!x.specularIntensityMap||!!x.specularColorMap||!!x.sheenColorMap||!!x.sheenRoughnessMap,uvsVertexOnly:!(x.map||x.bumpMap||x.normalMap||x.specularMap||x.alphaMap||x.emissiveMap||x.roughnessMap||x.metalnessMap||x.clearcoatNormalMap||x.iridescenceMap||x.iridescenceThicknessMap||x.transmission>0||x.transmissionMap||x.thicknessMap||x.specularIntensityMap||x.specularColorMap||x.sheen>0||x.sheenColorMap||x.sheenRoughnessMap)&&!!x.displacementMap,fog:!!F,useFog:x.fog===!0,fogExp2:F&&F.isFogExp2,flatShading:!!x.flatShading,sizeAttenuation:x.sizeAttenuation,logarithmicDepthBuffer:d,skinning:k.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:ce,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:a.shadowMap.enabled&&L.length>0,shadowMapType:a.shadowMap.type,toneMapping:x.toneMapped?a.toneMapping:oi,physicallyCorrectLights:a.physicallyCorrectLights,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vi,flipSided:x.side===un,useDepthPacking:!!x.depthPacking,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:x.extensions&&x.extensions.derivatives,extensionFragDepth:x.extensions&&x.extensions.fragDepth,extensionDrawBuffers:x.extensions&&x.extensions.drawBuffers,extensionShaderTextureLOD:x.extensions&&x.extensions.shaderTextureLOD,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:x.customProgramCacheKey()}}function m(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)w.push(L),w.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(_(w,x),S(w,x),w.push(a.outputEncoding)),w.push(x.customProgramCacheKey),w.join()}function _(x,w){x.push(w.precision),x.push(w.outputEncoding),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.combine),x.push(w.vertexUvs),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function S(x,w){s.disableAll(),w.isWebGL2&&s.enable(0),w.supportsVertexTextures&&s.enable(1),w.instancing&&s.enable(2),w.instancingColor&&s.enable(3),w.map&&s.enable(4),w.matcap&&s.enable(5),w.envMap&&s.enable(6),w.lightMap&&s.enable(7),w.aoMap&&s.enable(8),w.emissiveMap&&s.enable(9),w.bumpMap&&s.enable(10),w.normalMap&&s.enable(11),w.objectSpaceNormalMap&&s.enable(12),w.tangentSpaceNormalMap&&s.enable(13),w.clearcoat&&s.enable(14),w.clearcoatMap&&s.enable(15),w.clearcoatRoughnessMap&&s.enable(16),w.clearcoatNormalMap&&s.enable(17),w.iridescence&&s.enable(18),w.iridescenceMap&&s.enable(19),w.iridescenceThicknessMap&&s.enable(20),w.displacementMap&&s.enable(21),w.specularMap&&s.enable(22),w.roughnessMap&&s.enable(23),w.metalnessMap&&s.enable(24),w.gradientMap&&s.enable(25),w.alphaMap&&s.enable(26),w.alphaTest&&s.enable(27),w.vertexColors&&s.enable(28),w.vertexAlphas&&s.enable(29),w.vertexUvs&&s.enable(30),w.vertexTangents&&s.enable(31),w.uvsVertexOnly&&s.enable(32),x.push(s.mask),s.disableAll(),w.fog&&s.enable(0),w.useFog&&s.enable(1),w.flatShading&&s.enable(2),w.logarithmicDepthBuffer&&s.enable(3),w.skinning&&s.enable(4),w.morphTargets&&s.enable(5),w.morphNormals&&s.enable(6),w.morphColors&&s.enable(7),w.premultipliedAlpha&&s.enable(8),w.shadowMapEnabled&&s.enable(9),w.physicallyCorrectLights&&s.enable(10),w.doubleSided&&s.enable(11),w.flipSided&&s.enable(12),w.useDepthPacking&&s.enable(13),w.dithering&&s.enable(14),w.specularIntensityMap&&s.enable(15),w.specularColorMap&&s.enable(16),w.transmission&&s.enable(17),w.transmissionMap&&s.enable(18),w.thicknessMap&&s.enable(19),w.sheen&&s.enable(20),w.sheenColorMap&&s.enable(21),w.sheenRoughnessMap&&s.enable(22),w.decodeVideoTexture&&s.enable(23),w.opaque&&s.enable(24),x.push(s.mask)}function y(x){const w=g[x.type];let L;if(w){const X=Zn[w];L=Kf.clone(X.uniforms)}else L=x.uniforms;return L}function M(x,w){let L;for(let X=0,k=c.length;X<k;X++){const F=c[X];if(F.cacheKey===w){L=F,++L.usedTimes;break}}return L===void 0&&(L=new ox(a,w,x,r),c.push(L)),L}function v(x){if(--x.usedTimes===0){const w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),x.destroy()}}function C(x){l.remove(x)}function E(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:C,programs:c,dispose:E}}function hx(){let a=new WeakMap;function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function t(r){a.delete(r)}function n(r,o,s){a.get(r)[o]=s}function i(){a=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function fx(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function lh(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function ch(){const a=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,h,p,g,f,m){let _=a[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:f,group:m},a[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=p,_.groupOrder=g,_.renderOrder=d.renderOrder,_.z=f,_.group=m),e++,_}function s(d,h,p,g,f,m){const _=o(d,h,p,g,f,m);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):t.push(_)}function l(d,h,p,g,f,m){const _=o(d,h,p,g,f,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function c(d,h){t.length>1&&t.sort(d||fx),n.length>1&&n.sort(h||lh),i.length>1&&i.sort(h||lh)}function u(){for(let d=e,h=a.length;d<h;d++){const p=a[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:s,unshift:l,finish:u,sort:c}}function dx(){let a=new WeakMap;function e(n,i){const r=a.get(n);let o;return r===void 0?(o=new ch,a.set(n,[o])):i>=r.length?(o=new ch,r.push(o)):o=r[i],o}function t(){a=new WeakMap}return{get:e,dispose:t}}function px(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new ft};break;case"SpotLight":t={position:new j,direction:new j,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new j,halfWidth:new j,halfHeight:new j};break}return a[e.id]=t,t}}}function mx(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let gx=0;function _x(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function xx(a,e){const t=new px,n=mx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)i.probe.push(new j);const r=new j,o=new Dt,s=new Dt;function l(u,d){let h=0,p=0,g=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let f=0,m=0,_=0,S=0,y=0,M=0,v=0,C=0,E=0,x=0;u.sort(_x);const w=d!==!0?Math.PI:1;for(let X=0,k=u.length;X<k;X++){const F=u[X],I=F.color,B=F.intensity,Z=F.distance,W=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=I.r*B*w,p+=I.g*B*w,g+=I.b*B*w;else if(F.isLightProbe)for(let G=0;G<9;G++)i.probe[G].addScaledVector(F.sh.coefficients[G],B);else if(F.isDirectionalLight){const G=t.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity*w),F.castShadow){const te=F.shadow,D=n.get(F);D.shadowBias=te.bias,D.shadowNormalBias=te.normalBias,D.shadowRadius=te.radius,D.shadowMapSize=te.mapSize,i.directionalShadow[f]=D,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=F.shadow.matrix,M++}i.directional[f]=G,f++}else if(F.isSpotLight){const G=t.get(F);G.position.setFromMatrixPosition(F.matrixWorld),G.color.copy(I).multiplyScalar(B*w),G.distance=Z,G.coneCos=Math.cos(F.angle),G.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),G.decay=F.decay,i.spot[_]=G;const te=F.shadow;if(F.map&&(i.spotLightMap[E]=F.map,E++,te.updateMatrices(F),F.castShadow&&x++),i.spotLightMatrix[_]=te.matrix,F.castShadow){const D=n.get(F);D.shadowBias=te.bias,D.shadowNormalBias=te.normalBias,D.shadowRadius=te.radius,D.shadowMapSize=te.mapSize,i.spotShadow[_]=D,i.spotShadowMap[_]=W,C++}_++}else if(F.isRectAreaLight){const G=t.get(F);G.color.copy(I).multiplyScalar(B),G.halfWidth.set(F.width*.5,0,0),G.halfHeight.set(0,F.height*.5,0),i.rectArea[S]=G,S++}else if(F.isPointLight){const G=t.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity*w),G.distance=F.distance,G.decay=F.decay,F.castShadow){const te=F.shadow,D=n.get(F);D.shadowBias=te.bias,D.shadowNormalBias=te.normalBias,D.shadowRadius=te.radius,D.shadowMapSize=te.mapSize,D.shadowCameraNear=te.camera.near,D.shadowCameraFar=te.camera.far,i.pointShadow[m]=D,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=F.shadow.matrix,v++}i.point[m]=G,m++}else if(F.isHemisphereLight){const G=t.get(F);G.skyColor.copy(F.color).multiplyScalar(B*w),G.groundColor.copy(F.groundColor).multiplyScalar(B*w),i.hemi[y]=G,y++}}S>0&&(e.isWebGL2||a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):a.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=g;const L=i.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==S||L.hemiLength!==y||L.numDirectionalShadows!==M||L.numPointShadows!==v||L.numSpotShadows!==C||L.numSpotMaps!==E)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=S,i.point.length=m,i.hemi.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=C+E-x,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=x,L.directionalLength=f,L.pointLength=m,L.spotLength=_,L.rectAreaLength=S,L.hemiLength=y,L.numDirectionalShadows=M,L.numPointShadows=v,L.numSpotShadows=C,L.numSpotMaps=E,i.version=gx++)}function c(u,d){let h=0,p=0,g=0,f=0,m=0;const _=d.matrixWorldInverse;for(let S=0,y=u.length;S<y;S++){const M=u[S];if(M.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(_),h++}else if(M.isSpotLight){const v=i.spot[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(_),g++}else if(M.isRectAreaLight){const v=i.rectArea[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(_),s.identity(),o.copy(M.matrixWorld),o.premultiply(_),s.extractRotation(o),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),f++}else if(M.isPointLight){const v=i.point[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(_),p++}else if(M.isHemisphereLight){const v=i.hemi[m];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(_),m++}}}return{setup:l,setupView:c,state:i}}function uh(a,e){const t=new xx(a,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(d){n.push(d)}function s(d){i.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:s}}function vx(a,e){let t=new WeakMap;function n(r,o=0){const s=t.get(r);let l;return s===void 0?(l=new uh(a,e),t.set(r,[l])):o>=s.length?(l=new uh(a,e),s.push(l)):l=s[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}class od extends ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ad extends ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new j,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`;function Sx(a,e,t){let n=new ru;const i=new ot,r=new ot,o=new Nt,s=new od({depthPacking:Wf}),l=new ad,c={},u=t.maxTextureSize,d={[wi]:un,[un]:wi,[vi]:vi},h=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:yx,fragmentShader:Mx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ci;g.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const f=new yi(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vc,this.render=function(M,v,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const E=a.getRenderTarget(),x=a.getActiveCubeFace(),w=a.getActiveMipmapLevel(),L=a.state;L.setBlending(Si),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);for(let X=0,k=M.length;X<k;X++){const F=M[X],I=F.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);const B=I.getFrameExtents();if(i.multiply(B),r.copy(I.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/B.x),i.x=r.x*B.x,I.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/B.y),i.y=r.y*B.y,I.mapSize.y=r.y)),I.map===null){const W=this.type!==ts?{minFilter:qt,magFilter:qt}:{};I.map=new Zi(i.x,i.y,W),I.map.texture.name=F.name+".shadowMap",I.camera.updateProjectionMatrix()}a.setRenderTarget(I.map),a.clear();const Z=I.getViewportCount();for(let W=0;W<Z;W++){const G=I.getViewport(W);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),L.viewport(o),I.updateMatrices(F,W),n=I.getFrustum(),y(v,C,I.camera,F,this.type)}I.isPointLightShadow!==!0&&this.type===ts&&_(I,C),I.needsUpdate=!1}m.needsUpdate=!1,a.setRenderTarget(E,x,w)};function _(M,v){const C=e.update(f);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Zi(i.x,i.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,a.setRenderTarget(M.mapPass),a.clear(),a.renderBufferDirect(v,null,C,h,f,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,a.setRenderTarget(M.map),a.clear(),a.renderBufferDirect(v,null,C,p,f,null)}function S(M,v,C,E,x,w){let L=null;const X=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(X!==void 0)L=X;else if(L=C.isPointLight===!0?l:s,a.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0){const k=L.uuid,F=v.uuid;let I=c[k];I===void 0&&(I={},c[k]=I);let B=I[F];B===void 0&&(B=L.clone(),I[F]=B),L=B}return L.visible=v.visible,L.wireframe=v.wireframe,w===ts?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:d[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,C.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(L.referencePosition.setFromMatrixPosition(C.matrixWorld),L.nearDistance=E,L.farDistance=x),L}function y(M,v,C,E,x){if(M.visible===!1)return;if(M.layers.test(v.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===ts)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const X=e.update(M),k=M.material;if(Array.isArray(k)){const F=X.groups;for(let I=0,B=F.length;I<B;I++){const Z=F[I],W=k[Z.materialIndex];if(W&&W.visible){const G=S(M,W,E,C.near,C.far,x);a.renderBufferDirect(C,null,X,G,M,Z)}}}else if(k.visible){const F=S(M,k,E,C.near,C.far,x);a.renderBufferDirect(C,null,X,F,M,null)}}const L=M.children;for(let X=0,k=L.length;X<k;X++)y(L[X],v,C,E,x)}}function bx(a,e,t){const n=t.isWebGL2;function i(){let R=!1;const K=new Nt;let re=null;const de=new Nt(0,0,0,0);return{setMask:function(we){re!==we&&!R&&(a.colorMask(we,we,we,we),re=we)},setLocked:function(we){R=we},setClear:function(we,je,ut,at,_n){_n===!0&&(we*=at,je*=at,ut*=at),K.set(we,je,ut,at),de.equals(K)===!1&&(a.clearColor(we,je,ut,at),de.copy(K))},reset:function(){R=!1,re=null,de.set(-1,0,0,0)}}}function r(){let R=!1,K=null,re=null,de=null;return{setTest:function(we){we?Ce(2929):Me(2929)},setMask:function(we){K!==we&&!R&&(a.depthMask(we),K=we)},setFunc:function(we){if(re!==we){switch(we){case ff:a.depthFunc(512);break;case df:a.depthFunc(519);break;case pf:a.depthFunc(513);break;case _a:a.depthFunc(515);break;case mf:a.depthFunc(514);break;case gf:a.depthFunc(518);break;case _f:a.depthFunc(516);break;case xf:a.depthFunc(517);break;default:a.depthFunc(515)}re=we}},setLocked:function(we){R=we},setClear:function(we){de!==we&&(a.clearDepth(we),de=we)},reset:function(){R=!1,K=null,re=null,de=null}}}function o(){let R=!1,K=null,re=null,de=null,we=null,je=null,ut=null,at=null,_n=null;return{setTest:function(Te){R||(Te?Ce(2960):Me(2960))},setMask:function(Te){K!==Te&&!R&&(a.stencilMask(Te),K=Te)},setFunc:function(Te,Ie,He){(re!==Te||de!==Ie||we!==He)&&(a.stencilFunc(Te,Ie,He),re=Te,de=Ie,we=He)},setOp:function(Te,Ie,He){(je!==Te||ut!==Ie||at!==He)&&(a.stencilOp(Te,Ie,He),je=Te,ut=Ie,at=He)},setLocked:function(Te){R=Te},setClear:function(Te){_n!==Te&&(a.clearStencil(Te),_n=Te)},reset:function(){R=!1,K=null,re=null,de=null,we=null,je=null,ut=null,at=null,_n=null}}}const s=new i,l=new r,c=new o,u=new WeakMap,d=new WeakMap;let h={},p={},g=new WeakMap,f=[],m=null,_=!1,S=null,y=null,M=null,v=null,C=null,E=null,x=null,w=!1,L=null,X=null,k=null,F=null,I=null;const B=a.getParameter(35661);let Z=!1,W=0;const G=a.getParameter(7938);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),Z=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Z=W>=2);let te=null,D={};const ce=a.getParameter(3088),U=a.getParameter(2978),Q=new Nt().fromArray(ce),ie=new Nt().fromArray(U);function le(R,K,re){const de=new Uint8Array(4),we=a.createTexture();a.bindTexture(R,we),a.texParameteri(R,10241,9728),a.texParameteri(R,10240,9728);for(let je=0;je<re;je++)a.texImage2D(K+je,0,6408,1,1,0,6408,5121,de);return we}const V={};V[3553]=le(3553,3553,1),V[34067]=le(34067,34069,6),s.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ce(2929),l.setFunc(_a),ye(!1),z(Fl),Ce(2884),ee(Si);function Ce(R){h[R]!==!0&&(a.enable(R),h[R]=!0)}function Me(R){h[R]!==!1&&(a.disable(R),h[R]=!1)}function ve(R,K){return p[R]!==K?(a.bindFramebuffer(R,K),p[R]=K,n&&(R===36009&&(p[36160]=K),R===36160&&(p[36009]=K)),!0):!1}function _e(R,K){let re=f,de=!1;if(R)if(re=g.get(K),re===void 0&&(re=[],g.set(K,re)),R.isWebGLMultipleRenderTargets){const we=R.texture;if(re.length!==we.length||re[0]!==36064){for(let je=0,ut=we.length;je<ut;je++)re[je]=36064+je;re.length=we.length,de=!0}}else re[0]!==36064&&(re[0]=36064,de=!0);else re[0]!==1029&&(re[0]=1029,de=!0);de&&(t.isWebGL2?a.drawBuffers(re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(re))}function We(R){return m!==R?(a.useProgram(R),m=R,!0):!1}const Fe={[fr]:32774,[ef]:32778,[tf]:32779};if(n)Fe[Ul]=32775,Fe[kl]=32776;else{const R=e.get("EXT_blend_minmax");R!==null&&(Fe[Ul]=R.MIN_EXT,Fe[kl]=R.MAX_EXT)}const P={[nf]:0,[rf]:1,[sf]:768,[Wc]:770,[hf]:776,[cf]:774,[af]:772,[of]:769,[Hc]:771,[uf]:775,[lf]:773};function ee(R,K,re,de,we,je,ut,at){if(R===Si){_===!0&&(Me(3042),_=!1);return}if(_===!1&&(Ce(3042),_=!0),R!==Qh){if(R!==S||at!==w){if((y!==fr||C!==fr)&&(a.blendEquation(32774),y=fr,C=fr),at)switch(R){case gr:a.blendFuncSeparate(1,771,1,771);break;case Ol:a.blendFunc(1,1);break;case zl:a.blendFuncSeparate(0,769,0,1);break;case Nl:a.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case gr:a.blendFuncSeparate(770,771,1,771);break;case Ol:a.blendFunc(770,1);break;case zl:a.blendFuncSeparate(0,769,0,1);break;case Nl:a.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}M=null,v=null,E=null,x=null,S=R,w=at}return}we=we||K,je=je||re,ut=ut||de,(K!==y||we!==C)&&(a.blendEquationSeparate(Fe[K],Fe[we]),y=K,C=we),(re!==M||de!==v||je!==E||ut!==x)&&(a.blendFuncSeparate(P[re],P[de],P[je],P[ut]),M=re,v=de,E=je,x=ut),S=R,w=!1}function ue(R,K){R.side===vi?Me(2884):Ce(2884);let re=R.side===un;K&&(re=!re),ye(re),R.blending===gr&&R.transparent===!1?ee(Si):ee(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.premultipliedAlpha),l.setFunc(R.depthFunc),l.setTest(R.depthTest),l.setMask(R.depthWrite),s.setMask(R.colorWrite);const de=R.stencilWrite;c.setTest(de),de&&(c.setMask(R.stencilWriteMask),c.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),c.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Pe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Ce(32926):Me(32926)}function ye(R){L!==R&&(R?a.frontFace(2304):a.frontFace(2305),L=R)}function z(R){R!==Zh?(Ce(2884),R!==X&&(R===Fl?a.cullFace(1029):R===Kh?a.cullFace(1028):a.cullFace(1032))):Me(2884),X=R}function xe(R){R!==k&&(Z&&a.lineWidth(R),k=R)}function Pe(R,K,re){R?(Ce(32823),(F!==K||I!==re)&&(a.polygonOffset(K,re),F=K,I=re)):Me(32823)}function qe(R){R?Ce(3089):Me(3089)}function Re(R){R===void 0&&(R=33984+B-1),te!==R&&(a.activeTexture(R),te=R)}function A(R,K,re){re===void 0&&(te===null?re=33984+B-1:re=te);let de=D[re];de===void 0&&(de={type:void 0,texture:void 0},D[re]=de),(de.type!==R||de.texture!==K)&&(te!==re&&(a.activeTexture(re),te=re),a.bindTexture(R,K||V[R]),de.type=R,de.texture=K)}function b(){const R=D[te];R!==void 0&&R.type!==void 0&&(a.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function H(){try{a.compressedTexImage2D.apply(a,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{a.compressedTexImage3D.apply(a,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function se(){try{a.texSubImage2D.apply(a,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ne(){try{a.texSubImage3D.apply(a,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function oe(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ae(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function $(){try{a.texStorage2D.apply(a,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function fe(){try{a.texStorage3D.apply(a,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function he(){try{a.texImage2D.apply(a,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ee(){try{a.texImage3D.apply(a,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function De(R){Q.equals(R)===!1&&(a.scissor(R.x,R.y,R.z,R.w),Q.copy(R))}function Se(R){ie.equals(R)===!1&&(a.viewport(R.x,R.y,R.z,R.w),ie.copy(R))}function ke(R,K){let re=d.get(K);re===void 0&&(re=new WeakMap,d.set(K,re));let de=re.get(R);de===void 0&&(de=a.getUniformBlockIndex(K,R.name),re.set(R,de))}function et(R,K){const de=d.get(K).get(R);u.get(K)!==de&&(a.uniformBlockBinding(K,de,R.__bindingPointIndex),u.set(K,de))}function rt(){a.disable(3042),a.disable(2884),a.disable(2929),a.disable(32823),a.disable(3089),a.disable(2960),a.disable(32926),a.blendEquation(32774),a.blendFunc(1,0),a.blendFuncSeparate(1,0,1,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(513),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(519,0,4294967295),a.stencilOp(7680,7680,7680),a.clearStencil(0),a.cullFace(1029),a.frontFace(2305),a.polygonOffset(0,0),a.activeTexture(33984),a.bindFramebuffer(36160,null),n===!0&&(a.bindFramebuffer(36009,null),a.bindFramebuffer(36008,null)),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},te=null,D={},p={},g=new WeakMap,f=[],m=null,_=!1,S=null,y=null,M=null,v=null,C=null,E=null,x=null,w=!1,L=null,X=null,k=null,F=null,I=null,Q.set(0,0,a.canvas.width,a.canvas.height),ie.set(0,0,a.canvas.width,a.canvas.height),s.reset(),l.reset(),c.reset()}return{buffers:{color:s,depth:l,stencil:c},enable:Ce,disable:Me,bindFramebuffer:ve,drawBuffers:_e,useProgram:We,setBlending:ee,setMaterial:ue,setFlipSided:ye,setCullFace:z,setLineWidth:xe,setPolygonOffset:Pe,setScissorTest:qe,activeTexture:Re,bindTexture:A,unbindTexture:b,compressedTexImage2D:H,compressedTexImage3D:J,texImage2D:he,texImage3D:Ee,updateUBOMapping:ke,uniformBlockBinding:et,texStorage2D:$,texStorage3D:fe,texSubImage2D:se,texSubImage3D:ne,compressedTexSubImage2D:oe,compressedTexSubImage3D:ae,scissor:De,viewport:Se,reset:rt}}function wx(a,e,t,n,i,r,o){const s=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,u=i.maxTextureSize,d=i.maxSamples,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let f;const m=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(A,b){return _?new OffscreenCanvas(A,b):ba("canvas")}function y(A,b,H,J){let se=1;if((A.width>J||A.height>J)&&(se=J/Math.max(A.width,A.height)),se<1||b===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const ne=b?fc:Math.floor,oe=ne(se*A.width),ae=ne(se*A.height);f===void 0&&(f=S(oe,ae));const $=H?S(oe,ae):f;return $.width=oe,$.height=ae,$.getContext("2d").drawImage(A,0,0,oe,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+oe+"x"+ae+")."),$}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function M(A){return Iu(A.width)&&Iu(A.height)}function v(A){return s?!1:A.wrapS!==kn||A.wrapT!==kn||A.minFilter!==qt&&A.minFilter!==En}function C(A,b){return A.generateMipmaps&&b&&A.minFilter!==qt&&A.minFilter!==En}function E(A){a.generateMipmap(A)}function x(A,b,H,J,se=!1){if(s===!1)return b;if(A!==null){if(a[A]!==void 0)return a[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ne=b;return b===6403&&(H===5126&&(ne=33326),H===5131&&(ne=33325),H===5121&&(ne=33321)),b===33319&&(H===5126&&(ne=33328),H===5131&&(ne=33327),H===5121&&(ne=33323)),b===6408&&(H===5126&&(ne=34836),H===5131&&(ne=34842),H===5121&&(ne=J===lt&&se===!1?35907:32856),H===32819&&(ne=32854),H===32820&&(ne=32855)),(ne===33325||ne===33326||ne===33327||ne===33328||ne===34842||ne===34836)&&e.get("EXT_color_buffer_float"),ne}function w(A,b,H){return C(A,H)===!0||A.isFramebufferTexture&&A.minFilter!==qt&&A.minFilter!==En?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function L(A){return A===qt||A===Bl||A===Qo?9728:9729}function X(A){const b=A.target;b.removeEventListener("dispose",X),F(b),b.isVideoTexture&&g.delete(b)}function k(A){const b=A.target;b.removeEventListener("dispose",k),B(b)}function F(A){const b=n.get(A);if(b.__webglInit===void 0)return;const H=A.source,J=m.get(H);if(J){const se=J[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&I(A),Object.keys(J).length===0&&m.delete(H)}n.remove(A)}function I(A){const b=n.get(A);a.deleteTexture(b.__webglTexture);const H=A.source,J=m.get(H);delete J[b.__cacheKey],o.memory.textures--}function B(A){const b=A.texture,H=n.get(A),J=n.get(b);if(J.__webglTexture!==void 0&&(a.deleteTexture(J.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++)a.deleteFramebuffer(H.__webglFramebuffer[se]),H.__webglDepthbuffer&&a.deleteRenderbuffer(H.__webglDepthbuffer[se]);else{if(a.deleteFramebuffer(H.__webglFramebuffer),H.__webglDepthbuffer&&a.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&a.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let se=0;se<H.__webglColorRenderbuffer.length;se++)H.__webglColorRenderbuffer[se]&&a.deleteRenderbuffer(H.__webglColorRenderbuffer[se]);H.__webglDepthRenderbuffer&&a.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let se=0,ne=b.length;se<ne;se++){const oe=n.get(b[se]);oe.__webglTexture&&(a.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(b[se])}n.remove(b),n.remove(A)}let Z=0;function W(){Z=0}function G(){const A=Z;return A>=l&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+l),Z+=1,A}function te(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.encoding),b.join()}function D(A,b){const H=n.get(A);if(A.isVideoTexture&&qe(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(H,A,b);return}}t.bindTexture(3553,H.__webglTexture,33984+b)}function ce(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Me(H,A,b);return}t.bindTexture(35866,H.__webglTexture,33984+b)}function U(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Me(H,A,b);return}t.bindTexture(32879,H.__webglTexture,33984+b)}function Q(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){ve(H,A,b);return}t.bindTexture(34067,H.__webglTexture,33984+b)}const ie={[ya]:10497,[kn]:33071,[Ma]:33648},le={[qt]:9728,[Bl]:9984,[Qo]:9986,[En]:9729,[Ef]:9985,[fs]:9987};function V(A,b,H){if(H?(a.texParameteri(A,10242,ie[b.wrapS]),a.texParameteri(A,10243,ie[b.wrapT]),(A===32879||A===35866)&&a.texParameteri(A,32882,ie[b.wrapR]),a.texParameteri(A,10240,le[b.magFilter]),a.texParameteri(A,10241,le[b.minFilter])):(a.texParameteri(A,10242,33071),a.texParameteri(A,10243,33071),(A===32879||A===35866)&&a.texParameteri(A,32882,33071),(b.wrapS!==kn||b.wrapT!==kn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),a.texParameteri(A,10240,L(b.magFilter)),a.texParameteri(A,10241,L(b.minFilter)),b.minFilter!==qt&&b.minFilter!==En&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const J=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===qt||b.minFilter!==Qo&&b.minFilter!==fs||b.type===Ni&&e.has("OES_texture_float_linear")===!1||s===!1&&b.type===ds&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(a.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function Ce(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",X));const J=b.source;let se=m.get(J);se===void 0&&(se={},m.set(J,se));const ne=te(b);if(ne!==A.__cacheKey){se[ne]===void 0&&(se[ne]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,H=!0),se[ne].usedTimes++;const oe=se[A.__cacheKey];oe!==void 0&&(se[A.__cacheKey].usedTimes--,oe.usedTimes===0&&I(b)),A.__cacheKey=ne,A.__webglTexture=se[ne].texture}return H}function Me(A,b,H){let J=3553;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=35866),b.isData3DTexture&&(J=32879);const se=Ce(A,b),ne=b.source;t.bindTexture(J,A.__webglTexture,33984+H);const oe=n.get(ne);if(ne.version!==oe.__version||se===!0){t.activeTexture(33984+H),a.pixelStorei(37440,b.flipY),a.pixelStorei(37441,b.premultiplyAlpha),a.pixelStorei(3317,b.unpackAlignment),a.pixelStorei(37443,0);const ae=v(b)&&M(b.image)===!1;let $=y(b.image,ae,!1,u);$=Re(b,$);const fe=M($)||s,he=r.convert(b.format,b.encoding);let Ee=r.convert(b.type),De=x(b.internalFormat,he,Ee,b.encoding,b.isVideoTexture);V(J,b,fe);let Se;const ke=b.mipmaps,et=s&&b.isVideoTexture!==!0,rt=oe.__version===void 0||se===!0,R=w(b,$,fe);if(b.isDepthTexture)De=6402,s?b.type===Ni?De=36012:b.type===zi?De=33190:b.type===_r?De=35056:De=33189:b.type===Ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Wi&&De===6402&&b.type!==Yc&&b.type!==zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=zi,Ee=r.convert(b.type)),b.format===Ar&&De===6402&&(De=34041,b.type!==_r&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=_r,Ee=r.convert(b.type))),rt&&(et?t.texStorage2D(3553,1,De,$.width,$.height):t.texImage2D(3553,0,De,$.width,$.height,0,he,Ee,null));else if(b.isDataTexture)if(ke.length>0&&fe){et&&rt&&t.texStorage2D(3553,R,De,ke[0].width,ke[0].height);for(let K=0,re=ke.length;K<re;K++)Se=ke[K],et?t.texSubImage2D(3553,K,0,0,Se.width,Se.height,he,Ee,Se.data):t.texImage2D(3553,K,De,Se.width,Se.height,0,he,Ee,Se.data);b.generateMipmaps=!1}else et?(rt&&t.texStorage2D(3553,R,De,$.width,$.height),t.texSubImage2D(3553,0,0,0,$.width,$.height,he,Ee,$.data)):t.texImage2D(3553,0,De,$.width,$.height,0,he,Ee,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){et&&rt&&t.texStorage3D(35866,R,De,ke[0].width,ke[0].height,$.depth);for(let K=0,re=ke.length;K<re;K++)Se=ke[K],b.format!==Bn?he!==null?et?t.compressedTexSubImage3D(35866,K,0,0,0,Se.width,Se.height,$.depth,he,Se.data,0,0):t.compressedTexImage3D(35866,K,De,Se.width,Se.height,$.depth,0,Se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage3D(35866,K,0,0,0,Se.width,Se.height,$.depth,he,Ee,Se.data):t.texImage3D(35866,K,De,Se.width,Se.height,$.depth,0,he,Ee,Se.data)}else{et&&rt&&t.texStorage2D(3553,R,De,ke[0].width,ke[0].height);for(let K=0,re=ke.length;K<re;K++)Se=ke[K],b.format!==Bn?he!==null?et?t.compressedTexSubImage2D(3553,K,0,0,Se.width,Se.height,he,Se.data):t.compressedTexImage2D(3553,K,De,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage2D(3553,K,0,0,Se.width,Se.height,he,Ee,Se.data):t.texImage2D(3553,K,De,Se.width,Se.height,0,he,Ee,Se.data)}else if(b.isDataArrayTexture)et?(rt&&t.texStorage3D(35866,R,De,$.width,$.height,$.depth),t.texSubImage3D(35866,0,0,0,0,$.width,$.height,$.depth,he,Ee,$.data)):t.texImage3D(35866,0,De,$.width,$.height,$.depth,0,he,Ee,$.data);else if(b.isData3DTexture)et?(rt&&t.texStorage3D(32879,R,De,$.width,$.height,$.depth),t.texSubImage3D(32879,0,0,0,0,$.width,$.height,$.depth,he,Ee,$.data)):t.texImage3D(32879,0,De,$.width,$.height,$.depth,0,he,Ee,$.data);else if(b.isFramebufferTexture){if(rt)if(et)t.texStorage2D(3553,R,De,$.width,$.height);else{let K=$.width,re=$.height;for(let de=0;de<R;de++)t.texImage2D(3553,de,De,K,re,0,he,Ee,null),K>>=1,re>>=1}}else if(ke.length>0&&fe){et&&rt&&t.texStorage2D(3553,R,De,ke[0].width,ke[0].height);for(let K=0,re=ke.length;K<re;K++)Se=ke[K],et?t.texSubImage2D(3553,K,0,0,he,Ee,Se):t.texImage2D(3553,K,De,he,Ee,Se);b.generateMipmaps=!1}else et?(rt&&t.texStorage2D(3553,R,De,$.width,$.height),t.texSubImage2D(3553,0,0,0,he,Ee,$)):t.texImage2D(3553,0,De,he,Ee,$);C(b,fe)&&E(J),oe.__version=ne.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ve(A,b,H){if(b.image.length!==6)return;const J=Ce(A,b),se=b.source;t.bindTexture(34067,A.__webglTexture,33984+H);const ne=n.get(se);if(se.version!==ne.__version||J===!0){t.activeTexture(33984+H),a.pixelStorei(37440,b.flipY),a.pixelStorei(37441,b.premultiplyAlpha),a.pixelStorei(3317,b.unpackAlignment),a.pixelStorei(37443,0);const oe=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,$=[];for(let K=0;K<6;K++)!oe&&!ae?$[K]=y(b.image[K],!1,!0,c):$[K]=ae?b.image[K].image:b.image[K],$[K]=Re(b,$[K]);const fe=$[0],he=M(fe)||s,Ee=r.convert(b.format,b.encoding),De=r.convert(b.type),Se=x(b.internalFormat,Ee,De,b.encoding),ke=s&&b.isVideoTexture!==!0,et=ne.__version===void 0||J===!0;let rt=w(b,fe,he);V(34067,b,he);let R;if(oe){ke&&et&&t.texStorage2D(34067,rt,Se,fe.width,fe.height);for(let K=0;K<6;K++){R=$[K].mipmaps;for(let re=0;re<R.length;re++){const de=R[re];b.format!==Bn?Ee!==null?ke?t.compressedTexSubImage2D(34069+K,re,0,0,de.width,de.height,Ee,de.data):t.compressedTexImage2D(34069+K,re,Se,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?t.texSubImage2D(34069+K,re,0,0,de.width,de.height,Ee,De,de.data):t.texImage2D(34069+K,re,Se,de.width,de.height,0,Ee,De,de.data)}}}else{R=b.mipmaps,ke&&et&&(R.length>0&&rt++,t.texStorage2D(34067,rt,Se,$[0].width,$[0].height));for(let K=0;K<6;K++)if(ae){ke?t.texSubImage2D(34069+K,0,0,0,$[K].width,$[K].height,Ee,De,$[K].data):t.texImage2D(34069+K,0,Se,$[K].width,$[K].height,0,Ee,De,$[K].data);for(let re=0;re<R.length;re++){const we=R[re].image[K].image;ke?t.texSubImage2D(34069+K,re+1,0,0,we.width,we.height,Ee,De,we.data):t.texImage2D(34069+K,re+1,Se,we.width,we.height,0,Ee,De,we.data)}}else{ke?t.texSubImage2D(34069+K,0,0,0,Ee,De,$[K]):t.texImage2D(34069+K,0,Se,Ee,De,$[K]);for(let re=0;re<R.length;re++){const de=R[re];ke?t.texSubImage2D(34069+K,re+1,0,0,Ee,De,de.image[K]):t.texImage2D(34069+K,re+1,Se,Ee,De,de.image[K])}}}C(b,he)&&E(34067),ne.__version=se.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function _e(A,b,H,J,se){const ne=r.convert(H.format,H.encoding),oe=r.convert(H.type),ae=x(H.internalFormat,ne,oe,H.encoding);n.get(b).__hasExternalTextures||(se===32879||se===35866?t.texImage3D(se,0,ae,b.width,b.height,b.depth,0,ne,oe,null):t.texImage2D(se,0,ae,b.width,b.height,0,ne,oe,null)),t.bindFramebuffer(36160,A),Pe(b)?h.framebufferTexture2DMultisampleEXT(36160,J,se,n.get(H).__webglTexture,0,xe(b)):(se===3553||se>=34069&&se<=34074)&&a.framebufferTexture2D(36160,J,se,n.get(H).__webglTexture,0),t.bindFramebuffer(36160,null)}function We(A,b,H){if(a.bindRenderbuffer(36161,A),b.depthBuffer&&!b.stencilBuffer){let J=33189;if(H||Pe(b)){const se=b.depthTexture;se&&se.isDepthTexture&&(se.type===Ni?J=36012:se.type===zi&&(J=33190));const ne=xe(b);Pe(b)?h.renderbufferStorageMultisampleEXT(36161,ne,J,b.width,b.height):a.renderbufferStorageMultisample(36161,ne,J,b.width,b.height)}else a.renderbufferStorage(36161,J,b.width,b.height);a.framebufferRenderbuffer(36160,36096,36161,A)}else if(b.depthBuffer&&b.stencilBuffer){const J=xe(b);H&&Pe(b)===!1?a.renderbufferStorageMultisample(36161,J,35056,b.width,b.height):Pe(b)?h.renderbufferStorageMultisampleEXT(36161,J,35056,b.width,b.height):a.renderbufferStorage(36161,34041,b.width,b.height),a.framebufferRenderbuffer(36160,33306,36161,A)}else{const J=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let se=0;se<J.length;se++){const ne=J[se],oe=r.convert(ne.format,ne.encoding),ae=r.convert(ne.type),$=x(ne.internalFormat,oe,ae,ne.encoding),fe=xe(b);H&&Pe(b)===!1?a.renderbufferStorageMultisample(36161,fe,$,b.width,b.height):Pe(b)?h.renderbufferStorageMultisampleEXT(36161,fe,$,b.width,b.height):a.renderbufferStorage(36161,$,b.width,b.height)}}a.bindRenderbuffer(36161,null)}function Fe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),D(b.depthTexture,0);const J=n.get(b.depthTexture).__webglTexture,se=xe(b);if(b.depthTexture.format===Wi)Pe(b)?h.framebufferTexture2DMultisampleEXT(36160,36096,3553,J,0,se):a.framebufferTexture2D(36160,36096,3553,J,0);else if(b.depthTexture.format===Ar)Pe(b)?h.framebufferTexture2DMultisampleEXT(36160,33306,3553,J,0,se):a.framebufferTexture2D(36160,33306,3553,J,0);else throw new Error("Unknown depthTexture format")}function P(A){const b=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Fe(b.__webglFramebuffer,A)}else if(H){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(36160,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]=a.createRenderbuffer(),We(b.__webglDepthbuffer[J],A,!1)}else t.bindFramebuffer(36160,b.__webglFramebuffer),b.__webglDepthbuffer=a.createRenderbuffer(),We(b.__webglDepthbuffer,A,!1);t.bindFramebuffer(36160,null)}function ee(A,b,H){const J=n.get(A);b!==void 0&&_e(J.__webglFramebuffer,A,A.texture,36064,3553),H!==void 0&&P(A)}function ue(A){const b=A.texture,H=n.get(A),J=n.get(b);A.addEventListener("dispose",k),A.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=a.createTexture()),J.__version=b.version,o.memory.textures++);const se=A.isWebGLCubeRenderTarget===!0,ne=A.isWebGLMultipleRenderTargets===!0,oe=M(A)||s;if(se){H.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)H.__webglFramebuffer[ae]=a.createFramebuffer()}else{if(H.__webglFramebuffer=a.createFramebuffer(),ne)if(i.drawBuffers){const ae=A.texture;for(let $=0,fe=ae.length;$<fe;$++){const he=n.get(ae[$]);he.__webglTexture===void 0&&(he.__webglTexture=a.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(s&&A.samples>0&&Pe(A)===!1){const ae=ne?b:[b];H.__webglMultisampledFramebuffer=a.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,H.__webglMultisampledFramebuffer);for(let $=0;$<ae.length;$++){const fe=ae[$];H.__webglColorRenderbuffer[$]=a.createRenderbuffer(),a.bindRenderbuffer(36161,H.__webglColorRenderbuffer[$]);const he=r.convert(fe.format,fe.encoding),Ee=r.convert(fe.type),De=x(fe.internalFormat,he,Ee,fe.encoding,A.isXRRenderTarget===!0),Se=xe(A);a.renderbufferStorageMultisample(36161,Se,De,A.width,A.height),a.framebufferRenderbuffer(36160,36064+$,36161,H.__webglColorRenderbuffer[$])}a.bindRenderbuffer(36161,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=a.createRenderbuffer(),We(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(36160,null)}}if(se){t.bindTexture(34067,J.__webglTexture),V(34067,b,oe);for(let ae=0;ae<6;ae++)_e(H.__webglFramebuffer[ae],A,b,36064,34069+ae);C(b,oe)&&E(34067),t.unbindTexture()}else if(ne){const ae=A.texture;for(let $=0,fe=ae.length;$<fe;$++){const he=ae[$],Ee=n.get(he);t.bindTexture(3553,Ee.__webglTexture),V(3553,he,oe),_e(H.__webglFramebuffer,A,he,36064+$,3553),C(he,oe)&&E(3553)}t.unbindTexture()}else{let ae=3553;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(s?ae=A.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ae,J.__webglTexture),V(ae,b,oe),_e(H.__webglFramebuffer,A,b,36064,ae),C(b,oe)&&E(ae),t.unbindTexture()}A.depthBuffer&&P(A)}function ye(A){const b=M(A)||s,H=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let J=0,se=H.length;J<se;J++){const ne=H[J];if(C(ne,b)){const oe=A.isWebGLCubeRenderTarget?34067:3553,ae=n.get(ne).__webglTexture;t.bindTexture(oe,ae),E(oe),t.unbindTexture()}}}function z(A){if(s&&A.samples>0&&Pe(A)===!1){const b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],H=A.width,J=A.height;let se=16384;const ne=[],oe=A.stencilBuffer?33306:36096,ae=n.get(A),$=A.isWebGLMultipleRenderTargets===!0;if($)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(36160,ae.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(36160,36064+fe,36161,null),t.bindFramebuffer(36160,ae.__webglFramebuffer),a.framebufferTexture2D(36009,36064+fe,3553,null,0);t.bindFramebuffer(36008,ae.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,ae.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){ne.push(36064+fe),A.depthBuffer&&ne.push(oe);const he=ae.__ignoreDepthValues!==void 0?ae.__ignoreDepthValues:!1;if(he===!1&&(A.depthBuffer&&(se|=256),A.stencilBuffer&&(se|=1024)),$&&a.framebufferRenderbuffer(36008,36064,36161,ae.__webglColorRenderbuffer[fe]),he===!0&&(a.invalidateFramebuffer(36008,[oe]),a.invalidateFramebuffer(36009,[oe])),$){const Ee=n.get(b[fe]).__webglTexture;a.framebufferTexture2D(36009,36064,3553,Ee,0)}a.blitFramebuffer(0,0,H,J,0,0,H,J,se,9728),p&&a.invalidateFramebuffer(36008,ne)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),$)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(36160,ae.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(36160,36064+fe,36161,ae.__webglColorRenderbuffer[fe]);const he=n.get(b[fe]).__webglTexture;t.bindFramebuffer(36160,ae.__webglFramebuffer),a.framebufferTexture2D(36009,36064+fe,3553,he,0)}t.bindFramebuffer(36009,ae.__webglMultisampledFramebuffer)}}function xe(A){return Math.min(d,A.samples)}function Pe(A){const b=n.get(A);return s&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function qe(A){const b=o.render.frame;g.get(A)!==b&&(g.set(A,b),A.update())}function Re(A,b){const H=A.encoding,J=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Sa||H!==ji&&(H===lt?s===!1?e.has("EXT_sRGB")===!0&&J===Bn?(A.format=Sa,A.minFilter=En,A.generateMipmaps=!1):b=$c.sRGBToLinear(b):(J!==Bn||se!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",H)),b}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.setTexture2D=D,this.setTexture2DArray=ce,this.setTexture3D=U,this.setTextureCube=Q,this.rebindTextures=ee,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=P,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Pe}function ld(a,e,t){const n=t.isWebGL2;function i(r,o=null){let s;if(r===$i)return 5121;if(r===Df)return 32819;if(r===Lf)return 32820;if(r===Cf)return 5120;if(r===Af)return 5122;if(r===Yc)return 5123;if(r===Pf)return 5124;if(r===zi)return 5125;if(r===Ni)return 5126;if(r===ds)return n?5131:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===Rf)return 6406;if(r===Bn)return 6408;if(r===If)return 6409;if(r===Ff)return 6410;if(r===Wi)return 6402;if(r===Ar)return 34041;if(r===Sa)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===Of)return 6403;if(r===zf)return 36244;if(r===Nf)return 33319;if(r===Uf)return 33320;if(r===kf)return 36249;if(r===ea||r===ta||r===na||r===ia)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Gl||r===Vl||r===Wl||r===Hl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===Gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Vl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Wl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Hl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Bf)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Xl||r===ql)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(r===Xl)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===ql)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Yl||r===$l||r===jl||r===Zl||r===Kl||r===Jl||r===Ql||r===ec||r===tc||r===nc||r===ic||r===rc||r===sc||r===oc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(r===Yl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$l)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===jl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Zl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Kl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ql)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ec)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===tc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===nc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ic)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===rc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===sc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===oc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ra)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(r===ra)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(r===Gf||r===ac||r===lc||r===cc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(r===ra)return s.COMPRESSED_RED_RGTC1_EXT;if(r===ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===lc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_r?n?34042:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):a[r]!==void 0?a[r]:null}return{convert:i}}class cd extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Us extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tx={type:"move"};class _l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const f of e.hand.values()){const m=t.getJointPose(f,n),_=this._getHandJoint(c,f);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.jointRadius=m.radius),_.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Tx)))}return s!==null&&(s.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Us;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ud extends hn{constructor(e,t,n,i,r,o,s,l,c,u){if(u=u!==void 0?u:Wi,u!==Wi&&u!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Wi&&(n=zi),n===void 0&&u===Ar&&(n=_r),super(null,i,r,o,s,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:qt,this.minFilter=l!==void 0?l:qt,this.flipY=!1,this.generateMipmaps=!1}}class Ex extends Fr{constructor(e,t){super();const n=this;let i=null,r=1,o=null,s="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null;const f=t.getContextAttributes();let m=null,_=null;const S=[],y=[],M=new Set,v=new Map,C=new zn;C.layers.enable(1),C.viewport=new Nt;const E=new zn;E.layers.enable(2),E.viewport=new Nt;const x=[C,E],w=new cd;w.layers.enable(1),w.layers.enable(2);let L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Q=S[U];return Q===void 0&&(Q=new _l,S[U]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(U){let Q=S[U];return Q===void 0&&(Q=new _l,S[U]=Q),Q.getGripSpace()},this.getHand=function(U){let Q=S[U];return Q===void 0&&(Q=new _l,S[U]=Q),Q.getHandSpace()};function k(U){const Q=y.indexOf(U.inputSource);if(Q===-1)return;const ie=S[Q];ie!==void 0&&ie.dispatchEvent({type:U.type,data:U.inputSource})}function F(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",I);for(let U=0;U<S.length;U++){const Q=y[U];Q!==null&&(y[U]=null,S[U].disconnect(Q))}L=null,X=null,e.setRenderTarget(m),p=null,h=null,d=null,i=null,_=null,ce.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){s=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",F),i.addEventListener("inputsourceschange",I),f.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const Q={antialias:i.renderState.layers===void 0?f.antialias:!0,alpha:f.alpha,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:p}),_=new Zi(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:$i,encoding:e.outputEncoding,stencilBuffer:f.stencil})}else{let Q=null,ie=null,le=null;f.depth&&(le=f.stencil?35056:33190,Q=f.stencil?Ar:Wi,ie=f.stencil?_r:zi);const V={colorFormat:32856,depthFormat:le,scaleFactor:r};d=new XRWebGLBinding(i,t),h=d.createProjectionLayer(V),i.updateRenderState({layers:[h]}),_=new Zi(h.textureWidth,h.textureHeight,{format:Bn,type:$i,depthTexture:new ud(h.textureWidth,h.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:f.stencil,encoding:e.outputEncoding,samples:f.antialias?4:0});const Ce=e.properties.get(_);Ce.__ignoreDepthValues=h.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(s),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function I(U){for(let Q=0;Q<U.removed.length;Q++){const ie=U.removed[Q],le=y.indexOf(ie);le>=0&&(y[le]=null,S[le].disconnect(ie))}for(let Q=0;Q<U.added.length;Q++){const ie=U.added[Q];let le=y.indexOf(ie);if(le===-1){for(let Ce=0;Ce<S.length;Ce++)if(Ce>=y.length){y.push(ie),le=Ce;break}else if(y[Ce]===null){y[Ce]=ie,le=Ce;break}if(le===-1)break}const V=S[le];V&&V.connect(ie)}}const B=new j,Z=new j;function W(U,Q,ie){B.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(ie.matrixWorld);const le=B.distanceTo(Z),V=Q.projectionMatrix.elements,Ce=ie.projectionMatrix.elements,Me=V[14]/(V[10]-1),ve=V[14]/(V[10]+1),_e=(V[9]+1)/V[5],We=(V[9]-1)/V[5],Fe=(V[8]-1)/V[0],P=(Ce[8]+1)/Ce[0],ee=Me*Fe,ue=Me*P,ye=le/(-Fe+P),z=ye*-Fe;Q.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(z),U.translateZ(ye),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert();const xe=Me+ye,Pe=ve+ye,qe=ee-z,Re=ue+(le-z),A=_e*ve/Pe*xe,b=We*ve/Pe*xe;U.projectionMatrix.makePerspective(qe,Re,A,b,xe,Pe)}function G(U,Q){Q===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Q.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;w.near=E.near=C.near=U.near,w.far=E.far=C.far=U.far,(L!==w.near||X!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,X=w.far);const Q=U.parent,ie=w.cameras;G(w,Q);for(let V=0;V<ie.length;V++)G(ie[V],Q);w.matrixWorld.decompose(w.position,w.quaternion,w.scale),U.matrix.copy(w.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale);const le=U.children;for(let V=0,Ce=le.length;V<Ce;V++)le[V].updateMatrixWorld(!0);ie.length===2?W(w,C,E):w.projectionMatrix.copy(C.projectionMatrix)},this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(U){l=U,h!==null&&(h.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.getPlanes=function(){return M};let te=null;function D(U,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){const ie=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let le=!1;ie.length!==w.cameras.length&&(w.cameras.length=0,le=!0);for(let V=0;V<ie.length;V++){const Ce=ie[V];let Me=null;if(p!==null)Me=p.getViewport(Ce);else{const _e=d.getViewSubImage(h,Ce);Me=_e.viewport,V===0&&(e.setRenderTargetTextures(_,_e.colorTexture,h.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(_))}let ve=x[V];ve===void 0&&(ve=new zn,ve.layers.enable(V),ve.viewport=new Nt,x[V]=ve),ve.matrix.fromArray(Ce.transform.matrix),ve.projectionMatrix.fromArray(Ce.projectionMatrix),ve.viewport.set(Me.x,Me.y,Me.width,Me.height),V===0&&w.matrix.copy(ve.matrix),le===!0&&w.cameras.push(ve)}}for(let ie=0;ie<S.length;ie++){const le=y[ie],V=S[ie];le!==null&&V!==void 0&&V.update(le,Q,c||o)}if(te&&te(U,Q),Q.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:Q.detectedPlanes});let ie=null;for(const le of M)Q.detectedPlanes.has(le)||(ie===null&&(ie=[]),ie.push(le));if(ie!==null)for(const le of ie)M.delete(le),v.delete(le),n.dispatchEvent({type:"planeremoved",data:le});for(const le of Q.detectedPlanes)if(!M.has(le))M.add(le),v.set(le,Q.lastChangedTime),n.dispatchEvent({type:"planeadded",data:le});else{const V=v.get(le);le.lastChangedTime>V&&(v.set(le,le.lastChangedTime),n.dispatchEvent({type:"planechanged",data:le}))}}g=null}const ce=new ed;ce.setAnimationLoop(D),this.setAnimationLoop=function(U){te=U},this.dispose=function(){}}}function Cx(a,e){function t(f,m){m.color.getRGB(f.fogColor.value,Zf(a)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function n(f,m,_,S,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?i(f,m):m.isMeshToonMaterial?(i(f,m),u(f,m)):m.isMeshPhongMaterial?(i(f,m),c(f,m)):m.isMeshStandardMaterial?(i(f,m),d(f,m),m.isMeshPhysicalMaterial&&h(f,m,y)):m.isMeshMatcapMaterial?(i(f,m),p(f,m)):m.isMeshDepthMaterial?i(f,m):m.isMeshDistanceMaterial?(i(f,m),g(f,m)):m.isMeshNormalMaterial?i(f,m):m.isLineBasicMaterial?(r(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?s(f,m,_,S):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map),m.alphaMap&&(f.alphaMap.value=m.alphaMap),m.bumpMap&&(f.bumpMap.value=m.bumpMap,f.bumpScale.value=m.bumpScale,m.side===un&&(f.bumpScale.value*=-1)),m.displacementMap&&(f.displacementMap.value=m.displacementMap,f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap),m.normalMap&&(f.normalMap.value=m.normalMap,f.normalScale.value.copy(m.normalScale),m.side===un&&f.normalScale.value.negate()),m.specularMap&&(f.specularMap.value=m.specularMap),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const _=e.get(m).envMap;if(_&&(f.envMap.value=_,f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap){f.lightMap.value=m.lightMap;const M=a.physicallyCorrectLights!==!0?Math.PI:1;f.lightMapIntensity.value=m.lightMapIntensity*M}m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity);let S;m.map?S=m.map:m.specularMap?S=m.specularMap:m.displacementMap?S=m.displacementMap:m.normalMap?S=m.normalMap:m.bumpMap?S=m.bumpMap:m.roughnessMap?S=m.roughnessMap:m.metalnessMap?S=m.metalnessMap:m.alphaMap?S=m.alphaMap:m.emissiveMap?S=m.emissiveMap:m.clearcoatMap?S=m.clearcoatMap:m.clearcoatNormalMap?S=m.clearcoatNormalMap:m.clearcoatRoughnessMap?S=m.clearcoatRoughnessMap:m.iridescenceMap?S=m.iridescenceMap:m.iridescenceThicknessMap?S=m.iridescenceThicknessMap:m.specularIntensityMap?S=m.specularIntensityMap:m.specularColorMap?S=m.specularColorMap:m.transmissionMap?S=m.transmissionMap:m.thicknessMap?S=m.thicknessMap:m.sheenColorMap?S=m.sheenColorMap:m.sheenRoughnessMap&&(S=m.sheenRoughnessMap),S!==void 0&&(S.isWebGLRenderTarget&&(S=S.texture),S.matrixAutoUpdate===!0&&S.updateMatrix(),f.uvTransform.value.copy(S.matrix));let y;m.aoMap?y=m.aoMap:m.lightMap&&(y=m.lightMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),f.uv2Transform.value.copy(y.matrix))}function r(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function s(f,m,_,S){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=S*.5,m.map&&(f.map.value=m.map),m.alphaMap&&(f.alphaMap.value=m.alphaMap),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y;m.map?y=m.map:m.alphaMap&&(y=m.alphaMap),y!==void 0&&(y.matrixAutoUpdate===!0&&y.updateMatrix(),f.uvTransform.value.copy(y.matrix))}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map),m.alphaMap&&(f.alphaMap.value=m.alphaMap),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _;m.map?_=m.map:m.alphaMap&&(_=m.alphaMap),_!==void 0&&(_.matrixAutoUpdate===!0&&_.updateMatrix(),f.uvTransform.value.copy(_.matrix))}function c(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.roughness.value=m.roughness,f.metalness.value=m.metalness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap),e.get(m).envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function h(f,m,_){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap)),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),f.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===un&&f.clearcoatNormalScale.value.negate())),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap)),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap)}function p(f,m){m.matcap&&(f.matcap.value=m.matcap)}function g(f,m){f.referencePosition.value.copy(m.referencePosition),f.nearDistance.value=m.nearDistance,f.farDistance.value=m.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function Ax(a,e,t,n){let i={},r={},o=[];const s=t.isWebGL2?a.getParameter(35375):0;function l(S,y){const M=y.program;n.uniformBlockBinding(S,M)}function c(S,y){let M=i[S.id];M===void 0&&(g(S),M=u(S),i[S.id]=M,S.addEventListener("dispose",m));const v=y.program;n.updateUBOMapping(S,v);const C=e.render.frame;r[S.id]!==C&&(h(S),r[S.id]=C)}function u(S){const y=d();S.__bindingPointIndex=y;const M=a.createBuffer(),v=S.__size,C=S.usage;return a.bindBuffer(35345,M),a.bufferData(35345,v,C),a.bindBuffer(35345,null),a.bindBufferBase(35345,y,M),M}function d(){for(let S=0;S<s;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const y=i[S.id],M=S.uniforms,v=S.__cache;a.bindBuffer(35345,y);for(let C=0,E=M.length;C<E;C++){const x=M[C];if(p(x,C,v)===!0){const w=x.__offset,L=Array.isArray(x.value)?x.value:[x.value];let X=0;for(let k=0;k<L.length;k++){const F=L[k],I=f(F);typeof F=="number"?(x.__data[0]=F,a.bufferSubData(35345,w+X,x.__data)):F.isMatrix3?(x.__data[0]=F.elements[0],x.__data[1]=F.elements[1],x.__data[2]=F.elements[2],x.__data[3]=F.elements[0],x.__data[4]=F.elements[3],x.__data[5]=F.elements[4],x.__data[6]=F.elements[5],x.__data[7]=F.elements[0],x.__data[8]=F.elements[6],x.__data[9]=F.elements[7],x.__data[10]=F.elements[8],x.__data[11]=F.elements[0]):(F.toArray(x.__data,X),X+=I.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(35345,w,x.__data)}}a.bindBuffer(35345,null)}function p(S,y,M){const v=S.value;if(M[y]===void 0){if(typeof v=="number")M[y]=v;else{const C=Array.isArray(v)?v:[v],E=[];for(let x=0;x<C.length;x++)E.push(C[x].clone());M[y]=E}return!0}else if(typeof v=="number"){if(M[y]!==v)return M[y]=v,!0}else{const C=Array.isArray(M[y])?M[y]:[M[y]],E=Array.isArray(v)?v:[v];for(let x=0;x<C.length;x++){const w=C[x];if(w.equals(E[x])===!1)return w.copy(E[x]),!0}}return!1}function g(S){const y=S.uniforms;let M=0;const v=16;let C=0;for(let E=0,x=y.length;E<x;E++){const w=y[E],L={boundary:0,storage:0},X=Array.isArray(w.value)?w.value:[w.value];for(let k=0,F=X.length;k<F;k++){const I=X[k],B=f(I);L.boundary+=B.boundary,L.storage+=B.storage}if(w.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=M,E>0){C=M%v;const k=v-C;C!==0&&k-L.boundary<0&&(M+=v-C,w.__offset=M)}M+=L.storage}return C=M%v,C>0&&(M+=v-C),S.__size=M,S.__cache={},this}function f(S){const y={boundary:0,storage:0};return typeof S=="number"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),a.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function _(){for(const S in i)a.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:_}}function Px(){const a=ba("canvas");return a.style.display="block",a}function ou(a={}){this.isWebGLRenderer=!0;const e=a.canvas!==void 0?a.canvas:Px(),t=a.context!==void 0?a.context:null,n=a.depth!==void 0?a.depth:!0,i=a.stencil!==void 0?a.stencil:!0,r=a.antialias!==void 0?a.antialias:!1,o=a.premultipliedAlpha!==void 0?a.premultipliedAlpha:!0,s=a.preserveDrawingBuffer!==void 0?a.preserveDrawingBuffer:!1,l=a.powerPreference!==void 0?a.powerPreference:"default",c=a.failIfMajorPerformanceCaveat!==void 0?a.failIfMajorPerformanceCaveat:!1;let u;t!==null?u=t.getContextAttributes().alpha:u=a.alpha!==void 0?a.alpha:!1;let d=null,h=null;const p=[],g=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=ji,this.physicallyCorrectLights=!1,this.toneMapping=oi,this.toneMappingExposure=1;const f=this;let m=!1,_=0,S=0,y=null,M=-1,v=null;const C=new Nt,E=new Nt;let x=null,w=e.width,L=e.height,X=1,k=null,F=null;const I=new Nt(0,0,w,L),B=new Nt(0,0,w,L);let Z=!1;const W=new ru;let G=!1,te=!1,D=null;const ce=new Dt,U=new ot,Q=new j,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function le(){return y===null?X:1}let V=t;function Ce(T,O){for(let q=0;q<T.length;q++){const N=T[q],Y=e.getContext(N,O);if(Y!==null)return Y}return null}try{const T={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:s,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Na}`),e.addEventListener("webglcontextlost",De,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",ke,!1),V===null){const O=["webgl2","webgl","experimental-webgl"];if(f.isWebGL1Renderer===!0&&O.shift(),V=Ce(O,T),V===null)throw Ce(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Me,ve,_e,We,Fe,P,ee,ue,ye,z,xe,Pe,qe,Re,A,b,H,J,se,ne,oe,ae,$,fe;function he(){Me=new X_(V),ve=new k_(V,Me,a),Me.init(ve),ae=new ld(V,Me,ve),_e=new bx(V,Me,ve),We=new $_,Fe=new hx,P=new wx(V,Me,_e,Fe,ve,ae,We),ee=new G_(f),ue=new H_(f),ye=new im(V,ve),$=new N_(V,Me,ye,ve),z=new q_(V,ye,We,$),xe=new J_(V,z,ye,We),se=new K_(V,ve,P),b=new B_(Fe),Pe=new ux(f,ee,ue,Me,ve,$,b),qe=new Cx(f,Fe),Re=new dx,A=new vx(Me,ve),J=new z_(f,ee,ue,_e,xe,u,o),H=new Sx(f,xe,ve),fe=new Ax(V,We,ve,_e),ne=new U_(V,Me,We,ve),oe=new Y_(V,Me,We,ve),We.programs=Pe.programs,f.capabilities=ve,f.extensions=Me,f.properties=Fe,f.renderLists=Re,f.shadowMap=H,f.state=_e,f.info=We}he();const Ee=new Ex(f,V);this.xr=Ee,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const T=Me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(w,L,!1))},this.getSize=function(T){return T.set(w,L)},this.setSize=function(T,O,q){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}w=T,L=O,e.width=Math.floor(T*X),e.height=Math.floor(O*X),q!==!1&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(w*X,L*X).floor()},this.setDrawingBufferSize=function(T,O,q){w=T,L=O,X=q,e.width=Math.floor(T*q),e.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(I)},this.setViewport=function(T,O,q,N){T.isVector4?I.set(T.x,T.y,T.z,T.w):I.set(T,O,q,N),_e.viewport(C.copy(I).multiplyScalar(X).floor())},this.getScissor=function(T){return T.copy(B)},this.setScissor=function(T,O,q,N){T.isVector4?B.set(T.x,T.y,T.z,T.w):B.set(T,O,q,N),_e.scissor(E.copy(B).multiplyScalar(X).floor())},this.getScissorTest=function(){return Z},this.setScissorTest=function(T){_e.setScissorTest(Z=T)},this.setOpaqueSort=function(T){k=T},this.setTransparentSort=function(T){F=T},this.getClearColor=function(T){return T.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor.apply(J,arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha.apply(J,arguments)},this.clear=function(T=!0,O=!0,q=!0){let N=0;T&&(N|=16384),O&&(N|=256),q&&(N|=1024),V.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",De,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",ke,!1),Re.dispose(),A.dispose(),Fe.dispose(),ee.dispose(),ue.dispose(),xe.dispose(),$.dispose(),fe.dispose(),Pe.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",de),Ee.removeEventListener("sessionend",we),D&&(D.dispose(),D=null),je.stop()};function De(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),m=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),m=!1;const T=We.autoReset,O=H.enabled,q=H.autoUpdate,N=H.needsUpdate,Y=H.type;he(),We.autoReset=T,H.enabled=O,H.autoUpdate=q,H.needsUpdate=N,H.type=Y}function ke(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){const O=T.target;O.removeEventListener("dispose",et),rt(O)}function rt(T){R(T),Fe.remove(T)}function R(T){const O=Fe.get(T).programs;O!==void 0&&(O.forEach(function(q){Pe.releaseProgram(q)}),T.isShaderMaterial&&Pe.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,N,Y,ge){O===null&&(O=ie);const be=Y.isMesh&&Y.matrixWorld.determinant()<0,Ue=Xe(T,O,q,N,Y);_e.setMaterial(N,be);let Le=q.index,Be=1;N.wireframe===!0&&(Le=z.getWireframeAttribute(q),Be=2);const Ve=q.drawRange,Ne=q.attributes.position;let Ze=Ve.start*Be,it=(Ve.start+Ve.count)*Be;ge!==null&&(Ze=Math.max(Ze,ge.start*Be),it=Math.min(it,(ge.start+ge.count)*Be)),Le!==null?(Ze=Math.max(Ze,0),it=Math.min(it,Le.count)):Ne!=null&&(Ze=Math.max(Ze,0),it=Math.min(it,Ne.count));const kt=it-Ze;if(kt<0||kt===1/0)return;$.setup(Y,N,Ue,q,Le);let In,Je=ne;if(Le!==null&&(In=ye.get(Le),Je=oe,Je.setIndex(In)),Y.isMesh)N.wireframe===!0?(_e.setLineWidth(N.wireframeLinewidth*le()),Je.setMode(1)):Je.setMode(4);else if(Y.isLine){let Oe=N.linewidth;Oe===void 0&&(Oe=1),_e.setLineWidth(Oe*le()),Y.isLineSegments?Je.setMode(1):Y.isLineLoop?Je.setMode(2):Je.setMode(3)}else Y.isPoints?Je.setMode(0):Y.isSprite&&Je.setMode(4);if(Y.isInstancedMesh)Je.renderInstances(Ze,kt,Y.count);else if(q.isInstancedBufferGeometry){const Oe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,an=Math.min(q.instanceCount,Oe);Je.renderInstances(Ze,kt,an)}else Je.render(Ze,kt)},this.compile=function(T,O){function q(N,Y,ge){N.transparent===!0&&N.side===vi&&N.forceSinglePass===!1?(N.side=un,N.needsUpdate=!0,He(N,Y,ge),N.side=wi,N.needsUpdate=!0,He(N,Y,ge),N.side=vi):He(N,Y,ge)}h=A.get(T),h.init(),g.push(h),T.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),h.setupLights(f.physicallyCorrectLights),T.traverse(function(N){const Y=N.material;if(Y)if(Array.isArray(Y))for(let ge=0;ge<Y.length;ge++){const be=Y[ge];q(be,T,N)}else q(Y,T,N)}),g.pop(),h=null};let K=null;function re(T){K&&K(T)}function de(){je.stop()}function we(){je.start()}const je=new ed;je.setAnimationLoop(re),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(T){K=T,Ee.setAnimationLoop(T),T===null?je.stop():je.start()},Ee.addEventListener("sessionstart",de),Ee.addEventListener("sessionend",we),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(O),O=Ee.getCamera()),T.isScene===!0&&T.onBeforeRender(f,T,O,y),h=A.get(T,g.length),h.init(),g.push(h),ce.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W.setFromProjectionMatrix(ce),te=this.localClippingEnabled,G=b.init(this.clippingPlanes,te),d=Re.get(T,p.length),d.init(),p.push(d),ut(T,O,0,f.sortObjects),d.finish(),f.sortObjects===!0&&d.sort(k,F),G===!0&&b.beginShadows();const q=h.state.shadowsArray;if(H.render(q,T,O),G===!0&&b.endShadows(),this.info.autoReset===!0&&this.info.reset(),J.render(d,T),h.setupLights(f.physicallyCorrectLights),O.isArrayCamera){const N=O.cameras;for(let Y=0,ge=N.length;Y<ge;Y++){const be=N[Y];at(d,T,be,be.viewport)}}else at(d,T,O);y!==null&&(P.updateMultisampleRenderTarget(y),P.updateRenderTargetMipmap(y)),T.isScene===!0&&T.onAfterRender(f,T,O),$.resetDefaultState(),M=-1,v=null,g.pop(),g.length>0?h=g[g.length-1]:h=null,p.pop(),p.length>0?d=p[p.length-1]:d=null};function ut(T,O,q,N){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){N&&Q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ce);const be=xe.update(T),Ue=T.material;Ue.visible&&d.push(T,be,Ue,q,Q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(T.isSkinnedMesh&&T.skeleton.frame!==We.render.frame&&(T.skeleton.update(),T.skeleton.frame=We.render.frame),!T.frustumCulled||W.intersectsObject(T))){N&&Q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ce);const be=xe.update(T),Ue=T.material;if(Array.isArray(Ue)){const Le=be.groups;for(let Be=0,Ve=Le.length;Be<Ve;Be++){const Ne=Le[Be],Ze=Ue[Ne.materialIndex];Ze&&Ze.visible&&d.push(T,be,Ze,q,Q.z,Ne)}}else Ue.visible&&d.push(T,be,Ue,q,Q.z,null)}}const ge=T.children;for(let be=0,Ue=ge.length;be<Ue;be++)ut(ge[be],O,q,N)}function at(T,O,q,N){const Y=T.opaque,ge=T.transmissive,be=T.transparent;h.setupLightsView(q),G===!0&&b.setGlobalState(f.clippingPlanes,q),ge.length>0&&_n(Y,O,q),N&&_e.viewport(C.copy(N)),Y.length>0&&Te(Y,O,q),ge.length>0&&Te(ge,O,q),be.length>0&&Te(be,O,q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function _n(T,O,q){const N=ve.isWebGL2;D===null&&(D=new Zi(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")?ds:$i,minFilter:fs,samples:N&&r===!0?4:0})),f.getDrawingBufferSize(U),N?D.setSize(U.x,U.y):D.setSize(fc(U.x),fc(U.y));const Y=f.getRenderTarget();f.setRenderTarget(D),f.clear();const ge=f.toneMapping;f.toneMapping=oi,Te(T,O,q),f.toneMapping=ge,P.updateMultisampleRenderTarget(D),P.updateRenderTargetMipmap(D),f.setRenderTarget(Y)}function Te(T,O,q){const N=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,ge=T.length;Y<ge;Y++){const be=T[Y],Ue=be.object,Le=be.geometry,Be=N===null?be.material:N,Ve=be.group;Ue.layers.test(q.layers)&&Ie(Ue,O,q,Le,Be,Ve)}}function Ie(T,O,q,N,Y,ge){T.onBeforeRender(f,O,q,N,Y,ge),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(f,O,q,N,T,ge),Y.transparent===!0&&Y.side===vi&&Y.forceSinglePass===!1?(Y.side=un,Y.needsUpdate=!0,f.renderBufferDirect(q,O,N,Y,T,ge),Y.side=wi,Y.needsUpdate=!0,f.renderBufferDirect(q,O,N,Y,T,ge),Y.side=vi):f.renderBufferDirect(q,O,N,Y,T,ge),T.onAfterRender(f,O,q,N,Y,ge)}function He(T,O,q){O.isScene!==!0&&(O=ie);const N=Fe.get(T),Y=h.state.lights,ge=h.state.shadowsArray,be=Y.state.version,Ue=Pe.getParameters(T,Y.state,ge,O,q),Le=Pe.getProgramCacheKey(Ue);let Be=N.programs;N.environment=T.isMeshStandardMaterial?O.environment:null,N.fog=O.fog,N.envMap=(T.isMeshStandardMaterial?ue:ee).get(T.envMap||N.environment),Be===void 0&&(T.addEventListener("dispose",et),Be=new Map,N.programs=Be);let Ve=Be.get(Le);if(Ve!==void 0){if(N.currentProgram===Ve&&N.lightsStateVersion===be)return me(T,Ue),Ve}else Ue.uniforms=Pe.getUniforms(T),T.onBuild(q,Ue,f),T.onBeforeCompile(Ue,f),Ve=Pe.acquireProgram(Ue,Le),Be.set(Le,Ve),N.uniforms=Ue.uniforms;const Ne=N.uniforms;(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=b.uniform),me(T,Ue),N.needsLights=Ge(T),N.lightsStateVersion=be,N.needsLights&&(Ne.ambientLightColor.value=Y.state.ambient,Ne.lightProbe.value=Y.state.probe,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,Ne.hemisphereLights.value=Y.state.hemi,Ne.directionalShadowMap.value=Y.state.directionalShadowMap,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ne.spotShadowMap.value=Y.state.spotShadowMap,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMap.value=Y.state.pointShadowMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix);const Ze=Ve.getUniforms(),it=aa.seqWithValue(Ze.seq,Ne);return N.currentProgram=Ve,N.uniformsList=it,Ve}function me(T,O){const q=Fe.get(T);q.outputEncoding=O.outputEncoding,q.instancing=O.instancing,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Xe(T,O,q,N,Y){O.isScene!==!0&&(O=ie),P.resetTextureUnits();const ge=O.fog,be=N.isMeshStandardMaterial?O.environment:null,Ue=y===null?f.outputEncoding:y.isXRRenderTarget===!0?y.texture.encoding:ji,Le=(N.isMeshStandardMaterial?ue:ee).get(N.envMap||be),Be=N.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ve=!!N.normalMap&&!!q.attributes.tangent,Ne=!!q.morphAttributes.position,Ze=!!q.morphAttributes.normal,it=!!q.morphAttributes.color,kt=N.toneMapped?f.toneMapping:oi,In=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Je=In!==void 0?In.length:0,Oe=Fe.get(N),an=h.state.lights;if(G===!0&&(te===!0||T!==v)){const vn=T===v&&N.id===M;b.setState(N,T,vn)}let _t=!1;N.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==an.state.version||Oe.outputEncoding!==Ue||Y.isInstancedMesh&&Oe.instancing===!1||!Y.isInstancedMesh&&Oe.instancing===!0||Y.isSkinnedMesh&&Oe.skinning===!1||!Y.isSkinnedMesh&&Oe.skinning===!0||Oe.envMap!==Le||N.fog===!0&&Oe.fog!==ge||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==b.numPlanes||Oe.numIntersection!==b.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==Ve||Oe.morphTargets!==Ne||Oe.morphNormals!==Ze||Oe.morphColors!==it||Oe.toneMapping!==kt||ve.isWebGL2===!0&&Oe.morphTargetsCount!==Je)&&(_t=!0):(_t=!0,Oe.__version=N.version);let Qn=Oe.currentProgram;_t===!0&&(Qn=He(N,O,Y));let Ai=!1,Gt=!1,ui=!1;const St=Qn.getUniforms(),xn=Oe.uniforms;if(_e.useProgram(Qn.program)&&(Ai=!0,Gt=!0,ui=!0),N.id!==M&&(M=N.id,Gt=!0),Ai||v!==T){if(St.setValue(V,"projectionMatrix",T.projectionMatrix),ve.logarithmicDepthBuffer&&St.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),v!==T&&(v=T,Gt=!0,ui=!0),N.isShaderMaterial||N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshStandardMaterial||N.envMap){const vn=St.map.cameraPosition;vn!==void 0&&vn.setValue(V,Q.setFromMatrixPosition(T.matrixWorld))}(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&St.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial||N.isShadowMaterial||Y.isSkinnedMesh)&&St.setValue(V,"viewMatrix",T.matrixWorldInverse)}if(Y.isSkinnedMesh){St.setOptional(V,Y,"bindMatrix"),St.setOptional(V,Y,"bindMatrixInverse");const vn=Y.skeleton;vn&&(ve.floatVertexTextures?(vn.boneTexture===null&&vn.computeBoneTexture(),St.setValue(V,"boneTexture",vn.boneTexture,P),St.setValue(V,"boneTextureSize",vn.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Ha=q.morphAttributes;if((Ha.position!==void 0||Ha.normal!==void 0||Ha.color!==void 0&&ve.isWebGL2===!0)&&se.update(Y,q,N,Qn),(Gt||Oe.receiveShadow!==Y.receiveShadow)&&(Oe.receiveShadow=Y.receiveShadow,St.setValue(V,"receiveShadow",Y.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(xn.envMap.value=Le,xn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Gt&&(St.setValue(V,"toneMappingExposure",f.toneMappingExposure),Oe.needsLights&&ze(xn,ui),ge&&N.fog===!0&&qe.refreshFogUniforms(xn,ge),qe.refreshMaterialUniforms(xn,N,X,L,D),aa.upload(V,Oe.uniformsList,xn,P)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(aa.upload(V,Oe.uniformsList,xn,P),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&St.setValue(V,"center",Y.center),St.setValue(V,"modelViewMatrix",Y.modelViewMatrix),St.setValue(V,"normalMatrix",Y.normalMatrix),St.setValue(V,"modelMatrix",Y.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){const vn=N.uniformsGroups;for(let Xa=0,kp=vn.length;Xa<kp;Xa++)if(ve.isWebGL2){const Lu=vn[Xa];fe.update(Lu,Qn),fe.bind(Lu,Qn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Qn}function ze(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Ge(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(T,O,q){Fe.get(T.texture).__webglTexture=O,Fe.get(T.depthTexture).__webglTexture=q;const N=Fe.get(T);N.__hasExternalTextures=!0,N.__hasExternalTextures&&(N.__autoAllocateDepthBuffer=q===void 0,N.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,O){const q=Fe.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,q=0){y=T,_=O,S=q;let N=!0,Y=null,ge=!1,be=!1;if(T){const Le=Fe.get(T);Le.__useDefaultFramebuffer!==void 0?(_e.bindFramebuffer(36160,null),N=!1):Le.__webglFramebuffer===void 0?P.setupRenderTarget(T):Le.__hasExternalTextures&&P.rebindTextures(T,Fe.get(T.texture).__webglTexture,Fe.get(T.depthTexture).__webglTexture);const Be=T.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(be=!0);const Ve=Fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Y=Ve[O],ge=!0):ve.isWebGL2&&T.samples>0&&P.useMultisampledRTT(T)===!1?Y=Fe.get(T).__webglMultisampledFramebuffer:Y=Ve,C.copy(T.viewport),E.copy(T.scissor),x=T.scissorTest}else C.copy(I).multiplyScalar(X).floor(),E.copy(B).multiplyScalar(X).floor(),x=Z;if(_e.bindFramebuffer(36160,Y)&&ve.drawBuffers&&N&&_e.drawBuffers(T,Y),_e.viewport(C),_e.scissor(E),_e.setScissorTest(x),ge){const Le=Fe.get(T.texture);V.framebufferTexture2D(36160,36064,34069+O,Le.__webglTexture,q)}else if(be){const Le=Fe.get(T.texture),Be=O||0;V.framebufferTextureLayer(36160,36064,Le.__webglTexture,q||0,Be)}M=-1},this.readRenderTargetPixels=function(T,O,q,N,Y,ge,be){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Ue=Ue[be]),Ue){_e.bindFramebuffer(36160,Ue);try{const Le=T.texture,Be=Le.format,Ve=Le.type;if(Be!==Bn&&ae.convert(Be)!==V.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ne=Ve===ds&&(Me.has("EXT_color_buffer_half_float")||ve.isWebGL2&&Me.has("EXT_color_buffer_float"));if(Ve!==$i&&ae.convert(Ve)!==V.getParameter(35738)&&!(Ve===Ni&&(ve.isWebGL2||Me.has("OES_texture_float")||Me.has("WEBGL_color_buffer_float")))&&!Ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-N&&q>=0&&q<=T.height-Y&&V.readPixels(O,q,N,Y,ae.convert(Be),ae.convert(Ve),ge)}finally{const Le=y!==null?Fe.get(y).__webglFramebuffer:null;_e.bindFramebuffer(36160,Le)}}},this.copyFramebufferToTexture=function(T,O,q=0){const N=Math.pow(2,-q),Y=Math.floor(O.image.width*N),ge=Math.floor(O.image.height*N);P.setTexture2D(O,0),V.copyTexSubImage2D(3553,q,0,0,T.x,T.y,Y,ge),_e.unbindTexture()},this.copyTextureToTexture=function(T,O,q,N=0){const Y=O.image.width,ge=O.image.height,be=ae.convert(q.format),Ue=ae.convert(q.type);P.setTexture2D(q,0),V.pixelStorei(37440,q.flipY),V.pixelStorei(37441,q.premultiplyAlpha),V.pixelStorei(3317,q.unpackAlignment),O.isDataTexture?V.texSubImage2D(3553,N,T.x,T.y,Y,ge,be,Ue,O.image.data):O.isCompressedTexture?V.compressedTexSubImage2D(3553,N,T.x,T.y,O.mipmaps[0].width,O.mipmaps[0].height,be,O.mipmaps[0].data):V.texSubImage2D(3553,N,T.x,T.y,be,Ue,O.image),N===0&&q.generateMipmaps&&V.generateMipmap(3553),_e.unbindTexture()},this.copyTextureToTexture3D=function(T,O,q,N,Y=0){if(f.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ge=T.max.x-T.min.x+1,be=T.max.y-T.min.y+1,Ue=T.max.z-T.min.z+1,Le=ae.convert(N.format),Be=ae.convert(N.type);let Ve;if(N.isData3DTexture)P.setTexture3D(N,0),Ve=32879;else if(N.isDataArrayTexture)P.setTexture2DArray(N,0),Ve=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(37440,N.flipY),V.pixelStorei(37441,N.premultiplyAlpha),V.pixelStorei(3317,N.unpackAlignment);const Ne=V.getParameter(3314),Ze=V.getParameter(32878),it=V.getParameter(3316),kt=V.getParameter(3315),In=V.getParameter(32877),Je=q.isCompressedTexture?q.mipmaps[0]:q.image;V.pixelStorei(3314,Je.width),V.pixelStorei(32878,Je.height),V.pixelStorei(3316,T.min.x),V.pixelStorei(3315,T.min.y),V.pixelStorei(32877,T.min.z),q.isDataTexture||q.isData3DTexture?V.texSubImage3D(Ve,Y,O.x,O.y,O.z,ge,be,Ue,Le,Be,Je.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(Ve,Y,O.x,O.y,O.z,ge,be,Ue,Le,Je.data)):V.texSubImage3D(Ve,Y,O.x,O.y,O.z,ge,be,Ue,Le,Be,Je),V.pixelStorei(3314,Ne),V.pixelStorei(32878,Ze),V.pixelStorei(3316,it),V.pixelStorei(3315,kt),V.pixelStorei(32877,In),Y===0&&N.generateMipmaps&&V.generateMipmap(Ve),_e.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){_=0,S=0,y=null,_e.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class hd extends ou{}hd.prototype.isWebGL1Renderer=!0;class Dx extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}}class fd extends ws{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hh=new Dt,mc=new Kc,Uo=new go,ko=new j;class Lx extends on{constructor(e=new Ci,t=new fd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(i),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;hh.copy(i).invert(),mc.copy(e.ray).applyMatrix4(hh);const s=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=h,f=p;g<f;g++){const m=c.getX(g);ko.fromBufferAttribute(d,m),fh(ko,m,l,i,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=h,f=p;g<f;g++)ko.fromBufferAttribute(d,g),fh(ko,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}}function fh(a,e,t,n,i,r,o){const s=mc.distanceSqToPoint(a);if(s<t){const l=new j;mc.closestPointToPoint(a,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(s),point:l,index:e,face:null,object:o})}}class Rx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=dh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=dh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function dh(){return(typeof performance>"u"?Date:performance).now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Na}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Na);const Ix=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:wf,AddEquation:fr,AddOperation:yf,AdditiveBlending:Ol,AlphaFormat:Rf,AlwaysDepth:df,AlwaysStencilFunc:qf,ArrayCamera:cd,BackSide:un,BasicDepthPacking:Vf,Box3:bs,BoxGeometry:Ts,BufferAttribute:Jn,BufferGeometry:Ci,ByteType:Cf,Camera:nu,CineonToneMapping:bf,ClampToEdgeWrapping:kn,Clock:Rx,Color:ft,ColorManagement:Wt,CubeCamera:Jf,CubeReflectionMapping:Er,CubeRefractionMapping:Cr,CubeTexture:iu,CubeUVReflectionMapping:po,CullFaceBack:Fl,CullFaceFront:Kh,CullFaceNone:Zh,CustomBlending:Qh,CustomToneMapping:Tf,Data3DTexture:jf,DataArrayTexture:Zc,DepthFormat:Wi,DepthStencilFormat:Ar,DepthTexture:ud,DoubleSide:vi,DstAlphaFactor:af,DstColorFactor:cf,EqualDepth:mf,EquirectangularReflectionMapping:xa,EquirectangularRefractionMapping:va,Euler:_o,EventDispatcher:Fr,Float32BufferAttribute:Hi,FloatType:Ni,FrontSide:wi,Frustum:ru,GLSL3:hc,GreaterDepth:_f,GreaterEqualDepth:gf,Group:Us,HalfFloatType:ds,ImageUtils:$c,IntType:Pf,KeepStencilOp:sa,Layers:Jc,LessDepth:pf,LessEqualDepth:_a,LinearEncoding:ji,LinearFilter:En,LinearMipmapLinearFilter:fs,LinearMipmapNearestFilter:Ef,LinearSRGBColorSpace:ps,LinearToneMapping:Mf,LuminanceAlphaFormat:Ff,LuminanceFormat:If,Material:ws,Matrix3:cn,Matrix4:Dt,MaxEquation:kl,Mesh:yi,MeshBasicMaterial:Qc,MeshDepthMaterial:od,MeshDistanceMaterial:ad,MinEquation:Ul,MirroredRepeatWrapping:Ma,MixOperation:vf,MultiplyBlending:Nl,MultiplyOperation:Xc,NearestFilter:qt,NearestMipmapLinearFilter:Qo,NearestMipmapNearestFilter:Bl,NeverDepth:ff,NoBlending:Si,NoToneMapping:oi,NormalBlending:gr,NotEqualDepth:xf,Object3D:on,ObjectSpaceNormalMap:Xf,OneFactor:rf,OneMinusDstAlphaFactor:lf,OneMinusDstColorFactor:uf,OneMinusSrcAlphaFactor:Hc,OneMinusSrcColorFactor:of,OrthographicCamera:td,PCFShadowMap:Vc,PCFSoftShadowMap:Jh,PMREMGenerator:dc,PerspectiveCamera:zn,Plane:Oi,PlaneGeometry:Ua,Points:Lx,PointsMaterial:fd,Quaternion:Ss,RED_GREEN_RGTC2_Format:lc,RED_RGTC1_Format:Gf,REVISION:Na,RGBADepthPacking:Wf,RGBAFormat:Bn,RGBAIntegerFormat:kf,RGBA_ASTC_10x10_Format:rc,RGBA_ASTC_10x5_Format:tc,RGBA_ASTC_10x6_Format:nc,RGBA_ASTC_10x8_Format:ic,RGBA_ASTC_12x10_Format:sc,RGBA_ASTC_12x12_Format:oc,RGBA_ASTC_4x4_Format:Yl,RGBA_ASTC_5x4_Format:$l,RGBA_ASTC_5x5_Format:jl,RGBA_ASTC_6x5_Format:Zl,RGBA_ASTC_6x6_Format:Kl,RGBA_ASTC_8x5_Format:Jl,RGBA_ASTC_8x6_Format:Ql,RGBA_ASTC_8x8_Format:ec,RGBA_BPTC_Format:ra,RGBA_ETC2_EAC_Format:ql,RGBA_PVRTC_2BPPV1_Format:Hl,RGBA_PVRTC_4BPPV1_Format:Wl,RGBA_S3TC_DXT1_Format:ta,RGBA_S3TC_DXT3_Format:na,RGBA_S3TC_DXT5_Format:ia,RGB_ETC1_Format:Bf,RGB_ETC2_Format:Xl,RGB_PVRTC_2BPPV1_Format:Vl,RGB_PVRTC_4BPPV1_Format:Gl,RGB_S3TC_DXT1_Format:ea,RGFormat:Nf,RGIntegerFormat:Uf,Ray:Kc,RedFormat:Of,RedIntegerFormat:zf,ReinhardToneMapping:Sf,RepeatWrapping:ya,ReverseSubtractEquation:tf,SIGNED_RED_GREEN_RGTC2_Format:cc,SIGNED_RED_RGTC1_Format:ac,SRGBColorSpace:jn,Scene:Dx,ShaderChunk:Ye,ShaderLib:Zn,ShaderMaterial:Ki,ShortType:Af,Source:jc,Sphere:go,SrcAlphaFactor:Wc,SrcAlphaSaturateFactor:hf,SrcColorFactor:sf,StaticDrawUsage:uc,SubtractEquation:ef,SubtractiveBlending:zl,TangentSpaceNormalMap:Hf,Texture:hn,Triangle:ni,UVMapping:qc,Uint16BufferAttribute:eu,Uint32BufferAttribute:tu,UniformsLib:pe,UniformsUtils:Kf,UnsignedByteType:$i,UnsignedInt248Type:_r,UnsignedIntType:zi,UnsignedShort4444Type:Df,UnsignedShort5551Type:Lf,UnsignedShortType:Yc,VSMShadowMap:ts,Vector2:ot,Vector3:j,Vector4:Nt,WebGL1Renderer:hd,WebGLCubeRenderTarget:Qf,WebGLRenderTarget:Zi,WebGLRenderer:ou,WebGLUtils:ld,ZeroFactor:nf,_SRGBAFormat:Sa,sRGBEncoding:lt},Symbol.toStringTag,{value:"Module"}));function gi(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function dd(a,e){a.prototype=Object.create(e.prototype),a.prototype.constructor=a,a.__proto__=e}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Ln={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},gs={duration:.5,overwrite:!1,delay:0},au,$t,dt,Gn=1e8,ct=1/Gn,gc=Math.PI*2,Fx=gc/4,Ox=0,pd=Math.sqrt,zx=Math.cos,Nx=Math.sin,Ut=function(e){return typeof e=="string"},xt=function(e){return typeof e=="function"},Ti=function(e){return typeof e=="number"},lu=function(e){return typeof e>"u"},ci=function(e){return typeof e=="object"},fn=function(e){return e!==!1},cu=function(){return typeof window<"u"},Bo=function(e){return xt(e)||Ut(e)},md=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},jt=Array.isArray,_c=/(?:-?\.?\d|\.)+/gi,gd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,is=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,xl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,_d=/[+-]=-?[.\d]+/,xd=/[^,'"\[\]\s]+/gi,Ux=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,mt,ei,xc,uu,Rn={},wa={},vd,yd=function(e){return(wa=Pr(e,Rn))&&gn},hu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ro=function(e,t){return!t&&console.warn(e)},Md=function(e,t){return e&&(Rn[e]=t)&&wa&&(wa[e]=t)||Rn},so=function(){return 0},kx={suppressEvents:!0,isStart:!0,kill:!1},la={suppressEvents:!0,kill:!1},Bx={suppressEvents:!0},fu={},Xi=[],vc={},Sd,Tn={},vl={},ph=30,ca=[],du="",pu=function(e){var t=e[0],n,i;if(ci(t)||xt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=ca.length;i--&&!ca[i].targetTest(t););n=ca[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new qd(e[i],n)))||e.splice(i,1);return e},vr=function(e){return e._gsap||pu(Vn(e))[0]._gsap},bd=function(e,t,n){return(n=e[t])&&xt(n)?e[t]():lu(n)&&e.getAttribute&&e.getAttribute(t)||n},dn=function(e,t){return(e=e.split(",")).forEach(t)||e},yt=function(e){return Math.round(e*1e5)/1e5||0},zt=function(e){return Math.round(e*1e7)/1e7||0},os=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Gx=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Ta=function(){var e=Xi.length,t=Xi.slice(0),n,i;for(vc={},Xi.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},wd=function(e,t,n,i){Xi.length&&!$t&&Ta(),e.render(t,n,$t&&t<0&&(e._initted||e._startAt)),Xi.length&&!$t&&Ta()},Td=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(xd).length<2?t:Ut(e)?e.trim():e},Ed=function(e){return e},Hn=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Vx=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Pr=function(e,t){for(var n in t)e[n]=t[n];return e},mh=function a(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ci(t[n])?a(e[n]||(e[n]={}),t[n]):t[n]);return e},Ea=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},qs=function(e){var t=e.parent||mt,n=e.keyframes?Vx(jt(e.keyframes)):Hn;if(fn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Wx=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Cd=function(e,t,n,i,r){var o=e[i],s;if(r)for(s=t[r];o&&o[r]>s;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Ba=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Ji=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},yr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Hx=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},yc=function(e,t,n,i){return e._startAt&&($t?e._startAt.revert(la):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Xx=function a(e){return!e||e._ts&&a(e.parent)},gh=function(e){return e._repeat?_s(e._tTime,e=e.duration()+e._rDelay)*e:0},_s=function(e,t){var n=Math.floor(e/=t);return e&&n===e?n-1:n},Ca=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ga=function(e){return e._end=zt(e._start+(e._tDur/Math.abs(e._ts||e._rts||ct)||0))},Va=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=zt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ga(e),n._dirty||yr(n,e)),e},Ad=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Ca(e.rawTime(),t),(!t._dur||xo(0,t.totalDuration(),n)-t._tTime>ct)&&t.render(n,!0)),yr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-ct}},ii=function(e,t,n,i){return t.parent&&Ji(t),t._start=zt((Ti(n)?n:n||e!==mt?On(e,n,t):e._time)+t._delay),t._end=zt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Cd(e,t,"_first","_last",e._sort?"_start":0),Mc(t)||(e._recent=t),i||Ad(e,t),e._ts<0&&Va(e,e._tTime),e},Pd=function(e,t){return(Rn.ScrollTrigger||hu("scrollTrigger",t))&&Rn.ScrollTrigger.create(t,e)},Dd=function(e,t,n,i,r){if(gu(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!$t&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Sd!==An.frame)return Xi.push(e),e._lazy=[r,i],1},qx=function a(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||a(t))},Mc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Yx=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&qx(e)&&!(!e._initted&&Mc(e))||(e._ts<0||e._dp._ts<0)&&!Mc(e))?0:1,s=e._rDelay,l=0,c,u,d;if(s&&e._repeat&&(l=xo(0,e._tDur,t),u=_s(l,s),e._yoyo&&u&1&&(o=1-o),u!==_s(e._tTime,s)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||$t||i||e._zTime===ct||!t&&e._zTime){if(!e._initted&&Dd(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?ct:0),n||(n=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&yc(e,t,n,!0),e._onUpdate&&!n&&Dn(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Dn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Ji(e,1),!n&&!$t&&(Dn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},$x=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},xs=function(e,t,n,i){var r=e._repeat,o=zt(t)||0,s=e._tTime/e._tDur;return s&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:zt(o*(r+1)+e._rDelay*r):o,s>0&&!i&&Va(e,e._tTime=e._tDur*s),e.parent&&Ga(e),n||yr(e.parent,e),e},_h=function(e){return e instanceof nn?yr(e):xs(e,e._dur)},jx={_start:0,endTime:so,totalDuration:so},On=function a(e,t,n){var i=e.labels,r=e._recent||jx,o=e.duration()>=Gn?r.endTime(!1):e._dur,s,l,c;return Ut(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",s=t.indexOf("="),l==="<"||l===">"?(s>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(s<0?r:n).totalDuration()/100:1)):s<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(s-1)+t.substr(s+1)),c&&n&&(l=l/100*(jt(n)?n[0]:n).totalDuration()),s>1?a(e,t.substr(0,s-1),n)+l:o+l)):t==null?o:+t},Ys=function(e,t,n){var i=Ti(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],s,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(s=o,l=n;l&&!("immediateRender"in s);)s=l.vars.defaults||{},l=fn(l.vars.inherit)&&l.parent;o.immediateRender=fn(s.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new Tt(t[0],o,t[r+1])},tr=function(e,t){return e||e===0?t(e):t},xo=function(e,t,n){return n<e?e:n>t?t:n},Yt=function(e,t){return!Ut(e)||!(t=Ux.exec(e))?"":t[1]},Zx=function(e,t,n){return tr(n,function(i){return xo(e,t,i)})},Sc=[].slice,Ld=function(e,t){return e&&ci(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ci(e[0]))&&!e.nodeType&&e!==ei},Kx=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return Ut(i)&&!t||Ld(i,1)?(r=n).push.apply(r,Vn(i)):n.push(i)})||n},Vn=function(e,t,n){return dt&&!t&&dt.selector?dt.selector(e):Ut(e)&&!n&&(xc||!vs())?Sc.call((t||uu).querySelectorAll(e),0):jt(e)?Kx(e,n):Ld(e)?Sc.call(e,0):e?[e]:[]},bc=function(e){return e=Vn(e)[0]||ro("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Vn(t,n.querySelectorAll?n:n===e?ro("Invalid scope")||uu.createElement("div"):e)}},Rd=function(e){return e.sort(function(){return .5-Math.random()})},Id=function(e){if(xt(e))return e;var t=ci(e)?e:{each:e},n=Mr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},s=i>0&&i<1,l=isNaN(i)||s,c=t.axis,u=i,d=i;return Ut(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!s&&l&&(u=i[0],d=i[1]),function(h,p,g){var f=(g||t).length,m=o[f],_,S,y,M,v,C,E,x,w;if(!m){if(w=t.grid==="auto"?0:(t.grid||[1,Gn])[1],!w){for(E=-Gn;E<(E=g[w++].getBoundingClientRect().left)&&w<f;);w<f&&w--}for(m=o[f]=[],_=l?Math.min(w,f)*u-.5:i%w,S=w===Gn?0:l?f*d/w-.5:i/w|0,E=0,x=Gn,C=0;C<f;C++)y=C%w-_,M=S-(C/w|0),m[C]=v=c?Math.abs(c==="y"?M:y):pd(y*y+M*M),v>E&&(E=v),v<x&&(x=v);i==="random"&&Rd(m),m.max=E-x,m.min=x,m.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(w>f?f-1:c?c==="y"?f/w:w:Math.max(w,f/w))||0)*(i==="edges"?-1:1),m.b=f<0?r-f:r,m.u=Yt(t.amount||t.each)||0,n=n&&f<0?Wd(n):n}return f=(m[h]-m.min)/m.max||0,zt(m.b+(n?n(f):f)*m.v)+m.u}},wc=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=zt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Ti(n)?0:Yt(n))}},Fd=function(e,t){var n=jt(e),i,r;return!n&&ci(e)&&(i=n=e.radius||Gn,e.values?(e=Vn(e.values),(r=!Ti(e[0]))&&(i*=i)):e=wc(e.increment)),tr(t,n?xt(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var s=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Gn,u=0,d=e.length,h,p;d--;)r?(h=e[d].x-s,p=e[d].y-l,h=h*h+p*p):h=Math.abs(e[d]-s),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:o,r||u===o||Ti(o)?u:u+Yt(o)}:wc(e))},Od=function(e,t,n,i){return tr(jt(e)?!t:n===!0?!!(n=0):!i,function(){return jt(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},Jx=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},Qx=function(e,t){return function(n){return e(parseFloat(n))+(t||Yt(n))}},ev=function(e,t,n){return Nd(e,t,0,1,n)},zd=function(e,t,n){return tr(n,function(i){return e[~~t(i)]})},tv=function a(e,t,n){var i=t-e;return jt(e)?zd(e,a(0,e.length),t):tr(n,function(r){return(i+(r-e)%i)%i+e})},nv=function a(e,t,n){var i=t-e,r=i*2;return jt(e)?zd(e,a(0,e.length-1),t):tr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},oo=function(e){for(var t=0,n="",i,r,o,s;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),s=e.charAt(i+7)==="[",r=e.substr(i+7,o-i-7).match(s?xd:_c),n+=e.substr(t,i-t)+Od(s?r:+r[0],s?0:+r[1],+r[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},Nd=function(e,t,n,i,r){var o=t-e,s=i-n;return tr(r,function(l){return n+((l-e)/o*s||0)})},iv=function a(e,t,n,i){var r=isNaN(e+t)?0:function(p){return(1-p)*e+p*t};if(!r){var o=Ut(e),s={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(jt(e)&&!jt(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(a(e[c-1],e[c]));d--,r=function(g){g*=d;var f=Math.min(h,~~g);return u[f](g-f)},n=t}else i||(e=Pr(jt(e)?[]:{},e));if(!u){for(l in t)mu.call(s,e,l,"get",t[l]);r=function(g){return vu(g,s)||(o?e.p:e)}}}return tr(n,r)},xh=function(e,t,n){var i=e.labels,r=Gn,o,s,l;for(o in i)s=i[o]-t,s<0==!!n&&s&&r>(s=Math.abs(s))&&(l=o,r=s);return l},Dn=function(e,t,n){var i=e.vars,r=i[t],o=dt,s=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Xi.length&&Ta(),s&&(dt=s),u=l?r.apply(c,l):r.call(c),dt=o,u},ks=function(e){return Ji(e),e.scrollTrigger&&e.scrollTrigger.kill(!!$t),e.progress()<1&&Dn(e,"onInterrupt"),e},rs,Ud=[],kd=function(e){if(e)if(e=!e.name&&e.default||e,cu()||e.headless){var t=e.name,n=xt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:so,render:vu,add:mu,kill:vv,modifier:xv,rawVars:0},o={targetTest:0,get:0,getSetter:xu,aliases:{},register:0};if(vs(),e!==i){if(Tn[t])return;Hn(i,Hn(Ea(e,r),o)),Pr(i.prototype,Pr(r,Ea(e,o))),Tn[i.prop=t]=i,e.targetTest&&(ca.push(i),fu[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Md(t,i),e.register&&e.register(gn,i,pn)}else Ud.push(e)},st=255,Bs={aqua:[0,st,st],lime:[0,st,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,st],navy:[0,0,128],white:[st,st,st],olive:[128,128,0],yellow:[st,st,0],orange:[st,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[st,0,0],pink:[st,192,203],cyan:[0,st,st],transparent:[st,st,st,0]},yl=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*st+.5|0},Bd=function(e,t,n){var i=e?Ti(e)?[e>>16,e>>8&st,e&st]:0:Bs.black,r,o,s,l,c,u,d,h,p,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Bs[e])i=Bs[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),s=e.charAt(3),e="#"+r+r+o+o+s+s+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&st,i&st,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&st,e&st]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(_c),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=yl(l+1/3,r,o),i[1]=yl(l,r,o),i[2]=yl(l-1/3,r,o);else if(~e.indexOf("="))return i=e.match(gd),n&&i.length<4&&(i[3]=1),i}else i=e.match(_c)||Bs.transparent;i=i.map(Number)}return t&&!g&&(r=i[0]/st,o=i[1]/st,s=i[2]/st,d=Math.max(r,o,s),h=Math.min(r,o,s),u=(d+h)/2,d===h?l=c=0:(p=d-h,c=u>.5?p/(2-d-h):p/(d+h),l=d===r?(o-s)/p+(o<s?6:0):d===o?(s-r)/p+2:(r-o)/p+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Gd=function(e){var t=[],n=[],i=-1;return e.split(qi).forEach(function(r){var o=r.match(is)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},vh=function(e,t,n){var i="",r=(e+i).match(qi),o=t?"hsla(":"rgba(",s=0,l,c,u,d;if(!r)return e;if(r=r.map(function(h){return(h=Bd(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Gd(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(qi,"1").split(is),d=c.length-1;s<d;s++)i+=c[s]+(~l.indexOf(s)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(qi),d=c.length-1;s<d;s++)i+=c[s]+r[s];return i+c[d]},qi=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Bs)a+="|"+e+"\\b";return new RegExp(a+")","gi")})(),rv=/hsl[a]?\(/,Vd=function(e){var t=e.join(" "),n;if(qi.lastIndex=0,qi.test(t))return n=rv.test(t),e[1]=vh(e[1],n),e[0]=vh(e[0],n,Gd(e[1])),!0},ao,An=(function(){var a=Date.now,e=500,t=33,n=a(),i=n,r=1e3/240,o=r,s=[],l,c,u,d,h,p,g=function f(m){var _=a()-i,S=m===!0,y,M,v,C;if((_>e||_<0)&&(n+=_-t),i+=_,v=i-n,y=v-o,(y>0||S)&&(C=++d.frame,h=v-d.time*1e3,d.time=v=v/1e3,o+=y+(y>=r?4:r-y),M=1),S||(l=c(f)),M)for(p=0;p<s.length;p++)s[p](v,h,C,m)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){vd&&(!xc&&cu()&&(ei=xc=window,uu=ei.document||{},Rn.gsap=gn,(ei.gsapVersions||(ei.gsapVersions=[])).push(gn.version),yd(wa||ei.GreenSockGlobals||!ei.gsap&&ei||{}),Ud.forEach(kd)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},ao=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ao=0,c=so},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){r=1e3/(m||240),o=d.time*1e3+r},add:function(m,_,S){var y=_?function(M,v,C,E){m(M,v,C,E),d.remove(y)}:m;return d.remove(m),s[S?"unshift":"push"](y),vs(),y},remove:function(m,_){~(_=s.indexOf(m))&&s.splice(_,1)&&p>=_&&p--},_listeners:s},d})(),vs=function(){return!ao&&An.wake()},nt={},sv=/^[\d.\-M][\d.\-,\s]/,ov=/["']/g,av=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,s,l,c;r<o;r++)l=n[r],s=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,s),t[i]=isNaN(c)?c.replace(ov,"").trim():+c,i=l.substr(s+1).trim();return t},lv=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},cv=function(e){var t=(e+"").split("("),n=nt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[av(t[1])]:lv(e).split(",").map(Td)):nt._CE&&sv.test(e)?nt._CE("",e):n},Wd=function(e){return function(t){return 1-e(1-t)}},Hd=function a(e,t){for(var n=e._first,i;n;)n instanceof nn?a(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?a(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},Mr=function(e,t){return e&&(xt(e)?e:nt[e]||cv(e))||t},Or=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return dn(e,function(s){nt[s]=Rn[s]=r,nt[o=s.toLowerCase()]=n;for(var l in r)nt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=nt[s+"."+l]=r[l]}),r},Xd=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Ml=function a(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/gc*(Math.asin(1/i)||0),s=function(u){return u===1?1:i*Math.pow(2,-10*u)*Nx((u-o)*r)+1},l=e==="out"?s:e==="in"?function(c){return 1-s(1-c)}:Xd(s);return r=gc/r,l.config=function(c,u){return a(e,c,u)},l},Sl=function a(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Xd(n);return i.config=function(r){return a(e,r)},i};dn("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,e){var t=e<5?e+1:e;Or(a+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});nt.Linear.easeNone=nt.none=nt.Linear.easeIn;Or("Elastic",Ml("in"),Ml("out"),Ml());(function(a,e){var t=1/e,n=2*t,i=2.5*t,r=function(s){return s<t?a*s*s:s<n?a*Math.pow(s-1.5/e,2)+.75:s<i?a*(s-=2.25/e)*s+.9375:a*Math.pow(s-2.625/e,2)+.984375};Or("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Or("Expo",function(a){return a?Math.pow(2,10*(a-1)):0});Or("Circ",function(a){return-(pd(1-a*a)-1)});Or("Sine",function(a){return a===1?1:-zx(a*Fx)+1});Or("Back",Sl("in"),Sl("out"),Sl());nt.SteppedEase=nt.steps=Rn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-ct;return function(s){return((i*xo(0,o,s)|0)+r)*n}}};gs.ease=nt["quad.out"];dn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return du+=a+","+a+"Params,"});var qd=function(e,t){this.id=Ox++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:bd,this.set=t?t.getSetter:xu},lo=(function(){function a(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,xs(this,+t.duration,1,1),this.data=t.data,dt&&(this._ctx=dt,dt.data.push(this)),ao||An.wake()}var e=a.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,xs(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(vs(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Va(this,n),!r._dp||r.parent||Ad(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ii(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ct||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),wd(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+gh(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+gh(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?_s(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-ct?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Ca(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-ct?0:this._rts,this.totalTime(xo(-Math.abs(this._delay),this._tDur,r),i!==!1),Ga(this),Hx(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(vs(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==ct&&(this._tTime-=ct)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ii(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(fn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ca(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Bx);var i=$t;return $t=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),$t=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,_h(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,_h(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(On(this,n),fn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,fn(i))},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ct:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-ct,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-ct)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(r){var o=xt(n)?n:Ed,s=function(){var c=i.then;i.then=null,xt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),r(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?s():i._prom=s})},e.kill=function(){ks(this)},a})();Hn(lo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ct,_prom:0,_ps:!1,_rts:1});var nn=(function(a){dd(e,a);function e(n,i){var r;return n===void 0&&(n={}),r=a.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=fn(n.sortChildren),mt&&ii(n.parent||mt,gi(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Pd(gi(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return Ys(0,arguments,this),this},t.from=function(i,r,o){return Ys(1,arguments,this),this},t.fromTo=function(i,r,o,s){return Ys(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,qs(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Tt(i,r,On(this,o),1),this},t.call=function(i,r,o){return ii(this,Tt.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,s,l,c,u){return o.duration=r,o.stagger=o.stagger||s,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Tt(i,o,On(this,l)),this},t.staggerFrom=function(i,r,o,s,l,c,u){return o.runBackwards=1,qs(o).immediateRender=fn(o.immediateRender),this.staggerTo(i,r,o,s,l,c,u)},t.staggerFromTo=function(i,r,o,s,l,c,u,d){return s.startAt=o,qs(s).immediateRender=fn(s.immediateRender),this.staggerTo(i,r,s,l,c,u,d)},t.render=function(i,r,o){var s=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:zt(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,p,g,f,m,_,S,y,M,v,C,E;if(this!==mt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(s!==this._time&&c&&(u+=this._time-s,i+=this._time-s),h=u,M=this._start,y=this._ts,_=!y,d&&(c||(s=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(C=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(h=zt(u%m),u===l?(f=this._repeat,h=c):(f=~~(u/m),f&&f===u/m&&(h=c,f--),h>c&&(h=c)),v=_s(this._tTime,m),!s&&this._tTime&&v!==f&&this._tTime-v*m-this._dur<=0&&(v=f),C&&f&1&&(h=c-h,E=1),f!==v&&!this._lock){var x=C&&v&1,w=x===(C&&f&1);if(f<v&&(x=!x),s=x?0:u%c?c:u,this._lock=1,this.render(s||(E?0:zt(f*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Dn(this,"onRepeat"),this.vars.repeatRefresh&&!E&&(this.invalidate()._lock=1),s&&s!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,w&&(this._lock=2,s=x?c:-1e-4,this.render(s,!0),this.vars.repeatRefresh&&!E&&this.invalidate()),this._lock=0,!this._ts&&!_)return this;Hd(this,E)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(S=$x(this,zt(s),zt(h)),S&&(u-=h-(h=S._start))),this._tTime=u,this._time=h,this._act=!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,s=0),!s&&h&&!r&&!f&&(Dn(this,"onStart"),this._tTime!==u))return this;if(h>=s&&i>=0)for(p=this._first;p;){if(g=p._next,(p._act||h>=p._start)&&p._ts&&S!==p){if(p.parent!==this)return this.render(i,r,o);if(p.render(p._ts>0?(h-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(h-p._start)*p._ts,r,o),h!==this._time||!this._ts&&!_){S=0,g&&(u+=this._zTime=-ct);break}}p=g}else{p=this._last;for(var L=i<0?i:h;p;){if(g=p._prev,(p._act||L<=p._end)&&p._ts&&S!==p){if(p.parent!==this)return this.render(i,r,o);if(p.render(p._ts>0?(L-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(L-p._start)*p._ts,r,o||$t&&(p._initted||p._startAt)),h!==this._time||!this._ts&&!_){S=0,g&&(u+=this._zTime=L?-ct:ct);break}}p=g}}if(S&&!r&&(this.pause(),S.render(h>=s?0:-ct)._zTime=h>=s?1:-1,this._ts))return this._start=M,Ga(this),this.render(i,r,o);this._onUpdate&&!r&&Dn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&s)&&(M===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Ji(this,1),!r&&!(i<0&&!s)&&(u||s||!l)&&(Dn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(Ti(r)||(r=On(this,r,i)),!(i instanceof lo)){if(jt(i))return i.forEach(function(s){return o.add(s,r)}),this;if(Ut(i))return this.addLabel(i,r);if(xt(i))i=Tt.delayedCall(0,i);else return this}return this!==i?ii(this,i,r):this},t.getChildren=function(i,r,o,s){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),s===void 0&&(s=-Gn);for(var l=[],c=this._first;c;)c._start>=s&&(c instanceof Tt?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return Ut(i)?this.removeLabel(i):xt(i)?this.killTweensOf(i):(Ba(this,i),i===this._recent&&(this._recent=this._last),yr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=zt(An.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),a.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=On(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var s=Tt.delayedCall(0,r||so,o);return s.data="isPause",this._hasPause=1,ii(this,s,On(this,i))},t.removePause=function(i){var r=this._first;for(i=On(this,i);r;)r._start===i&&r.data==="isPause"&&Ji(r),r=r._next},t.killTweensOf=function(i,r,o){for(var s=this.getTweensOf(i,o),l=s.length;l--;)Ui!==s[l]&&s[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],s=Vn(i),l=this._first,c=Ti(r),u;l;)l instanceof Tt?Gx(l._targets,s)&&(c?(!Ui||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(s,r)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,s=On(o,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,p,g=Tt.to(o,Hn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:s,overwrite:"auto",duration:r.duration||Math.abs((s-(c&&"time"in c?c.time:o._time))/o.timeScale())||ct,onStart:function(){if(o.pause(),!p){var m=r.duration||Math.abs((s-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&xs(g,m,0,1).render(g._time,!0,!0),p=1}u&&u.apply(g,d||[])}},r));return h?g.render(0):g},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,Hn({startAt:{time:On(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),xh(this,On(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),xh(this,On(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ct)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);for(var s=this._first,l=this.labels,c;s;)s._start>=o&&(s._start+=i,s._end+=i),s=s._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return yr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return a.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),yr(this)},t.totalDuration=function(i){var r=0,o=this,s=o._last,l=Gn,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;s;)c=s._prev,s._dirty&&s.totalDuration(),u=s._start,u>l&&o._sort&&s._ts&&!o._lock?(o._lock=1,ii(o,s,u-s._delay,1)._lock=0):l=u,u<0&&s._ts&&(r-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),s._end>r&&s._ts&&(r=s._end),s=c;xs(o,o===mt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(mt._ts&&(wd(mt,Ca(i,mt)),Sd=An.frame),An.frame>=ph){ph+=Ln.autoSleep||120;var r=mt._first;if((!r||!r._ts)&&Ln.autoSleep&&An._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||An.sleep()}}},e})(lo);Hn(nn.prototype,{_lock:0,_hasPause:0,_forcing:0});var uv=function(e,t,n,i,r,o,s){var l=new pn(this._pt,e,t,0,1,Jd,null,r),c=0,u=0,d,h,p,g,f,m,_,S;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=oo(i)),o&&(S=[n,i],o(S,e,t),n=S[0],i=S[1]),h=n.match(xl)||[];d=xl.exec(i);)g=d[0],f=i.substring(c,d.index),p?p=(p+1)%5:f.substr(-5)==="rgba("&&(p=1),g!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:f||u===1?f:",",s:m,c:g.charAt(1)==="="?os(m,g)-m:parseFloat(g)-m,m:p&&p<4?Math.round:0},c=xl.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=s,(_d.test(i)||_)&&(l.e=0),this._pt=l,l},mu=function(e,t,n,i,r,o,s,l,c,u){xt(i)&&(i=i(r||0,e,o));var d=e[t],h=n!=="get"?n:xt(d)?c?e[t.indexOf("set")||!xt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,p=xt(d)?c?mv:Zd:_u,g;if(Ut(i)&&(~i.indexOf("random(")&&(i=oo(i)),i.charAt(1)==="="&&(g=os(h,i)+(Yt(h)||0),(g||g===0)&&(i=g))),!u||h!==i||Tc)return!isNaN(h*i)&&i!==""?(g=new pn(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?_v:Kd,0,p),c&&(g.fp=c),s&&g.modifier(s,this,e),this._pt=g):(!d&&!(t in e)&&hu(t,i),uv.call(this,e,t,h,i,p,l||Ln.stringFilter,c))},hv=function(e,t,n,i,r){if(xt(e)&&(e=$s(e,r,t,n,i)),!ci(e)||e.style&&e.nodeType||jt(e)||md(e))return Ut(e)?$s(e,r,t,n,i):e;var o={},s;for(s in e)o[s]=$s(e[s],r,t,n,i);return o},Yd=function(e,t,n,i,r,o){var s,l,c,u;if(Tn[e]&&(s=new Tn[e]).init(r,s.rawVars?t[e]:hv(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new pn(n._pt,r,e,0,1,s.render,s,0,s.priority),n!==rs))for(c=n._ptLookup[n._targets.indexOf(r)],u=s._props.length;u--;)c[s._props[u]]=l;return s},Ui,Tc,gu=function a(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,s=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,p=i.autoRevert,g=e._dur,f=e._startAt,m=e._targets,_=e.parent,S=_&&_.data==="nested"?_.vars.targets:m,y=e._overwrite==="auto"&&!au,M=e.timeline,v,C,E,x,w,L,X,k,F,I,B,Z,W;if(M&&(!h||!r)&&(r="none"),e._ease=Mr(r,gs.ease),e._yEase=d?Wd(Mr(d===!0?r:d,gs.ease)):0,d&&e._yoyo&&!e._repeat&&(d=e._yEase,e._yEase=e._ease,e._ease=d),e._from=!M&&!!i.runBackwards,!M||h&&!i.stagger){if(k=m[0]?vr(m[0]).harness:0,Z=k&&i[k.prop],v=Ea(i,fu),f&&(f._zTime<0&&f.progress(1),t<0&&u&&s&&!p?f.render(-1,!0):f.revert(u&&g?la:kx),f._lazy=0),o){if(Ji(e._startAt=Tt.set(m,Hn({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!f&&fn(l),startAt:null,delay:0,onUpdate:c&&function(){return Dn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&($t||!s&&!p)&&e._startAt.revert(la),s&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!f){if(t&&(s=!1),E=Hn({overwrite:!1,data:"isFromStart",lazy:s&&!f&&fn(l),immediateRender:s,stagger:0,parent:_},v),Z&&(E[k.prop]=Z),Ji(e._startAt=Tt.set(m,E)),e._startAt._dp=0,e._startAt._sat=e,t<0&&($t?e._startAt.revert(la):e._startAt.render(-1,!0)),e._zTime=t,!s)a(e._startAt,ct,ct);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&fn(l)||l&&!g,C=0;C<m.length;C++){if(w=m[C],X=w._gsap||pu(m)[C]._gsap,e._ptLookup[C]=I={},vc[X.id]&&Xi.length&&Ta(),B=S===m?C:S.indexOf(w),k&&(F=new k).init(w,Z||v,e,B,S)!==!1&&(e._pt=x=new pn(e._pt,w,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(G){I[G]=x}),F.priority&&(L=1)),!k||Z)for(E in v)Tn[E]&&(F=Yd(E,v,e,B,w,S))?F.priority&&(L=1):I[E]=x=mu.call(e,w,E,"get",v[E],B,S,0,i.stringFilter);e._op&&e._op[C]&&e.kill(w,e._op[C]),y&&e._pt&&(Ui=e,mt.killTweensOf(w,I,e.globalTime(t)),W=!e.parent,Ui=0),e._pt&&l&&(vc[X.id]=1)}L&&Qd(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!W,h&&t<=0&&M.render(Gn,!0,!0)},fv=function(e,t,n,i,r,o,s,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,p;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,p=e._targets.length;p--;){if(u=h[p][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Tc=1,e.vars[t]="+=0",gu(e,s),Tc=0,l?ro(t+" not eligible for reset"):1;c.push(u)}for(p=c.length;p--;)d=c[p],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=yt(n)+Yt(d.e)),d.b&&(d.b=u.s+Yt(d.b))},dv=function(e,t){var n=e[0]?vr(e[0]).harness:0,i=n&&n.aliases,r,o,s,l;if(!i)return t;r=Pr({},t);for(o in i)if(o in r)for(l=i[o].split(","),s=l.length;s--;)r[l[s]]=r[o];return r},pv=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,s;if(jt(t))s=n[e]||(n[e]=[]),t.forEach(function(l,c){return s.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)s=n[o]||(n[o]=[]),o==="ease"||s.push({t:parseFloat(e),v:t[o],e:r})},$s=function(e,t,n,i,r){return xt(e)?e.call(t,n,i,r):Ut(e)&&~e.indexOf("random(")?oo(e):e},$d=du+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",jd={};dn($d+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return jd[a]=1});var Tt=(function(a){dd(e,a);function e(n,i,r,o){var s;typeof i=="number"&&(r.duration=i,i=r,r=null),s=a.call(this,o?i:qs(i))||this;var l=s.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,p=l.overwrite,g=l.keyframes,f=l.defaults,m=l.scrollTrigger,_=l.yoyoEase,S=i.parent||mt,y=(jt(n)||md(n)?Ti(n[0]):"length"in i)?[n]:Vn(n),M,v,C,E,x,w,L,X;if(s._targets=y.length?pu(y):ro("GSAP target "+n+" not found. https://gsap.com",!Ln.nullTargetWarn)||[],s._ptLookup=[],s._overwrite=p,g||h||Bo(c)||Bo(u)){if(i=s.vars,M=s.timeline=new nn({data:"nested",defaults:f||{},targets:S&&S.data==="nested"?S.vars.targets:y}),M.kill(),M.parent=M._dp=gi(s),M._start=0,h||Bo(c)||Bo(u)){if(E=y.length,L=h&&Id(h),ci(h))for(x in h)~$d.indexOf(x)&&(X||(X={}),X[x]=h[x]);for(v=0;v<E;v++)C=Ea(i,jd),C.stagger=0,_&&(C.yoyoEase=_),X&&Pr(C,X),w=y[v],C.duration=+$s(c,gi(s),v,w,y),C.delay=(+$s(u,gi(s),v,w,y)||0)-s._delay,!h&&E===1&&C.delay&&(s._delay=u=C.delay,s._start+=u,C.delay=0),M.to(w,C,L?L(v,w,y):0),M._ease=nt.none;M.duration()?c=u=0:s.timeline=0}else if(g){qs(Hn(M.vars.defaults,{ease:"none"})),M._ease=Mr(g.ease||i.ease||"none");var k=0,F,I,B;if(jt(g))g.forEach(function(Z){return M.to(y,Z,">")}),M.duration();else{C={};for(x in g)x==="ease"||x==="easeEach"||pv(x,g[x],C,g.easeEach);for(x in C)for(F=C[x].sort(function(Z,W){return Z.t-W.t}),k=0,v=0;v<F.length;v++)I=F[v],B={ease:I.e,duration:(I.t-(v?F[v-1].t:0))/100*c},B[x]=I.v,M.to(y,B,k),k+=B.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||s.duration(c=M.duration())}else s.timeline=0;return p===!0&&!au&&(Ui=gi(s),mt.killTweensOf(y),Ui=0),ii(S,gi(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),(d||!c&&!g&&s._start===zt(S._time)&&fn(d)&&Xx(gi(s))&&S.data!=="nested")&&(s._tTime=-ct,s.render(Math.max(0,-u)||0)),m&&Pd(gi(s),m),s}var t=e.prototype;return t.render=function(i,r,o){var s=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-ct&&!u?l:i<ct?0:i,h,p,g,f,m,_,S,y,M;if(!c)Yx(this,i,r,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(h=d,y=this.timeline,this._repeat){if(f=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(f*100+i,r,o);if(h=zt(d%f),d===l?(g=this._repeat,h=c):(g=~~(d/f),g&&g===zt(d/f)&&(h=c,g--),h>c&&(h=c)),_=this._yoyo&&g&1,_&&(M=this._yEase,h=c-h),m=_s(this._tTime,f),h===s&&!o&&this._initted&&g===m)return this._tTime=d,this;g!==m&&(y&&this._yEase&&Hd(y,_),this.vars.repeatRefresh&&!_&&!this._lock&&this._time!==f&&this._initted&&(this._lock=o=1,this.render(zt(f*g),!0).invalidate()._lock=0))}if(!this._initted){if(Dd(this,u?i:h,o,r,d))return this._tTime=0,this;if(s!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=S=(M||this._ease)(h/c),this._from&&(this.ratio=S=1-S),h&&!s&&!r&&!g&&(Dn(this,"onStart"),this._tTime!==d))return this;for(p=this._pt;p;)p.r(S,p.d),p=p._next;y&&y.render(i<0?i:y._dur*y._ease(h/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&yc(this,i,r,o),Dn(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!r&&this.parent&&Dn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&yc(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Ji(this,1),!r&&!(u&&!s)&&(d||s||_)&&(Dn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),a.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,s,l){ao||An.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||gu(this,c),u=this._ease(c/this._dur),fv(this,i,r,o,s,u,c,l)?this.resetTo(i,r,o,s,1):(Va(this,0),this.parent||Cd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?ks(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Ui&&Ui.vars.overwrite!==!0)._first||ks(this),this.parent&&o!==this.timeline.totalDuration()&&xs(this,this._dur*this.timeline._tDur/o,0,1),this}var s=this._targets,l=i?Vn(i):s,c=this._ptLookup,u=this._pt,d,h,p,g,f,m,_;if((!r||r==="all")&&Wx(s,l))return r==="all"&&(this._pt=0),ks(this);for(d=this._op=this._op||[],r!=="all"&&(Ut(r)&&(f={},dn(r,function(S){return f[S]=1}),r=f),r=dv(s,r)),_=s.length;_--;)if(~l.indexOf(s[_])){h=c[_],r==="all"?(d[_]=r,g=h,p={}):(p=d[_]=d[_]||{},g=r);for(f in g)m=h&&h[f],m&&((!("kill"in m.d)||m.d.kill(f)===!0)&&Ba(this,m,"_pt"),delete h[f]),p!=="all"&&(p[f]=1)}return this._initted&&!this._pt&&u&&ks(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Ys(1,arguments)},e.delayedCall=function(i,r,o,s){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:s})},e.fromTo=function(i,r,o){return Ys(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return mt.killTweensOf(i,r,o)},e})(lo);Hn(Tt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});dn("staggerTo,staggerFrom,staggerFromTo",function(a){Tt[a]=function(){var e=new nn,t=Sc.call(arguments,0);return t.splice(a==="staggerFromTo"?5:4,0,0),e[a].apply(e,t)}});var _u=function(e,t,n){return e[t]=n},Zd=function(e,t,n){return e[t](n)},mv=function(e,t,n,i){return e[t](i.fp,n)},gv=function(e,t,n){return e.setAttribute(t,n)},xu=function(e,t){return xt(e[t])?Zd:lu(e[t])&&e.setAttribute?gv:_u},Kd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},_v=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Jd=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},vu=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},xv=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},vv=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Ba(this,t,"_pt"):t.dep||(n=1),t=i;return!n},yv=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Qd=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},pn=(function(){function a(t,n,i,r,o,s,l,c,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=s||Kd,this.d=l||this,this.set=c||_u,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=a.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=yv,this.m=n,this.mt=r,this.tween=i},a})();dn(du+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(a){return fu[a]=1});Rn.TweenMax=Rn.TweenLite=Tt;Rn.TimelineLite=Rn.TimelineMax=nn;mt=new nn({sortChildren:!1,defaults:gs,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ln.stringFilter=Vd;var Sr=[],ua={},Mv=[],yh=0,Sv=0,bl=function(e){return(ua[e]||Mv).map(function(t){return t()})},Ec=function(){var e=Date.now(),t=[];e-yh>2&&(bl("matchMediaInit"),Sr.forEach(function(n){var i=n.queries,r=n.conditions,o,s,l,c;for(s in i)o=ei.matchMedia(i[s]).matches,o&&(l=1),o!==r[s]&&(r[s]=o,c=1);c&&(n.revert(),l&&t.push(n))}),bl("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),yh=e,bl("matchMedia"))},ep=(function(){function a(t,n){this.selector=n&&bc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Sv++,t&&this.add(t)}var e=a.prototype;return e.add=function(n,i,r){xt(n)&&(r=i,i=n,n=xt);var o=this,s=function(){var c=dt,u=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=bc(r)),dt=o,d=i.apply(o,arguments),xt(d)&&o._r.push(d),dt=c,o.selector=u,o.isReverted=!1,d};return o.last=s,n===xt?s(o,function(l){return o.add(null,l)}):n?o[n]=s:s},e.ignore=function(n){var i=dt;dt=null,n(this),dt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof a?n.push.apply(n,i.getTweens()):i instanceof Tt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var s=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return s.splice(s.indexOf(u),1)}));for(s.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof nn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Tt)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(s){return s.kill&&s.kill()}),this.clear(),i)for(var o=Sr.length;o--;)Sr[o].id===this.id&&Sr.splice(o,1)},e.revert=function(n){this.kill(n||{})},a})(),bv=(function(){function a(t){this.contexts=[],this.scope=t,dt&&dt.data.push(this)}var e=a.prototype;return e.add=function(n,i,r){ci(n)||(n={matches:n});var o=new ep(0,r||this.scope),s=o.conditions={},l,c,u;dt&&!o.selector&&(o.selector=dt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=ei.matchMedia(n[c]),l&&(Sr.indexOf(o)<0&&Sr.push(o),(s[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ec):l.addEventListener("change",Ec)));return u&&i(o,function(d){return o.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},a})(),Aa={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return kd(i)})},timeline:function(e){return new nn(e)},getTweensOf:function(e,t){return mt.getTweensOf(e,t)},getProperty:function(e,t,n,i){Ut(e)&&(e=Vn(e)[0]);var r=vr(e||{}).get,o=n?Ed:Td;return n==="native"&&(n=""),e&&(t?o((Tn[t]&&Tn[t].get||r)(e,t,n,i)):function(s,l,c){return o((Tn[s]&&Tn[s].get||r)(e,s,l,c))})},quickSetter:function(e,t,n){if(e=Vn(e),e.length>1){var i=e.map(function(u){return gn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}e=e[0]||{};var o=Tn[t],s=vr(e),l=s.harness&&(s.harness.aliases||{})[t]||t,c=o?function(u){var d=new o;rs._pt=0,d.init(e,n?u+n:u,rs,0,[e]),d.render(1,d),rs._pt&&vu(1,rs)}:s.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,s,1)}},quickTo:function(e,t,n){var i,r=gn.to(e,Pr((i={},i[t]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return r.resetTo(t,l,c,u)};return o.tween=r,o},isTweening:function(e){return mt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Mr(e.ease,gs.ease)),mh(gs,e||{})},config:function(e){return mh(Ln,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(s){return s&&!Tn[s]&&!Rn[s]&&ro(t+" effect requires "+s+" plugin.")}),vl[t]=function(s,l,c){return n(Vn(s),Hn(l||{},r),c)},o&&(nn.prototype[t]=function(s,l,c){return this.add(vl[t](s,ci(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){nt[e]=Mr(t)},parseEase:function(e,t){return arguments.length?Mr(e,t):nt},getById:function(e){return mt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new nn(e),i,r;for(n.smoothChildTiming=fn(e.smoothChildTiming),mt.remove(n),n._dp=0,n._time=n._tTime=mt._time,i=mt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Tt&&i.vars.onComplete===i._targets[0]))&&ii(n,i,i._start-i._delay),i=r;return ii(mt,n,0),n},context:function(e,t){return e?new ep(e,t):dt},matchMedia:function(e){return new bv(e)},matchMediaRefresh:function(){return Sr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Ec()},addEventListener:function(e,t){var n=ua[e]||(ua[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ua[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:tv,wrapYoyo:nv,distribute:Id,random:Od,snap:Fd,normalize:ev,getUnit:Yt,clamp:Zx,splitColor:Bd,toArray:Vn,selector:bc,mapRange:Nd,pipe:Jx,unitize:Qx,interpolate:iv,shuffle:Rd},install:yd,effects:vl,ticker:An,updateRoot:nn.updateRoot,plugins:Tn,globalTimeline:mt,core:{PropTween:pn,globals:Md,Tween:Tt,Timeline:nn,Animation:lo,getCache:vr,_removeLinkedListItem:Ba,reverting:function(){return $t},context:function(e){return e&&dt&&(dt.data.push(e),e._ctx=dt),dt},suppressOverwrites:function(e){return au=e}}};dn("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return Aa[a]=Tt[a]});An.add(nn.updateRoot);rs=Aa.to({},{duration:0});var wv=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Tv=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=wv(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},wl=function(e,t){return{name:e,rawVars:1,init:function(i,r,o){o._onInit=function(s){var l,c;if(Ut(r)&&(l={},dn(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}Tv(s,r)}}}},gn=Aa.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,s,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",s=this.add(e,"setAttribute",(l||0)+"",t[o],i,r,0,0,o),s.op=o,s.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)$t?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},wl("roundProps",wc),wl("modifiers"),wl("snap",Fd))||Aa;Tt.version=nn.version=gn.version="3.12.5";vd=1;cu()&&vs();nt.Power0;nt.Power1;nt.Power2;nt.Power3;nt.Power4;nt.Linear;nt.Quad;nt.Cubic;nt.Quart;nt.Quint;nt.Strong;nt.Elastic;nt.Back;nt.SteppedEase;nt.Bounce;nt.Sine;nt.Expo;nt.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Mh,ki,as,yu,pr,Sh,Mu,Ev=function(){return typeof window<"u"},Ei={},cr=180/Math.PI,ls=Math.PI/180,Zr=Math.atan2,bh=1e8,Su=/([A-Z])/g,Cv=/(left|right|width|margin|padding|x)/i,Av=/[\s,\(]\S/,ri={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Cc=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Pv=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Dv=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Lv=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},tp=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},np=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Rv=function(e,t,n){return e.style[t]=n},Iv=function(e,t,n){return e.style.setProperty(t,n)},Fv=function(e,t,n){return e._gsap[t]=n},Ov=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},zv=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},Nv=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},gt="transform",mn=gt+"Origin",Uv=function a(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in Ei&&r){if(this.tfm=this.tfm||{},e!=="transform")e=ri[e]||e,~e.indexOf(",")?e.split(",").forEach(function(s){return n.tfm[s]=_i(i,s)}):this.tfm[e]=o.x?o[e]:_i(i,e),e===mn&&(this.tfm.zOrigin=o.zOrigin);else return ri.transform.split(",").forEach(function(s){return a.call(n,s,t)});if(this.props.indexOf(gt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(mn,t,"")),e=gt}(r||t)&&this.props.push(e,t,r[e])},ip=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},kv=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Su,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Mu(),(!r||!r.isStart)&&!n[gt]&&(ip(n),i.zOrigin&&n[mn]&&(n[mn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},rp=function(e,t){var n={target:e,props:[],revert:kv,save:Uv};return e._gsap||gn.core.getCache(e),t&&t.split(",").forEach(function(i){return n.save(i)}),n},sp,Ac=function(e,t){var n=ki.createElementNS?ki.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ki.createElement(e);return n&&n.style?n:ki.createElement(e)},ai=function a(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Su,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&a(e,ys(t)||t,1)||""},wh="O,Moz,ms,Ms,Webkit".split(","),ys=function(e,t,n){var i=t||pr,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(wh[o]+e in r););return o<0?null:(o===3?"ms":o>=0?wh[o]:"")+e},Pc=function(){Ev()&&window.document&&(Mh=window,ki=Mh.document,as=ki.documentElement,pr=Ac("div")||{style:{}},Ac("div"),gt=ys(gt),mn=gt+"Origin",pr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",sp=!!ys("perspective"),Mu=gn.core.reverting,yu=1)},Tl=function a(e){var t=Ac("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,r=this.style.cssText,o;if(as.appendChild(t),t.appendChild(this),this.style.display="block",e)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=a}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),as.removeChild(t),this.style.cssText=r,o},Th=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},op=function(e){var t;try{t=e.getBBox()}catch{t=Tl.call(e,!0)}return t&&(t.width||t.height)||e.getBBox===Tl||(t=Tl.call(e,!0)),t&&!t.width&&!t.x&&!t.y?{x:+Th(e,["x","cx","x1"])||0,y:+Th(e,["y","cy","y1"])||0,width:0,height:0}:t},ap=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&op(e))},Dr=function(e,t){if(t){var n=e.style,i;t in Ei&&t!==mn&&(t=gt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Su,"-$1").toLowerCase())):n.removeAttribute(t)}},Bi=function(e,t,n,i,r,o){var s=new pn(e._pt,t,n,0,1,o?np:tp);return e._pt=s,s.b=i,s.e=r,e._props.push(n),s},Eh={deg:1,rad:1,turn:1},Bv={grid:1,flex:1},Qi=function a(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",s=pr.style,l=Cv.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",p=i==="%",g,f,m,_;if(i===o||!r||Eh[i]||Eh[o])return r;if(o!=="px"&&!h&&(r=a(e,t,n,"px")),_=e.getCTM&&ap(e),(p||o==="%")&&(Ei[t]||~t.indexOf("adius")))return g=_?e.getBBox()[l?"width":"height"]:e[u],yt(p?r/g*d:r/100*g);if(s[l?"width":"height"]=d+(h?o:i),f=~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(f=(e.ownerSVGElement||{}).parentNode),(!f||f===ki||!f.appendChild)&&(f=ki.body),m=f._gsap,m&&p&&m.width&&l&&m.time===An.time&&!m.uncache)return yt(r/m.width*d);if(p&&(t==="height"||t==="width")){var S=e.style[t];e.style[t]=d+i,g=e[u],S?e.style[t]=S:Dr(e,t)}else(p||o==="%")&&!Bv[ai(f,"display")]&&(s.position=ai(e,"position")),f===e&&(s.position="static"),f.appendChild(pr),g=pr[u],f.removeChild(pr),s.position="absolute";return l&&p&&(m=vr(f),m.time=An.time,m.width=f[u]),yt(h?g*r/d:g&&r?d/g*r:0)},_i=function(e,t,n,i){var r;return yu||Pc(),t in ri&&t!=="transform"&&(t=ri[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ei[t]&&t!=="transform"?(r=uo(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Da(ai(e,mn))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Pa[t]&&Pa[t](e,t,n)||ai(e,t)||bd(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Qi(e,t,r,n)+n:r},Gv=function(e,t,n,i){if(!n||n==="none"){var r=ys(t,e,1),o=r&&ai(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=ai(e,"borderTopColor"))}var s=new pn(this._pt,e.style,t,0,1,Jd),l=0,c=0,u,d,h,p,g,f,m,_,S,y,M,v;if(s.b=n,s.e=i,n+="",i+="",i==="auto"&&(f=e.style[t],e.style[t]=i,i=ai(e,t)||i,f?e.style[t]=f:Dr(e,t)),u=[n,i],Vd(u),n=u[0],i=u[1],h=n.match(is)||[],v=i.match(is)||[],v.length){for(;d=is.exec(i);)m=d[0],S=i.substring(l,d.index),g?g=(g+1)%5:(S.substr(-5)==="rgba("||S.substr(-5)==="hsla(")&&(g=1),m!==(f=h[c++]||"")&&(p=parseFloat(f)||0,M=f.substr((p+"").length),m.charAt(1)==="="&&(m=os(p,m)+M),_=parseFloat(m),y=m.substr((_+"").length),l=is.lastIndex-y.length,y||(y=y||Ln.units[t]||M,l===i.length&&(i+=y,s.e+=y)),M!==y&&(p=Qi(e,t,f,y)||0),s._pt={_next:s._pt,p:S||c===1?S:",",s:p,c:_-p,m:g&&g<4||t==="zIndex"?Math.round:0});s.c=l<i.length?i.substring(l,i.length):""}else s.r=t==="display"&&i==="none"?np:tp;return _d.test(i)&&(s.e=0),this._pt=s,s},Ch={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Vv=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Ch[n]||n,t[1]=Ch[i]||i,t.join(" ")},Wv=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,s,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)s=r[c],Ei[s]&&(l=1,s=s==="transformOrigin"?mn:gt),Dr(n,s);l&&(Dr(n,gt),o&&(o.svg&&n.removeAttribute("transform"),uo(n,1),o.uncache=1,ip(i)))}},Pa={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new pn(e._pt,t,n,0,0,Wv);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},co=[1,0,0,1,0,0],lp={},cp=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Ah=function(e){var t=ai(e,gt);return cp(t)?co:t.substr(7).match(gd).map(yt)},bu=function(e,t){var n=e._gsap||vr(e),i=e.style,r=Ah(e),o,s,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?co:r):(r===co&&!e.offsetParent&&e!==as&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent)&&(c=1,s=e.nextElementSibling,as.appendChild(e)),r=Ah(e),l?i.display=l:Dr(e,"display"),c&&(s?o.insertBefore(e,s):o?o.appendChild(e):as.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Dc=function(e,t,n,i,r,o){var s=e._gsap,l=r||bu(e,!0),c=s.xOrigin||0,u=s.yOrigin||0,d=s.xOffset||0,h=s.yOffset||0,p=l[0],g=l[1],f=l[2],m=l[3],_=l[4],S=l[5],y=t.split(" "),M=parseFloat(y[0])||0,v=parseFloat(y[1])||0,C,E,x,w;n?l!==co&&(E=p*m-g*f)&&(x=M*(m/E)+v*(-f/E)+(f*S-m*_)/E,w=M*(-g/E)+v*(p/E)-(p*S-g*_)/E,M=x,v=w):(C=op(e),M=C.x+(~y[0].indexOf("%")?M/100*C.width:M),v=C.y+(~(y[1]||y[0]).indexOf("%")?v/100*C.height:v)),i||i!==!1&&s.smooth?(_=M-c,S=v-u,s.xOffset=d+(_*p+S*f)-_,s.yOffset=h+(_*g+S*m)-S):s.xOffset=s.yOffset=0,s.xOrigin=M,s.yOrigin=v,s.smooth=!!i,s.origin=t,s.originIsAbsolute=!!n,e.style[mn]="0px 0px",o&&(Bi(o,s,"xOrigin",c,M),Bi(o,s,"yOrigin",u,v),Bi(o,s,"xOffset",d,s.xOffset),Bi(o,s,"yOffset",h,s.yOffset)),e.setAttribute("data-svg-origin",M+" "+v)},uo=function(e,t){var n=e._gsap||new qd(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",s="deg",l=getComputedStyle(e),c=ai(e,mn)||"0",u,d,h,p,g,f,m,_,S,y,M,v,C,E,x,w,L,X,k,F,I,B,Z,W,G,te,D,ce,U,Q,ie,le;return u=d=h=f=m=_=S=y=M=0,p=g=1,n.svg=!!(e.getCTM&&ap(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[gt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[gt]!=="none"?l[gt]:"")),i.scale=i.rotate=i.translate="none"),E=bu(e,n.svg),n.svg&&(n.uncache?(G=e.getBBox(),c=n.xOrigin-G.x+"px "+(n.yOrigin-G.y)+"px",W=""):W=!t&&e.getAttribute("data-svg-origin"),Dc(e,W||c,!!W||n.originIsAbsolute,n.smooth!==!1,E)),v=n.xOrigin||0,C=n.yOrigin||0,E!==co&&(X=E[0],k=E[1],F=E[2],I=E[3],u=B=E[4],d=Z=E[5],E.length===6?(p=Math.sqrt(X*X+k*k),g=Math.sqrt(I*I+F*F),f=X||k?Zr(k,X)*cr:0,S=F||I?Zr(F,I)*cr+f:0,S&&(g*=Math.abs(Math.cos(S*ls))),n.svg&&(u-=v-(v*X+C*F),d-=C-(v*k+C*I))):(le=E[6],Q=E[7],D=E[8],ce=E[9],U=E[10],ie=E[11],u=E[12],d=E[13],h=E[14],x=Zr(le,U),m=x*cr,x&&(w=Math.cos(-x),L=Math.sin(-x),W=B*w+D*L,G=Z*w+ce*L,te=le*w+U*L,D=B*-L+D*w,ce=Z*-L+ce*w,U=le*-L+U*w,ie=Q*-L+ie*w,B=W,Z=G,le=te),x=Zr(-F,U),_=x*cr,x&&(w=Math.cos(-x),L=Math.sin(-x),W=X*w-D*L,G=k*w-ce*L,te=F*w-U*L,ie=I*L+ie*w,X=W,k=G,F=te),x=Zr(k,X),f=x*cr,x&&(w=Math.cos(x),L=Math.sin(x),W=X*w+k*L,G=B*w+Z*L,k=k*w-X*L,Z=Z*w-B*L,X=W,B=G),m&&Math.abs(m)+Math.abs(f)>359.9&&(m=f=0,_=180-_),p=yt(Math.sqrt(X*X+k*k+F*F)),g=yt(Math.sqrt(Z*Z+le*le)),x=Zr(B,Z),S=Math.abs(x)>2e-4?x*cr:0,M=ie?1/(ie<0?-ie:ie):0),n.svg&&(W=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!cp(ai(e,gt)),W&&e.setAttribute("transform",W))),Math.abs(S)>90&&Math.abs(S)<270&&(r?(p*=-1,S+=f<=0?180:-180,f+=f<=0?180:-180):(g*=-1,S+=S<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=yt(p),n.scaleY=yt(g),n.rotation=yt(f)+s,n.rotationX=yt(m)+s,n.rotationY=yt(_)+s,n.skewX=S+s,n.skewY=y+s,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[mn]=Da(c)),n.xOffset=n.yOffset=0,n.force3D=Ln.force3D,n.renderTransform=n.svg?Xv:sp?up:Hv,n.uncache=0,n},Da=function(e){return(e=e.split(" "))[0]+" "+e[1]},El=function(e,t,n){var i=Yt(t);return yt(parseFloat(t)+parseFloat(Qi(e,"x",n+"px",i)))+i},Hv=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,up(e,t)},sr="0deg",Fs="0px",or=") ",up=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,s=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,p=n.skewY,g=n.scaleX,f=n.scaleY,m=n.transformPerspective,_=n.force3D,S=n.target,y=n.zOrigin,M="",v=_==="auto"&&e&&e!==1||_===!0;if(y&&(d!==sr||u!==sr)){var C=parseFloat(u)*ls,E=Math.sin(C),x=Math.cos(C),w;C=parseFloat(d)*ls,w=Math.cos(C),o=El(S,o,E*w*-y),s=El(S,s,-Math.sin(C)*-y),l=El(S,l,x*w*-y+y)}m!==Fs&&(M+="perspective("+m+or),(i||r)&&(M+="translate("+i+"%, "+r+"%) "),(v||o!==Fs||s!==Fs||l!==Fs)&&(M+=l!==Fs||v?"translate3d("+o+", "+s+", "+l+") ":"translate("+o+", "+s+or),c!==sr&&(M+="rotate("+c+or),u!==sr&&(M+="rotateY("+u+or),d!==sr&&(M+="rotateX("+d+or),(h!==sr||p!==sr)&&(M+="skew("+h+", "+p+or),(g!==1||f!==1)&&(M+="scale("+g+", "+f+or),S.style[gt]=M||"translate(0, 0)"},Xv=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,s=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,p=n.target,g=n.xOrigin,f=n.yOrigin,m=n.xOffset,_=n.yOffset,S=n.forceCSS,y=parseFloat(o),M=parseFloat(s),v,C,E,x,w;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ls,c*=ls,v=Math.cos(l)*d,C=Math.sin(l)*d,E=Math.sin(l-c)*-h,x=Math.cos(l-c)*h,c&&(u*=ls,w=Math.tan(c-u),w=Math.sqrt(1+w*w),E*=w,x*=w,u&&(w=Math.tan(u),w=Math.sqrt(1+w*w),v*=w,C*=w)),v=yt(v),C=yt(C),E=yt(E),x=yt(x)):(v=d,x=h,C=E=0),(y&&!~(o+"").indexOf("px")||M&&!~(s+"").indexOf("px"))&&(y=Qi(p,"x",o,"px"),M=Qi(p,"y",s,"px")),(g||f||m||_)&&(y=yt(y+g-(g*v+f*E)+m),M=yt(M+f-(g*C+f*x)+_)),(i||r)&&(w=p.getBBox(),y=yt(y+i/100*w.width),M=yt(M+r/100*w.height)),w="matrix("+v+","+C+","+E+","+x+","+y+","+M+")",p.setAttribute("transform",w),S&&(p.style[gt]=w)},qv=function(e,t,n,i,r){var o=360,s=Ut(r),l=parseFloat(r)*(s&&~r.indexOf("rad")?cr:1),c=l-i,u=i+c+"deg",d,h;return s&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*bh)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*bh)%o-~~(c/o)*o)),e._pt=h=new pn(e._pt,t,n,i,c,Pv),h.e=u,h.u="deg",e._props.push(n),h},Ph=function(e,t){for(var n in t)e[n]=t[n];return e},Yv=function(e,t,n){var i=Ph({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,s,l,c,u,d,h,p,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[gt]=t,s=uo(n,1),Dr(n,gt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[gt],o[gt]=t,s=uo(n,1),o[gt]=c);for(l in Ei)c=i[l],u=s[l],c!==u&&r.indexOf(l)<0&&(p=Yt(c),g=Yt(u),d=p!==g?Qi(n,l,c,g):parseFloat(c),h=parseFloat(u),e._pt=new pn(e._pt,s,l,d,h-d,Cc),e._pt.u=g||0,e._props.push(l));Ph(s,i)};dn("padding,margin,Width,Radius",function(a,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(s){return e<2?a+s:"border"+s+a});Pa[e>1?"border"+a:a]=function(s,l,c,u,d){var h,p;if(arguments.length<4)return h=o.map(function(g){return _i(s,g,c)}),p=h.join(" "),p.split(h[0]).length===5?h[0]:p;h=(u+"").split(" "),p={},o.forEach(function(g,f){return p[g]=h[f]=h[f]||h[(f-1)/2|0]}),s.init(l,p,d)}});var hp={name:"css",register:Pc,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,s=e.style,l=n.vars.startAt,c,u,d,h,p,g,f,m,_,S,y,M,v,C,E,x;yu||Pc(),this.styles=this.styles||rp(e),x=this.styles.props,this.tween=n;for(f in t)if(f!=="autoRound"&&(u=t[f],!(Tn[f]&&Yd(f,t,n,i,e,r)))){if(p=typeof u,g=Pa[f],p==="function"&&(u=u.call(n,i,e,r),p=typeof u),p==="string"&&~u.indexOf("random(")&&(u=oo(u)),g)g(this,e,f,u,n)&&(E=1);else if(f.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(f)+"").trim(),u+="",qi.lastIndex=0,qi.test(c)||(m=Yt(c),_=Yt(u)),_?m!==_&&(c=Qi(e,f,c,_)+_):m&&(u+=m),this.add(s,"setProperty",c,u,i,r,0,0,f),o.push(f),x.push(f,0,s[f]);else if(p!=="undefined"){if(l&&f in l?(c=typeof l[f]=="function"?l[f].call(n,i,e,r):l[f],Ut(c)&&~c.indexOf("random(")&&(c=oo(c)),Yt(c+"")||c==="auto"||(c+=Ln.units[f]||Yt(_i(e,f))||""),(c+"").charAt(1)==="="&&(c=_i(e,f))):c=_i(e,f),h=parseFloat(c),S=p==="string"&&u.charAt(1)==="="&&u.substr(0,2),S&&(u=u.substr(2)),d=parseFloat(u),f in ri&&(f==="autoAlpha"&&(h===1&&_i(e,"visibility")==="hidden"&&d&&(h=0),x.push("visibility",0,s.visibility),Bi(this,s,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),f!=="scale"&&f!=="transform"&&(f=ri[f],~f.indexOf(",")&&(f=f.split(",")[0]))),y=f in Ei,y){if(this.styles.save(f),M||(v=e._gsap,v.renderTransform&&!t.parseTransform||uo(e,t.parseTransform),C=t.smoothOrigin!==!1&&v.smooth,M=this._pt=new pn(this._pt,s,gt,0,1,v.renderTransform,v,0,-1),M.dep=1),f==="scale")this._pt=new pn(this._pt,v,"scaleY",v.scaleY,(S?os(v.scaleY,S+d):d)-v.scaleY||0,Cc),this._pt.u=0,o.push("scaleY",f),f+="X";else if(f==="transformOrigin"){x.push(mn,0,s[mn]),u=Vv(u),v.svg?Dc(e,u,0,C,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==v.zOrigin&&Bi(this,v,"zOrigin",v.zOrigin,_),Bi(this,s,f,Da(c),Da(u)));continue}else if(f==="svgOrigin"){Dc(e,u,1,C,0,this);continue}else if(f in lp){qv(this,v,f,h,S?os(h,S+u):u);continue}else if(f==="smoothOrigin"){Bi(this,v,"smooth",v.smooth,u);continue}else if(f==="force3D"){v[f]=u;continue}else if(f==="transform"){Yv(this,u,e);continue}}else f in s||(f=ys(f)||f);if(y||(d||d===0)&&(h||h===0)&&!Av.test(u)&&f in s)m=(c+"").substr((h+"").length),d||(d=0),_=Yt(u)||(f in Ln.units?Ln.units[f]:m),m!==_&&(h=Qi(e,f,c,_)),this._pt=new pn(this._pt,y?v:s,f,h,(S?os(h,S+d):d)-h,!y&&(_==="px"||f==="zIndex")&&t.autoRound!==!1?Lv:Cc),this._pt.u=_||0,m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=Dv);else if(f in s)Gv.call(this,e,f,c,S?S+u:u);else if(f in e)this.add(e,f,c||e[f],S?S+u:u,i,r);else if(f!=="parseTransform"){hu(f,u);continue}y||(f in s?x.push(f,0,s[f]):x.push(f,1,c||e[f])),o.push(f)}}E&&Qd(this)},render:function(e,t){if(t.tween._time||!Mu())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:_i,aliases:ri,getSetter:function(e,t,n){var i=ri[t];return i&&i.indexOf(",")<0&&(t=i),t in Ei&&t!==mn&&(e._gsap.x||_i(e,"x"))?n&&Sh===n?t==="scale"?Ov:Fv:(Sh=n||{})&&(t==="scale"?zv:Nv):e.style&&!lu(e.style[t])?Rv:~t.indexOf("-")?Iv:xu(e,t)},core:{_removeProperty:Dr,_getMatrix:bu}};gn.utils.checkPrefix=ys;gn.core.getStyleSaver=rp;(function(a,e,t,n){var i=dn(a+","+e+","+t,function(r){Ei[r]=1});dn(e,function(r){Ln.units[r]="deg",lp[r]=1}),ri[i[13]]=a+","+e,dn(n,function(r){var o=r.split(":");ri[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");dn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){Ln.units[a]="px"});gn.registerPlugin(hp);var vt=gn.registerPlugin(hp)||gn;vt.core.Tween;function $v(a,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(a,n.key,n)}}function jv(a,e,t){return e&&$v(a.prototype,e),a}/*!
 * Observer 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Bt,ha,Pn,Gi,Vi,cs,fp,ur,js,dp,Mi,$n,pp,mp=function(){return Bt||typeof window<"u"&&(Bt=window.gsap)&&Bt.registerPlugin&&Bt},gp=1,ss=[],Qe=[],li=[],Zs=Date.now,Lc=function(e,t){return t},Zv=function(){var e=js.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,Qe),i.push.apply(i,li),Qe=n,li=i,Lc=function(o,s){return t[o](s)}},Yi=function(e,t){return~li.indexOf(e)&&li[li.indexOf(e)+1][t]},Ks=function(e){return!!~dp.indexOf(e)},Kt=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},Zt=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Go="scrollLeft",Vo="scrollTop",Rc=function(){return Mi&&Mi.isPressed||Qe.cache++},La=function(e,t){var n=function i(r){if(r||r===0){gp&&(Pn.history.scrollRestoration="manual");var o=Mi&&Mi.isPressed;r=i.v=Math.round(r)||(Mi&&Mi.iOS?1:0),e(r),i.cacheID=Qe.cache,o&&Lc("ss",r)}else(t||Qe.cache!==i.cacheID||Lc("ref"))&&(i.cacheID=Qe.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},rn={s:Go,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:La(function(a){return arguments.length?Pn.scrollTo(a,Pt.sc()):Pn.pageXOffset||Gi[Go]||Vi[Go]||cs[Go]||0})},Pt={s:Vo,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:rn,sc:La(function(a){return arguments.length?Pn.scrollTo(rn.sc(),a):Pn.pageYOffset||Gi[Vo]||Vi[Vo]||cs[Vo]||0})},ln=function(e,t){return(t&&t._ctx&&t._ctx.selector||Bt.utils.toArray)(e)[0]||(typeof e=="string"&&Bt.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},er=function(e,t){var n=t.s,i=t.sc;Ks(e)&&(e=Gi.scrollingElement||Vi);var r=Qe.indexOf(e),o=i===Pt.sc?1:2;!~r&&(r=Qe.push(e)-1),Qe[r+o]||Kt(e,"scroll",Rc);var s=Qe[r+o],l=s||(Qe[r+o]=La(Yi(e,n),!0)||(Ks(e)?i:La(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,s||(l.smooth=Bt.getProperty(e,"scrollBehavior")==="smooth"),l},Ic=function(e,t,n){var i=e,r=e,o=Zs(),s=o,l=t||50,c=Math.max(500,l*3),u=function(g,f){var m=Zs();f||m-o>l?(r=i,i=g,s=o,o=m):n?i+=g:i=r+(g-r)/(m-s)*(o-s)},d=function(){r=i=n?0:i,s=o=0},h=function(g){var f=s,m=r,_=Zs();return(g||g===0)&&g!==i&&u(g),o===s||_-s>c?0:(i+(n?m:-m))/((n?_:o)-f)*1e3};return{update:u,reset:d,getVelocity:h}},Os=function(e,t){return t&&!e._gsapAllow&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Dh=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},_p=function(){js=Bt.core.globals().ScrollTrigger,js&&js.core&&Zv()},xp=function(e){return Bt=e||mp(),!ha&&Bt&&typeof document<"u"&&document.body&&(Pn=window,Gi=document,Vi=Gi.documentElement,cs=Gi.body,dp=[Pn,Gi,Vi,cs],Bt.utils.clamp,pp=Bt.core.context||function(){},ur="onpointerenter"in cs?"pointer":"mouse",fp=Mt.isTouch=Pn.matchMedia&&Pn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Pn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,$n=Mt.eventTypes=("ontouchstart"in Vi?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Vi?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return gp=0},500),_p(),ha=1),ha};rn.op=Pt;Qe.cache=0;var Mt=(function(){function a(t){this.init(t)}var e=a.prototype;return e.init=function(n){ha||xp(Bt)||console.warn("Please gsap.registerPlugin(Observer)"),js||_p();var i=n.tolerance,r=n.dragMinimum,o=n.type,s=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,p=n.ignore,g=n.wheelSpeed,f=n.event,m=n.onDragStart,_=n.onDragEnd,S=n.onDrag,y=n.onPress,M=n.onRelease,v=n.onRight,C=n.onLeft,E=n.onUp,x=n.onDown,w=n.onChangeX,L=n.onChangeY,X=n.onChange,k=n.onToggleX,F=n.onToggleY,I=n.onHover,B=n.onHoverEnd,Z=n.onMove,W=n.ignoreCheck,G=n.isNormalizer,te=n.onGestureStart,D=n.onGestureEnd,ce=n.onWheel,U=n.onEnable,Q=n.onDisable,ie=n.onClick,le=n.scrollSpeed,V=n.capture,Ce=n.allowClicks,Me=n.lockAxis,ve=n.onLockAxis;this.target=s=ln(s)||Vi,this.vars=n,p&&(p=Bt.utils.toArray(p)),i=i||1e-9,r=r||0,g=g||1,le=le||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Pn.getComputedStyle(cs).lineHeight)||22);var _e,We,Fe,P,ee,ue,ye,z=this,xe=0,Pe=0,qe=n.passive||!u,Re=er(s,rn),A=er(s,Pt),b=Re(),H=A(),J=~o.indexOf("touch")&&!~o.indexOf("pointer")&&$n[0]==="pointerdown",se=Ks(s),ne=s.ownerDocument||Gi,oe=[0,0,0],ae=[0,0,0],$=0,fe=function(){return $=Zs()},he=function(Ie,He){return(z.event=Ie)&&p&&~p.indexOf(Ie.target)||He&&J&&Ie.pointerType!=="touch"||W&&W(Ie,He)},Ee=function(){z._vx.reset(),z._vy.reset(),We.pause(),d&&d(z)},De=function(){var Ie=z.deltaX=Dh(oe),He=z.deltaY=Dh(ae),me=Math.abs(Ie)>=i,Xe=Math.abs(He)>=i;X&&(me||Xe)&&X(z,Ie,He,oe,ae),me&&(v&&z.deltaX>0&&v(z),C&&z.deltaX<0&&C(z),w&&w(z),k&&z.deltaX<0!=xe<0&&k(z),xe=z.deltaX,oe[0]=oe[1]=oe[2]=0),Xe&&(x&&z.deltaY>0&&x(z),E&&z.deltaY<0&&E(z),L&&L(z),F&&z.deltaY<0!=Pe<0&&F(z),Pe=z.deltaY,ae[0]=ae[1]=ae[2]=0),(P||Fe)&&(Z&&Z(z),Fe&&(S(z),Fe=!1),P=!1),ue&&!(ue=!1)&&ve&&ve(z),ee&&(ce(z),ee=!1),_e=0},Se=function(Ie,He,me){oe[me]+=Ie,ae[me]+=He,z._vx.update(Ie),z._vy.update(He),c?_e||(_e=requestAnimationFrame(De)):De()},ke=function(Ie,He){Me&&!ye&&(z.axis=ye=Math.abs(Ie)>Math.abs(He)?"x":"y",ue=!0),ye!=="y"&&(oe[2]+=Ie,z._vx.update(Ie,!0)),ye!=="x"&&(ae[2]+=He,z._vy.update(He,!0)),c?_e||(_e=requestAnimationFrame(De)):De()},et=function(Ie){if(!he(Ie,1)){Ie=Os(Ie,u);var He=Ie.clientX,me=Ie.clientY,Xe=He-z.x,ze=me-z.y,Ge=z.isDragging;z.x=He,z.y=me,(Ge||Math.abs(z.startX-He)>=r||Math.abs(z.startY-me)>=r)&&(S&&(Fe=!0),Ge||(z.isDragging=!0),ke(Xe,ze),Ge||m&&m(z))}},rt=z.onPress=function(Te){he(Te,1)||Te&&Te.button||(z.axis=ye=null,We.pause(),z.isPressed=!0,Te=Os(Te),xe=Pe=0,z.startX=z.x=Te.clientX,z.startY=z.y=Te.clientY,z._vx.reset(),z._vy.reset(),Kt(G?s:ne,$n[1],et,qe,!0),z.deltaX=z.deltaY=0,y&&y(z))},R=z.onRelease=function(Te){if(!he(Te,1)){Zt(G?s:ne,$n[1],et,!0);var Ie=!isNaN(z.y-z.startY),He=z.isDragging,me=He&&(Math.abs(z.x-z.startX)>3||Math.abs(z.y-z.startY)>3),Xe=Os(Te);!me&&Ie&&(z._vx.reset(),z._vy.reset(),u&&Ce&&Bt.delayedCall(.08,function(){if(Zs()-$>300&&!Te.defaultPrevented){if(Te.target.click)Te.target.click();else if(ne.createEvent){var ze=ne.createEvent("MouseEvents");ze.initMouseEvent("click",!0,!0,Pn,1,Xe.screenX,Xe.screenY,Xe.clientX,Xe.clientY,!1,!1,!1,!1,0,null),Te.target.dispatchEvent(ze)}}})),z.isDragging=z.isGesturing=z.isPressed=!1,d&&He&&!G&&We.restart(!0),_&&He&&_(z),M&&M(z,me)}},K=function(Ie){return Ie.touches&&Ie.touches.length>1&&(z.isGesturing=!0)&&te(Ie,z.isDragging)},re=function(){return(z.isGesturing=!1)||D(z)},de=function(Ie){if(!he(Ie)){var He=Re(),me=A();Se((He-b)*le,(me-H)*le,1),b=He,H=me,d&&We.restart(!0)}},we=function(Ie){if(!he(Ie)){Ie=Os(Ie,u),ce&&(ee=!0);var He=(Ie.deltaMode===1?l:Ie.deltaMode===2?Pn.innerHeight:1)*g;Se(Ie.deltaX*He,Ie.deltaY*He,0),d&&!G&&We.restart(!0)}},je=function(Ie){if(!he(Ie)){var He=Ie.clientX,me=Ie.clientY,Xe=He-z.x,ze=me-z.y;z.x=He,z.y=me,P=!0,d&&We.restart(!0),(Xe||ze)&&ke(Xe,ze)}},ut=function(Ie){z.event=Ie,I(z)},at=function(Ie){z.event=Ie,B(z)},_n=function(Ie){return he(Ie)||Os(Ie,u)&&ie(z)};We=z._dc=Bt.delayedCall(h||.25,Ee).pause(),z.deltaX=z.deltaY=0,z._vx=Ic(0,50,!0),z._vy=Ic(0,50,!0),z.scrollX=Re,z.scrollY=A,z.isDragging=z.isGesturing=z.isPressed=!1,pp(this),z.enable=function(Te){return z.isEnabled||(Kt(se?ne:s,"scroll",Rc),o.indexOf("scroll")>=0&&Kt(se?ne:s,"scroll",de,qe,V),o.indexOf("wheel")>=0&&Kt(s,"wheel",we,qe,V),(o.indexOf("touch")>=0&&fp||o.indexOf("pointer")>=0)&&(Kt(s,$n[0],rt,qe,V),Kt(ne,$n[2],R),Kt(ne,$n[3],R),Ce&&Kt(s,"click",fe,!0,!0),ie&&Kt(s,"click",_n),te&&Kt(ne,"gesturestart",K),D&&Kt(ne,"gestureend",re),I&&Kt(s,ur+"enter",ut),B&&Kt(s,ur+"leave",at),Z&&Kt(s,ur+"move",je)),z.isEnabled=!0,Te&&Te.type&&rt(Te),U&&U(z)),z},z.disable=function(){z.isEnabled&&(ss.filter(function(Te){return Te!==z&&Ks(Te.target)}).length||Zt(se?ne:s,"scroll",Rc),z.isPressed&&(z._vx.reset(),z._vy.reset(),Zt(G?s:ne,$n[1],et,!0)),Zt(se?ne:s,"scroll",de,V),Zt(s,"wheel",we,V),Zt(s,$n[0],rt,V),Zt(ne,$n[2],R),Zt(ne,$n[3],R),Zt(s,"click",fe,!0),Zt(s,"click",_n),Zt(ne,"gesturestart",K),Zt(ne,"gestureend",re),Zt(s,ur+"enter",ut),Zt(s,ur+"leave",at),Zt(s,ur+"move",je),z.isEnabled=z.isPressed=z.isDragging=!1,Q&&Q(z))},z.kill=z.revert=function(){z.disable();var Te=ss.indexOf(z);Te>=0&&ss.splice(Te,1),Mi===z&&(Mi=0)},ss.push(z),G&&Ks(s)&&(Mi=z),z.enable(f)},jv(a,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),a})();Mt.version="3.12.5";Mt.create=function(a){return new Mt(a)};Mt.register=xp;Mt.getAll=function(){return ss.slice()};Mt.getById=function(a){return ss.filter(function(e){return e.vars.id===a})[0]};mp()&&Bt.registerPlugin(Mt);/*!
 * ScrollTrigger 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Ae,Qr,tt,pt,Kn,ht,vp,Ra,ho,Js,Gs,Wo,Ht,Wa,Fc,en,Lh,Rh,es,yp,Cl,Mp,Qt,Oc,Sp,bp,Fi,zc,wu,us,Tu,Ia,Nc,Al,Ho=1,Xt=Date.now,Pl=Xt(),Wn=0,Vs=0,Ih=function(e,t,n){var i=wn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Fh=function(e,t){return t&&(!wn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Kv=function a(){return Vs&&requestAnimationFrame(a)},Oh=function(){return Wa=1},zh=function(){return Wa=0},ti=function(e){return e},Ws=function(e){return Math.round(e*1e5)/1e5||0},wp=function(){return typeof window<"u"},Tp=function(){return Ae||wp()&&(Ae=window.gsap)&&Ae.registerPlugin&&Ae},Lr=function(e){return!!~vp.indexOf(e)},Ep=function(e){return(e==="Height"?Tu:tt["inner"+e])||Kn["client"+e]||ht["client"+e]},Cp=function(e){return Yi(e,"getBoundingClientRect")||(Lr(e)?function(){return ga.width=tt.innerWidth,ga.height=Tu,ga}:function(){return xi(e)})},Jv=function(e,t,n){var i=n.d,r=n.d2,o=n.a;return(o=Yi(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?Ep(r):e["client"+r])||0}},Qv=function(e,t){return!t||~li.indexOf(e)?Cp(e):function(){return ga}},si=function(e,t){var n=t.s,i=t.d2,r=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Yi(e,n))?o()-Cp(e)()[r]:Lr(e)?(Kn[n]||ht[n])-Ep(i):e[n]-e["offset"+i])},Xo=function(e,t){for(var n=0;n<es.length;n+=3)(!t||~t.indexOf(es[n+1]))&&e(es[n],es[n+1],es[n+2])},wn=function(e){return typeof e=="string"},sn=function(e){return typeof e=="function"},Hs=function(e){return typeof e=="number"},hr=function(e){return typeof e=="object"},zs=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Dl=function(e,t){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e)}):t(e);n&&n.totalTime&&(e.callbackAnimation=n)}},Kr=Math.abs,Ap="left",Pp="top",Eu="right",Cu="bottom",br="width",wr="height",Qs="Right",eo="Left",to="Top",no="Bottom",wt="padding",Nn="margin",Ms="Width",Au="Height",Ct="px",Un=function(e){return tt.getComputedStyle(e)},ey=function(e){var t=Un(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Nh=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},xi=function(e,t){var n=t&&Un(e)[Fc]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ae.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect();return n&&n.progress(0).kill(),i},Fa=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Dp=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},ty=function(e){return function(t){return Ae.utils.snap(Dp(e),t)}},Pu=function(e){var t=Ae.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var s;if(!r)return t(i);if(r>0){for(i-=o,s=0;s<n.length;s++)if(n[s]>=i)return n[s];return n[s-1]}else for(s=n.length,i+=o;s--;)if(n[s]<=i)return n[s];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var s=t(i);return!r||Math.abs(s-i)<o||s-i<0==r<0?s:t(r<0?i-e:i+e)}},ny=function(e){return function(t,n){return Pu(Dp(e))(t,n.direction)}},qo=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},Ot=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},Ft=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Yo=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Uh={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},$o={toggleActions:"play",anticipatePin:0},Oa={top:0,left:0,center:.5,bottom:1,right:1},fa=function(e,t){if(wn(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Oa?Oa[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},jo=function(e,t,n,i,r,o,s,l){var c=r.startColor,u=r.endColor,d=r.fontSize,h=r.indent,p=r.fontWeight,g=pt.createElement("div"),f=Lr(n)||Yi(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=f?ht:n,S=e.indexOf("start")!==-1,y=S?c:u,M="border-color:"+y+";font-size:"+d+";color:"+y+";font-weight:"+p+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((m||l)&&f?"fixed;":"absolute;"),(m||l||!f)&&(M+=(i===Pt?Eu:Cu)+":"+(o+parseFloat(h))+"px;"),s&&(M+="box-sizing:border-box;text-align:left;width:"+s.offsetWidth+"px;"),g._isStart=S,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=M,g.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(g,_.children[0]):_.appendChild(g),g._offset=g["offset"+i.op.d2],da(g,0,i,S),g},da=function(e,t,n,i){var r={display:"block"},o=n[i?"os2":"p2"],s=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Ms]=1,r["border"+s+Ms]=0,r[n.p]=t+"px",Ae.set(e,r)},Ke=[],Uc={},fo,kh=function(){return Xt()-Wn>34&&(fo||(fo=requestAnimationFrame(bi)))},Jr=function(){(!Qt||!Qt.isPressed||Qt.startX>ht.clientWidth)&&(Qe.cache++,Qt?fo||(fo=requestAnimationFrame(bi)):bi(),Wn||Ir("scrollStart"),Wn=Xt())},Ll=function(){bp=tt.innerWidth,Sp=tt.innerHeight},Xs=function(){Qe.cache++,!Ht&&!Mp&&!pt.fullscreenElement&&!pt.webkitFullscreenElement&&(!Oc||bp!==tt.innerWidth||Math.abs(tt.innerHeight-Sp)>tt.innerHeight*.25)&&Ra.restart(!0)},Rr={},iy=[],Lp=function a(){return Ft($e,"scrollEnd",a)||mr(!0)},Ir=function(e){return Rr[e]&&Rr[e].map(function(t){return t()})||iy},bn=[],Rp=function(e){for(var t=0;t<bn.length;t+=5)(!e||bn[t+4]&&bn[t+4].query===e)&&(bn[t].style.cssText=bn[t+1],bn[t].getBBox&&bn[t].setAttribute("transform",bn[t+2]||""),bn[t+3].uncache=1)},Du=function(e,t){var n;for(en=0;en<Ke.length;en++)n=Ke[en],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Ia=!0,t&&Rp(t),t||Ir("revert")},Ip=function(e,t){Qe.cache++,(t||!tn)&&Qe.forEach(function(n){return sn(n)&&n.cacheID++&&(n.rec=0)}),wn(e)&&(tt.history.scrollRestoration=wu=e)},tn,Tr=0,Bh,ry=function(){if(Bh!==Tr){var e=Bh=Tr;requestAnimationFrame(function(){return e===Tr&&mr(!0)})}},Fp=function(){ht.appendChild(us),Tu=!Qt&&us.offsetHeight||tt.innerHeight,ht.removeChild(us)},Gh=function(e){return ho(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},mr=function(e,t){if(Wn&&!e&&!Ia){Ot($e,"scrollEnd",Lp);return}Fp(),tn=$e.isRefreshing=!0,Qe.forEach(function(i){return sn(i)&&++i.cacheID&&(i.rec=i())});var n=Ir("refreshInit");yp&&$e.sort(),t||Du(),Qe.forEach(function(i){sn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),Ke.slice(0).forEach(function(i){return i.refresh()}),Ia=!1,Ke.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),Nc=1,Gh(!0),Ke.forEach(function(i){var r=si(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,s=i._startClamp&&i.start>=r;(o||s)&&i.setPositions(s?r-1:i.start,o?Math.max(s?r:i.start+1,r):i.end,!0)}),Gh(!1),Nc=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Qe.forEach(function(i){sn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Ip(wu,1),Ra.pause(),Tr++,tn=2,bi(2),Ke.forEach(function(i){return sn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),tn=$e.isRefreshing=!1,Ir("refresh")},kc=0,pa=1,io,bi=function(e){if(e===2||!tn&&!Ia){$e.isUpdating=!0,io&&io.update(0);var t=Ke.length,n=Xt(),i=n-Pl>=50,r=t&&Ke[0].scroll();if(pa=kc>r?-1:1,tn||(kc=r),i&&(Wn&&!Wa&&n-Wn>200&&(Wn=0,Ir("scrollEnd")),Gs=Pl,Pl=n),pa<0){for(en=t;en-- >0;)Ke[en]&&Ke[en].update(0,i);pa=1}else for(en=0;en<t;en++)Ke[en]&&Ke[en].update(0,i);$e.isUpdating=!1}fo=0},Bc=[Ap,Pp,Cu,Eu,Nn+no,Nn+Qs,Nn+to,Nn+eo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ma=Bc.concat([br,wr,"boxSizing","max"+Ms,"max"+Au,"position",Nn,wt,wt+to,wt+Qs,wt+no,wt+eo]),sy=function(e,t,n){hs(n);var i=e._gsap;if(i.spacerIsNative)hs(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},Rl=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=Bc.length,o=t.style,s=e.style,l;r--;)l=Bc[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),s[Cu]=s[Eu]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[br]=Fa(e,rn)+Ct,o[wr]=Fa(e,Pt)+Ct,o[wt]=s[Nn]=s[Pp]=s[Ap]="0",hs(i),s[br]=s["max"+Ms]=n[br],s[wr]=s["max"+Au]=n[wr],s[wt]=n[wt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},oy=/([A-Z])/g,hs=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,o;for((e.t._gsap||Ae.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],r=e[i],o?t[r]=o:t[r]&&t.removeProperty(r.replace(oy,"-$1").toLowerCase())}},Zo=function(e){for(var t=ma.length,n=e.style,i=[],r=0;r<t;r++)i.push(ma[r],n[ma[r]]);return i.t=e,i},ay=function(e,t,n){for(var i=[],r=e.length,o=n?8:0,s;o<r;o+=2)s=e[o],i.push(s,s in t?t[s]:e[o+1]);return i.t=e.t,i},ga={left:0,top:0},Vh=function(e,t,n,i,r,o,s,l,c,u,d,h,p,g){sn(e)&&(e=e(l)),wn(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?fa("0"+e.substr(3),n):0));var f=p?p.time():0,m,_,S;if(p&&p.seek(0),isNaN(e)||(e=+e),Hs(e))p&&(e=Ae.utils.mapRange(p.scrollTrigger.start,p.scrollTrigger.end,0,h,e)),s&&da(s,n,i,!0);else{sn(t)&&(t=t(l));var y=(e||"0").split(" "),M,v,C,E;S=ln(t,l)||ht,M=xi(S)||{},(!M||!M.left&&!M.top)&&Un(S).display==="none"&&(E=S.style.display,S.style.display="block",M=xi(S),E?S.style.display=E:S.style.removeProperty("display")),v=fa(y[0],M[i.d]),C=fa(y[1]||"0",n),e=M[i.p]-c[i.p]-u+v+r-C,s&&da(s,C,i,n-C<20||s._isStart&&C>20),n-=n-C}if(g&&(l[g]=e||-.001,e<0&&(e=0)),o){var x=e+n,w=o._isStart;m="scroll"+i.d2,da(o,x,i,w&&x>20||!w&&(d?Math.max(ht[m],Kn[m]):o.parentNode[m])<=x+1),d&&(c=xi(s),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Ct))}return p&&S&&(m=xi(S),p.seek(h),_=xi(S),p._caScrollDist=m[i.p]-_[i.p],e=e/p._caScrollDist*h),p&&p.seek(f),p?e:Math.round(e)},ly=/(webkit|moz|length|cssText|inset)/i,Wh=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,o,s;if(t===ht){e._stOrig=r.cssText,s=Un(e);for(o in s)!+o&&!ly.test(o)&&s[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=s[o]);r.top=n,r.left=i}else r.cssText=e._stOrig;Ae.core.getCache(e).uncache=1,t.appendChild(e)}},Op=function(e,t,n){var i=t,r=i;return function(o){var s=Math.round(e());return s!==i&&s!==r&&Math.abs(s-i)>3&&Math.abs(s-r)>3&&(o=s,n&&n()),r=i,i=o,o}},Ko=function(e,t,n){var i={};i[t.p]="+="+n,Ae.set(e,i)},Hh=function(e,t){var n=er(e,t),i="_scroll"+t.p2,r=function o(s,l,c,u,d){var h=o.tween,p=l.onComplete,g={};c=c||n();var f=Op(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||s-c,h&&h.kill(),l[i]=s,l.inherit=!1,l.modifiers=g,g[i]=function(){return f(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){Qe.cache++,o.tween&&bi()},l.onComplete=function(){o.tween=0,p&&p.call(h)},h=o.tween=Ae.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Ot(e,"wheel",n.wheelHandler),$e.isTouch&&Ot(e,"touchmove",n.wheelHandler),r},$e=(function(){function a(t,n){Qr||a.register(Ae)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),zc(this),this.init(t,n)}var e=a.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Vs){this.update=this.refresh=this.kill=ti;return}n=Nh(wn(n)||Hs(n)||n.nodeType?{trigger:n}:n,$o);var r=n,o=r.onUpdate,s=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,d=r.scrub,h=r.trigger,p=r.pin,g=r.pinSpacing,f=r.invalidateOnRefresh,m=r.anticipatePin,_=r.onScrubComplete,S=r.onSnapComplete,y=r.once,M=r.snap,v=r.pinReparent,C=r.pinSpacer,E=r.containerAnimation,x=r.fastScrollEnd,w=r.preventOverlaps,L=n.horizontal||n.containerAnimation&&n.horizontal!==!1?rn:Pt,X=!d&&d!==0,k=ln(n.scroller||tt),F=Ae.core.getCache(k),I=Lr(k),B=("pinType"in n?n.pinType:Yi(k,"pinType")||I&&"fixed")==="fixed",Z=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],W=X&&n.toggleActions.split(" "),G="markers"in n?n.markers:$o.markers,te=I?0:parseFloat(Un(k)["border"+L.p2+Ms])||0,D=this,ce=n.onRefreshInit&&function(){return n.onRefreshInit(D)},U=Jv(k,I,L),Q=Qv(k,I),ie=0,le=0,V=0,Ce=er(k,L),Me,ve,_e,We,Fe,P,ee,ue,ye,z,xe,Pe,qe,Re,A,b,H,J,se,ne,oe,ae,$,fe,he,Ee,De,Se,ke,et,rt,R,K,re,de,we,je,ut,at;if(D._startClamp=D._endClamp=!1,D._dir=L,m*=45,D.scroller=k,D.scroll=E?E.time.bind(E):Ce,We=Ce(),D.vars=n,i=i||n.animation,"refreshPriority"in n&&(yp=1,n.refreshPriority===-9999&&(io=D)),F.tweenScroll=F.tweenScroll||{top:Hh(k,Pt),left:Hh(k,rn)},D.tweenTo=Me=F.tweenScroll[L.p],D.scrubDuration=function(me){K=Hs(me)&&me,K?R?R.duration(me):R=Ae.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:K,paused:!0,onComplete:function(){return _&&_(D)}}):(R&&R.progress(1).kill(),R=0)},i&&(i.vars.lazy=!1,i._initted&&!D.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),D.animation=i.pause(),i.scrollTrigger=D,D.scrubDuration(d),et=0,l||(l=i.vars.id)),M&&((!hr(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in ht.style&&Ae.set(I?[ht,Kn]:k,{scrollBehavior:"auto"}),Qe.forEach(function(me){return sn(me)&&me.target===(I?pt.scrollingElement||Kn:k)&&(me.smooth=!1)}),_e=sn(M.snapTo)?M.snapTo:M.snapTo==="labels"?ty(i):M.snapTo==="labelsDirectional"?ny(i):M.directional!==!1?function(me,Xe){return Pu(M.snapTo)(me,Xt()-le<500?0:Xe.direction)}:Ae.utils.snap(M.snapTo),re=M.duration||{min:.1,max:2},re=hr(re)?Js(re.min,re.max):Js(re,re),de=Ae.delayedCall(M.delay||K/2||.1,function(){var me=Ce(),Xe=Xt()-le<500,ze=Me.tween;if((Xe||Math.abs(D.getVelocity())<10)&&!ze&&!Wa&&ie!==me){var Ge=(me-P)/Re,T=i&&!X?i.totalProgress():Ge,O=Xe?0:(T-rt)/(Xt()-Gs)*1e3||0,q=Ae.utils.clamp(-Ge,1-Ge,Kr(O/2)*O/.185),N=Ge+(M.inertia===!1?0:q),Y,ge,be=M,Ue=be.onStart,Le=be.onInterrupt,Be=be.onComplete;if(Y=_e(N,D),Hs(Y)||(Y=N),ge=Math.round(P+Y*Re),me<=ee&&me>=P&&ge!==me){if(ze&&!ze._initted&&ze.data<=Kr(ge-me))return;M.inertia===!1&&(q=Y-Ge),Me(ge,{duration:re(Kr(Math.max(Kr(N-T),Kr(Y-T))*.185/O/.05||0)),ease:M.ease||"power3",data:Kr(ge-me),onInterrupt:function(){return de.restart(!0)&&Le&&Le(D)},onComplete:function(){D.update(),ie=Ce(),i&&(R?R.resetTo("totalProgress",Y,i._tTime/i._tDur):i.progress(Y)),et=rt=i&&!X?i.totalProgress():D.progress,S&&S(D),Be&&Be(D)}},me,q*Re,ge-me-q*Re),Ue&&Ue(D,Me.tween)}}else D.isActive&&ie!==me&&de.restart(!0)}).pause()),l&&(Uc[l]=D),h=D.trigger=ln(h||p!==!0&&p),at=h&&h._gsap&&h._gsap.stRevert,at&&(at=at(D)),p=p===!0?h:ln(p),wn(s)&&(s={targets:h,className:s}),p&&(g===!1||g===Nn||(g=!g&&p.parentNode&&p.parentNode.style&&Un(p.parentNode).display==="flex"?!1:wt),D.pin=p,ve=Ae.core.getCache(p),ve.spacer?A=ve.pinState:(C&&(C=ln(C),C&&!C.nodeType&&(C=C.current||C.nativeElement),ve.spacerIsNative=!!C,C&&(ve.spacerState=Zo(C))),ve.spacer=J=C||pt.createElement("div"),J.classList.add("pin-spacer"),l&&J.classList.add("pin-spacer-"+l),ve.pinState=A=Zo(p)),n.force3D!==!1&&Ae.set(p,{force3D:!0}),D.spacer=J=ve.spacer,ke=Un(p),fe=ke[g+L.os2],ne=Ae.getProperty(p),oe=Ae.quickSetter(p,L.a,Ct),Rl(p,J,ke),H=Zo(p)),G){Pe=hr(G)?Nh(G,Uh):Uh,z=jo("scroller-start",l,k,L,Pe,0),xe=jo("scroller-end",l,k,L,Pe,0,z),se=z["offset"+L.op.d2];var _n=ln(Yi(k,"content")||k);ue=this.markerStart=jo("start",l,_n,L,Pe,se,0,E),ye=this.markerEnd=jo("end",l,_n,L,Pe,se,0,E),E&&(ut=Ae.quickSetter([ue,ye],L.a,Ct)),!B&&!(li.length&&Yi(k,"fixedMarkers")===!0)&&(ey(I?ht:k),Ae.set([z,xe],{force3D:!0}),Ee=Ae.quickSetter(z,L.a,Ct),Se=Ae.quickSetter(xe,L.a,Ct))}if(E){var Te=E.vars.onUpdate,Ie=E.vars.onUpdateParams;E.eventCallback("onUpdate",function(){D.update(0,0,1),Te&&Te.apply(E,Ie||[])})}if(D.previous=function(){return Ke[Ke.indexOf(D)-1]},D.next=function(){return Ke[Ke.indexOf(D)+1]},D.revert=function(me,Xe){if(!Xe)return D.kill(!0);var ze=me!==!1||!D.enabled,Ge=Ht;ze!==D.isReverted&&(ze&&(we=Math.max(Ce(),D.scroll.rec||0),V=D.progress,je=i&&i.progress()),ue&&[ue,ye,z,xe].forEach(function(T){return T.style.display=ze?"none":"block"}),ze&&(Ht=D,D.update(ze)),p&&(!v||!D.isActive)&&(ze?sy(p,J,A):Rl(p,J,Un(p),he)),ze||D.update(ze),Ht=Ge,D.isReverted=ze)},D.refresh=function(me,Xe,ze,Ge){if(!((Ht||!D.enabled)&&!Xe)){if(p&&me&&Wn){Ot(a,"scrollEnd",Lp);return}!tn&&ce&&ce(D),Ht=D,Me.tween&&!ze&&(Me.tween.kill(),Me.tween=0),R&&R.pause(),f&&i&&i.revert({kill:!1}).invalidate(),D.isReverted||D.revert(!0,!0),D._subPinOffset=!1;var T=U(),O=Q(),q=E?E.duration():si(k,L),N=Re<=.01,Y=0,ge=Ge||0,be=hr(ze)?ze.end:n.end,Ue=n.endTrigger||h,Le=hr(ze)?ze.start:n.start||(n.start===0||!h?0:p?"0 0":"0 100%"),Be=D.pinnedContainer=n.pinnedContainer&&ln(n.pinnedContainer,D),Ve=h&&Math.max(0,Ke.indexOf(D))||0,Ne=Ve,Ze,it,kt,In,Je,Oe,an,_t,Qn,Ai,Gt,ui,St;for(G&&hr(ze)&&(ui=Ae.getProperty(z,L.p),St=Ae.getProperty(xe,L.p));Ne--;)Oe=Ke[Ne],Oe.end||Oe.refresh(0,1)||(Ht=D),an=Oe.pin,an&&(an===h||an===p||an===Be)&&!Oe.isReverted&&(Ai||(Ai=[]),Ai.unshift(Oe),Oe.revert(!0,!0)),Oe!==Ke[Ne]&&(Ve--,Ne--);for(sn(Le)&&(Le=Le(D)),Le=Ih(Le,"start",D),P=Vh(Le,h,T,L,Ce(),ue,z,D,O,te,B,q,E,D._startClamp&&"_startClamp")||(p?-.001:0),sn(be)&&(be=be(D)),wn(be)&&!be.indexOf("+=")&&(~be.indexOf(" ")?be=(wn(Le)?Le.split(" ")[0]:"")+be:(Y=fa(be.substr(2),T),be=wn(Le)?Le:(E?Ae.utils.mapRange(0,E.duration(),E.scrollTrigger.start,E.scrollTrigger.end,P):P)+Y,Ue=h)),be=Ih(be,"end",D),ee=Math.max(P,Vh(be||(Ue?"100% 0":q),Ue,T,L,Ce()+Y,ye,xe,D,O,te,B,q,E,D._endClamp&&"_endClamp"))||-.001,Y=0,Ne=Ve;Ne--;)Oe=Ke[Ne],an=Oe.pin,an&&Oe.start-Oe._pinPush<=P&&!E&&Oe.end>0&&(Ze=Oe.end-(D._startClamp?Math.max(0,Oe.start):Oe.start),(an===h&&Oe.start-Oe._pinPush<P||an===Be)&&isNaN(Le)&&(Y+=Ze*(1-Oe.progress)),an===p&&(ge+=Ze));if(P+=Y,ee+=Y,D._startClamp&&(D._startClamp+=Y),D._endClamp&&!tn&&(D._endClamp=ee||-.001,ee=Math.min(ee,si(k,L))),Re=ee-P||(P-=.01)&&.001,N&&(V=Ae.utils.clamp(0,1,Ae.utils.normalize(P,ee,we))),D._pinPush=ge,ue&&Y&&(Ze={},Ze[L.a]="+="+Y,Be&&(Ze[L.p]="-="+Ce()),Ae.set([ue,ye],Ze)),p&&!(Nc&&D.end>=si(k,L)))Ze=Un(p),In=L===Pt,kt=Ce(),ae=parseFloat(ne(L.a))+ge,!q&&ee>1&&(Gt=(I?pt.scrollingElement||Kn:k).style,Gt={style:Gt,value:Gt["overflow"+L.a.toUpperCase()]},I&&Un(ht)["overflow"+L.a.toUpperCase()]!=="scroll"&&(Gt.style["overflow"+L.a.toUpperCase()]="scroll")),Rl(p,J,Ze),H=Zo(p),it=xi(p,!0),_t=B&&er(k,In?rn:Pt)(),g?(he=[g+L.os2,Re+ge+Ct],he.t=J,Ne=g===wt?Fa(p,L)+Re+ge:0,Ne&&(he.push(L.d,Ne+Ct),J.style.flexBasis!=="auto"&&(J.style.flexBasis=Ne+Ct)),hs(he),Be&&Ke.forEach(function(xn){xn.pin===Be&&xn.vars.pinSpacing!==!1&&(xn._subPinOffset=!0)}),B&&Ce(we)):(Ne=Fa(p,L),Ne&&J.style.flexBasis!=="auto"&&(J.style.flexBasis=Ne+Ct)),B&&(Je={top:it.top+(In?kt-P:_t)+Ct,left:it.left+(In?_t:kt-P)+Ct,boxSizing:"border-box",position:"fixed"},Je[br]=Je["max"+Ms]=Math.ceil(it.width)+Ct,Je[wr]=Je["max"+Au]=Math.ceil(it.height)+Ct,Je[Nn]=Je[Nn+to]=Je[Nn+Qs]=Je[Nn+no]=Je[Nn+eo]="0",Je[wt]=Ze[wt],Je[wt+to]=Ze[wt+to],Je[wt+Qs]=Ze[wt+Qs],Je[wt+no]=Ze[wt+no],Je[wt+eo]=Ze[wt+eo],b=ay(A,Je,v),tn&&Ce(0)),i?(Qn=i._initted,Cl(1),i.render(i.duration(),!0,!0),$=ne(L.a)-ae+Re+ge,De=Math.abs(Re-$)>1,B&&De&&b.splice(b.length-2,2),i.render(0,!0,!0),Qn||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Cl(0)):$=Re,Gt&&(Gt.value?Gt.style["overflow"+L.a.toUpperCase()]=Gt.value:Gt.style.removeProperty("overflow-"+L.a));else if(h&&Ce()&&!E)for(it=h.parentNode;it&&it!==ht;)it._pinOffset&&(P-=it._pinOffset,ee-=it._pinOffset),it=it.parentNode;Ai&&Ai.forEach(function(xn){return xn.revert(!1,!0)}),D.start=P,D.end=ee,We=Fe=tn?we:Ce(),!E&&!tn&&(We<we&&Ce(we),D.scroll.rec=0),D.revert(!1,!0),le=Xt(),de&&(ie=-1,de.restart(!0)),Ht=0,i&&X&&(i._initted||je)&&i.progress()!==je&&i.progress(je||0,!0).render(i.time(),!0,!0),(N||V!==D.progress||E||f)&&(i&&!X&&i.totalProgress(E&&P<-.001&&!V?Ae.utils.normalize(P,ee,0):V,!0),D.progress=N||(We-P)/Re===V?0:V),p&&g&&(J._pinOffset=Math.round(D.progress*$)),R&&R.invalidate(),isNaN(ui)||(ui-=Ae.getProperty(z,L.p),St-=Ae.getProperty(xe,L.p),Ko(z,L,ui),Ko(ue,L,ui-(Ge||0)),Ko(xe,L,St),Ko(ye,L,St-(Ge||0))),N&&!tn&&D.update(),u&&!tn&&!qe&&(qe=!0,u(D),qe=!1)}},D.getVelocity=function(){return(Ce()-Fe)/(Xt()-Gs)*1e3||0},D.endAnimation=function(){zs(D.callbackAnimation),i&&(R?R.progress(1):i.paused()?X||zs(i,D.direction<0,1):zs(i,i.reversed()))},D.labelToScroll=function(me){return i&&i.labels&&(P||D.refresh()||P)+i.labels[me]/i.duration()*Re||0},D.getTrailing=function(me){var Xe=Ke.indexOf(D),ze=D.direction>0?Ke.slice(0,Xe).reverse():Ke.slice(Xe+1);return(wn(me)?ze.filter(function(Ge){return Ge.vars.preventOverlaps===me}):ze).filter(function(Ge){return D.direction>0?Ge.end<=P:Ge.start>=ee})},D.update=function(me,Xe,ze){if(!(E&&!ze&&!me)){var Ge=tn===!0?we:D.scroll(),T=me?0:(Ge-P)/Re,O=T<0?0:T>1?1:T||0,q=D.progress,N,Y,ge,be,Ue,Le,Be,Ve;if(Xe&&(Fe=We,We=E?Ce():Ge,M&&(rt=et,et=i&&!X?i.totalProgress():O)),m&&p&&!Ht&&!Ho&&Wn&&(!O&&P<Ge+(Ge-Fe)/(Xt()-Gs)*m?O=1e-4:O===1&&ee>Ge+(Ge-Fe)/(Xt()-Gs)*m&&(O=.9999)),O!==q&&D.enabled){if(N=D.isActive=!!O&&O<1,Y=!!q&&q<1,Le=N!==Y,Ue=Le||!!O!=!!q,D.direction=O>q?1:-1,D.progress=O,Ue&&!Ht&&(ge=O&&!q?0:O===1?1:q===1?2:3,X&&(be=!Le&&W[ge+1]!=="none"&&W[ge+1]||W[ge],Ve=i&&(be==="complete"||be==="reset"||be in i))),w&&(Le||Ve)&&(Ve||d||!i)&&(sn(w)?w(D):D.getTrailing(w).forEach(function(kt){return kt.endAnimation()})),X||(R&&!Ht&&!Ho?(R._dp._time-R._start!==R._time&&R.render(R._dp._time-R._start),R.resetTo?R.resetTo("totalProgress",O,i._tTime/i._tDur):(R.vars.totalProgress=O,R.invalidate().restart())):i&&i.totalProgress(O,!!(Ht&&(le||me)))),p){if(me&&g&&(J.style[g+L.os2]=fe),!B)oe(Ws(ae+$*O));else if(Ue){if(Be=!me&&O>q&&ee+1>Ge&&Ge+1>=si(k,L),v)if(!me&&(N||Be)){var Ne=xi(p,!0),Ze=Ge-P;Wh(p,ht,Ne.top+(L===Pt?Ze:0)+Ct,Ne.left+(L===Pt?0:Ze)+Ct)}else Wh(p,J);hs(N||Be?b:H),De&&O<1&&N||oe(ae+(O===1&&!Be?$:0))}}M&&!Me.tween&&!Ht&&!Ho&&de.restart(!0),s&&(Le||y&&O&&(O<1||!Al))&&ho(s.targets).forEach(function(kt){return kt.classList[N||y?"add":"remove"](s.className)}),o&&!X&&!me&&o(D),Ue&&!Ht?(X&&(Ve&&(be==="complete"?i.pause().totalProgress(1):be==="reset"?i.restart(!0).pause():be==="restart"?i.restart(!0):i[be]()),o&&o(D)),(Le||!Al)&&(c&&Le&&Dl(D,c),Z[ge]&&Dl(D,Z[ge]),y&&(O===1?D.kill(!1,1):Z[ge]=0),Le||(ge=O===1?1:3,Z[ge]&&Dl(D,Z[ge]))),x&&!N&&Math.abs(D.getVelocity())>(Hs(x)?x:2500)&&(zs(D.callbackAnimation),R?R.progress(1):zs(i,be==="reverse"?1:!O,1))):X&&o&&!Ht&&o(D)}if(Se){var it=E?Ge/E.duration()*(E._caScrollDist||0):Ge;Ee(it+(z._isFlipped?1:0)),Se(it)}ut&&ut(-Ge/E.duration()*(E._caScrollDist||0))}},D.enable=function(me,Xe){D.enabled||(D.enabled=!0,Ot(k,"resize",Xs),I||Ot(k,"scroll",Jr),ce&&Ot(a,"refreshInit",ce),me!==!1&&(D.progress=V=0,We=Fe=ie=Ce()),Xe!==!1&&D.refresh())},D.getTween=function(me){return me&&Me?Me.tween:R},D.setPositions=function(me,Xe,ze,Ge){if(E){var T=E.scrollTrigger,O=E.duration(),q=T.end-T.start;me=T.start+q*me/O,Xe=T.start+q*Xe/O}D.refresh(!1,!1,{start:Fh(me,ze&&!!D._startClamp),end:Fh(Xe,ze&&!!D._endClamp)},Ge),D.update()},D.adjustPinSpacing=function(me){if(he&&me){var Xe=he.indexOf(L.d)+1;he[Xe]=parseFloat(he[Xe])+me+Ct,he[1]=parseFloat(he[1])+me+Ct,hs(he)}},D.disable=function(me,Xe){if(D.enabled&&(me!==!1&&D.revert(!0,!0),D.enabled=D.isActive=!1,Xe||R&&R.pause(),we=0,ve&&(ve.uncache=1),ce&&Ft(a,"refreshInit",ce),de&&(de.pause(),Me.tween&&Me.tween.kill()&&(Me.tween=0)),!I)){for(var ze=Ke.length;ze--;)if(Ke[ze].scroller===k&&Ke[ze]!==D)return;Ft(k,"resize",Xs),I||Ft(k,"scroll",Jr)}},D.kill=function(me,Xe){D.disable(me,Xe),R&&!Xe&&R.kill(),l&&delete Uc[l];var ze=Ke.indexOf(D);ze>=0&&Ke.splice(ze,1),ze===en&&pa>0&&en--,ze=0,Ke.forEach(function(Ge){return Ge.scroller===D.scroller&&(ze=1)}),ze||tn||(D.scroll.rec=0),i&&(i.scrollTrigger=null,me&&i.revert({kill:!1}),Xe||i.kill()),ue&&[ue,ye,z,xe].forEach(function(Ge){return Ge.parentNode&&Ge.parentNode.removeChild(Ge)}),io===D&&(io=0),p&&(ve&&(ve.uncache=1),ze=0,Ke.forEach(function(Ge){return Ge.pin===p&&ze++}),ze||(ve.spacer=0)),n.onKill&&n.onKill(D)},Ke.push(D),D.enable(!1,!1),at&&at(D),i&&i.add&&!Re){var He=D.update;D.update=function(){D.update=He,P||ee||D.refresh()},Ae.delayedCall(.01,D.update),Re=.01,P=ee=0}else D.refresh();p&&ry()},a.register=function(n){return Qr||(Ae=n||Tp(),wp()&&window.document&&a.enable(),Qr=Vs),Qr},a.defaults=function(n){if(n)for(var i in n)$o[i]=n[i];return $o},a.disable=function(n,i){Vs=0,Ke.forEach(function(o){return o[i?"kill":"disable"](n)}),Ft(tt,"wheel",Jr),Ft(pt,"scroll",Jr),clearInterval(Wo),Ft(pt,"touchcancel",ti),Ft(ht,"touchstart",ti),qo(Ft,pt,"pointerdown,touchstart,mousedown",Oh),qo(Ft,pt,"pointerup,touchend,mouseup",zh),Ra.kill(),Xo(Ft);for(var r=0;r<Qe.length;r+=3)Yo(Ft,Qe[r],Qe[r+1]),Yo(Ft,Qe[r],Qe[r+2])},a.enable=function(){if(tt=window,pt=document,Kn=pt.documentElement,ht=pt.body,Ae&&(ho=Ae.utils.toArray,Js=Ae.utils.clamp,zc=Ae.core.context||ti,Cl=Ae.core.suppressOverwrites||ti,wu=tt.history.scrollRestoration||"auto",kc=tt.pageYOffset,Ae.core.globals("ScrollTrigger",a),ht)){Vs=1,us=document.createElement("div"),us.style.height="100vh",us.style.position="absolute",Fp(),Kv(),Mt.register(Ae),a.isTouch=Mt.isTouch,Fi=Mt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Oc=Mt.isTouch===1,Ot(tt,"wheel",Jr),vp=[tt,pt,Kn,ht],Ae.matchMedia?(a.matchMedia=function(l){var c=Ae.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},Ae.addEventListener("matchMediaInit",function(){return Du()}),Ae.addEventListener("matchMediaRevert",function(){return Rp()}),Ae.addEventListener("matchMedia",function(){mr(0,1),Ir("matchMedia")}),Ae.matchMedia("(orientation: portrait)",function(){return Ll(),Ll})):console.warn("Requires GSAP 3.11.0 or later"),Ll(),Ot(pt,"scroll",Jr);var n=ht.style,i=n.borderTopStyle,r=Ae.core.Animation.prototype,o,s;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=xi(ht),Pt.m=Math.round(o.top+Pt.sc())||0,rn.m=Math.round(o.left+rn.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),Wo=setInterval(kh,250),Ae.delayedCall(.5,function(){return Ho=0}),Ot(pt,"touchcancel",ti),Ot(ht,"touchstart",ti),qo(Ot,pt,"pointerdown,touchstart,mousedown",Oh),qo(Ot,pt,"pointerup,touchend,mouseup",zh),Fc=Ae.utils.checkPrefix("transform"),ma.push(Fc),Qr=Xt(),Ra=Ae.delayedCall(.2,mr).pause(),es=[pt,"visibilitychange",function(){var l=tt.innerWidth,c=tt.innerHeight;pt.hidden?(Lh=l,Rh=c):(Lh!==l||Rh!==c)&&Xs()},pt,"DOMContentLoaded",mr,tt,"load",mr,tt,"resize",Xs],Xo(Ot),Ke.forEach(function(l){return l.enable(0,1)}),s=0;s<Qe.length;s+=3)Yo(Ft,Qe[s],Qe[s+1]),Yo(Ft,Qe[s],Qe[s+2])}},a.config=function(n){"limitCallbacks"in n&&(Al=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Wo)||(Wo=i)&&setInterval(kh,i),"ignoreMobileResize"in n&&(Oc=a.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Xo(Ft)||Xo(Ot,n.autoRefreshEvents||"none"),Mp=(n.autoRefreshEvents+"").indexOf("resize")===-1)},a.scrollerProxy=function(n,i){var r=ln(n),o=Qe.indexOf(r),s=Lr(r);~o&&Qe.splice(o,s?6:2),i&&(s?li.unshift(tt,i,ht,i,Kn,i):li.unshift(r,i))},a.clearMatchMedia=function(n){Ke.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},a.isInViewport=function(n,i,r){var o=(wn(n)?ln(n):n).getBoundingClientRect(),s=o[r?br:wr]*i||0;return r?o.right-s>0&&o.left+s<tt.innerWidth:o.bottom-s>0&&o.top+s<tt.innerHeight},a.positionInViewport=function(n,i,r){wn(n)&&(n=ln(n));var o=n.getBoundingClientRect(),s=o[r?br:wr],l=i==null?s/2:i in Oa?Oa[i]*s:~i.indexOf("%")?parseFloat(i)*s/100:parseFloat(i)||0;return r?(o.left+l)/tt.innerWidth:(o.top+l)/tt.innerHeight},a.killAll=function(n){if(Ke.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Rr.killAll||[];Rr={},i.forEach(function(r){return r()})}},a})();$e.version="3.12.5";$e.saveStyles=function(a){return a?ho(a).forEach(function(e){if(e&&e.style){var t=bn.indexOf(e);t>=0&&bn.splice(t,5),bn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ae.core.getCache(e),zc())}}):bn};$e.revert=function(a,e){return Du(!a,e)};$e.create=function(a,e){return new $e(a,e)};$e.refresh=function(a){return a?Xs():(Qr||$e.register())&&mr(!0)};$e.update=function(a){return++Qe.cache&&bi(a===!0?2:0)};$e.clearScrollMemory=Ip;$e.maxScroll=function(a,e){return si(a,e?rn:Pt)};$e.getScrollFunc=function(a,e){return er(ln(a),e?rn:Pt)};$e.getById=function(a){return Uc[a]};$e.getAll=function(){return Ke.filter(function(a){return a.vars.id!=="ScrollSmoother"})};$e.isScrolling=function(){return!!Wn};$e.snapDirectional=Pu;$e.addEventListener=function(a,e){var t=Rr[a]||(Rr[a]=[]);~t.indexOf(e)||t.push(e)};$e.removeEventListener=function(a,e){var t=Rr[a],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};$e.batch=function(a,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,o=function(c,u){var d=[],h=[],p=Ae.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(g){d.length||p.restart(!0),d.push(g.trigger),h.push(g),r<=d.length&&p.progress(1)}},s;for(s in e)n[s]=s.substr(0,2)==="on"&&sn(e[s])&&s!=="onRefreshInit"?o(s,e[s]):e[s];return sn(r)&&(r=r(),Ot($e,"refresh",function(){return r=e.batchMax()})),ho(a).forEach(function(l){var c={};for(s in n)c[s]=n[s];c.trigger=l,t.push($e.create(c))}),t};var Xh=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Il=function a(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Mt.isTouch?" pinch-zoom":""):"none",e===Kn&&a(ht,t)},Jo={auto:1,scroll:1},cy=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,o=r._gsap||Ae.core.getCache(r),s=Xt(),l;if(!o._isScrollT||s-o._isScrollT>2e3){for(;r&&r!==ht&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Jo[(l=Un(r)).overflowY]||Jo[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Lr(r)&&(Jo[(l=Un(r)).overflowY]||Jo[l.overflowX]),o._isScrollT=s}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},zp=function(e,t,n,i){return Mt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&cy,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Ot(pt,Mt.eventTypes[0],Yh,!1,!0)},onDisable:function(){return Ft(pt,Mt.eventTypes[0],Yh,!0)}})},uy=/(input|label|select|textarea)/i,qh,Yh=function(e){var t=uy.test(e.target.tagName);(t||qh)&&(e._gsapAllow=!0,qh=t)},hy=function(e){hr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,o=t.onRelease,s,l,c=ln(e.target)||Kn,u=Ae.core.globals().ScrollSmoother,d=u&&u.get(),h=Fi&&(e.content&&ln(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),p=er(c,Pt),g=er(c,rn),f=1,m=(Mt.isTouch&&tt.visualViewport?tt.visualViewport.scale*tt.visualViewport.width:tt.outerWidth)/tt.innerWidth,_=0,S=sn(i)?function(){return i(s)}:function(){return i||2.8},y,M,v=zp(c,e.type,!0,r),C=function(){return M=!1},E=ti,x=ti,w=function(){l=si(c,Pt),x=Js(Fi?1:0,l),n&&(E=Js(0,si(c,rn))),y=Tr},L=function(){h._gsap.y=Ws(parseFloat(h._gsap.y)+p.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",p.offset=p.cacheID=0},X=function(){if(M){requestAnimationFrame(C);var G=Ws(s.deltaY/2),te=x(p.v-G);if(h&&te!==p.v+p.offset){p.offset=te-p.v;var D=Ws((parseFloat(h&&h._gsap.y)||0)-p.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+D+", 0, 1)",h._gsap.y=D+"px",p.cacheID=Qe.cache,bi()}return!0}p.offset&&L(),M=!0},k,F,I,B,Z=function(){w(),k.isActive()&&k.vars.scrollY>l&&(p()>l?k.progress(1)&&p(l):k.resetTo("scrollY",l))};return h&&Ae.set(h,{y:"+=0"}),e.ignoreCheck=function(W){return Fi&&W.type==="touchmove"&&X()||f>1.05&&W.type!=="touchstart"||s.isGesturing||W.touches&&W.touches.length>1},e.onPress=function(){M=!1;var W=f;f=Ws((tt.visualViewport&&tt.visualViewport.scale||1)/m),k.pause(),W!==f&&Il(c,f>1.01?!0:n?!1:"x"),F=g(),I=p(),w(),y=Tr},e.onRelease=e.onGestureStart=function(W,G){if(p.offset&&L(),!G)B.restart(!0);else{Qe.cache++;var te=S(),D,ce;n&&(D=g(),ce=D+te*.05*-W.velocityX/.227,te*=Xh(g,D,ce,si(c,rn)),k.vars.scrollX=E(ce)),D=p(),ce=D+te*.05*-W.velocityY/.227,te*=Xh(p,D,ce,si(c,Pt)),k.vars.scrollY=x(ce),k.invalidate().duration(te).play(.01),(Fi&&k.vars.scrollY>=l||D>=l-1)&&Ae.to({},{onUpdate:Z,duration:te})}o&&o(W)},e.onWheel=function(){k._ts&&k.pause(),Xt()-_>1e3&&(y=0,_=Xt())},e.onChange=function(W,G,te,D,ce){if(Tr!==y&&w(),G&&n&&g(E(D[2]===G?F+(W.startX-W.x):g()+G-D[1])),te){p.offset&&L();var U=ce[2]===te,Q=U?I+W.startY-W.y:p()+te-ce[1],ie=x(Q);U&&Q!==ie&&(I+=ie-Q),p(ie)}(te||G)&&bi()},e.onEnable=function(){Il(c,n?!1:"x"),$e.addEventListener("refresh",Z),Ot(tt,"resize",Z),p.smooth&&(p.target.style.scrollBehavior="auto",p.smooth=g.smooth=!1),v.enable()},e.onDisable=function(){Il(c,!0),Ft(tt,"resize",Z),$e.removeEventListener("refresh",Z),v.kill()},e.lockAxis=e.lockAxis!==!1,s=new Mt(e),s.iOS=Fi,Fi&&!p()&&p(1),Fi&&Ae.ticker.add(ti),B=s._dc,k=Ae.to(s,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Op(p,p(),function(){return k.pause()})},onUpdate:bi,onComplete:B.vars.onComplete}),s};$e.sort=function(a){return Ke.sort(a||function(e,t){return(e.vars.refreshPriority||0)*-1e6+e.start-(t.start+(t.vars.refreshPriority||0)*-1e6)})};$e.observe=function(a){return new Mt(a)};$e.normalizeScroll=function(a){if(typeof a>"u")return Qt;if(a===!0&&Qt)return Qt.enable();if(a===!1){Qt&&Qt.kill(),Qt=a;return}var e=a instanceof Mt?a:hy(a);return Qt&&Qt.target===e.target&&Qt.kill(),Lr(e.target)&&(Qt=e),e};$e.core={_getVelocityProp:Ic,_inputObserver:zp,_scrollers:Qe,_proxies:li,bridge:{ss:function(){Wn||Ir("scrollStart"),Wn=Xt()},ref:function(){return Ht}}};Tp()&&Ae.registerPlugin($e);function Np(a,e,t){return Math.max(a,Math.min(e,t))}class fy{constructor(){this.isRunning=!1,this.value=0,this.from=0,this.to=0,this.currentTime=0}advance(e){var t;if(!this.isRunning)return;let n=!1;if(this.duration&&this.easing){this.currentTime+=e;const i=Np(0,this.currentTime/this.duration,1);n=i>=1;const r=n?1:this.easing(i);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=(function(r,o,s,l){return(function(u,d,h){return(1-h)*u+h*d})(r,o,1-Math.exp(-s*l))})(this.value,this.to,60*this.lerp,e),Math.round(this.value)===this.to&&(this.value=this.to,n=!0)):(this.value=this.to,n=!0);n&&this.stop(),(t=this.onUpdate)===null||t===void 0||t.call(this,this.value,n)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:i,easing:r,onStart:o,onUpdate:s}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=i,this.easing=r,this.currentTime=0,this.isRunning=!0,o==null||o(),this.onUpdate=s}}class dy{constructor(e,t,{autoResize:n=!0,debounce:i=250}={}){this.wrapper=e,this.content=t,this.width=0,this.height=0,this.scrollHeight=0,this.scrollWidth=0,this.resize=()=>{this.onWrapperResize(),this.onContentResize()},this.onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)},this.onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)},n&&(this.debouncedResize=(function(o,s){let l;return function(...c){let u=this;clearTimeout(l),l=setTimeout((()=>{l=void 0,o.apply(u,c)}),s)}})(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var e,t;(e=this.wrapperResizeObserver)===null||e===void 0||e.disconnect(),(t=this.contentResizeObserver)===null||t===void 0||t.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}}class Up{constructor(){this.events={}}emit(e,...t){var n;let i=this.events[e]||[];for(let r=0,o=i.length;r<o;r++)(n=i[r])===null||n===void 0||n.call(i,...t)}on(e,t){var n;return!((n=this.events[e])===null||n===void 0)&&n.push(t)||(this.events[e]=[t]),()=>{var i;this.events[e]=(i=this.events[e])===null||i===void 0?void 0:i.filter((r=>t!==r))}}off(e,t){var n;this.events[e]=(n=this.events[e])===null||n===void 0?void 0:n.filter((i=>t!==i))}destroy(){this.events={}}}const $h=100/6,Ii={passive:!1};class py{constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,this.touchStart={x:0,y:0},this.lastDelta={x:0,y:0},this.window={width:0,height:0},this.emitter=new Up,this.onTouchStart=n=>{const{clientX:i,clientY:r}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=i,this.touchStart.y=r,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})},this.onTouchMove=n=>{const{clientX:i,clientY:r}=n.targetTouches?n.targetTouches[0]:n,o=-(i-this.touchStart.x)*this.options.touchMultiplier,s=-(r-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=i,this.touchStart.y=r,this.lastDelta={x:o,y:s},this.emitter.emit("scroll",{deltaX:o,deltaY:s,event:n})},this.onTouchEnd=n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})},this.onWheel=n=>{let{deltaX:i,deltaY:r,deltaMode:o}=n;i*=o===1?$h:o===2?this.window.width:1,r*=o===1?$h:o===2?this.window.height:1,i*=this.options.wheelMultiplier,r*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:r,event:n})},this.onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}},window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ii),this.element.addEventListener("touchstart",this.onTouchStart,Ii),this.element.addEventListener("touchmove",this.onTouchMove,Ii),this.element.addEventListener("touchend",this.onTouchEnd,Ii)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,Ii),this.element.removeEventListener("touchstart",this.onTouchStart,Ii),this.element.removeEventListener("touchmove",this.onTouchMove,Ii),this.element.removeEventListener("touchend",this.onTouchEnd,Ii)}}class my{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaMultiplier:s=35,duration:l,easing:c=(M=>Math.min(1,1.001-Math.pow(2,-10*M))),lerp:u=.1,infinite:d=!1,orientation:h="vertical",gestureOrientation:p="vertical",touchMultiplier:g=1,wheelMultiplier:f=1,autoResize:m=!0,prevent:_,virtualScroll:S,__experimental__naiveDimensions:y=!1}={}){this._isScrolling=!1,this._isStopped=!1,this._isLocked=!1,this._preventNextNativeScrollEvent=!1,this._resetVelocityTimeout=null,this.time=0,this.userData={},this.lastVelocity=0,this.velocity=0,this.direction=0,this.animate=new fy,this.emitter=new Up,this.onPointerDown=M=>{M.button===1&&this.reset()},this.onVirtualScroll=M=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(M)===!1)return;const{deltaX:v,deltaY:C,event:E}=M;if(this.emitter.emit("virtual-scroll",{deltaX:v,deltaY:C,event:E}),E.ctrlKey)return;const x=E.type.includes("touch"),w=E.type.includes("wheel");if(this.isTouching=E.type==="touchstart"||E.type==="touchmove",this.options.syncTouch&&x&&E.type==="touchstart"&&!this.isStopped&&!this.isLocked)return void this.reset();const L=v===0&&C===0,X=this.options.gestureOrientation==="vertical"&&C===0||this.options.gestureOrientation==="horizontal"&&v===0;if(L||X)return;let k=E.composedPath();k=k.slice(0,k.indexOf(this.rootElement));const F=this.options.prevent;if(k.find((W=>{var G,te,D,ce,U;return W instanceof HTMLElement&&(typeof F=="function"&&(F==null?void 0:F(W))||((G=W.hasAttribute)===null||G===void 0?void 0:G.call(W,"data-lenis-prevent"))||x&&((te=W.hasAttribute)===null||te===void 0?void 0:te.call(W,"data-lenis-prevent-touch"))||w&&((D=W.hasAttribute)===null||D===void 0?void 0:D.call(W,"data-lenis-prevent-wheel"))||((ce=W.classList)===null||ce===void 0?void 0:ce.contains("lenis"))&&!(!((U=W.classList)===null||U===void 0)&&U.contains("lenis-stopped")))})))return;if(this.isStopped||this.isLocked)return void E.preventDefault();if(!(this.options.syncTouch&&x||this.options.smoothWheel&&w))return this.isScrolling="native",void this.animate.stop();E.preventDefault();let I=C;this.options.gestureOrientation==="both"?I=Math.abs(C)>Math.abs(v)?C:v:this.options.gestureOrientation==="horizontal"&&(I=v);const B=x&&this.options.syncTouch,Z=x&&E.type==="touchend"&&Math.abs(I)>5;Z&&(I=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+I,Object.assign({programmatic:!1},B?{lerp:Z?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}))},this.onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling==="native"){const M=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-M,this.direction=Math.sign(this.animatedScroll-M),this.isScrolling="native",this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout((()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()}),400))}},window.lenisVersion="1.1.13",e&&e!==document.documentElement&&e!==document.body||(e=window),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaMultiplier:s,duration:l,easing:c,lerp:u,infinite:d,gestureOrientation:p,orientation:h,touchMultiplier:g,wheelMultiplier:f,autoResize:m,prevent:_,virtualScroll:S,__experimental__naiveDimensions:y},this.dimensions=new dy(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new py(n,{touchMultiplier:g,wheelMultiplier:f}),this.virtualScroll.on("scroll",this.onVirtualScroll)}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName()}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}setScroll(e){this.isHorizontal?this.rootElement.scrollLeft=e:this.rootElement.scrollTop=e}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.isStopped=!1,this.reset())}stop(){this.isStopped||(this.isStopped=!0,this.animate.stop(),this.reset())}raf(e){const t=e-(this.time||e);this.time=e,this.animate.advance(.001*t)}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,duration:r=this.options.duration,easing:o=this.options.easing,lerp:s=this.options.lerp,onStart:l,onComplete:c,force:u=!1,programmatic:d=!0,userData:h}={}){if(!this.isStopped&&!this.isLocked||u){if(typeof e=="string"&&["top","left","start"].includes(e))e=0;else if(typeof e=="string"&&["bottom","right","end"].includes(e))e=this.limit;else{let p;if(typeof e=="string"?p=document.querySelector(e):e instanceof HTMLElement&&(e!=null&&e.nodeType)&&(p=e),p){if(this.options.wrapper!==window){const f=this.rootElement.getBoundingClientRect();t-=this.isHorizontal?f.left:f.top}const g=p.getBoundingClientRect();e=(this.isHorizontal?g.left:g.top)+this.animatedScroll}}if(typeof e=="number"){if(e+=t,e=Math.round(e),this.options.infinite?d&&(this.targetScroll=this.animatedScroll=this.scroll):e=Np(0,e,this.limit),e===this.targetScroll)return l==null||l(this),void(c==null||c(this));if(this.userData=h??{},n)return this.animatedScroll=this.targetScroll=e,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),c==null||c(this),void(this.userData={});d||(this.targetScroll=e),this.animate.fromTo(this.animatedScroll,e,{duration:r,easing:o,lerp:s,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",l==null||l(this)},onUpdate:(p,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=p-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=p,this.setScroll(this.scroll),d&&(this.targetScroll=p),g||this.emit(),g&&(this.reset(),this.emit(),c==null||c(this),this.userData={},this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame((()=>{this._preventNextNativeScrollEvent=!1}))}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?(function(t,n){return(t%n+n)%n})(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let e="lenis";return this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}}const jh=a=>Math.max(0,Math.min(1,a));function gy(a,e){let t=0;for(;t<a.length-1&&e>=a[t+1];)t++;if(t>=a.length-1)return[a.length-2,1];const n=jh((jh((e-a[t])/(a[t+1]-a[t]))-.28)/.44);return[t,n*n*(3-2*n)]}async function _y(a,e=fetch){const t=await e("https://os.mccreery.ai/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a.name,email:a.email,message:`Desired outcome: ${a.outcome}

Current friction: ${a.friction}`,source:"mccreery.ai"})}),n=await t.json().catch(()=>({}));if(!t.ok)throw new Error(n.detail||"Your brief could not be sent. Please try again or email Nate.");return n.message||"Your brief has been sent. I’ll be in touch."}const At=(a,e=document)=>e.querySelector(a),ar=(a,e=document)=>[...e.querySelectorAll(a)],Gc=document.documentElement,xy=(a,e=0,t=1)=>a<e?e:a>t?t:a,vy=a=>a*a*(3-2*a);At("#yr").textContent=new Date().getFullYear();At("#copy").addEventListener("click",a=>{const e=a.currentTarget;navigator.clipboard.writeText("nate@mccreery.ai").then(()=>e.textContent="Copied",()=>{const t=document.createRange();t.selectNodeContents(At("#email")),getSelection().removeAllRanges(),getSelection().addRange(t),e.textContent="Selected"})});{let a=0,e=!1;const t=At("#brief-form"),n=At("#next-step"),i=At("#back"),r=At("#form-error"),o=["What would you like to do?","What’s getting in the way?","Where can I reach you?"],s=()=>{t.querySelectorAll("[data-step]").forEach(l=>l.hidden=+l.dataset.step!==a),t.querySelectorAll(".steps i").forEach((l,c)=>l.classList.toggle("on",c<=a)),At("#step-title").textContent=o[a],At("#step-count").textContent=`Project brief · ${a+1} of 3`,i.hidden=a===0,n.textContent=a===2?"Send my brief ↗":"Continue →"};t.addEventListener("submit",async l=>{l.preventDefault();const c=[...t.querySelectorAll(`[data-step="${a}"] [required]`)].find(u=>!u.checkValidity());if(c){c.reportValidity();return}if(a<2){a++,s(),At("#step-title").focus();return}if(!e){e=!0,n.disabled=i.disabled=!0,n.textContent="Sending…",r.hidden=!0;try{At("#done-msg").textContent=await _y(Object.fromEntries(new FormData(t))),t.hidden=!0,At("#done").hidden=!1}catch(u){r.textContent=u.message,r.hidden=!1}finally{e=!1,n.disabled=i.disabled=!1,t.hidden||s()}}}),i.addEventListener("click",()=>{a--,s(),At("#step-title").focus()})}const yy=matchMedia("(prefers-reduced-motion: reduce)").matches;let za=null;if(!yy)try{za=new ou({canvas:At("#sky"),antialias:!1,alpha:!0})}catch{za=null}za?My(za):Gc.classList.add("static");function My(a){vt.registerPlugin($e),Gc.classList.add("loading");const e=new my({lerp:.085});e.on("scroll",$e.update),vt.ticker.add(P=>e.raf(P*1e3)),vt.ticker.lagSmoothing(0),e.stop();const t=()=>{Gc.classList.remove("loading"),e.start()};setTimeout(t,9e3),document.addEventListener("click",P=>{const ee=P.target.closest('a[href^="#"]');if(!ee)return;const ue=document.querySelector(ee.getAttribute("href"));ue&&(P.preventDefault(),e.scrollTo(ue,{duration:2.2}))});const n=Ix,i=Math.min(devicePixelRatio||1,2);a.setPixelRatio(i);const r=new n.Scene,o=new n.PerspectiveCamera(40,1,.1,100);o.position.z=14;const s=innerWidth<760?7e3:13e3,l=new Float32Array(s*3),c=new Float32Array(s*3),u=new Float32Array(s),d=new Float32Array(s),h=new Float32Array(s),p=new Float32Array(s*3),g=P=>P%5===0;for(let P=0;P<s;P++)h[P]=Math.random(),d[P]=Math.random()*.35,u[P]=g(P)?.35+Math.random()*.7:.7+Math.random()*1.2,p[P*3]=(Math.random()-.5)*46,p[P*3+1]=(Math.random()-.5)*30,p[P*3+2]=-6-Math.random()*20,l[P*3]=(Math.random()-.5)*.4,l[P*3+1]=(Math.random()-.5)*.4,l[P*3+2]=(Math.random()-.5)*.4,c[P*3]=1,c[P*3+1]=.5,c[P*3+2]=.2;const f=new n.BufferGeometry;f.setAttribute("position",new n.BufferAttribute(l,3)),f.setAttribute("color",new n.BufferAttribute(c,3)),f.setAttribute("aSize",new n.BufferAttribute(u,1));const m=new n.ShaderMaterial({uniforms:{uTime:{value:0},uPR:{value:i},uScale:{value:1}},vertexShader:`attribute float aSize; attribute vec3 color; varying vec3 vC; uniform float uTime, uPR, uScale;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        float tw = .7 + .3 * sin(uTime * 2.2 + aSize * 61.0);
        gl_PointSize = aSize * uPR * uScale * tw * 54.0 / -mv.z; vC = color; }`,fragmentShader:"varying vec3 vC; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float a = pow(1.0 - d * 2.0, 1.6); gl_FragColor = vec4(vC * a * 1.05, a); }",transparent:!0,depthWrite:!1,blending:n.AdditiveBlending}),_=new n.Points(f,m);r.add(_);const S={cream:[.93,.91,.88],sun:[1,.42,.17],peach:[1,.75,.55],blue:[.36,.55,1],dim:[.55,.55,.62]},y=()=>{const P=Math.random();return P<.5?S.cream:P<.7?S.peach:P<.85?S.sun:S.blue};function M(P,ee=1e3,ue=600){const ye=document.createElement("canvas");ye.width=ee,ye.height=ue;const z=ye.getContext("2d");P(z,ee,ue);const xe=z.getImageData(0,0,ee,ue).data,Pe=[];for(let qe=0;qe<ue;qe+=2)for(let Re=0;Re<ee;Re+=2){const A=(qe*ee+Re)*4;xe[A+3]>120&&Pe.push(Re,qe,xe[A]/255,xe[A+1]/255,xe[A+2]/255)}return{pts:Pe,W:ee,H:ue}}const v=(P,ee,ue,ye,z,xe)=>{P.beginPath(),P.moveTo(ee+xe,ue),P.arcTo(ee+ye,ue,ee+ye,ue+z,xe),P.arcTo(ee+ye,ue+z,ee,ue+z,xe),P.arcTo(ee,ue+z,ee,ue,xe),P.arcTo(ee,ue,ee+ye,ue,xe),P.closePath()},C="#ece9e2",E="#ff6a2b",x="#5b8cff",w="#ffbf8c",L={handled:(P,ee,ue)=>{const ye=P.createLinearGradient(0,0,ee,0);ye.addColorStop(0,w),ye.addColorStop(.5,C),ye.addColorStop(1,E),P.fillStyle=ye;let z=300;P.font=`800 ${z}px "Funnel Display", sans-serif`,z*=Math.min(1,ee*.94/P.measureText("HANDLED").width),P.font=`800 ${z}px "Funnel Display", sans-serif`,P.textAlign="center",P.textBaseline="middle",P.fillText("HANDLED",ee/2,ue/2)},chat:P=>{P.fillStyle=C,v(P,170,110,660,320,110),P.fill(),P.beginPath(),P.moveTo(260,400),P.lineTo(220,520),P.lineTo(380,420),P.fill(),P.fillStyle=E,[380,500,620].forEach(ee=>{P.beginPath(),P.arc(ee,270,42,0,7),P.fill()})},doc:P=>{P.fillStyle=C,P.beginPath(),P.moveTo(320,30),P.lineTo(600,30),P.lineTo(690,120),P.lineTo(690,570),P.lineTo(320,570),P.closePath(),P.fill(),P.fillStyle=x,[[370,150,180],[370,210,260],[370,270,220],[370,330,250],[370,390,150]].forEach(([ee,ue,ye])=>{v(P,ee,ue,ye,22,11),P.fill()}),P.fillStyle=E,P.beginPath(),P.arc(660,480,96,0,7),P.fill(),P.strokeStyle=C,P.lineWidth=26,P.lineCap="round",P.lineJoin="round",P.beginPath(),P.moveTo(612,482),P.lineTo(646,516),P.lineTo(712,446),P.stroke()},grid:P=>{const ee=[C,x,C,E,C,x,C,x,w];for(let ue=0;ue<9;ue++)P.fillStyle=ee[ue],v(P,290+ue%3*150,75+Math.floor(ue/3)*150,125,125,26),P.fill()},house:P=>{P.fillStyle=C,P.beginPath(),P.moveTo(500,40),P.lineTo(790,280),P.lineTo(730,280),P.lineTo(730,560),P.lineTo(270,560),P.lineTo(270,280),P.lineTo(210,280),P.closePath(),P.fill(),P.fillStyle=E,v(P,445,380,110,180,18),P.fill(),P.fillStyle=x,v(P,320,320,90,90,14),P.fill(),v(P,590,320,90,90,14),P.fill()},path:P=>{P.strokeStyle=C,P.lineWidth=16,P.lineCap="round",P.beginPath();for(let ee=60;ee<=940;ee+=4){const ue=300+Math.sin((ee-60)/880*Math.PI*2.5)*70;ee===60?P.moveTo(ee,ue):P.lineTo(ee,ue)}P.stroke(),P.fillStyle=E,[100,300,500,700,900].forEach(ee=>{const ue=300+Math.sin((ee-60)/880*Math.PI*2.5)*70;P.beginPath(),P.arc(ee,ue,34,0,7),P.fill()})},sun:P=>{P.strokeStyle="rgba(91,140,255,.9)",P.lineWidth=8,[250,330,410].forEach(ue=>{P.beginPath(),P.arc(500,420,ue,Math.PI,0),P.stroke()});const ee=P.createRadialGradient(450,300,20,500,420,190);ee.addColorStop(0,"#ffd8b0"),ee.addColorStop(.55,E),ee.addColorStop(1,"#c4400f"),P.fillStyle=ee,P.beginPath(),P.arc(500,420,180,Math.PI,0),P.fill(),P.fillStyle=C,P.fillRect(0,414,1e3,12)}},X={},k=P=>({handled:P?[0,.9,12.5,3.2]:[0,2.1,9,2.2],chat:P?[3.5,-.1,6.4,4.8]:[0,2.5,9,3.2],doc:P?[3.5,-.1,6.4,5.2]:[0,2.5,9,3.4],grid:P?[3.5,-.1,6.4,4.8]:[0,2.5,9,3.2],house:P?[3.5,-.2,6.4,5]:[0,2.5,9,3.3],path:P?[0,-2.2,13.5,2.4]:[0,3.3,9,1.4],sun:P?[0,1.2,12,6.4]:[0,2.5,9,3.4],ring:P?[3.9,0,3]:[0,2.6,1.7]}),F={};let I=1,B=1;function Z(){const P=k(innerWidth>760);for(const ee in L){const{pts:ue}=X[ee],ye=ue.length/5,[z,xe,Pe,qe]=P[ee];let Re=1e9,A=-1e9,b=1e9,H=-1e9;for(let $=0;$<ue.length;$+=5){const fe=ue[$],he=ue[$+1];fe<Re&&(Re=fe),fe>A&&(A=fe),he<b&&(b=he),he>H&&(H=he)}const J=Math.min(Math.min(Pe,B*1.72)/(A-Re),qe/(H-b)),se=(Re+A)/2,ne=(b+H)/2,oe=new Float32Array(s*3),ae=new Float32Array(s*3);for(let $=0;$<s;$++){const fe=$*3;if(g($)){oe[fe]=p[fe],oe[fe+1]=p[fe+1],oe[fe+2]=p[fe+2],ae.set(S.dim,fe);continue}const he=Math.floor(Math.random()*ye)*5;oe[fe]=z+(ue[he]-se)*J,oe[fe+1]=xe-(ue[he+1]-ne)*J,oe[fe+2]=(Math.random()-.5)*.9,ae[fe]=ue[he+2],ae[fe+1]=ue[he+3],ae[fe+2]=ue[he+4]}F[ee]={pos:oe,col:ae}}{const ee=new Float32Array(s*3),ue=new Float32Array(s*3),ye=new Float32Array(s*3);for(let z=0;z<s;z++){const xe=z*3;if(g(z)){ee[xe]=p[xe],ee[xe+1]=p[xe+1],ee[xe+2]=p[xe+2],ue.set(S.dim,xe);continue}ee[xe]=(Math.random()-.5)*B*2.05,ee[xe+1]=(Math.random()-.5)*I*2.05,ee[xe+2]=-5+Math.random()*8,ue.set(y(),xe)}F.chaos={pos:ye,col:ue,dyn(z){for(let xe=0;xe<s;xe++){const Pe=xe*3,qe=h[xe]*6.28;ye[Pe]=ee[Pe]+Math.sin(z*.23+ee[Pe+1]*.35+qe)*.7,ye[Pe+1]=ee[Pe+1]+Math.cos(z*.19+ee[Pe]*.3+qe)*.6,ye[Pe+2]=ee[Pe+2]+Math.sin(z*.3+qe)*.5}}}}{const[ee,ue,ye]=P.ring,z=new Float32Array(s),xe=new Float32Array(s),Pe=new Float32Array(s*3),qe=new Float32Array(s*3);for(let Re=0;Re<s;Re++)z[Re]=Math.random()*6.283,xe[Re]=Math.random()*6.283,Pe.set(g(Re)?S.dim:Math.random()<.55?S.blue:Math.random()<.7?S.cream:S.sun,Re*3);F.ring={pos:qe,col:Pe,dyn(Re){const A=Math.cos(1.05),b=Math.sin(1.05);for(let H=0;H<s;H++){const J=H*3;if(g(H)){qe[J]=p[J],qe[J+1]=p[J+1],qe[J+2]=p[J+2];continue}const se=z[H]+Re*.18,ne=ye+Math.cos(xe[H])*.38*(1+h[H]),oe=Math.cos(se)*ne,ae=Math.sin(se)*ne,$=Math.sin(xe[H])*.38;qe[J]=ee+oe,qe[J+1]=ue+$*A-ae*b*.45,qe[J+2]=$*b+ae*A}}}}}function W(){const P=innerWidth,ee=innerHeight;a.setSize(P,ee,!1),o.aspect=P/ee,o.updateProjectionMatrix(),I=o.position.z*Math.tan(20*Math.PI/180),B=I*o.aspect,m.uniforms.uScale.value=Math.min(1.25,Math.max(.75,ee/900))}const G=ar("[data-shape]"),te=G.map(P=>P.dataset.shape);let D=[];const ce=()=>{D=G.map(P=>{const ee=P.getBoundingClientRect();return ee.top+scrollY+ee.height/2})},U={x:0,y:0,tx:0,ty:0,on:!1};addEventListener("pointermove",P=>{U.tx=P.clientX/innerWidth*2-1,U.ty=P.clientY/innerHeight*2-1,U.on=!0},{passive:!0}),document.addEventListener("pointerleave",()=>U.on=!1);let Q=!0,ie=0;const le=new n.Clock;function V(){const P=le.getElapsedTime();m.uniforms.uTime.value=P,U.x+=(U.tx-U.x)*.08,U.y+=(U.ty-U.y)*.08,ie+=(Math.min(60,Math.abs(e.velocity))-ie)*.1;const[ee,ue]=gy(D,scrollY+innerHeight/2),ye=F[te[ee]],z=F[te[ee+1]];ye.dyn&&ye.dyn(P),z.dyn&&z!==ye&&z.dyn(P);const xe=.02+ie*.006,Pe=U.x*B,qe=-U.y*I,Re=1.5,A=ye.pos,b=z.pos,H=ye.col,J=z.col;for(let ne=0;ne<s;ne++){const oe=ne*3,ae=h[ne];let $,fe,he;if(Q)$=(ae-.5)*.5,fe=(d[ne]-.17)*1.4,he=0;else{const Se=vy(xy((ue-d[ne])/.65)),ke=Math.sin(Se*Math.PI);$=A[oe]+(b[oe]-A[oe])*Se+Math.sin(P*1.7+ae*40)*xe+ke*(ae-.5)*2.2,fe=A[oe+1]+(b[oe+1]-A[oe+1])*Se+Math.cos(P*1.3+ae*33)*xe,he=A[oe+2]+(b[oe+2]-A[oe+2])*Se+ke*(d[ne]-.17)*16,c[oe]=H[oe]+(J[oe]-H[oe])*Se,c[oe+1]=H[oe+1]+(J[oe+1]-H[oe+1])*Se,c[oe+2]=H[oe+2]+(J[oe+2]-H[oe+2])*Se}let Ee=l[oe]+($-l[oe])*.12,De=l[oe+1]+(fe-l[oe+1])*.12;if(l[oe+2]+=(he-l[oe+2])*.12,U.on&&!g(ne)){const Se=Ee-Pe,ke=De-qe,et=Se*Se+ke*ke;if(et<Re*Re){const rt=(1-Math.sqrt(et)/Re)*.32;Ee+=Se*rt,De+=ke*rt}}l[oe]=Ee,l[oe+1]=De}f.attributes.position.needsUpdate=!0,f.attributes.color.needsUpdate=!0;const se=Math.sin(ue*Math.PI)*.55*(ee%2?-1:1);_.rotation.y+=(U.x*.16+se-_.rotation.y)*.08,_.rotation.x+=(U.y*.07-_.rotation.x)*.08,o.position.z=14+ie*.02,a.render(r,o)}ar(".kin").forEach(P=>{const ee=ue=>[...ue.childNodes].forEach(ye=>{if(ye.nodeType===3){const z=document.createDocumentFragment();ye.textContent.split(/(\s+)/).forEach(xe=>{if(!xe)return;if(/^\s+$/.test(xe)){z.appendChild(document.createTextNode(" "));return}const Pe=document.createElement("span");Pe.className="w",[...xe].forEach(qe=>{const Re=document.createElement("span");Re.className="c",Re.textContent=qe,Pe.appendChild(Re)}),z.appendChild(Pe)}),ye.replaceWith(z)}else ee(ye)});P.setAttribute("aria-label",P.textContent),ee(P)}),ar(".kin:not(.hero-h)").forEach(P=>vt.from(ar(".c",P),{yPercent:120,rotationX:-95,opacity:0,ease:"power2.out",stagger:.025,scrollTrigger:{trigger:P,start:"top 92%",end:"top 55%",scrub:.8}})),ar(".hero-h .w").forEach(P=>vt.to(P,{x:()=>(Math.random()-.5)*500,y:()=>-120-Math.random()*300,rotation:()=>(Math.random()-.5)*60,opacity:0,filter:"blur(10px)",ease:"power1.in",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom 30%",scrub:!0}})),vt.to(".hero .lede, .hero .ctas, .hero .eyebrow, .hint",{y:-60,opacity:0,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"45% top",scrub:!0}}),ar(".card, .case, .form-card").forEach(P=>vt.from(P,{y:80,rotationX:-18,transformPerspective:900,opacity:0,duration:1.1,ease:"expo.out",scrollTrigger:{trigger:P,start:"top 88%",toggleActions:"play none none reverse"}})),vt.from(".statement p",{opacity:0,y:40,filter:"blur(8px)",ease:"none",scrollTrigger:{trigger:".statement",start:"top 40%",end:"top 0%",scrub:!0}}),vt.from(".step",{y:50,opacity:0,stagger:.12,duration:.9,ease:"expo.out",scrollTrigger:{trigger:".steps",start:"top 85%"}}),vt.from(".cta .row > *",{y:30,opacity:0,duration:.9,ease:"expo.out",scrollTrigger:{trigger:".cta .row",start:"top 92%"}}),vt.from(".brief .lead, .brief .mail",{y:30,opacity:0,stagger:.1,duration:.9,ease:"expo.out",scrollTrigger:{trigger:".brief",start:"top 75%"}}),vt.from(".wordmark",{yPercent:60,opacity:0,ease:"none",scrollTrigger:{trigger:"footer",start:"top bottom",end:"bottom bottom",scrub:!0}});const Ce=At(".nav");if($e.create({start:0,end:"max",onUpdate:P=>Ce.classList.toggle("hide",P.direction===1&&P.scroll()>300)}),!matchMedia("(pointer:fine)").matches)At(".hint").innerHTML="<i></i>Scroll and watch them land.";else{const P=At(".cursor"),ee=vt.quickTo(P,"x",{duration:.35,ease:"power3"}),ue=vt.quickTo(P,"y",{duration:.35,ease:"power3"});addEventListener("mousemove",ye=>{ee(ye.clientX),ue(ye.clientY)}),ar("a, button, input, textarea").forEach(ye=>{ye.addEventListener("mouseenter",()=>vt.to(P,{scale:1.8,borderColor:"#ff6a2b",duration:.3})),ye.addEventListener("mouseleave",()=>vt.to(P,{scale:1,borderColor:"rgba(236,233,226,.6)",duration:.3}))})}const Me=Promise.race([document.fonts.load('800 236px "Funnel Display"'),new Promise(P=>setTimeout(P,1800))]).catch(()=>{}),ve={v:0},_e=At("#ldn");vt.set(".hero-h .c",{yPercent:110,opacity:0}),vt.set(".hero .eyebrow, .hero .lede, .hero .ctas, .nav .wrap > *, .hint",{opacity:0,y:24});const We=vt.timeline({paused:!0}).to(ve,{v:100,duration:2.2,ease:"power2.inOut",onUpdate:()=>_e.textContent=String(Math.round(ve.v)).padStart(2,"0")},0).from("#loader .ring",{scale:0,transformOrigin:"50% 50%",opacity:0,stagger:.15,duration:1,ease:"expo.out"},.1).from("#loader .hz",{scaleX:0,transformOrigin:"50% 50%",duration:1,ease:"expo.inOut"},.2).fromTo("#loader .lsun",{attr:{cy:60}},{attr:{cy:0},duration:1.6,ease:"power3.out"},.5).to("#loader svg",{scale:.2,opacity:0,duration:.6,ease:"power3.in"},2.35).to("#loader .cap, #loader .n",{opacity:0,duration:.4},2.35).add(()=>{Q=!1},2.75).to("#loader",{backgroundColor:"rgba(5,7,13,0)",duration:.9,ease:"power2.out"},2.75).add(()=>{At("#loader").remove(),t(),ce(),$e.refresh()},3.6).to(".nav .wrap > *",{opacity:1,y:0,stagger:.06,duration:.8,ease:"expo.out"},3).to(".hero .eyebrow",{opacity:1,y:0,duration:.8,ease:"expo.out"},3).to(".hero-h .c",{yPercent:0,opacity:1,stagger:.022,duration:1.1,ease:"expo.out"},3.05).to(".hero .lede, .hero .ctas, .hint",{opacity:1,y:0,stagger:.08,duration:.9,ease:"expo.out"},3.5);Me.then(()=>{for(const P in L)X[P]=P==="handled"?M(L[P],1400,420):M(L[P]);W(),Z(),ce(),vt.ticker.add(V),We.play()});let Fe;addEventListener("resize",()=>{clearTimeout(Fe),Fe=setTimeout(()=>{W(),Z(),ce()},150)}),$e.addEventListener("refresh",ce)}
