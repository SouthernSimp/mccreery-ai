(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oc="149",Cp=0,mu=1,Pp=2,bf=1,Lp=2,Ws=3,qi=0,Fn=1,Oi=2,Gi=0,ls=1,wa=2,gu=3,_u=4,Dp=5,ts=100,Rp=101,Ip=102,vu=103,xu=104,Op=200,zp=201,Fp=202,Np=203,wf=204,Tf=205,kp=206,Up=207,Bp=208,Gp=209,Vp=210,Wp=0,Hp=1,Xp=2,Zl=3,qp=4,Yp=5,$p=6,Jp=7,Ef=0,jp=1,Zp=2,wi=0,Kp=1,Qp=2,tm=3,em=4,nm=5,Af=300,gs=301,_s=302,Kl=303,Ql=304,Va=306,tc=1e3,ti=1001,ec=1002,pn=1003,yu=1004,ja=1005,Vn=1006,im=1007,fo=1008,br=1009,rm=1010,sm=1011,Cf=1012,om=1013,cr=1014,ur=1015,po=1016,am=1017,lm=1018,cs=1020,cm=1021,ei=1023,um=1024,hm=1025,pr=1026,vs=1027,fm=1028,dm=1029,pm=1030,mm=1031,gm=1033,Za=33776,Ka=33777,Qa=33778,tl=33779,Mu=35840,Su=35841,bu=35842,wu=35843,_m=36196,Tu=37492,Eu=37496,Au=37808,Cu=37809,Pu=37810,Lu=37811,Du=37812,Ru=37813,Iu=37814,Ou=37815,zu=37816,Fu=37817,Nu=37818,ku=37819,Uu=37820,Bu=37821,el=36492,vm=36283,Gu=36284,Vu=36285,Wu=36286,wr=3e3,xe=3001,xm=3200,ym=3201,Pf=0,Mm=1,ii="srgb",mo="srgb-linear",nl=7680,Sm=519,nc=35044,Hu="300 es",ic=1035;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],il=Math.PI/180,Xu=180/Math.PI;function Vi(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[a&255]+Ze[a>>8&255]+Ze[a>>16&255]+Ze[a>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function tn(a,t,e){return Math.max(t,Math.min(e,a))}function bm(a,t){return(a%t+t)%t}function rl(a,t,e){return(1-e)*a+e*t}function qu(a){return(a&a-1)===0&&a!==0}function rc(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function zi(a,t){switch(t.constructor){case Float32Array:return a;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function _e(a,t){switch(t.constructor){case Float32Array:return a;case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(){On.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(t,e,n,i,r,o,s,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=s,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],s=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],p=i[0],m=i[3],_=i[6],x=i[1],y=i[4],M=i[7],S=i[2],T=i[5],A=i[8];return r[0]=o*p+s*x+l*S,r[3]=o*m+s*y+l*T,r[6]=o*_+s*M+l*A,r[1]=c*p+u*x+f*S,r[4]=c*m+u*y+f*T,r[7]=c*_+u*M+f*A,r[2]=h*p+d*x+g*S,r[5]=h*m+d*y+g*T,r[8]=h*_+d*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],s=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*s*c-n*r*u+n*s*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],s=t[5],l=t[6],c=t[7],u=t[8],f=u*o-s*c,h=s*l-u*r,d=c*r-o*l,g=e*f+n*h+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/g;return t[0]=f*p,t[1]=(i*c-u*n)*p,t[2]=(s*n-i*o)*p,t[3]=h*p,t[4]=(u*e-i*l)*p,t[5]=(i*r-s*e)*p,t[6]=d*p,t[7]=(n*l-c*e)*p,t[8]=(o*e-n*r)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,s){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*s)+o+t,-i*c,i*l,-i*(-c*o+l*s)+s+e,0,0,1),this}scale(t,e){return this.premultiply(sl.makeScale(t,e)),this}rotate(t){return this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sl=new On;function Lf(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Ta(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function mr(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function da(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const ol={[ii]:{[mo]:mr},[mo]:{[ii]:da}},on={legacyMode:!0,get workingColorSpace(){return mo},set workingColorSpace(a){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(a,t,e){if(this.legacyMode||t===e||!t||!e)return a;if(ol[t]&&ol[t][e]!==void 0){const n=ol[t][e];return a.r=n(a.r),a.g=n(a.g),a.b=n(a.b),a}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(a,t){return this.convert(a,this.workingColorSpace,t)},toWorkingColorSpace:function(a,t){return this.convert(a,t,this.workingColorSpace)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ne={r:0,g:0,b:0},Jn={h:0,s:0,l:0},Po={h:0,s:0,l:0};function al(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}function Lo(a,t){return t.r=a.r,t.g=a.g,t.b=a.b,t}class he{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,e===void 0&&n===void 0?this.set(t):this.setRGB(t,e,n)}set(t){return t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t),this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,on.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=on.workingColorSpace){return this.r=t,this.g=e,this.b=n,on.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=on.workingColorSpace){if(t=bm(t,1),e=tn(e,0,1),n=tn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=al(o,r,t+1/3),this.g=al(o,r,t),this.b=al(o,r,t-1/3)}return on.toWorkingColorSpace(this,i),this}setStyle(t,e=ii){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],s=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,on.toWorkingColorSpace(this,e),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,on.toWorkingColorSpace(this,e),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)){const l=parseFloat(r[1])/360,c=parseFloat(r[2])/100,u=parseFloat(r[3])/100;return n(r[4]),this.setHSL(l,c,u,e)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,on.toWorkingColorSpace(this,e),this;if(o===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,on.toWorkingColorSpace(this,e),this}return t&&t.length>0?this.setColorName(t,e):this}setColorName(t,e=ii){const n=Df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}copyLinearToSRGB(t){return this.r=da(t.r),this.g=da(t.g),this.b=da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return on.fromWorkingColorSpace(Lo(this,Ne),t),tn(Ne.r*255,0,255)<<16^tn(Ne.g*255,0,255)<<8^tn(Ne.b*255,0,255)<<0}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=on.workingColorSpace){on.fromWorkingColorSpace(Lo(this,Ne),e);const n=Ne.r,i=Ne.g,r=Ne.b,o=Math.max(n,i,r),s=Math.min(n,i,r);let l,c;const u=(s+o)/2;if(s===o)l=0,c=0;else{const f=o-s;switch(c=u<=.5?f/(o+s):f/(2-o-s),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=on.workingColorSpace){return on.fromWorkingColorSpace(Lo(this,Ne),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=ii){return on.fromWorkingColorSpace(Lo(this,Ne),t),t!==ii?`color(${t} ${Ne.r} ${Ne.g} ${Ne.b})`:`rgb(${Ne.r*255|0},${Ne.g*255|0},${Ne.b*255|0})`}offsetHSL(t,e,n){return this.getHSL(Jn),Jn.h+=t,Jn.s+=e,Jn.l+=n,this.setHSL(Jn.h,Jn.s,Jn.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(Po);const n=rl(Jn.h,Po.h,e),i=rl(Jn.s,Po.s,e),r=rl(Jn.l,Po.l,e);return this.setHSL(n,i,r),this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}he.NAMES=Df;let Ir;class Rf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ir===void 0&&(Ir=Ta("canvas")),Ir.width=t.width,Ir.height=t.height;const n=Ir.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ir}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ta("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=mr(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mr(e[n]/255)*255):e[n]=mr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}class If{constructor(t=null){this.isSource=!0,this.uuid=Vi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,s=i.length;o<s;o++)i[o].isDataTexture?r.push(ll(i[o].image)):r.push(ll(i[o]))}else r=ll(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ll(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Rf.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wm=0;class xn extends Es{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,n=ti,i=ti,r=Vn,o=fo,s=ei,l=br,c=xn.DEFAULT_ANISOTROPY,u=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Vi(),this.name="",this.source=new If(t),this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new On,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tc:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tc:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Af;xn.DEFAULT_ANISOTROPY=1;class Ye{constructor(t=0,e=0,n=0,i=1){Ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],p=l[2],m=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-p)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+p)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(d+1)/2,S=(_+1)/2,T=(u+h)/4,A=(f+p)/4,v=(g+m)/4;return y>M&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=A/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=v/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=A/r,i=v/r),this.set(n,i,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(f-p)*(f-p)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-p)/x,this.z=(h-u)/x,this.w=Math.acos((c+d+_-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tr extends Es{constructor(t=1,e=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);const i={width:t,height:e,depth:1};this.texture=new xn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Vn,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new If(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Of extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tm extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class To{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,s){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],d=r[o+1],g=r[o+2],p=r[o+3];if(s===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(s===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=p;return}if(f!==p||l!==h||c!==d||u!==g){let m=1-s;const _=l*h+c*d+u*g+f*p,x=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){const S=Math.sqrt(y),T=Math.atan2(S,_*x);m=Math.sin(m*T)/S,s=Math.sin(s*T)/S}const M=s*x;if(l=l*m+h*M,c=c*m+d*M,u=u*m+g*M,f=f*m+p*M,m===1-s){const S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){const s=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return t[e]=s*g+u*f+l*d-c*h,t[e+1]=l*g+u*h+c*f-s*d,t[e+2]=c*g+u*d+s*h-l*f,t[e+3]=u*g-s*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const n=t._x,i=t._y,r=t._z,o=t._order,s=Math.cos,l=Math.sin,c=s(n/2),u=s(i/2),f=s(r/2),h=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],s=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+s+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>s&&n>f){const d=2*Math.sqrt(1+n-s-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(s>f){const d=2*Math.sqrt(1+s-n-f);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-n-s);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,s=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*s+i*c-r*l,this._y=i*u+o*l+r*s-n*c,this._z=r*u+o*c+n*l-i*s,this._w=o*u-n*s-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let s=o*t._w+n*t._x+i*t._y+r*t._z;if(s<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,s=-s):this.copy(t),s>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-s*s;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,s),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,s=t.z,l=t.w,c=l*e+o*i-s*n,u=l*n+s*e-r*i,f=l*i+r*n-o*e,h=-r*e-o*n-s*i;return this.x=c*l+h*-r+u*-s-f*-o,this.y=u*l+h*-o+f*-r-c*-s,this.z=f*l+h*-s+c*-o-u*-r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,s=e.y,l=e.z;return this.x=i*l-r*s,this.y=r*o-n*l,this.z=n*s-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cl=new N,Yu=new To;class Eo{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){let e=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,s=-1/0;for(let l=0,c=t.length;l<c;l+=3){const u=t[l],f=t[l+1],h=t[l+2];u<e&&(e=u),f<n&&(n=f),h<i&&(i=h),u>r&&(r=u),f>o&&(o=f),h>s&&(s=h)}return this.min.set(e,n,i),this.max.set(r,o,s),this}setFromBufferAttribute(t){let e=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,s=-1/0;for(let l=0,c=t.count;l<c;l++){const u=t.getX(l),f=t.getY(l),h=t.getZ(l);u<e&&(e=u),f<n&&(n=f),h<i&&(i=h),u>r&&(r=u),f>o&&(o=f),h>s&&(s=h)}return this.min.set(e,n,i),this.max.set(r,o,s),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0)if(e&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let o=0,s=r.count;o<s;o++)Ki.fromBufferAttribute(r,o).applyMatrix4(t.matrixWorld),this.expandByPoint(Ki)}else n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox),ul.applyMatrix4(t.matrixWorld),this.union(ul);const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),Do.subVectors(this.max,Ps),Or.subVectors(t.a,Ps),zr.subVectors(t.b,Ps),Fr.subVectors(t.c,Ps),Ci.subVectors(zr,Or),Pi.subVectors(Fr,zr),Qi.subVectors(Or,Fr);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Qi.z,Qi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Qi.z,0,-Qi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Qi.y,Qi.x,0];return!hl(e,Or,zr,Fr,Do)||(e=[1,0,0,0,1,0,0,0,1],!hl(e,Or,zr,Fr,Do))?!1:(Ro.crossVectors(Ci,Pi),e=[Ro.x,Ro.y,Ro.z],hl(e,Or,zr,Fr,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return Ki.copy(t).clamp(this.min,this.max).sub(t).length()}getBoundingSphere(t){return this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5,t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mi=[new N,new N,new N,new N,new N,new N,new N,new N],Ki=new N,ul=new Eo,Or=new N,zr=new N,Fr=new N,Ci=new N,Pi=new N,Qi=new N,Ps=new N,Do=new N,Ro=new N,tr=new N;function hl(a,t,e,n,i){for(let r=0,o=a.length-3;r<=o;r+=3){tr.fromArray(a,r);const s=i.x*Math.abs(tr.x)+i.y*Math.abs(tr.y)+i.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),u=n.dot(tr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>s)return!1}return!0}const Em=new Eo,Ls=new N,fl=new N;class Ao{constructor(t=new N,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Em.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);const e=Ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ls,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(fl)),this.expandByPoint(Ls.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gi=new N,dl=new N,Io=new N,Li=new N,pl=new N,Oo=new N,ml=new N;class zc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.direction).multiplyScalar(t).add(this.origin)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.direction).multiplyScalar(e).add(this.origin),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){dl.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(dl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),s=Li.dot(this.direction),l=-Li.dot(Io),c=Li.lengthSq(),u=Math.abs(1-o*o);let f,h,d,g;if(u>0)if(f=o*l-s,h=o*s-l,g=r*u,f>=0)if(h>=-g)if(h<=g){const p=1/u;f*=p,h*=p,d=f*(f+o*h+2*s)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+s)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+s)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+s)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+s)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+s)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(f).add(this.origin),i&&i.copy(Io).multiplyScalar(h).add(dl),d}intersectSphere(t,e){gi.subVectors(t.center,this.origin);const n=gi.dot(this.direction),i=gi.dot(gi)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),s=n-o,l=n+o;return s<0&&l<0?null:s<0?this.at(l,e):this.at(s,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,s,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(s=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(s=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||s>i)||((s>n||n!==n)&&(n=s),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,i,r){pl.subVectors(e,t),Oo.subVectors(n,t),ml.crossVectors(pl,Oo);let o=this.direction.dot(ml),s;if(o>0){if(i)return null;s=1}else if(o<0)s=-1,o=-o;else return null;Li.subVectors(this.origin,t);const l=s*this.direction.dot(Oo.crossVectors(Li,Oo));if(l<0)return null;const c=s*this.direction.dot(pl.cross(Li));if(c<0||l+c>o)return null;const u=-s*Li.dot(ml);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Te{constructor(){Te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(t,e,n,i,r,o,s,l,c,u,f,h,d,g,p,m){const _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=s,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=h,_[3]=d,_[7]=g,_[11]=p,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),o=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),s=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=o*u,d=o*f,g=s*u,p=s*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=h-p*c,e[9]=-s*l,e[2]=p-h*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,d=l*f,g=c*u,p=c*f;e[0]=h+p*s,e[4]=g*s-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-s,e[2]=d*s-g,e[6]=p+h*s,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,d=l*f,g=c*u,p=c*f;e[0]=h-p*s,e[4]=-o*f,e[8]=g+d*s,e[1]=d+g*s,e[5]=o*u,e[9]=p-h*s,e[2]=-o*c,e[6]=s,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,d=o*f,g=s*u,p=s*f;e[0]=l*u,e[4]=g*c-d,e[8]=h*c+p,e[1]=l*f,e[5]=p*c+h,e[9]=d*c-g,e[2]=-c,e[6]=s*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,d=o*c,g=s*l,p=s*c;e[0]=l*u,e[4]=p-h*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-s*u,e[2]=-c*u,e[6]=d*f+g,e[10]=h-p*f}else if(t.order==="XZY"){const h=o*l,d=o*c,g=s*l,p=s*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+p,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=s*u,e[10]=p*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Am,t,Cm)}lookAt(t,e,n){const i=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Di.crossVectors(n,En),Di.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Di.crossVectors(n,En)),Di.normalize(),zo.crossVectors(En,Di),i[0]=Di.x,i[4]=zo.x,i[8]=En.x,i[1]=Di.y,i[5]=zo.y,i[9]=En.y,i[2]=Di.z,i[6]=zo.z,i[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],s=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],p=n[6],m=n[10],_=n[14],x=n[3],y=n[7],M=n[11],S=n[15],T=i[0],A=i[4],v=i[8],b=i[12],L=i[1],W=i[5],k=i[9],F=i[13],I=i[2],B=i[6],j=i[10],$=i[14],Y=i[3],nt=i[7],C=i[11],ct=i[15];return r[0]=o*T+s*L+l*I+c*Y,r[4]=o*A+s*W+l*B+c*nt,r[8]=o*v+s*k+l*j+c*C,r[12]=o*b+s*F+l*$+c*ct,r[1]=u*T+f*L+h*I+d*Y,r[5]=u*A+f*W+h*B+d*nt,r[9]=u*v+f*k+h*j+d*C,r[13]=u*b+f*F+h*$+d*ct,r[2]=g*T+p*L+m*I+_*Y,r[6]=g*A+p*W+m*B+_*nt,r[10]=g*v+p*k+m*j+_*C,r[14]=g*b+p*F+m*$+_*ct,r[3]=x*T+y*L+M*I+S*Y,r[7]=x*A+y*W+M*B+S*nt,r[11]=x*v+y*k+M*j+S*C,r[15]=x*b+y*F+M*$+S*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],s=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],p=t[7],m=t[11],_=t[15];return g*(+r*l*f-i*c*f-r*s*h+n*c*h+i*s*d-n*l*d)+p*(+e*l*d-e*c*h+r*o*h-i*o*d+i*c*u-r*l*u)+m*(+e*c*f-e*s*d-r*o*f+n*o*d+r*s*u-n*c*u)+_*(-i*s*u-e*l*f+e*s*h+i*o*f-n*o*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],s=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],p=t[13],m=t[14],_=t[15],x=f*m*c-p*h*c+p*l*d-s*m*d-f*l*_+s*h*_,y=g*h*c-u*m*c-g*l*d+o*m*d+u*l*_-o*h*_,M=u*p*c-g*f*c+g*s*d-o*p*d-u*s*_+o*f*_,S=g*f*l-u*p*l-g*s*h+o*p*h+u*s*m-o*f*m,T=e*x+n*y+i*M+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(p*h*r-f*m*r-p*i*d+n*m*d+f*i*_-n*h*_)*A,t[2]=(s*m*r-p*l*r+p*i*c-n*m*c-s*i*_+n*l*_)*A,t[3]=(f*l*r-s*h*r-f*i*c+n*h*c+s*i*d-n*l*d)*A,t[4]=y*A,t[5]=(u*m*r-g*h*r+g*i*d-e*m*d-u*i*_+e*h*_)*A,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*_-e*l*_)*A,t[7]=(o*h*r-u*l*r+u*i*c-e*h*c-o*i*d+e*l*d)*A,t[8]=M*A,t[9]=(g*f*r-u*p*r-g*n*d+e*p*d+u*n*_-e*f*_)*A,t[10]=(o*p*r-g*s*r+g*n*c-e*p*c-o*n*_+e*s*_)*A,t[11]=(u*s*r-o*f*r-u*n*c+e*f*c+o*n*d-e*s*d)*A,t[12]=S*A,t[13]=(u*p*i-g*f*i+g*n*h-e*p*h-u*n*m+e*f*m)*A,t[14]=(g*s*i-o*p*i-g*n*l+e*p*l+o*n*m-e*s*m)*A,t[15]=(o*f*i-u*s*i+u*n*l-e*f*l-o*n*h+e*s*h)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,s=t.y,l=t.z,c=r*o,u=r*s;return this.set(c*o+n,c*s-i*l,c*l+i*s,0,c*s+i*l,u*s+n,u*l-i*o,0,c*l-i*s,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,s=e._z,l=e._w,c=r+r,u=o+o,f=s+s,h=r*c,d=r*u,g=r*f,p=o*u,m=o*f,_=s*f,x=l*c,y=l*u,M=l*f,S=n.x,T=n.y,A=n.z;return i[0]=(1-(p+_))*S,i[1]=(d+M)*S,i[2]=(g-y)*S,i[3]=0,i[4]=(d-M)*T,i[5]=(1-(h+_))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(g+y)*A,i[9]=(m-x)*A,i[10]=(1-(h+p))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Nr.set(i[0],i[1],i[2]).length();const o=Nr.set(i[4],i[5],i[6]).length(),s=Nr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],jn.copy(this);const c=1/r,u=1/o,f=1/s;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=s,this}makePerspective(t,e,n,i,r,o){const s=this.elements,l=2*r/(e-t),c=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),h=-(o+r)/(o-r),d=-2*o*r/(o-r);return s[0]=l,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=c,s[9]=f,s[13]=0,s[2]=0,s[6]=0,s[10]=h,s[14]=d,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(t,e,n,i,r,o){const s=this.elements,l=1/(e-t),c=1/(n-i),u=1/(o-r),f=(e+t)*l,h=(n+i)*c,d=(o+r)*u;return s[0]=2*l,s[4]=0,s[8]=0,s[12]=-f,s[1]=0,s[5]=2*c,s[9]=0,s[13]=-h,s[2]=0,s[6]=0,s[10]=-2*u,s[14]=-d,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Nr=new N,jn=new Te,Am=new N(0,0,0),Cm=new N(1,1,1),Di=new N,zo=new N,En=new N,$u=new Te,Ju=new To;class Wa{constructor(t=0,e=0,n=0,i=Wa.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],s=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(tn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(s,d));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wa.DEFAULT_ORDER="XYZ";class zf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Pm=0;const ju=new N,kr=new To,_i=new Te,Fo=new N,Ds=new N,Lm=new N,Dm=new To,Zu=new N(1,0,0),Ku=new N(0,1,0),Qu=new N(0,0,1),Rm={type:"added"},th={type:"removed"};class Oe extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new N,e=new Wa,n=new To,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new On}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis(Ku,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis(Ku,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fo.copy(t):Fo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ds,Fo,this.up):_i.lookAt(Fo,Ds,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),kr.setFromRotationMatrix(_i),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Rm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(th)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){for(let t=0;t<this.children.length;t++){const e=this.children[t];e.parent=null,e.dispatchEvent(th)}return this.children.length=0,this}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectsByProperty(t,e);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const s=i[r];s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(r(t.materials,this.material[l]));i.material=s}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];i.animations.push(r(t.animations,l))}}if(e){const s=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);s.length>0&&(n.geometries=s),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(s){const l=[];for(const c in s){const u=s[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Oe.DEFAULT_UP=new N(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new N,vi=new N,gl=new N,xi=new N,Ur=new N,Br=new N,eh=new N,_l=new N,vl=new N,xl=new N;class ai{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Zn.subVectors(t,e),i.cross(Zn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Zn.subVectors(i,e),vi.subVectors(n,e),gl.subVectors(t,e);const o=Zn.dot(Zn),s=Zn.dot(vi),l=Zn.dot(gl),c=vi.dot(vi),u=vi.dot(gl),f=o*c-s*s;if(f===0)return r.set(-2,-1,-1);const h=1/f,d=(c*l-s*u)*h,g=(o*u-s*l)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,xi),xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getUV(t,e,n,i,r,o,s,l){return this.getBarycoord(t,e,n,i,xi),l.set(0,0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(s,xi.z),l}static isFrontFacing(t,e,n,i){return Zn.subVectors(n,e),vi.subVectors(t,e),Zn.cross(vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Zn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return ai.getUV(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,s;Ur.subVectors(i,n),Br.subVectors(r,n),_l.subVectors(t,n);const l=Ur.dot(_l),c=Br.dot(_l);if(l<=0&&c<=0)return e.copy(n);vl.subVectors(t,i);const u=Ur.dot(vl),f=Br.dot(vl);if(u>=0&&f<=u)return e.copy(i);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ur,o);xl.subVectors(t,r);const d=Ur.dot(xl),g=Br.dot(xl);if(g>=0&&d<=g)return e.copy(r);const p=d*c-l*g;if(p<=0&&c>=0&&g<=0)return s=c/(c-g),e.copy(n).addScaledVector(Br,s);const m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return eh.subVectors(r,i),s=(f-u)/(f-u+(d-g)),e.copy(i).addScaledVector(eh,s);const _=1/(m+p+h);return o=p*_,s=h*_,e.copy(n).addScaledVector(Ur,o).addScaledVector(Br,s)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let Im=0;class ji extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=ls,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=wf,this.blendDst=Tf,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Zl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}const i=this[e];if(i===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const s in r){const l=r[s];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ea extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new N,No=new Ct;class Nn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class Ff extends Nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nf extends Nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Le extends Nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Om=0;const Bn=new Te,yl=new Oe,Gr=new N,An=new Eo,Rs=new Eo,Ve=new N;class sn extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lf(t)?Nf:Ff)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new On().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Le(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Eo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ao);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const s=e[r];Rs.setFromBufferAttribute(s),this.morphTargetsRelative?(Ve.addVectors(An.min,Rs.min),An.expandByPoint(Ve),Ve.addVectors(An.max,Rs.max),An.expandByPoint(Ve)):(An.expandByPoint(Rs.min),An.expandByPoint(Rs.max))}An.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){const s=e[r],l=this.morphTargetsRelative;for(let c=0,u=s.count;c<u;c++)Ve.fromBufferAttribute(s,c),l&&(Gr.fromBufferAttribute(t,c),Ve.add(Gr)),i=Math.max(i,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,i=e.position.array,r=e.normal.array,o=e.uv.array,s=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*s),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let L=0;L<s;L++)c[L]=new N,u[L]=new N;const f=new N,h=new N,d=new N,g=new Ct,p=new Ct,m=new Ct,_=new N,x=new N;function y(L,W,k){f.fromArray(i,L*3),h.fromArray(i,W*3),d.fromArray(i,k*3),g.fromArray(o,L*2),p.fromArray(o,W*2),m.fromArray(o,k*2),h.sub(f),d.sub(f),p.sub(g),m.sub(g);const F=1/(p.x*m.y-m.x*p.y);isFinite(F)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(F),x.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(F),c[L].add(_),c[W].add(_),c[k].add(_),u[L].add(x),u[W].add(x),u[k].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let L=0,W=M.length;L<W;++L){const k=M[L],F=k.start,I=k.count;for(let B=F,j=F+I;B<j;B+=3)y(n[B+0],n[B+1],n[B+2])}const S=new N,T=new N,A=new N,v=new N;function b(L){A.fromArray(r,L*3),v.copy(A);const W=c[L];S.copy(W),S.sub(A.multiplyScalar(A.dot(W))).normalize(),T.crossVectors(v,W);const F=T.dot(u[L])<0?-1:1;l[L*4]=S.x,l[L*4+1]=S.y,l[L*4+2]=S.z,l[L*4+3]=F}for(let L=0,W=M.length;L<W;++L){const k=M[L],F=k.start,I=k.count;for(let B=F,j=F+I;B<j;B+=3)b(n[B+0]),b(n[B+1]),b(n[B+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const i=new N,r=new N,o=new N,s=new N,l=new N,c=new N,u=new N,f=new N;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),p=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),s.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),s.add(u),l.add(u),c.add(u),n.setXYZ(g,s.x,s.y,s.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(s,l){const c=s.array,u=s.itemSize,f=s.normalized,h=new c.constructor(l.length*u);let d=0,g=0;for(let p=0,m=l.length;p<m;p++){s.isInterleavedBufferAttribute?d=l[p]*s.data.stride+s.offset:d=l[p]*u;for(let _=0;_<u;_++)h[g++]=c[d++]}return new Nn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new sn,n=this.index.array,i=this.attributes;for(const s in i){const l=i[s],c=t(l,n);e.setAttribute(s,c)}const r=this.morphAttributes;for(const s in r){const l=[],c=r[s];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[s]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let s=0,l=o.length;s<l;s++){const c=o[s];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const s=this.boundingSphere;return s!==null&&(t.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const s=t.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,t.parameters!==void 0&&(this.parameters=Object.assign({},t.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}const nh=new Te,Vr=new zc,Ml=new Ao,Is=new N,Os=new N,zs=new N,Sl=new N,ko=new N,Uo=new Ct,Bo=new Ct,Go=new Ct,bl=new N,Vo=new N;class Xe extends Oe{constructor(t=new sn,e=new Ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const s=this.morphTargetInfluences;if(r&&s){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=s[l],f=r[l];u!==0&&(Sl.fromBufferAttribute(f,t),o?ko.addScaledVector(Sl,u):ko.addScaledVector(Sl.sub(e),u))}e.add(ko)}return this.isSkinnedMesh&&this.boneTransform(t,e),e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(r),t.ray.intersectsSphere(Ml)===!1)||(nh.copy(r).invert(),Vr.copy(t.ray).applyMatrix4(nh),n.boundingBox!==null&&Vr.intersectsBox(n.boundingBox)===!1))return;let o;const s=n.index,l=n.attributes.position,c=n.attributes.uv,u=n.attributes.uv2,f=n.groups,h=n.drawRange;if(s!==null)if(Array.isArray(i))for(let d=0,g=f.length;d<g;d++){const p=f[d],m=i[p.materialIndex],_=Math.max(p.start,h.start),x=Math.min(s.count,Math.min(p.start+p.count,h.start+h.count));for(let y=_,M=x;y<M;y+=3){const S=s.getX(y),T=s.getX(y+1),A=s.getX(y+2);o=Wo(this,m,t,Vr,c,u,S,T,A),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const d=Math.max(0,h.start),g=Math.min(s.count,h.start+h.count);for(let p=d,m=g;p<m;p+=3){const _=s.getX(p),x=s.getX(p+1),y=s.getX(p+2);o=Wo(this,i,t,Vr,c,u,_,x,y),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let d=0,g=f.length;d<g;d++){const p=f[d],m=i[p.materialIndex],_=Math.max(p.start,h.start),x=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let y=_,M=x;y<M;y+=3){const S=y,T=y+1,A=y+2;o=Wo(this,m,t,Vr,c,u,S,T,A),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const d=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let p=d,m=g;p<m;p+=3){const _=p,x=p+1,y=p+2;o=Wo(this,i,t,Vr,c,u,_,x,y),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function zm(a,t,e,n,i,r,o,s){let l;if(t.side===Fn?l=n.intersectTriangle(o,r,i,!0,s):l=n.intersectTriangle(i,r,o,t.side===qi,s),l===null)return null;Vo.copy(s),Vo.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(Vo);return c<e.near||c>e.far?null:{distance:c,point:Vo.clone(),object:a}}function Wo(a,t,e,n,i,r,o,s,l){a.getVertexPosition(o,Is),a.getVertexPosition(s,Os),a.getVertexPosition(l,zs);const c=zm(a,t,e,n,Is,Os,zs,bl);if(c){i&&(Uo.fromBufferAttribute(i,o),Bo.fromBufferAttribute(i,s),Go.fromBufferAttribute(i,l),c.uv=ai.getUV(bl,Is,Os,zs,Uo,Bo,Go,new Ct)),r&&(Uo.fromBufferAttribute(r,o),Bo.fromBufferAttribute(r,s),Go.fromBufferAttribute(r,l),c.uv2=ai.getUV(bl,Is,Os,zs,Uo,Bo,Go,new Ct));const u={a:o,b:s,c:l,normal:new N,materialIndex:0};ai.getNormal(Is,Os,zs,u.normal),c.face=u}return c}class As extends sn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const s=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(f,2));function g(p,m,_,x,y,M,S,T,A,v,b){const L=M/A,W=S/v,k=M/2,F=S/2,I=T/2,B=A+1,j=v+1;let $=0,Y=0;const nt=new N;for(let C=0;C<j;C++){const ct=C*W-F;for(let H=0;H<B;H++){const et=H*L-k;nt[p]=et*x,nt[m]=ct*y,nt[_]=I,c.push(nt.x,nt.y,nt.z),nt[p]=0,nt[m]=0,nt[_]=T>0?1:-1,u.push(nt.x,nt.y,nt.z),f.push(H/A),f.push(1-C/v),$+=1}}for(let C=0;C<v;C++)for(let ct=0;ct<A;ct++){const H=h+ct+B*C,et=h+ct+B*(C+1),st=h+(ct+1)+B*(C+1),at=h+(ct+1)+B*C;l.push(H,et,at),l.push(et,st,at),Y+=6}s.addGroup(d,Y,b),d+=Y,h+=$}}static fromJSON(t){return new As(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(a){const t={};for(const e in a){t[e]={};for(const n in a[e]){const i=a[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function un(a){const t={};for(let e=0;e<a.length;e++){const n=xs(a[e]);for(const i in n)t[i]=n[i]}return t}function Fm(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function kf(a){return a.getRenderTarget()===null&&a.outputEncoding===xe?ii:mo}const Nm={clone:xs,merge:un};var km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Er extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Uf extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Dn extends Uf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xu*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(il*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const s=this.filmOffset;s!==0&&(r+=t*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wr=-90,Hr=1;class Bm extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new Dn(Wr,Hr,t,e);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new Dn(Wr,Hr,t,e);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const o=new Dn(Wr,Hr,t,e);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const s=new Dn(Wr,Hr,t,e);s.layers=this.layers,s.up.set(0,0,1),s.lookAt(0,-1,0),this.add(s);const l=new Dn(Wr,Hr,t,e);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const c=new Dn(Wr,Hr,t,e);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(t,e){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,o,s,l,c]=this.children,u=t.getRenderTarget(),f=t.toneMapping,h=t.xr.enabled;t.toneMapping=wi,t.xr.enabled=!1;const d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,i),t.setRenderTarget(n,1),t.render(e,r),t.setRenderTarget(n,2),t.render(e,o),t.setRenderTarget(n,3),t.render(e,s),t.setRenderTarget(n,4),t.render(e,l),n.texture.generateMipmaps=d,t.setRenderTarget(n,5),t.render(e,c),t.setRenderTarget(u),t.toneMapping=f,t.xr.enabled=h,n.texture.needsPMREMUpdate=!0}}class Bf extends xn{constructor(t,e,n,i,r,o,s,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,n,i,r,o,s,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gm extends Tr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bf(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new As(5,5,5),r=new Er({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Gi});r.uniforms.tEquirect.value=e;const o=new Xe(i,r),s=e.minFilter;return e.minFilter===fo&&(e.minFilter=Vn),new Bm(1,10,this).update(t,o),e.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const wl=new N,Vm=new N,Wm=new On;class ir{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=wl.subVectors(n,e).cross(Vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(this.normal).multiplyScalar(-this.distanceToPoint(t)).add(t)}intersectLine(t,e){const n=t.delta(wl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(n).multiplyScalar(r).add(t.start)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wm.getNormalMatrix(t),i=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xr=new Ao,Ho=new N;class Fc{constructor(t=new ir,e=new ir,n=new ir,i=new ir,r=new ir,o=new ir){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const s=this.planes;return s[0].copy(t),s[1].copy(e),s[2].copy(n),s[3].copy(i),s[4].copy(r),s[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t){const e=this.planes,n=t.elements,i=n[0],r=n[1],o=n[2],s=n[3],l=n[4],c=n[5],u=n[6],f=n[7],h=n[8],d=n[9],g=n[10],p=n[11],m=n[12],_=n[13],x=n[14],y=n[15];return e[0].setComponents(s-i,f-l,p-h,y-m).normalize(),e[1].setComponents(s+i,f+l,p+h,y+m).normalize(),e[2].setComponents(s+r,f+c,p+d,y+_).normalize(),e[3].setComponents(s-r,f-c,p-d,y-_).normalize(),e[4].setComponents(s-o,f-u,p-g,y-x).normalize(),e[5].setComponents(s+o,f+u,p+g,y+x).normalize(),this}intersectsObject(t){const e=t.geometry;return e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(Xr)}intersectsSprite(t){return Xr.center.set(0,0,0),Xr.radius=.7071067811865476,Xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ho.x=i.normal.x>0?t.max.x:t.min.x,Ho.y=i.normal.y>0?t.max.y:t.min.y,Ho.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gf(){let a=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=a.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=a.requestAnimationFrame(i),t=!0)},stop:function(){a.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){a=r}}}function Hm(a,t){const e=t.isWebGL2,n=new WeakMap;function i(c,u){const f=c.array,h=c.usage,d=a.createBuffer();a.bindBuffer(u,d),a.bufferData(u,f,h),c.onUploadCallback();let g;if(f instanceof Float32Array)g=5126;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=5123;else if(f instanceof Int16Array)g=5122;else if(f instanceof Uint32Array)g=5125;else if(f instanceof Int32Array)g=5124;else if(f instanceof Int8Array)g=5120;else if(f instanceof Uint8Array)g=5121;else if(f instanceof Uint8ClampedArray)g=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version}}function r(c,u,f){const h=u.array,d=u.updateRange;a.bindBuffer(f,c),d.count===-1?a.bufferSubData(f,0,h):(e?a.bufferSubData(f,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):a.bufferSubData(f,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(a.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const h=n.get(c);(!h||h.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const f=n.get(c);f===void 0?n.set(c,i(c,u)):f.version<c.version&&(r(f.buffer,c,u),f.version=c.version)}return{get:o,remove:s,update:l}}class Nc extends sn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,s=Math.floor(n),l=Math.floor(i),c=s+1,u=l+1,f=t/s,h=e/l,d=[],g=[],p=[],m=[];for(let _=0;_<u;_++){const x=_*h-o;for(let y=0;y<c;y++){const M=y*f-r;g.push(M,-x,0),p.push(0,0,1),m.push(y/s),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<s;x++){const y=x+c*_,M=x+c*(_+1),S=x+1+c*(_+1),T=x+1+c*_;d.push(y,M,T),d.push(M,S,T)}this.setIndex(d),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(p,3)),this.setAttribute("uv",new Le(m,2))}static fromJSON(t){return new Nc(t.width,t.height,t.widthSegments,t.heightSegments)}}var Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm="vec3 transformed = vec3( position );",Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ug=`#define PI 3.141592653589793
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
}`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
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
}`,Pg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#endif`,Og=`#if defined( USE_ENVMAP )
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
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Bg=`struct PhysicalMaterial {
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
}`,Gg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Hg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e_=`#ifdef USE_MORPHNORMALS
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
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,r_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,s_=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c_=`#ifdef USE_NORMALMAP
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
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,d_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,E_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,C_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,N_=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,k_=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,U_=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,B_=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,G_=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,J_=`#include <common>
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
}`,j_=`#if DEPTH_PACKING == 3200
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
}`,Z_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,e0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,Jt={alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:Ym,alphatest_pars_fragment:$m,aomap_fragment:Jm,aomap_pars_fragment:jm,begin_vertex:Zm,beginnormal_vertex:Km,bsdfs:Qm,iridescence_fragment:tg,bumpmap_pars_fragment:eg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:rg,clipping_planes_vertex:sg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:lg,color_vertex:cg,common:ug,cube_uv_reflection_fragment:hg,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,encodings_fragment:_g,encodings_pars_fragment:vg,envmap_fragment:xg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Mg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Og,envmap_vertex:bg,fog_vertex:wg,fog_pars_vertex:Tg,fog_fragment:Eg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Cg,lightmap_fragment:Pg,lightmap_pars_fragment:Lg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Rg,lights_pars_begin:Ig,lights_toon_fragment:zg,lights_toon_pars_fragment:Fg,lights_phong_fragment:Ng,lights_phong_pars_fragment:kg,lights_physical_fragment:Ug,lights_physical_pars_fragment:Bg,lights_fragment_begin:Gg,lights_fragment_maps:Vg,lights_fragment_end:Wg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Yg,map_fragment:$g,map_pars_fragment:Jg,map_particle_fragment:jg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:Qg,morphcolor_vertex:t_,morphnormal_vertex:e_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:r_,normal_fragment_maps:s_,normal_pars_fragment:o_,normal_pars_vertex:a_,normal_vertex:l_,normalmap_pars_fragment:c_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:d_,output_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:__,dithering_fragment:v_,dithering_pars_fragment:x_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:b_,shadowmap_vertex:w_,shadowmask_pars_fragment:T_,skinbase_vertex:E_,skinning_pars_vertex:A_,skinning_vertex:C_,skinnormal_vertex:P_,specularmap_fragment:L_,specularmap_pars_fragment:D_,tonemapping_fragment:R_,tonemapping_pars_fragment:I_,transmission_fragment:O_,transmission_pars_fragment:z_,uv_pars_fragment:F_,uv_pars_vertex:N_,uv_vertex:k_,uv2_pars_fragment:U_,uv2_pars_vertex:B_,uv2_vertex:G_,worldpos_vertex:V_,background_vert:W_,background_frag:H_,backgroundCube_vert:X_,backgroundCube_frag:q_,cube_vert:Y_,cube_frag:$_,depth_vert:J_,depth_frag:j_,distanceRGBA_vert:Z_,distanceRGBA_frag:K_,equirect_vert:Q_,equirect_frag:t0,linedashed_vert:e0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:r0,meshlambert_vert:s0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:u0,meshphong_vert:h0,meshphong_frag:f0,meshphysical_vert:d0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:_0,points_frag:v0,shadow_vert:x0,shadow_frag:y0,sprite_vert:M0,sprite_frag:S0},xt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new On},uv2Transform:{value:new On},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new On}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new On}}},oi={basic:{uniforms:un([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:un([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new he(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:un([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:un([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:un([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new he(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:un([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:un([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:un([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:un([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:un([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:un([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new On},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:un([xt.common,xt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:un([xt.lights,xt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};oi.physical={uniforms:un([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Xo={r:0,b:0,g:0};function b0(a,t,e,n,i,r,o){const s=new he(0);let l=r===!0?0:1,c,u,f=null,h=0,d=null;function g(m,_){let x=!1,y=_.isScene===!0?_.background:null;y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y));const M=a.xr,S=M.getSession&&M.getSession();S&&S.environmentBlendMode==="additive"&&(y=null),y===null?p(s,l):y&&y.isColor&&(p(y,1),x=!0),(a.autoClear||x)&&a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Va)?(u===void 0&&(u=new Xe(new As(1,1,1),new Er({name:"BackgroundCubeMaterial",uniforms:xs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=y.encoding!==xe,(f!==y||h!==y.version||d!==a.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=a.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Xe(new Nc(2,2),new Er({name:"BackgroundMaterial",uniforms:xs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=y.encoding!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,d=a.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function p(m,_){m.getRGB(Xo,kf(a)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,_,o)}return{getClearColor:function(){return s},setClearColor:function(m,_=1){s.set(m),l=_,p(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,p(s,l)},render:g}}function w0(a,t,e,n){const i=a.getParameter(34921),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,s={},l=m(null);let c=l,u=!1;function f(I,B,j,$,Y){let nt=!1;if(o){const C=p($,j,B);c!==C&&(c=C,d(c.object)),nt=_(I,$,j,Y),nt&&x(I,$,j,Y)}else{const C=B.wireframe===!0;(c.geometry!==$.id||c.program!==j.id||c.wireframe!==C)&&(c.geometry=$.id,c.program=j.id,c.wireframe=C,nt=!0)}Y!==null&&e.update(Y,34963),(nt||u)&&(u=!1,v(I,B,j,$),Y!==null&&a.bindBuffer(34963,e.get(Y).buffer))}function h(){return n.isWebGL2?a.createVertexArray():r.createVertexArrayOES()}function d(I){return n.isWebGL2?a.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?a.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function p(I,B,j){const $=j.wireframe===!0;let Y=s[I.id];Y===void 0&&(Y={},s[I.id]=Y);let nt=Y[B.id];nt===void 0&&(nt={},Y[B.id]=nt);let C=nt[$];return C===void 0&&(C=m(h()),nt[$]=C),C}function m(I){const B=[],j=[],$=[];for(let Y=0;Y<i;Y++)B[Y]=0,j[Y]=0,$[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:j,attributeDivisors:$,object:I,attributes:{},index:null}}function _(I,B,j,$){const Y=c.attributes,nt=B.attributes;let C=0;const ct=j.getAttributes();for(const H in ct)if(ct[H].location>=0){const st=Y[H];let at=nt[H];if(at===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(at=I.instanceColor)),st===void 0||st.attribute!==at||at&&st.data!==at.data)return!0;C++}return c.attributesNum!==C||c.index!==$}function x(I,B,j,$){const Y={},nt=B.attributes;let C=0;const ct=j.getAttributes();for(const H in ct)if(ct[H].location>=0){let st=nt[H];st===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(st=I.instanceColor));const at={};at.attribute=st,st&&st.data&&(at.data=st.data),Y[H]=at,C++}c.attributes=Y,c.attributesNum=C,c.index=$}function y(){const I=c.newAttributes;for(let B=0,j=I.length;B<j;B++)I[B]=0}function M(I){S(I,0)}function S(I,B){const j=c.newAttributes,$=c.enabledAttributes,Y=c.attributeDivisors;j[I]=1,$[I]===0&&(a.enableVertexAttribArray(I),$[I]=1),Y[I]!==B&&((n.isWebGL2?a:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,B),Y[I]=B)}function T(){const I=c.newAttributes,B=c.enabledAttributes;for(let j=0,$=B.length;j<$;j++)B[j]!==I[j]&&(a.disableVertexAttribArray(j),B[j]=0)}function A(I,B,j,$,Y,nt){n.isWebGL2===!0&&(j===5124||j===5125)?a.vertexAttribIPointer(I,B,j,Y,nt):a.vertexAttribPointer(I,B,j,$,Y,nt)}function v(I,B,j,$){if(n.isWebGL2===!1&&(I.isInstancedMesh||$.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();const Y=$.attributes,nt=j.getAttributes(),C=B.defaultAttributeValues;for(const ct in nt){const H=nt[ct];if(H.location>=0){let et=Y[ct];if(et===void 0&&(ct==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),ct==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),et!==void 0){const st=et.normalized,at=et.itemSize,q=e.get(et);if(q===void 0)continue;const Tt=q.buffer,St=q.type,_t=q.bytesPerElement;if(et.isInterleavedBufferAttribute){const yt=et.data,Vt=yt.stride,kt=et.offset;if(yt.isInstancedInterleavedBuffer){for(let dt=0;dt<H.locationSize;dt++)S(H.location+dt,yt.meshPerAttribute);I.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let dt=0;dt<H.locationSize;dt++)M(H.location+dt);a.bindBuffer(34962,Tt);for(let dt=0;dt<H.locationSize;dt++)A(H.location+dt,at/H.locationSize,St,st,Vt*_t,(kt+at/H.locationSize*dt)*_t)}else{if(et.isInstancedBufferAttribute){for(let yt=0;yt<H.locationSize;yt++)S(H.location+yt,et.meshPerAttribute);I.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let yt=0;yt<H.locationSize;yt++)M(H.location+yt);a.bindBuffer(34962,Tt);for(let yt=0;yt<H.locationSize;yt++)A(H.location+yt,at/H.locationSize,St,st,at*_t,at/H.locationSize*yt*_t)}}else if(C!==void 0){const st=C[ct];if(st!==void 0)switch(st.length){case 2:a.vertexAttrib2fv(H.location,st);break;case 3:a.vertexAttrib3fv(H.location,st);break;case 4:a.vertexAttrib4fv(H.location,st);break;default:a.vertexAttrib1fv(H.location,st)}}}}T()}function b(){k();for(const I in s){const B=s[I];for(const j in B){const $=B[j];for(const Y in $)g($[Y].object),delete $[Y];delete B[j]}delete s[I]}}function L(I){if(s[I.id]===void 0)return;const B=s[I.id];for(const j in B){const $=B[j];for(const Y in $)g($[Y].object),delete $[Y];delete B[j]}delete s[I.id]}function W(I){for(const B in s){const j=s[B];if(j[I.id]===void 0)continue;const $=j[I.id];for(const Y in $)g($[Y].object),delete $[Y];delete j[I.id]}}function k(){F(),u=!0,c!==l&&(c=l,d(c.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:k,resetDefaultState:F,dispose:b,releaseStatesOfGeometry:L,releaseStatesOfProgram:W,initAttributes:y,enableAttribute:M,disableUnusedAttributes:T}}function T0(a,t,e,n){const i=n.isWebGL2;let r;function o(c){r=c}function s(c,u){a.drawArrays(r,c,u),e.update(u,r,1)}function l(c,u,f){if(f===0)return;let h,d;if(i)h=a,d="drawArraysInstanced";else if(h=t.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",h===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}h[d](r,c,u,f),e.update(u,r,f)}this.setMode=o,this.render=s,this.renderInstances=l}function E0(a,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(a.getShaderPrecisionFormat(35633,36338).precision>0&&a.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(35633,36337).precision>0&&a.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&a instanceof WebGL2RenderingContext;let s=e.precision!==void 0?e.precision:"highp";const l=r(s);l!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);const c=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=a.getParameter(34930),h=a.getParameter(35660),d=a.getParameter(3379),g=a.getParameter(34076),p=a.getParameter(34921),m=a.getParameter(36347),_=a.getParameter(36348),x=a.getParameter(36349),y=h>0,M=o||t.has("OES_texture_float"),S=y&&M,T=o?a.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:s,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:h,maxTextureSize:d,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:S,maxSamples:T}}function A0(a){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ir,s=new On,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,p=f.clipIntersection,m=f.clipShadows,_=a.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{const x=r?0:n,y=x*4;let M=_.clippingState||null;l.value=M,M=u(g,h,y,d);for(let S=0;S!==y;++S)M[S]=e[S];_.clippingState=M,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,g){const p=f!==null?f.length:0;let m=null;if(p!==0){if(m=l.value,g!==!0||m===null){const _=d+p*4,x=h.matrixWorldInverse;s.getNormalMatrix(x),(m===null||m.length<_)&&(m=new Float32Array(_));for(let y=0,M=d;y!==p;++y,M+=4)o.copy(f[y]).applyMatrix4(x,s),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}function C0(a){let t=new WeakMap;function e(o,s){return s===Kl?o.mapping=gs:s===Ql&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const s=o.mapping;if(s===Kl||s===Ql)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Gm(l.height/2);return c.fromEquirectangularTexture(a,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const s=o.target;s.removeEventListener("dispose",i);const l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Vf extends Uf{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,s=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,s,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const is=4,ih=[.125,.215,.35,.446,.526,.582],lr=20,Tl=new Vf,rh=new he;let El=null;const rr=(1+Math.sqrt(5))/2,qr=1/rr,sh=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,rr,qr),new N(0,rr,-qr),new N(qr,0,rr),new N(-qr,0,rr),new N(rr,qr,0),new N(-rr,qr,0)];class oh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){El=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(El),t.scissorTest=!1,qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),El=this._renderer.getRenderTarget();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:po,format:ei,encoding:wr,depthBuffer:!1},i=ah(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ah(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(r)),this._blurMaterial=L0(r,t,e)}return i}_compileMaterial(t){const e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,Tl)}_sceneToCubeUV(t,e,n,i){const s=new Dn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(rh),u.toneMapping=wi,u.autoClear=!1;const d=new Ea({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),g=new Xe(new As,d);let p=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,p=!0):(d.color.copy(rh),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(s.up.set(0,l[_],0),s.lookAt(c[_],0,0)):x===1?(s.up.set(0,0,l[_]),s.lookAt(0,c[_],0)):(s.up.set(0,l[_],0),s.lookAt(0,0,c[_]));const y=this._cubeSize;qo(i,x*y,_>2?y:0,y,y),u.setRenderTarget(i),p&&u.render(g,s),u.render(t,s)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===gs||t.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=t;const l=this._cubeSize;qo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Tl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=sh[(i-1)%sh.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,s){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Xe(this._lodPlanes[i],c),h=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*lr-1),p=r/g,m=isFinite(r)?1+Math.floor(u*p):lr;m>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);const _=[];let x=0;for(let A=0;A<lr;++A){const v=A/p,b=Math.exp(-v*v/2);_.push(b),A===0?x+=b:A<m&&(x+=2*b)}for(let A=0;A<_.length;A++)_[A]=_[A]/x;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=_,h.latitudinal.value=o==="latitudinal",s&&(h.poleAxis.value=s);const{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;const M=this._sizeLods[i],S=3*M*(i>y-is?i-y+is:0),T=4*(this._cubeSize-M);qo(e,S,T,3*M,2*M),l.setRenderTarget(e),l.render(f,Tl)}}function P0(a){const t=[],e=[],n=[];let i=a;const r=a-is+1+ih.length;for(let o=0;o<r;o++){const s=Math.pow(2,i);e.push(s);let l=1/s;o>a-is?l=ih[o-a+is-1]:o===0&&(l=0),n.push(l);const c=1/(s-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,p=3,m=2,_=1,x=new Float32Array(p*g*d),y=new Float32Array(m*g*d),M=new Float32Array(_*g*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,v=T>2?0:-1,b=[A,v,0,A+2/3,v,0,A+2/3,v+1,0,A,v,0,A+2/3,v+1,0,A,v+1,0];x.set(b,p*g*T),y.set(h,m*g*T);const L=[T,T,T,T,T,T];M.set(L,_*g*T)}const S=new sn;S.setAttribute("position",new Nn(x,p)),S.setAttribute("uv",new Nn(y,m)),S.setAttribute("faceIndex",new Nn(M,_)),t.push(S),i>is&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ah(a,t,e){const n=new Tr(a,t,e);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(a,t,e,n,i){a.viewport.set(t,e,n,i),a.scissor.set(t,e,n,i)}function L0(a,t,e){const n=new Float32Array(lr),i=new N(0,1,0);return new Er({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function lh(){return new Er({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ch(){return new Er({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function D0(a){let t=new WeakMap,e=null;function n(s){if(s&&s.isTexture){const l=s.mapping,c=l===Kl||l===Ql,u=l===gs||l===_s;if(c||u)if(s.isRenderTargetTexture&&s.needsPMREMUpdate===!0){s.needsPMREMUpdate=!1;let f=t.get(s);return e===null&&(e=new oh(a)),f=c?e.fromEquirectangular(s,f):e.fromCubemap(s,f),t.set(s,f),f.texture}else{if(t.has(s))return t.get(s).texture;{const f=s.image;if(c&&f&&f.height>0||u&&f&&i(f)){e===null&&(e=new oh(a));const h=c?e.fromEquirectangular(s):e.fromCubemap(s);return t.set(s,h),s.addEventListener("dispose",r),h.texture}else return null}}}return s}function i(s){let l=0;const c=6;for(let u=0;u<c;u++)s[u]!==void 0&&l++;return l===c}function r(s){const l=s.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function R0(a){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function I0(a,t,e,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];const d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function s(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const g in h)t.update(h[g],34962);const d=f.morphAttributes;for(const g in d){const p=d[g];for(let m=0,_=p.length;m<_;m++)t.update(p[m],34962)}}function c(f){const h=[],d=f.index,g=f.attributes.position;let p=0;if(d!==null){const x=d.array;p=d.version;for(let y=0,M=x.length;y<M;y+=3){const S=x[y+0],T=x[y+1],A=x[y+2];h.push(S,T,T,A,A,S)}}else{const x=g.array;p=g.version;for(let y=0,M=x.length/3-1;y<M;y+=3){const S=y+0,T=y+1,A=y+2;h.push(S,T,T,A,A,S)}}const m=new(Lf(h)?Nf:Ff)(h,1);m.version=p;const _=r.get(f);_&&t.remove(_),r.set(f,m)}function u(f){const h=r.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:s,update:l,getWireframeAttribute:u}}function O0(a,t,e,n){const i=n.isWebGL2;let r;function o(h){r=h}let s,l;function c(h){s=h.type,l=h.bytesPerElement}function u(h,d){a.drawElements(r,d,s,h*l),e.update(d,r,1)}function f(h,d,g){if(g===0)return;let p,m;if(i)p=a,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,d,s,h*l,g),e.update(d,r,g)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=f}function z0(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,s){switch(e.calls++,o){case 4:e.triangles+=s*(r/3);break;case 1:e.lines+=s*(r/2);break;case 3:e.lines+=s*(r-1);break;case 2:e.lines+=s*r;break;case 0:e.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function F0(a,t){return a[0]-t[0]}function N0(a,t){return Math.abs(t[1])-Math.abs(a[1])}function k0(a,t,e){const n={},i=new Float32Array(8),r=new WeakMap,o=new Ye,s=[];for(let c=0;c<8;c++)s[c]=[c,0];function l(c,u,f,h){const d=c.morphTargetInfluences;if(t.isWebGL2===!0){const p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,m=p!==void 0?p.length:0;let _=r.get(u);if(_===void 0||_.count!==m){let j=function(){I.dispose(),r.delete(u),u.removeEventListener("dispose",j)};var g=j;_!==void 0&&_.texture.dispose();const M=u.morphAttributes.position!==void 0,S=u.morphAttributes.normal!==void 0,T=u.morphAttributes.color!==void 0,A=u.morphAttributes.position||[],v=u.morphAttributes.normal||[],b=u.morphAttributes.color||[];let L=0;M===!0&&(L=1),S===!0&&(L=2),T===!0&&(L=3);let W=u.attributes.position.count*L,k=1;W>t.maxTextureSize&&(k=Math.ceil(W/t.maxTextureSize),W=t.maxTextureSize);const F=new Float32Array(W*k*4*m),I=new Of(F,W,k,m);I.type=ur,I.needsUpdate=!0;const B=L*4;for(let $=0;$<m;$++){const Y=A[$],nt=v[$],C=b[$],ct=W*k*4*$;for(let H=0;H<Y.count;H++){const et=H*B;M===!0&&(o.fromBufferAttribute(Y,H),F[ct+et+0]=o.x,F[ct+et+1]=o.y,F[ct+et+2]=o.z,F[ct+et+3]=0),S===!0&&(o.fromBufferAttribute(nt,H),F[ct+et+4]=o.x,F[ct+et+5]=o.y,F[ct+et+6]=o.z,F[ct+et+7]=0),T===!0&&(o.fromBufferAttribute(C,H),F[ct+et+8]=o.x,F[ct+et+9]=o.y,F[ct+et+10]=o.z,F[ct+et+11]=C.itemSize===4?o.w:1)}}_={count:m,texture:I,size:new Ct(W,k)},r.set(u,_),u.addEventListener("dispose",j)}let x=0;for(let M=0;M<d.length;M++)x+=d[M];const y=u.morphTargetsRelative?1:1-x;h.getUniforms().setValue(a,"morphTargetBaseInfluence",y),h.getUniforms().setValue(a,"morphTargetInfluences",d),h.getUniforms().setValue(a,"morphTargetsTexture",_.texture,e),h.getUniforms().setValue(a,"morphTargetsTextureSize",_.size)}else{const p=d===void 0?0:d.length;let m=n[u.id];if(m===void 0||m.length!==p){m=[];for(let S=0;S<p;S++)m[S]=[S,0];n[u.id]=m}for(let S=0;S<p;S++){const T=m[S];T[0]=S,T[1]=d[S]}m.sort(N0);for(let S=0;S<8;S++)S<p&&m[S][1]?(s[S][0]=m[S][0],s[S][1]=m[S][1]):(s[S][0]=Number.MAX_SAFE_INTEGER,s[S][1]=0);s.sort(F0);const _=u.morphAttributes.position,x=u.morphAttributes.normal;let y=0;for(let S=0;S<8;S++){const T=s[S],A=T[0],v=T[1];A!==Number.MAX_SAFE_INTEGER&&v?(_&&u.getAttribute("morphTarget"+S)!==_[A]&&u.setAttribute("morphTarget"+S,_[A]),x&&u.getAttribute("morphNormal"+S)!==x[A]&&u.setAttribute("morphNormal"+S,x[A]),i[S]=v,y+=v):(_&&u.hasAttribute("morphTarget"+S)===!0&&u.deleteAttribute("morphTarget"+S),x&&u.hasAttribute("morphNormal"+S)===!0&&u.deleteAttribute("morphNormal"+S),i[S]=0)}const M=u.morphTargetsRelative?1:1-y;h.getUniforms().setValue(a,"morphTargetBaseInfluence",M),h.getUniforms().setValue(a,"morphTargetInfluences",i)}}return{update:l}}function U0(a,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);return i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),e.update(l.instanceMatrix,34962),l.instanceColor!==null&&e.update(l.instanceColor,34962)),f}function o(){i=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Wf=new xn,Hf=new Of,Xf=new Tm,qf=new Bf,uh=[],hh=[],fh=new Float32Array(16),dh=new Float32Array(9),ph=new Float32Array(4);function Cs(a,t,e){const n=a[0];if(n<=0||n>0)return a;const i=t*e;let r=uh[i];if(r===void 0&&(r=new Float32Array(i),uh[i]=r),t!==0){n.toArray(r,0);for(let o=1,s=0;o!==t;++o)s+=e,a[o].toArray(r,s)}return r}function Be(a,t){if(a.length!==t.length)return!1;for(let e=0,n=a.length;e<n;e++)if(a[e]!==t[e])return!1;return!0}function Ge(a,t){for(let e=0,n=t.length;e<n;e++)a[e]=t[e]}function Ha(a,t){let e=hh[t];e===void 0&&(e=new Int32Array(t),hh[t]=e);for(let n=0;n!==t;++n)e[n]=a.allocateTextureUnit();return e}function B0(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function G0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;a.uniform2fv(this.addr,t),Ge(e,t)}}function V0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;a.uniform3fv(this.addr,t),Ge(e,t)}}function W0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;a.uniform4fv(this.addr,t),Ge(e,t)}}function H0(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Be(e,n))return;ph.set(n),a.uniformMatrix2fv(this.addr,!1,ph),Ge(e,n)}}function X0(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Be(e,n))return;dh.set(n),a.uniformMatrix3fv(this.addr,!1,dh),Ge(e,n)}}function q0(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Be(e,n))return;fh.set(n),a.uniformMatrix4fv(this.addr,!1,fh),Ge(e,n)}}function Y0(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function $0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;a.uniform2iv(this.addr,t),Ge(e,t)}}function J0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;a.uniform3iv(this.addr,t),Ge(e,t)}}function j0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;a.uniform4iv(this.addr,t),Ge(e,t)}}function Z0(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function K0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;a.uniform2uiv(this.addr,t),Ge(e,t)}}function Q0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;a.uniform3uiv(this.addr,t),Ge(e,t)}}function tv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;a.uniform4uiv(this.addr,t),Ge(e,t)}}function ev(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture2D(t||Wf,i)}function nv(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Xf,i)}function iv(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||qf,i)}function rv(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hf,i)}function sv(a){switch(a){case 5126:return B0;case 35664:return G0;case 35665:return V0;case 35666:return W0;case 35674:return H0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return $0;case 35668:case 35672:return J0;case 35669:case 35673:return j0;case 5125:return Z0;case 36294:return K0;case 36295:return Q0;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return rv}}function ov(a,t){a.uniform1fv(this.addr,t)}function av(a,t){const e=Cs(t,this.size,2);a.uniform2fv(this.addr,e)}function lv(a,t){const e=Cs(t,this.size,3);a.uniform3fv(this.addr,e)}function cv(a,t){const e=Cs(t,this.size,4);a.uniform4fv(this.addr,e)}function uv(a,t){const e=Cs(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function hv(a,t){const e=Cs(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function fv(a,t){const e=Cs(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function dv(a,t){a.uniform1iv(this.addr,t)}function pv(a,t){a.uniform2iv(this.addr,t)}function mv(a,t){a.uniform3iv(this.addr,t)}function gv(a,t){a.uniform4iv(this.addr,t)}function _v(a,t){a.uniform1uiv(this.addr,t)}function vv(a,t){a.uniform2uiv(this.addr,t)}function xv(a,t){a.uniform3uiv(this.addr,t)}function yv(a,t){a.uniform4uiv(this.addr,t)}function Mv(a,t,e){const n=this.cache,i=t.length,r=Ha(e,i);Be(n,r)||(a.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Wf,r[o])}function Sv(a,t,e){const n=this.cache,i=t.length,r=Ha(e,i);Be(n,r)||(a.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Xf,r[o])}function bv(a,t,e){const n=this.cache,i=t.length,r=Ha(e,i);Be(n,r)||(a.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||qf,r[o])}function wv(a,t,e){const n=this.cache,i=t.length,r=Ha(e,i);Be(n,r)||(a.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Hf,r[o])}function Tv(a){switch(a){case 5126:return ov;case 35664:return av;case 35665:return lv;case 35666:return cv;case 35674:return uv;case 35675:return hv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return _v;case 36294:return vv;case 36295:return xv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return wv}}class Ev{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=sv(e.type)}}class Av{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=Tv(e.type)}}class Cv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const s=i[r];s.setValue(t,e[s.id],n)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function mh(a,t){a.seq.push(t),a.map[t.id]=t}function Pv(a,t,e){const n=a.name,i=n.length;for(Al.lastIndex=0;;){const r=Al.exec(n),o=Al.lastIndex;let s=r[1];const l=r[2]==="]",c=r[3];if(l&&(s=s|0),c===void 0||c==="["&&o+2===i){mh(e,c===void 0?new Ev(s,a,t):new Av(s,a,t));break}else{let f=e.map[s];f===void 0&&(f=new Cv(s),mh(e,f)),e=f}}}class pa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,35718);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Pv(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const s=e[r],l=n[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function gh(a,t,e){const n=a.createShader(t);return a.shaderSource(n,e),a.compileShader(n),n}let Lv=0;function Dv(a,t){const e=a.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const s=o+1;n.push(`${s===t?">":" "} ${s}: ${e[o]}`)}return n.join(`
`)}function Rv(a){switch(a){case wr:return["Linear","( value )"];case xe:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",a),["Linear","( value )"]}}function _h(a,t,e){const n=a.getShaderParameter(t,35713),i=a.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Dv(a.getShaderSource(t),o)}else return i}function Iv(a,t){const e=Rv(t);return"vec4 "+a+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function Ov(a,t){let e;switch(t){case Kp:e="Linear";break;case Qp:e="Reinhard";break;case tm:e="OptimizedCineon";break;case em:e="ACESFilmic";break;case nm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function zv(a){return[a.extensionDerivatives||a.envMapCubeUVHeight||a.bumpMap||a.tangentSpaceNormalMap||a.clearcoatNormalMap||a.flatShading||a.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(a.extensionFragDepth||a.logarithmicDepthBuffer)&&a.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",a.extensionDrawBuffers&&a.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(a.extensionShaderTextureLOD||a.envMap||a.transmission)&&a.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Hs).join(`
`)}function Fv(a){const t=[];for(const e in a){const n=a[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nv(a,t){const e={},n=a.getProgramParameter(t,35721);for(let i=0;i<n;i++){const r=a.getActiveAttrib(t,i),o=r.name;let s=1;r.type===35674&&(s=2),r.type===35675&&(s=3),r.type===35676&&(s=4),e[o]={type:r.type,location:a.getAttribLocation(t,o),locationSize:s}}return e}function Hs(a){return a!==""}function vh(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(a){return a.replace(kv,Uv)}function Uv(a,t){const e=Jt[t];if(e===void 0)throw new Error("Can not resolve #include <"+t+">");return sc(e)}const Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(a){return a.replace(Bv,Gv)}function Gv(a,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Mh(a){let t="precision "+a.precision+` float;
precision `+a.precision+" int;";return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Vv(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===bf?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Lp?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Ws&&(t="SHADOWMAP_TYPE_VSM"),t}function Wv(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case Va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hv(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case _s:t="ENVMAP_MODE_REFRACTION";break}return t}function Xv(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Ef:t="ENVMAP_BLENDING_MULTIPLY";break;case jp:t="ENVMAP_BLENDING_MIX";break;case Zp:t="ENVMAP_BLENDING_ADD";break}return t}function qv(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Yv(a,t,e,n){const i=a.getContext(),r=e.defines;let o=e.vertexShader,s=e.fragmentShader;const l=Vv(e),c=Wv(e),u=Hv(e),f=Xv(e),h=qv(e),d=e.isWebGL2?"":zv(e),g=Fv(r),p=i.createProgram();let m,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=[g].filter(Hs).join(`
`),m.length>0&&(m+=`
`),_=[d,g].filter(Hs).join(`
`),_.length>0&&(_+=`
`)):(m=[Mh(e),"#define SHADER_NAME "+e.shaderName,g,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.supportsVertexTextures?"#define VERTEX_TEXTURES":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.displacementMap&&e.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),_=[d,Mh(e),"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==wi?Ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.encodings_pars_fragment,Iv("linearToOutputTexel",e.outputEncoding),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),o=sc(o),o=vh(o,e),o=xh(o,e),s=sc(s),s=vh(s,e),s=xh(s,e),o=yh(o),s=yh(s),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",e.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const y=x+m+o,M=x+_+s,S=gh(i,35633,y),T=gh(i,35632,M);if(i.attachShader(p,S),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),a.debug.checkShaderErrors){const b=i.getProgramInfoLog(p).trim(),L=i.getShaderInfoLog(S).trim(),W=i.getShaderInfoLog(T).trim();let k=!0,F=!0;if(i.getProgramParameter(p,35714)===!1){k=!1;const I=_h(i,S,"vertex"),B=_h(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+b+`
`+I+`
`+B)}else b!==""?console.warn("THREE.WebGLProgram: Program Info Log:",b):(L===""||W==="")&&(F=!1);F&&(this.diagnostics={runnable:k,programLog:b,vertexShader:{log:L,prefix:m},fragmentShader:{log:W,prefix:_}})}i.deleteShader(S),i.deleteShader(T);let A;this.getUniforms=function(){return A===void 0&&(A=new pa(i,p)),A};let v;return this.getAttributes=function(){return v===void 0&&(v=Nv(i,p)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=e.shaderName,this.id=Lv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}let $v=0;class Jv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jv(t),e.set(t,n)),n}}class jv{constructor(t){this.id=$v++,this.code=t,this.usedTimes=0}}function Zv(a,t,e,n,i,r,o){const s=new zf,l=new Jv,c=[],u=i.isWebGL2,f=i.logarithmicDepthBuffer,h=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v,b,L,W,k){const F=W.fog,I=k.geometry,B=v.isMeshStandardMaterial?W.environment:null,j=(v.isMeshStandardMaterial?e:t).get(v.envMap||B),$=j&&j.mapping===Va?j.image.height:null,Y=g[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const nt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,C=nt!==void 0?nt.length:0;let ct=0;I.morphAttributes.position!==void 0&&(ct=1),I.morphAttributes.normal!==void 0&&(ct=2),I.morphAttributes.color!==void 0&&(ct=3);let H,et,st,at;if(Y){const Vt=oi[Y];H=Vt.vertexShader,et=Vt.fragmentShader}else H=v.vertexShader,et=v.fragmentShader,l.update(v),st=l.getVertexShaderID(v),at=l.getFragmentShaderID(v);const q=a.getRenderTarget(),Tt=v.alphaTest>0,St=v.clearcoat>0,_t=v.iridescence>0;return{isWebGL2:u,shaderID:Y,shaderName:v.type,vertexShader:H,fragmentShader:et,defines:v.defines,customVertexShaderID:st,customFragmentShaderID:at,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,instancing:k.isInstancedMesh===!0,instancingColor:k.isInstancedMesh===!0&&k.instanceColor!==null,supportsVertexTextures:h,outputEncoding:q===null?a.outputEncoding:q.isXRRenderTarget===!0?q.texture.encoding:wr,map:!!v.map,matcap:!!v.matcap,envMap:!!j,envMapMode:j&&j.mapping,envMapCubeUVHeight:$,lightMap:!!v.lightMap,aoMap:!!v.aoMap,emissiveMap:!!v.emissiveMap,bumpMap:!!v.bumpMap,normalMap:!!v.normalMap,objectSpaceNormalMap:v.normalMapType===Mm,tangentSpaceNormalMap:v.normalMapType===Pf,decodeVideoTexture:!!v.map&&v.map.isVideoTexture===!0&&v.map.encoding===xe,clearcoat:St,clearcoatMap:St&&!!v.clearcoatMap,clearcoatRoughnessMap:St&&!!v.clearcoatRoughnessMap,clearcoatNormalMap:St&&!!v.clearcoatNormalMap,iridescence:_t,iridescenceMap:_t&&!!v.iridescenceMap,iridescenceThicknessMap:_t&&!!v.iridescenceThicknessMap,displacementMap:!!v.displacementMap,roughnessMap:!!v.roughnessMap,metalnessMap:!!v.metalnessMap,specularMap:!!v.specularMap,specularIntensityMap:!!v.specularIntensityMap,specularColorMap:!!v.specularColorMap,opaque:v.transparent===!1&&v.blending===ls,alphaMap:!!v.alphaMap,alphaTest:Tt,gradientMap:!!v.gradientMap,sheen:v.sheen>0,sheenColorMap:!!v.sheenColorMap,sheenRoughnessMap:!!v.sheenRoughnessMap,transmission:v.transmission>0,transmissionMap:!!v.transmissionMap,thicknessMap:!!v.thicknessMap,combine:v.combine,vertexTangents:!!v.normalMap&&!!I.attributes.tangent,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUvs:!!v.map||!!v.bumpMap||!!v.normalMap||!!v.specularMap||!!v.alphaMap||!!v.emissiveMap||!!v.roughnessMap||!!v.metalnessMap||!!v.clearcoatMap||!!v.clearcoatRoughnessMap||!!v.clearcoatNormalMap||!!v.iridescenceMap||!!v.iridescenceThicknessMap||!!v.displacementMap||!!v.transmissionMap||!!v.thicknessMap||!!v.specularIntensityMap||!!v.specularColorMap||!!v.sheenColorMap||!!v.sheenRoughnessMap,uvsVertexOnly:!(v.map||v.bumpMap||v.normalMap||v.specularMap||v.alphaMap||v.emissiveMap||v.roughnessMap||v.metalnessMap||v.clearcoatNormalMap||v.iridescenceMap||v.iridescenceThicknessMap||v.transmission>0||v.transmissionMap||v.thicknessMap||v.specularIntensityMap||v.specularColorMap||v.sheen>0||v.sheenColorMap||v.sheenRoughnessMap)&&!!v.displacementMap,fog:!!F,useFog:v.fog===!0,fogExp2:F&&F.isFogExp2,flatShading:!!v.flatShading,sizeAttenuation:v.sizeAttenuation,logarithmicDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:a.shadowMap.enabled&&L.length>0,shadowMapType:a.shadowMap.type,toneMapping:v.toneMapped?a.toneMapping:wi,physicallyCorrectLights:a.physicallyCorrectLights,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Oi,flipSided:v.side===Fn,useDepthPacking:!!v.depthPacking,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:v.extensions&&v.extensions.derivatives,extensionFragDepth:v.extensions&&v.extensions.fragDepth,extensionDrawBuffers:v.extensions&&v.extensions.drawBuffers,extensionShaderTextureLOD:v.extensions&&v.extensions.shaderTextureLOD,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(_(b,v),x(b,v),b.push(a.outputEncoding)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputEncoding),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.combine),v.push(b.vertexUvs),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){s.disableAll(),b.isWebGL2&&s.enable(0),b.supportsVertexTextures&&s.enable(1),b.instancing&&s.enable(2),b.instancingColor&&s.enable(3),b.map&&s.enable(4),b.matcap&&s.enable(5),b.envMap&&s.enable(6),b.lightMap&&s.enable(7),b.aoMap&&s.enable(8),b.emissiveMap&&s.enable(9),b.bumpMap&&s.enable(10),b.normalMap&&s.enable(11),b.objectSpaceNormalMap&&s.enable(12),b.tangentSpaceNormalMap&&s.enable(13),b.clearcoat&&s.enable(14),b.clearcoatMap&&s.enable(15),b.clearcoatRoughnessMap&&s.enable(16),b.clearcoatNormalMap&&s.enable(17),b.iridescence&&s.enable(18),b.iridescenceMap&&s.enable(19),b.iridescenceThicknessMap&&s.enable(20),b.displacementMap&&s.enable(21),b.specularMap&&s.enable(22),b.roughnessMap&&s.enable(23),b.metalnessMap&&s.enable(24),b.gradientMap&&s.enable(25),b.alphaMap&&s.enable(26),b.alphaTest&&s.enable(27),b.vertexColors&&s.enable(28),b.vertexAlphas&&s.enable(29),b.vertexUvs&&s.enable(30),b.vertexTangents&&s.enable(31),b.uvsVertexOnly&&s.enable(32),v.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.skinning&&s.enable(4),b.morphTargets&&s.enable(5),b.morphNormals&&s.enable(6),b.morphColors&&s.enable(7),b.premultipliedAlpha&&s.enable(8),b.shadowMapEnabled&&s.enable(9),b.physicallyCorrectLights&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.specularIntensityMap&&s.enable(15),b.specularColorMap&&s.enable(16),b.transmission&&s.enable(17),b.transmissionMap&&s.enable(18),b.thicknessMap&&s.enable(19),b.sheen&&s.enable(20),b.sheenColorMap&&s.enable(21),b.sheenRoughnessMap&&s.enable(22),b.decodeVideoTexture&&s.enable(23),b.opaque&&s.enable(24),v.push(s.mask)}function y(v){const b=g[v.type];let L;if(b){const W=oi[b];L=Nm.clone(W.uniforms)}else L=v.uniforms;return L}function M(v,b){let L;for(let W=0,k=c.length;W<k;W++){const F=c[W];if(F.cacheKey===b){L=F,++L.usedTimes;break}}return L===void 0&&(L=new Yv(a,b,v,r),c.push(L)),L}function S(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),v.destroy()}}function T(v){l.remove(v)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:A}}function Kv(){let a=new WeakMap;function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function e(r){a.delete(r)}function n(r,o,s){a.get(r)[o]=s}function i(){a=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Qv(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Sh(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function bh(){const a=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,h,d,g,p,m){let _=a[t];return _===void 0?(_={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:p,group:m},a[t]=_):(_.id=f.id,_.object=f,_.geometry=h,_.material=d,_.groupOrder=g,_.renderOrder=f.renderOrder,_.z=p,_.group=m),t++,_}function s(f,h,d,g,p,m){const _=o(f,h,d,g,p,m);d.transmission>0?n.push(_):d.transparent===!0?i.push(_):e.push(_)}function l(f,h,d,g,p,m){const _=o(f,h,d,g,p,m);d.transmission>0?n.unshift(_):d.transparent===!0?i.unshift(_):e.unshift(_)}function c(f,h){e.length>1&&e.sort(f||Qv),n.length>1&&n.sort(h||Sh),i.length>1&&i.sort(h||Sh)}function u(){for(let f=t,h=a.length;f<h;f++){const d=a[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:s,unshift:l,finish:u,sort:c}}function tx(){let a=new WeakMap;function t(n,i){const r=a.get(n);let o;return r===void 0?(o=new bh,a.set(n,[o])):i>=r.length?(o=new bh,r.push(o)):o=r[i],o}function e(){a=new WeakMap}return{get:t,dispose:e}}function ex(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new he};break;case"SpotLight":e={position:new N,direction:new N,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new N,halfWidth:new N,halfHeight:new N};break}return a[t.id]=e,e}}}function nx(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let ix=0;function rx(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function sx(a,t){const e=new ex,n=nx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)i.probe.push(new N);const r=new N,o=new Te,s=new Te;function l(u,f){let h=0,d=0,g=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let p=0,m=0,_=0,x=0,y=0,M=0,S=0,T=0,A=0,v=0;u.sort(rx);const b=f!==!0?Math.PI:1;for(let W=0,k=u.length;W<k;W++){const F=u[W],I=F.color,B=F.intensity,j=F.distance,$=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=I.r*B*b,d+=I.g*B*b,g+=I.b*B*b;else if(F.isLightProbe)for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(F.sh.coefficients[Y],B);else if(F.isDirectionalLight){const Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity*b),F.castShadow){const nt=F.shadow,C=n.get(F);C.shadowBias=nt.bias,C.shadowNormalBias=nt.normalBias,C.shadowRadius=nt.radius,C.shadowMapSize=nt.mapSize,i.directionalShadow[p]=C,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=F.shadow.matrix,M++}i.directional[p]=Y,p++}else if(F.isSpotLight){const Y=e.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(I).multiplyScalar(B*b),Y.distance=j,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,i.spot[_]=Y;const nt=F.shadow;if(F.map&&(i.spotLightMap[A]=F.map,A++,nt.updateMatrices(F),F.castShadow&&v++),i.spotLightMatrix[_]=nt.matrix,F.castShadow){const C=n.get(F);C.shadowBias=nt.bias,C.shadowNormalBias=nt.normalBias,C.shadowRadius=nt.radius,C.shadowMapSize=nt.mapSize,i.spotShadow[_]=C,i.spotShadowMap[_]=$,T++}_++}else if(F.isRectAreaLight){const Y=e.get(F);Y.color.copy(I).multiplyScalar(B),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),i.rectArea[x]=Y,x++}else if(F.isPointLight){const Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity*b),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){const nt=F.shadow,C=n.get(F);C.shadowBias=nt.bias,C.shadowNormalBias=nt.normalBias,C.shadowRadius=nt.radius,C.shadowMapSize=nt.mapSize,C.shadowCameraNear=nt.camera.near,C.shadowCameraFar=nt.camera.far,i.pointShadow[m]=C,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=F.shadow.matrix,S++}i.point[m]=Y,m++}else if(F.isHemisphereLight){const Y=e.get(F);Y.skyColor.copy(F.color).multiplyScalar(B*b),Y.groundColor.copy(F.groundColor).multiplyScalar(B*b),i.hemi[y]=Y,y++}}x>0&&(t.isWebGL2||a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):a.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=g;const L=i.hash;(L.directionalLength!==p||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==x||L.hemiLength!==y||L.numDirectionalShadows!==M||L.numPointShadows!==S||L.numSpotShadows!==T||L.numSpotMaps!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=x,i.point.length=m,i.hemi.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=T+A-v,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=v,L.directionalLength=p,L.pointLength=m,L.spotLength=_,L.rectAreaLength=x,L.hemiLength=y,L.numDirectionalShadows=M,L.numPointShadows=S,L.numSpotShadows=T,L.numSpotMaps=A,i.version=ix++)}function c(u,f){let h=0,d=0,g=0,p=0,m=0;const _=f.matrixWorldInverse;for(let x=0,y=u.length;x<y;x++){const M=u[x];if(M.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(_),h++}else if(M.isSpotLight){const S=i.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(_),g++}else if(M.isRectAreaLight){const S=i.rectArea[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),s.identity(),o.copy(M.matrixWorld),o.premultiply(_),s.extractRotation(o),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),p++}else if(M.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),d++}else if(M.isHemisphereLight){const S=i.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(_),m++}}}return{setup:l,setupView:c,state:i}}function wh(a,t){const e=new sx(a,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(f){n.push(f)}function s(f){i.push(f)}function l(f){e.setup(n,f)}function c(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:s}}function ox(a,t){let e=new WeakMap;function n(r,o=0){const s=e.get(r);let l;return s===void 0?(l=new wh(a,t),e.set(r,[l])):o>=s.length?(l=new wh(a,t),s.push(l)):l=s[o],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class ax extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lx extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new N,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
}`;function hx(a,t,e){let n=new Fc;const i=new Ct,r=new Ct,o=new Ye,s=new ax({depthPacking:ym}),l=new lx,c={},u=e.maxTextureSize,f={[qi]:Fn,[Fn]:qi,[Oi]:Oi},h=new Er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:cx,fragmentShader:ux}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Xe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf,this.render=function(M,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const A=a.getRenderTarget(),v=a.getActiveCubeFace(),b=a.getActiveMipmapLevel(),L=a.state;L.setBlending(Gi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);for(let W=0,k=M.length;W<k;W++){const F=M[W],I=F.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);const B=I.getFrameExtents();if(i.multiply(B),r.copy(I.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/B.x),i.x=r.x*B.x,I.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/B.y),i.y=r.y*B.y,I.mapSize.y=r.y)),I.map===null){const $=this.type!==Ws?{minFilter:pn,magFilter:pn}:{};I.map=new Tr(i.x,i.y,$),I.map.texture.name=F.name+".shadowMap",I.camera.updateProjectionMatrix()}a.setRenderTarget(I.map),a.clear();const j=I.getViewportCount();for(let $=0;$<j;$++){const Y=I.getViewport($);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),L.viewport(o),I.updateMatrices(F,$),n=I.getFrustum(),y(S,T,I.camera,F,this.type)}I.isPointLightShadow!==!0&&this.type===Ws&&_(I,T),I.needsUpdate=!1}m.needsUpdate=!1,a.setRenderTarget(A,v,b)};function _(M,S){const T=t.update(p);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Tr(i.x,i.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,a.setRenderTarget(M.mapPass),a.clear(),a.renderBufferDirect(S,null,T,h,p,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,a.setRenderTarget(M.map),a.clear(),a.renderBufferDirect(S,null,T,d,p,null)}function x(M,S,T,A,v,b){let L=null;const W=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(W!==void 0)L=W;else if(L=T.isPointLight===!0?l:s,a.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const k=L.uuid,F=S.uuid;let I=c[k];I===void 0&&(I={},c[k]=I);let B=I[F];B===void 0&&(B=L.clone(),I[F]=B),L=B}return L.visible=S.visible,L.wireframe=S.wireframe,b===Ws?L.side=S.shadowSide!==null?S.shadowSide:S.side:L.side=S.shadowSide!==null?S.shadowSide:f[S.side],L.alphaMap=S.alphaMap,L.alphaTest=S.alphaTest,L.map=S.map,L.clipShadows=S.clipShadows,L.clippingPlanes=S.clippingPlanes,L.clipIntersection=S.clipIntersection,L.displacementMap=S.displacementMap,L.displacementScale=S.displacementScale,L.displacementBias=S.displacementBias,L.wireframeLinewidth=S.wireframeLinewidth,L.linewidth=S.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(L.referencePosition.setFromMatrixPosition(T.matrixWorld),L.nearDistance=A,L.farDistance=v),L}function y(M,S,T,A,v){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===Ws)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);const W=t.update(M),k=M.material;if(Array.isArray(k)){const F=W.groups;for(let I=0,B=F.length;I<B;I++){const j=F[I],$=k[j.materialIndex];if($&&$.visible){const Y=x(M,$,A,T.near,T.far,v);a.renderBufferDirect(T,null,W,Y,M,j)}}}else if(k.visible){const F=x(M,k,A,T.near,T.far,v);a.renderBufferDirect(T,null,W,F,M,null)}}const L=M.children;for(let W=0,k=L.length;W<k;W++)y(L[W],S,T,A,v)}}function fx(a,t,e){const n=e.isWebGL2;function i(){let D=!1;const Z=new Ye;let rt=null;const mt=new Ye(0,0,0,0);return{setMask:function(vt){rt!==vt&&!D&&(a.colorMask(vt,vt,vt,vt),rt=vt)},setLocked:function(vt){D=vt},setClear:function(vt,Yt,fe,de,je){je===!0&&(vt*=de,Yt*=de,fe*=de),Z.set(vt,Yt,fe,de),mt.equals(Z)===!1&&(a.clearColor(vt,Yt,fe,de),mt.copy(Z))},reset:function(){D=!1,rt=null,mt.set(-1,0,0,0)}}}function r(){let D=!1,Z=null,rt=null,mt=null;return{setTest:function(vt){vt?Tt(2929):St(2929)},setMask:function(vt){Z!==vt&&!D&&(a.depthMask(vt),Z=vt)},setFunc:function(vt){if(rt!==vt){switch(vt){case Wp:a.depthFunc(512);break;case Hp:a.depthFunc(519);break;case Xp:a.depthFunc(513);break;case Zl:a.depthFunc(515);break;case qp:a.depthFunc(514);break;case Yp:a.depthFunc(518);break;case $p:a.depthFunc(516);break;case Jp:a.depthFunc(517);break;default:a.depthFunc(515)}rt=vt}},setLocked:function(vt){D=vt},setClear:function(vt){mt!==vt&&(a.clearDepth(vt),mt=vt)},reset:function(){D=!1,Z=null,rt=null,mt=null}}}function o(){let D=!1,Z=null,rt=null,mt=null,vt=null,Yt=null,fe=null,de=null,je=null;return{setTest:function(O){D||(O?Tt(2960):St(2960))},setMask:function(O){Z!==O&&!D&&(a.stencilMask(O),Z=O)},setFunc:function(O,V,Q){(rt!==O||mt!==V||vt!==Q)&&(a.stencilFunc(O,V,Q),rt=O,mt=V,vt=Q)},setOp:function(O,V,Q){(Yt!==O||fe!==V||de!==Q)&&(a.stencilOp(O,V,Q),Yt=O,fe=V,de=Q)},setLocked:function(O){D=O},setClear:function(O){je!==O&&(a.clearStencil(O),je=O)},reset:function(){D=!1,Z=null,rt=null,mt=null,vt=null,Yt=null,fe=null,de=null,je=null}}}const s=new i,l=new r,c=new o,u=new WeakMap,f=new WeakMap;let h={},d={},g=new WeakMap,p=[],m=null,_=!1,x=null,y=null,M=null,S=null,T=null,A=null,v=null,b=!1,L=null,W=null,k=null,F=null,I=null;const B=a.getParameter(35661);let j=!1,$=0;const Y=a.getParameter(7938);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),j=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),j=$>=2);let nt=null,C={};const ct=a.getParameter(3088),H=a.getParameter(2978),et=new Ye().fromArray(ct),st=new Ye().fromArray(H);function at(D,Z,rt){const mt=new Uint8Array(4),vt=a.createTexture();a.bindTexture(D,vt),a.texParameteri(D,10241,9728),a.texParameteri(D,10240,9728);for(let Yt=0;Yt<rt;Yt++)a.texImage2D(Z+Yt,0,6408,1,1,0,6408,5121,mt);return vt}const q={};q[3553]=at(3553,3553,1),q[34067]=at(34067,34069,6),s.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Tt(2929),l.setFunc(Zl),se(!1),J(mu),Tt(2884),$t(Gi);function Tt(D){h[D]!==!0&&(a.enable(D),h[D]=!0)}function St(D){h[D]!==!1&&(a.disable(D),h[D]=!1)}function _t(D,Z){return d[D]!==Z?(a.bindFramebuffer(D,Z),d[D]=Z,n&&(D===36009&&(d[36160]=Z),D===36160&&(d[36009]=Z)),!0):!1}function yt(D,Z){let rt=p,mt=!1;if(D)if(rt=g.get(Z),rt===void 0&&(rt=[],g.set(Z,rt)),D.isWebGLMultipleRenderTargets){const vt=D.texture;if(rt.length!==vt.length||rt[0]!==36064){for(let Yt=0,fe=vt.length;Yt<fe;Yt++)rt[Yt]=36064+Yt;rt.length=vt.length,mt=!0}}else rt[0]!==36064&&(rt[0]=36064,mt=!0);else rt[0]!==1029&&(rt[0]=1029,mt=!0);mt&&(e.isWebGL2?a.drawBuffers(rt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(rt))}function Vt(D){return m!==D?(a.useProgram(D),m=D,!0):!1}const kt={[ts]:32774,[Rp]:32778,[Ip]:32779};if(n)kt[vu]=32775,kt[xu]=32776;else{const D=t.get("EXT_blend_minmax");D!==null&&(kt[vu]=D.MIN_EXT,kt[xu]=D.MAX_EXT)}const dt={[Op]:0,[zp]:1,[Fp]:768,[wf]:770,[Vp]:776,[Bp]:774,[kp]:772,[Np]:769,[Tf]:771,[Gp]:775,[Up]:773};function $t(D,Z,rt,mt,vt,Yt,fe,de){if(D===Gi){_===!0&&(St(3042),_=!1);return}if(_===!1&&(Tt(3042),_=!0),D!==Dp){if(D!==x||de!==b){if((y!==ts||T!==ts)&&(a.blendEquation(32774),y=ts,T=ts),de)switch(D){case ls:a.blendFuncSeparate(1,771,1,771);break;case wa:a.blendFunc(1,1);break;case gu:a.blendFuncSeparate(0,769,0,1);break;case _u:a.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ls:a.blendFuncSeparate(770,771,1,771);break;case wa:a.blendFunc(770,1);break;case gu:a.blendFuncSeparate(0,769,0,1);break;case _u:a.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,S=null,A=null,v=null,x=D,b=de}return}vt=vt||Z,Yt=Yt||rt,fe=fe||mt,(Z!==y||vt!==T)&&(a.blendEquationSeparate(kt[Z],kt[vt]),y=Z,T=vt),(rt!==M||mt!==S||Yt!==A||fe!==v)&&(a.blendFuncSeparate(dt[rt],dt[mt],dt[Yt],dt[fe]),M=rt,S=mt,A=Yt,v=fe),x=D,b=!1}function ce(D,Z){D.side===Oi?St(2884):Tt(2884);let rt=D.side===Fn;Z&&(rt=!rt),se(rt),D.blending===ls&&D.transparent===!1?$t(Gi):$t(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),s.setMask(D.colorWrite);const mt=D.stencilWrite;c.setTest(mt),mt&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Tt(32926):St(32926)}function se(D){L!==D&&(D?a.frontFace(2304):a.frontFace(2305),L=D)}function J(D){D!==Cp?(Tt(2884),D!==W&&(D===mu?a.cullFace(1029):D===Pp?a.cullFace(1028):a.cullFace(1032))):St(2884),W=D}function Zt(D){D!==k&&(j&&a.lineWidth(D),k=D)}function Ht(D,Z,rt){D?(Tt(32823),(F!==Z||I!==rt)&&(a.polygonOffset(Z,rt),F=Z,I=rt)):St(32823)}function Ee(D){D?Tt(3089):St(3089)}function te(D){D===void 0&&(D=33984+B-1),nt!==D&&(a.activeTexture(D),nt=D)}function P(D,Z,rt){rt===void 0&&(nt===null?rt=33984+B-1:rt=nt);let mt=C[rt];mt===void 0&&(mt={type:void 0,texture:void 0},C[rt]=mt),(mt.type!==D||mt.texture!==Z)&&(nt!==rt&&(a.activeTexture(rt),nt=rt),a.bindTexture(D,Z||q[D]),mt.type=D,mt.texture=Z)}function E(){const D=C[nt];D!==void 0&&D.type!==void 0&&(a.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{a.compressedTexImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{a.compressedTexImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{a.texSubImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{a.texSubImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ft(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{a.texStorage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{a.texStorage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{a.texImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{a.texImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(D){et.equals(D)===!1&&(a.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function Lt(D){st.equals(D)===!1&&(a.viewport(D.x,D.y,D.z,D.w),st.copy(D))}function Xt(D,Z){let rt=f.get(Z);rt===void 0&&(rt=new WeakMap,f.set(Z,rt));let mt=rt.get(D);mt===void 0&&(mt=a.getUniformBlockIndex(Z,D.name),rt.set(D,mt))}function Kt(D,Z){const mt=f.get(Z).get(D);u.get(Z)!==mt&&(a.uniformBlockBinding(Z,mt,D.__bindingPointIndex),u.set(Z,mt))}function ue(){a.disable(3042),a.disable(2884),a.disable(2929),a.disable(32823),a.disable(3089),a.disable(2960),a.disable(32926),a.blendEquation(32774),a.blendFunc(1,0),a.blendFuncSeparate(1,0,1,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(513),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(519,0,4294967295),a.stencilOp(7680,7680,7680),a.clearStencil(0),a.cullFace(1029),a.frontFace(2305),a.polygonOffset(0,0),a.activeTexture(33984),a.bindFramebuffer(36160,null),n===!0&&(a.bindFramebuffer(36009,null),a.bindFramebuffer(36008,null)),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},nt=null,C={},d={},g=new WeakMap,p=[],m=null,_=!1,x=null,y=null,M=null,S=null,T=null,A=null,v=null,b=!1,L=null,W=null,k=null,F=null,I=null,et.set(0,0,a.canvas.width,a.canvas.height),st.set(0,0,a.canvas.width,a.canvas.height),s.reset(),l.reset(),c.reset()}return{buffers:{color:s,depth:l,stencil:c},enable:Tt,disable:St,bindFramebuffer:_t,drawBuffers:yt,useProgram:Vt,setBlending:$t,setMaterial:ce,setFlipSided:se,setCullFace:J,setLineWidth:Zt,setPolygonOffset:Ht,setScissorTest:Ee,activeTexture:te,bindTexture:P,unbindTexture:E,compressedTexImage2D:K,compressedTexImage3D:it,texImage2D:Mt,texImage3D:Pt,updateUBOMapping:Xt,uniformBlockBinding:Kt,texStorage2D:tt,texStorage3D:Et,texSubImage2D:ut,texSubImage3D:lt,compressedTexSubImage2D:Ft,compressedTexSubImage3D:pt,scissor:Dt,viewport:Lt,reset:ue}}function dx(a,t,e,n,i,r,o){const s=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,u=i.maxTextureSize,f=i.maxSamples,h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let p;const m=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return _?new OffscreenCanvas(P,E):Ta("canvas")}function y(P,E,K,it){let ut=1;if((P.width>it||P.height>it)&&(ut=it/Math.max(P.width,P.height)),ut<1||E===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){const lt=E?rc:Math.floor,Ft=lt(ut*P.width),pt=lt(ut*P.height);p===void 0&&(p=x(Ft,pt));const tt=K?x(Ft,pt):p;return tt.width=Ft,tt.height=pt,tt.getContext("2d").drawImage(P,0,0,Ft,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Ft+"x"+pt+")."),tt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function M(P){return qu(P.width)&&qu(P.height)}function S(P){return s?!1:P.wrapS!==ti||P.wrapT!==ti||P.minFilter!==pn&&P.minFilter!==Vn}function T(P,E){return P.generateMipmaps&&E&&P.minFilter!==pn&&P.minFilter!==Vn}function A(P){a.generateMipmap(P)}function v(P,E,K,it,ut=!1){if(s===!1)return E;if(P!==null){if(a[P]!==void 0)return a[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt=E;return E===6403&&(K===5126&&(lt=33326),K===5131&&(lt=33325),K===5121&&(lt=33321)),E===33319&&(K===5126&&(lt=33328),K===5131&&(lt=33327),K===5121&&(lt=33323)),E===6408&&(K===5126&&(lt=34836),K===5131&&(lt=34842),K===5121&&(lt=it===xe&&ut===!1?35907:32856),K===32819&&(lt=32854),K===32820&&(lt=32855)),(lt===33325||lt===33326||lt===33327||lt===33328||lt===34842||lt===34836)&&t.get("EXT_color_buffer_float"),lt}function b(P,E,K){return T(P,K)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==Vn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function L(P){return P===pn||P===yu||P===ja?9728:9729}function W(P){const E=P.target;E.removeEventListener("dispose",W),F(E),E.isVideoTexture&&g.delete(E)}function k(P){const E=P.target;E.removeEventListener("dispose",k),B(E)}function F(P){const E=n.get(P);if(E.__webglInit===void 0)return;const K=P.source,it=m.get(K);if(it){const ut=it[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&I(P),Object.keys(it).length===0&&m.delete(K)}n.remove(P)}function I(P){const E=n.get(P);a.deleteTexture(E.__webglTexture);const K=P.source,it=m.get(K);delete it[E.__cacheKey],o.memory.textures--}function B(P){const E=P.texture,K=n.get(P),it=n.get(E);if(it.__webglTexture!==void 0&&(a.deleteTexture(it.__webglTexture),o.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++)a.deleteFramebuffer(K.__webglFramebuffer[ut]),K.__webglDepthbuffer&&a.deleteRenderbuffer(K.__webglDepthbuffer[ut]);else{if(a.deleteFramebuffer(K.__webglFramebuffer),K.__webglDepthbuffer&&a.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&a.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let ut=0;ut<K.__webglColorRenderbuffer.length;ut++)K.__webglColorRenderbuffer[ut]&&a.deleteRenderbuffer(K.__webglColorRenderbuffer[ut]);K.__webglDepthRenderbuffer&&a.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let ut=0,lt=E.length;ut<lt;ut++){const Ft=n.get(E[ut]);Ft.__webglTexture&&(a.deleteTexture(Ft.__webglTexture),o.memory.textures--),n.remove(E[ut])}n.remove(E),n.remove(P)}let j=0;function $(){j=0}function Y(){const P=j;return P>=l&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l),j+=1,P}function nt(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.encoding),E.join()}function C(P,E){const K=n.get(P);if(P.isVideoTexture&&Ee(P),P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){const it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{St(K,P,E);return}}e.bindTexture(3553,K.__webglTexture,33984+E)}function ct(P,E){const K=n.get(P);if(P.version>0&&K.__version!==P.version){St(K,P,E);return}e.bindTexture(35866,K.__webglTexture,33984+E)}function H(P,E){const K=n.get(P);if(P.version>0&&K.__version!==P.version){St(K,P,E);return}e.bindTexture(32879,K.__webglTexture,33984+E)}function et(P,E){const K=n.get(P);if(P.version>0&&K.__version!==P.version){_t(K,P,E);return}e.bindTexture(34067,K.__webglTexture,33984+E)}const st={[tc]:10497,[ti]:33071,[ec]:33648},at={[pn]:9728,[yu]:9984,[ja]:9986,[Vn]:9729,[im]:9985,[fo]:9987};function q(P,E,K){if(K?(a.texParameteri(P,10242,st[E.wrapS]),a.texParameteri(P,10243,st[E.wrapT]),(P===32879||P===35866)&&a.texParameteri(P,32882,st[E.wrapR]),a.texParameteri(P,10240,at[E.magFilter]),a.texParameteri(P,10241,at[E.minFilter])):(a.texParameteri(P,10242,33071),a.texParameteri(P,10243,33071),(P===32879||P===35866)&&a.texParameteri(P,32882,33071),(E.wrapS!==ti||E.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),a.texParameteri(P,10240,L(E.magFilter)),a.texParameteri(P,10241,L(E.minFilter)),E.minFilter!==pn&&E.minFilter!==Vn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),t.has("EXT_texture_filter_anisotropic")===!0){const it=t.get("EXT_texture_filter_anisotropic");if(E.magFilter===pn||E.minFilter!==ja&&E.minFilter!==fo||E.type===ur&&t.has("OES_texture_float_linear")===!1||s===!1&&E.type===po&&t.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(a.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function Tt(P,E){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",W));const it=E.source;let ut=m.get(it);ut===void 0&&(ut={},m.set(it,ut));const lt=nt(E);if(lt!==P.__cacheKey){ut[lt]===void 0&&(ut[lt]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ut[lt].usedTimes++;const Ft=ut[P.__cacheKey];Ft!==void 0&&(ut[P.__cacheKey].usedTimes--,Ft.usedTimes===0&&I(E)),P.__cacheKey=lt,P.__webglTexture=ut[lt].texture}return K}function St(P,E,K){let it=3553;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=35866),E.isData3DTexture&&(it=32879);const ut=Tt(P,E),lt=E.source;e.bindTexture(it,P.__webglTexture,33984+K);const Ft=n.get(lt);if(lt.version!==Ft.__version||ut===!0){e.activeTexture(33984+K),a.pixelStorei(37440,E.flipY),a.pixelStorei(37441,E.premultiplyAlpha),a.pixelStorei(3317,E.unpackAlignment),a.pixelStorei(37443,0);const pt=S(E)&&M(E.image)===!1;let tt=y(E.image,pt,!1,u);tt=te(E,tt);const Et=M(tt)||s,Mt=r.convert(E.format,E.encoding);let Pt=r.convert(E.type),Dt=v(E.internalFormat,Mt,Pt,E.encoding,E.isVideoTexture);q(it,E,Et);let Lt;const Xt=E.mipmaps,Kt=s&&E.isVideoTexture!==!0,ue=Ft.__version===void 0||ut===!0,D=b(E,tt,Et);if(E.isDepthTexture)Dt=6402,s?E.type===ur?Dt=36012:E.type===cr?Dt=33190:E.type===cs?Dt=35056:Dt=33189:E.type===ur&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===pr&&Dt===6402&&E.type!==Cf&&E.type!==cr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=cr,Pt=r.convert(E.type)),E.format===vs&&Dt===6402&&(Dt=34041,E.type!==cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=cs,Pt=r.convert(E.type))),ue&&(Kt?e.texStorage2D(3553,1,Dt,tt.width,tt.height):e.texImage2D(3553,0,Dt,tt.width,tt.height,0,Mt,Pt,null));else if(E.isDataTexture)if(Xt.length>0&&Et){Kt&&ue&&e.texStorage2D(3553,D,Dt,Xt[0].width,Xt[0].height);for(let Z=0,rt=Xt.length;Z<rt;Z++)Lt=Xt[Z],Kt?e.texSubImage2D(3553,Z,0,0,Lt.width,Lt.height,Mt,Pt,Lt.data):e.texImage2D(3553,Z,Dt,Lt.width,Lt.height,0,Mt,Pt,Lt.data);E.generateMipmaps=!1}else Kt?(ue&&e.texStorage2D(3553,D,Dt,tt.width,tt.height),e.texSubImage2D(3553,0,0,0,tt.width,tt.height,Mt,Pt,tt.data)):e.texImage2D(3553,0,Dt,tt.width,tt.height,0,Mt,Pt,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Kt&&ue&&e.texStorage3D(35866,D,Dt,Xt[0].width,Xt[0].height,tt.depth);for(let Z=0,rt=Xt.length;Z<rt;Z++)Lt=Xt[Z],E.format!==ei?Mt!==null?Kt?e.compressedTexSubImage3D(35866,Z,0,0,0,Lt.width,Lt.height,tt.depth,Mt,Lt.data,0,0):e.compressedTexImage3D(35866,Z,Dt,Lt.width,Lt.height,tt.depth,0,Lt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage3D(35866,Z,0,0,0,Lt.width,Lt.height,tt.depth,Mt,Pt,Lt.data):e.texImage3D(35866,Z,Dt,Lt.width,Lt.height,tt.depth,0,Mt,Pt,Lt.data)}else{Kt&&ue&&e.texStorage2D(3553,D,Dt,Xt[0].width,Xt[0].height);for(let Z=0,rt=Xt.length;Z<rt;Z++)Lt=Xt[Z],E.format!==ei?Mt!==null?Kt?e.compressedTexSubImage2D(3553,Z,0,0,Lt.width,Lt.height,Mt,Lt.data):e.compressedTexImage2D(3553,Z,Dt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage2D(3553,Z,0,0,Lt.width,Lt.height,Mt,Pt,Lt.data):e.texImage2D(3553,Z,Dt,Lt.width,Lt.height,0,Mt,Pt,Lt.data)}else if(E.isDataArrayTexture)Kt?(ue&&e.texStorage3D(35866,D,Dt,tt.width,tt.height,tt.depth),e.texSubImage3D(35866,0,0,0,0,tt.width,tt.height,tt.depth,Mt,Pt,tt.data)):e.texImage3D(35866,0,Dt,tt.width,tt.height,tt.depth,0,Mt,Pt,tt.data);else if(E.isData3DTexture)Kt?(ue&&e.texStorage3D(32879,D,Dt,tt.width,tt.height,tt.depth),e.texSubImage3D(32879,0,0,0,0,tt.width,tt.height,tt.depth,Mt,Pt,tt.data)):e.texImage3D(32879,0,Dt,tt.width,tt.height,tt.depth,0,Mt,Pt,tt.data);else if(E.isFramebufferTexture){if(ue)if(Kt)e.texStorage2D(3553,D,Dt,tt.width,tt.height);else{let Z=tt.width,rt=tt.height;for(let mt=0;mt<D;mt++)e.texImage2D(3553,mt,Dt,Z,rt,0,Mt,Pt,null),Z>>=1,rt>>=1}}else if(Xt.length>0&&Et){Kt&&ue&&e.texStorage2D(3553,D,Dt,Xt[0].width,Xt[0].height);for(let Z=0,rt=Xt.length;Z<rt;Z++)Lt=Xt[Z],Kt?e.texSubImage2D(3553,Z,0,0,Mt,Pt,Lt):e.texImage2D(3553,Z,Dt,Mt,Pt,Lt);E.generateMipmaps=!1}else Kt?(ue&&e.texStorage2D(3553,D,Dt,tt.width,tt.height),e.texSubImage2D(3553,0,0,0,Mt,Pt,tt)):e.texImage2D(3553,0,Dt,Mt,Pt,tt);T(E,Et)&&A(it),Ft.__version=lt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function _t(P,E,K){if(E.image.length!==6)return;const it=Tt(P,E),ut=E.source;e.bindTexture(34067,P.__webglTexture,33984+K);const lt=n.get(ut);if(ut.version!==lt.__version||it===!0){e.activeTexture(33984+K),a.pixelStorei(37440,E.flipY),a.pixelStorei(37441,E.premultiplyAlpha),a.pixelStorei(3317,E.unpackAlignment),a.pixelStorei(37443,0);const Ft=E.isCompressedTexture||E.image[0].isCompressedTexture,pt=E.image[0]&&E.image[0].isDataTexture,tt=[];for(let Z=0;Z<6;Z++)!Ft&&!pt?tt[Z]=y(E.image[Z],!1,!0,c):tt[Z]=pt?E.image[Z].image:E.image[Z],tt[Z]=te(E,tt[Z]);const Et=tt[0],Mt=M(Et)||s,Pt=r.convert(E.format,E.encoding),Dt=r.convert(E.type),Lt=v(E.internalFormat,Pt,Dt,E.encoding),Xt=s&&E.isVideoTexture!==!0,Kt=lt.__version===void 0||it===!0;let ue=b(E,Et,Mt);q(34067,E,Mt);let D;if(Ft){Xt&&Kt&&e.texStorage2D(34067,ue,Lt,Et.width,Et.height);for(let Z=0;Z<6;Z++){D=tt[Z].mipmaps;for(let rt=0;rt<D.length;rt++){const mt=D[rt];E.format!==ei?Pt!==null?Xt?e.compressedTexSubImage2D(34069+Z,rt,0,0,mt.width,mt.height,Pt,mt.data):e.compressedTexImage2D(34069+Z,rt,Lt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?e.texSubImage2D(34069+Z,rt,0,0,mt.width,mt.height,Pt,Dt,mt.data):e.texImage2D(34069+Z,rt,Lt,mt.width,mt.height,0,Pt,Dt,mt.data)}}}else{D=E.mipmaps,Xt&&Kt&&(D.length>0&&ue++,e.texStorage2D(34067,ue,Lt,tt[0].width,tt[0].height));for(let Z=0;Z<6;Z++)if(pt){Xt?e.texSubImage2D(34069+Z,0,0,0,tt[Z].width,tt[Z].height,Pt,Dt,tt[Z].data):e.texImage2D(34069+Z,0,Lt,tt[Z].width,tt[Z].height,0,Pt,Dt,tt[Z].data);for(let rt=0;rt<D.length;rt++){const vt=D[rt].image[Z].image;Xt?e.texSubImage2D(34069+Z,rt+1,0,0,vt.width,vt.height,Pt,Dt,vt.data):e.texImage2D(34069+Z,rt+1,Lt,vt.width,vt.height,0,Pt,Dt,vt.data)}}else{Xt?e.texSubImage2D(34069+Z,0,0,0,Pt,Dt,tt[Z]):e.texImage2D(34069+Z,0,Lt,Pt,Dt,tt[Z]);for(let rt=0;rt<D.length;rt++){const mt=D[rt];Xt?e.texSubImage2D(34069+Z,rt+1,0,0,Pt,Dt,mt.image[Z]):e.texImage2D(34069+Z,rt+1,Lt,Pt,Dt,mt.image[Z])}}}T(E,Mt)&&A(34067),lt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function yt(P,E,K,it,ut){const lt=r.convert(K.format,K.encoding),Ft=r.convert(K.type),pt=v(K.internalFormat,lt,Ft,K.encoding);n.get(E).__hasExternalTextures||(ut===32879||ut===35866?e.texImage3D(ut,0,pt,E.width,E.height,E.depth,0,lt,Ft,null):e.texImage2D(ut,0,pt,E.width,E.height,0,lt,Ft,null)),e.bindFramebuffer(36160,P),Ht(E)?h.framebufferTexture2DMultisampleEXT(36160,it,ut,n.get(K).__webglTexture,0,Zt(E)):(ut===3553||ut>=34069&&ut<=34074)&&a.framebufferTexture2D(36160,it,ut,n.get(K).__webglTexture,0),e.bindFramebuffer(36160,null)}function Vt(P,E,K){if(a.bindRenderbuffer(36161,P),E.depthBuffer&&!E.stencilBuffer){let it=33189;if(K||Ht(E)){const ut=E.depthTexture;ut&&ut.isDepthTexture&&(ut.type===ur?it=36012:ut.type===cr&&(it=33190));const lt=Zt(E);Ht(E)?h.renderbufferStorageMultisampleEXT(36161,lt,it,E.width,E.height):a.renderbufferStorageMultisample(36161,lt,it,E.width,E.height)}else a.renderbufferStorage(36161,it,E.width,E.height);a.framebufferRenderbuffer(36160,36096,36161,P)}else if(E.depthBuffer&&E.stencilBuffer){const it=Zt(E);K&&Ht(E)===!1?a.renderbufferStorageMultisample(36161,it,35056,E.width,E.height):Ht(E)?h.renderbufferStorageMultisampleEXT(36161,it,35056,E.width,E.height):a.renderbufferStorage(36161,34041,E.width,E.height),a.framebufferRenderbuffer(36160,33306,36161,P)}else{const it=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ut=0;ut<it.length;ut++){const lt=it[ut],Ft=r.convert(lt.format,lt.encoding),pt=r.convert(lt.type),tt=v(lt.internalFormat,Ft,pt,lt.encoding),Et=Zt(E);K&&Ht(E)===!1?a.renderbufferStorageMultisample(36161,Et,tt,E.width,E.height):Ht(E)?h.renderbufferStorageMultisampleEXT(36161,Et,tt,E.width,E.height):a.renderbufferStorage(36161,tt,E.width,E.height)}}a.bindRenderbuffer(36161,null)}function kt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(36160,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),C(E.depthTexture,0);const it=n.get(E.depthTexture).__webglTexture,ut=Zt(E);if(E.depthTexture.format===pr)Ht(E)?h.framebufferTexture2DMultisampleEXT(36160,36096,3553,it,0,ut):a.framebufferTexture2D(36160,36096,3553,it,0);else if(E.depthTexture.format===vs)Ht(E)?h.framebufferTexture2DMultisampleEXT(36160,33306,3553,it,0,ut):a.framebufferTexture2D(36160,33306,3553,it,0);else throw new Error("Unknown depthTexture format")}function dt(P){const E=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");kt(E.__webglFramebuffer,P)}else if(K){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(36160,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]=a.createRenderbuffer(),Vt(E.__webglDepthbuffer[it],P,!1)}else e.bindFramebuffer(36160,E.__webglFramebuffer),E.__webglDepthbuffer=a.createRenderbuffer(),Vt(E.__webglDepthbuffer,P,!1);e.bindFramebuffer(36160,null)}function $t(P,E,K){const it=n.get(P);E!==void 0&&yt(it.__webglFramebuffer,P,P.texture,36064,3553),K!==void 0&&dt(P)}function ce(P){const E=P.texture,K=n.get(P),it=n.get(E);P.addEventListener("dispose",k),P.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=a.createTexture()),it.__version=E.version,o.memory.textures++);const ut=P.isWebGLCubeRenderTarget===!0,lt=P.isWebGLMultipleRenderTargets===!0,Ft=M(P)||s;if(ut){K.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)K.__webglFramebuffer[pt]=a.createFramebuffer()}else{if(K.__webglFramebuffer=a.createFramebuffer(),lt)if(i.drawBuffers){const pt=P.texture;for(let tt=0,Et=pt.length;tt<Et;tt++){const Mt=n.get(pt[tt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=a.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(s&&P.samples>0&&Ht(P)===!1){const pt=lt?E:[E];K.__webglMultisampledFramebuffer=a.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(36160,K.__webglMultisampledFramebuffer);for(let tt=0;tt<pt.length;tt++){const Et=pt[tt];K.__webglColorRenderbuffer[tt]=a.createRenderbuffer(),a.bindRenderbuffer(36161,K.__webglColorRenderbuffer[tt]);const Mt=r.convert(Et.format,Et.encoding),Pt=r.convert(Et.type),Dt=v(Et.internalFormat,Mt,Pt,Et.encoding,P.isXRRenderTarget===!0),Lt=Zt(P);a.renderbufferStorageMultisample(36161,Lt,Dt,P.width,P.height),a.framebufferRenderbuffer(36160,36064+tt,36161,K.__webglColorRenderbuffer[tt])}a.bindRenderbuffer(36161,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=a.createRenderbuffer(),Vt(K.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(36160,null)}}if(ut){e.bindTexture(34067,it.__webglTexture),q(34067,E,Ft);for(let pt=0;pt<6;pt++)yt(K.__webglFramebuffer[pt],P,E,36064,34069+pt);T(E,Ft)&&A(34067),e.unbindTexture()}else if(lt){const pt=P.texture;for(let tt=0,Et=pt.length;tt<Et;tt++){const Mt=pt[tt],Pt=n.get(Mt);e.bindTexture(3553,Pt.__webglTexture),q(3553,Mt,Ft),yt(K.__webglFramebuffer,P,Mt,36064+tt,3553),T(Mt,Ft)&&A(3553)}e.unbindTexture()}else{let pt=3553;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(s?pt=P.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,it.__webglTexture),q(pt,E,Ft),yt(K.__webglFramebuffer,P,E,36064,pt),T(E,Ft)&&A(pt),e.unbindTexture()}P.depthBuffer&&dt(P)}function se(P){const E=M(P)||s,K=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let it=0,ut=K.length;it<ut;it++){const lt=K[it];if(T(lt,E)){const Ft=P.isWebGLCubeRenderTarget?34067:3553,pt=n.get(lt).__webglTexture;e.bindTexture(Ft,pt),A(Ft),e.unbindTexture()}}}function J(P){if(s&&P.samples>0&&Ht(P)===!1){const E=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],K=P.width,it=P.height;let ut=16384;const lt=[],Ft=P.stencilBuffer?33306:36096,pt=n.get(P),tt=P.isWebGLMultipleRenderTargets===!0;if(tt)for(let Et=0;Et<E.length;Et++)e.bindFramebuffer(36160,pt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(36160,36064+Et,36161,null),e.bindFramebuffer(36160,pt.__webglFramebuffer),a.framebufferTexture2D(36009,36064+Et,3553,null,0);e.bindFramebuffer(36008,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(36009,pt.__webglFramebuffer);for(let Et=0;Et<E.length;Et++){lt.push(36064+Et),P.depthBuffer&&lt.push(Ft);const Mt=pt.__ignoreDepthValues!==void 0?pt.__ignoreDepthValues:!1;if(Mt===!1&&(P.depthBuffer&&(ut|=256),P.stencilBuffer&&(ut|=1024)),tt&&a.framebufferRenderbuffer(36008,36064,36161,pt.__webglColorRenderbuffer[Et]),Mt===!0&&(a.invalidateFramebuffer(36008,[Ft]),a.invalidateFramebuffer(36009,[Ft])),tt){const Pt=n.get(E[Et]).__webglTexture;a.framebufferTexture2D(36009,36064,3553,Pt,0)}a.blitFramebuffer(0,0,K,it,0,0,K,it,ut,9728),d&&a.invalidateFramebuffer(36008,lt)}if(e.bindFramebuffer(36008,null),e.bindFramebuffer(36009,null),tt)for(let Et=0;Et<E.length;Et++){e.bindFramebuffer(36160,pt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(36160,36064+Et,36161,pt.__webglColorRenderbuffer[Et]);const Mt=n.get(E[Et]).__webglTexture;e.bindFramebuffer(36160,pt.__webglFramebuffer),a.framebufferTexture2D(36009,36064+Et,3553,Mt,0)}e.bindFramebuffer(36009,pt.__webglMultisampledFramebuffer)}}function Zt(P){return Math.min(f,P.samples)}function Ht(P){const E=n.get(P);return s&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ee(P){const E=o.render.frame;g.get(P)!==E&&(g.set(P,E),P.update())}function te(P,E){const K=P.encoding,it=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===ic||K!==wr&&(K===xe?s===!1?t.has("EXT_sRGB")===!0&&it===ei?(P.format=ic,P.minFilter=Vn,P.generateMipmaps=!1):E=Rf.sRGBToLinear(E):(it!==ei||ut!==br)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",K)),E}this.allocateTextureUnit=Y,this.resetTextureUnits=$,this.setTexture2D=C,this.setTexture2DArray=ct,this.setTexture3D=H,this.setTextureCube=et,this.rebindTextures=$t,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ht}function px(a,t,e){const n=e.isWebGL2;function i(r,o=null){let s;if(r===br)return 5121;if(r===am)return 32819;if(r===lm)return 32820;if(r===rm)return 5120;if(r===sm)return 5122;if(r===Cf)return 5123;if(r===om)return 5124;if(r===cr)return 5125;if(r===ur)return 5126;if(r===po)return n?5131:(s=t.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===cm)return 6406;if(r===ei)return 6408;if(r===um)return 6409;if(r===hm)return 6410;if(r===pr)return 6402;if(r===vs)return 34041;if(r===ic)return s=t.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===fm)return 6403;if(r===dm)return 36244;if(r===pm)return 33319;if(r===mm)return 33320;if(r===gm)return 36249;if(r===Za||r===Ka||r===Qa||r===tl)if(o===xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===Za)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===Za)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===tl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Mu||r===Su||r===bu||r===wu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===Mu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Su)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===bu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_m)return s=t.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Tu||r===Eu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===Tu)return o===xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Eu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Au||r===Cu||r===Pu||r===Lu||r===Du||r===Ru||r===Iu||r===Ou||r===zu||r===Fu||r===Nu||r===ku||r===Uu||r===Bu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===Au)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Cu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Pu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Lu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Du)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ru)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Iu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ou)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Nu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ku)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Uu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===el)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===el)return o===xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(r===vm||r===Gu||r===Vu||r===Wu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===el)return s.COMPRESSED_RED_RGTC1_EXT;if(r===Gu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Vu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Wu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===cs?n?34042:(s=t.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):a[r]!==void 0?a[r]:null}return{convert:i}}class mx extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class hr extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gx={type:"move"};class Cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const s=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const p of t.hand.values()){const m=e.getJointPose(p,n),_=this._getHandJoint(c,p);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.jointRadius=m.radius),_.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return s!==null&&(s.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new hr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class _x extends xn{constructor(t,e,n,i,r,o,s,l,c,u){if(u=u!==void 0?u:pr,u!==pr&&u!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===pr&&(n=cr),n===void 0&&u===vs&&(n=cs),super(null,i,r,o,s,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=s!==void 0?s:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1}}class vx extends Es{constructor(t,e){super();const n=this;let i=null,r=1,o=null,s="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null;const p=e.getContextAttributes();let m=null,_=null;const x=[],y=[],M=new Set,S=new Map,T=new Dn;T.layers.enable(1),T.viewport=new Ye;const A=new Dn;A.layers.enable(2),A.viewport=new Ye;const v=[T,A],b=new mx;b.layers.enable(1),b.layers.enable(2);let L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let et=x[H];return et===void 0&&(et=new Cl,x[H]=et),et.getTargetRaySpace()},this.getControllerGrip=function(H){let et=x[H];return et===void 0&&(et=new Cl,x[H]=et),et.getGripSpace()},this.getHand=function(H){let et=x[H];return et===void 0&&(et=new Cl,x[H]=et),et.getHandSpace()};function k(H){const et=y.indexOf(H.inputSource);if(et===-1)return;const st=x[et];st!==void 0&&st.dispatchEvent({type:H.type,data:H.inputSource})}function F(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",I);for(let H=0;H<x.length;H++){const et=y[H];et!==null&&(y[H]=null,x[H].disconnect(et))}L=null,W=null,t.setRenderTarget(m),d=null,h=null,f=null,i=null,_=null,ct.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",F),i.addEventListener("inputsourceschange",I),p.xrCompatible!==!0&&await e.makeXRCompatible(),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const et={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:p.alpha,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:d}),_=new Tr(d.framebufferWidth,d.framebufferHeight,{format:ei,type:br,encoding:t.outputEncoding,stencilBuffer:p.stencil})}else{let et=null,st=null,at=null;p.depth&&(at=p.stencil?35056:33190,et=p.stencil?vs:pr,st=p.stencil?cs:cr);const q={colorFormat:32856,depthFormat:at,scaleFactor:r};f=new XRWebGLBinding(i,e),h=f.createProjectionLayer(q),i.updateRenderState({layers:[h]}),_=new Tr(h.textureWidth,h.textureHeight,{format:ei,type:br,depthTexture:new _x(h.textureWidth,h.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,encoding:t.outputEncoding,samples:p.antialias?4:0});const Tt=t.properties.get(_);Tt.__ignoreDepthValues=h.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(s),ct.setContext(i),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function I(H){for(let et=0;et<H.removed.length;et++){const st=H.removed[et],at=y.indexOf(st);at>=0&&(y[at]=null,x[at].disconnect(st))}for(let et=0;et<H.added.length;et++){const st=H.added[et];let at=y.indexOf(st);if(at===-1){for(let Tt=0;Tt<x.length;Tt++)if(Tt>=y.length){y.push(st),at=Tt;break}else if(y[Tt]===null){y[Tt]=st,at=Tt;break}if(at===-1)break}const q=x[at];q&&q.connect(st)}}const B=new N,j=new N;function $(H,et,st){B.setFromMatrixPosition(et.matrixWorld),j.setFromMatrixPosition(st.matrixWorld);const at=B.distanceTo(j),q=et.projectionMatrix.elements,Tt=st.projectionMatrix.elements,St=q[14]/(q[10]-1),_t=q[14]/(q[10]+1),yt=(q[9]+1)/q[5],Vt=(q[9]-1)/q[5],kt=(q[8]-1)/q[0],dt=(Tt[8]+1)/Tt[0],$t=St*kt,ce=St*dt,se=at/(-kt+dt),J=se*-kt;et.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(J),H.translateZ(se),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();const Zt=St+se,Ht=_t+se,Ee=$t-J,te=ce+(at-J),P=yt*_t/Ht*Zt,E=Vt*_t/Ht*Zt;H.projectionMatrix.makePerspective(Ee,te,P,E,Zt,Ht)}function Y(H,et){et===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(et.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;b.near=A.near=T.near=H.near,b.far=A.far=T.far=H.far,(L!==b.near||W!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,W=b.far);const et=H.parent,st=b.cameras;Y(b,et);for(let q=0;q<st.length;q++)Y(st[q],et);b.matrixWorld.decompose(b.position,b.quaternion,b.scale),H.matrix.copy(b.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);const at=H.children;for(let q=0,Tt=at.length;q<Tt;q++)at[q].updateMatrixWorld(!0);st.length===2?$(b,T,A):b.projectionMatrix.copy(T.projectionMatrix)},this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.getPlanes=function(){return M};let nt=null;function C(H,et){if(u=et.getViewerPose(c||o),g=et,u!==null){const st=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let at=!1;st.length!==b.cameras.length&&(b.cameras.length=0,at=!0);for(let q=0;q<st.length;q++){const Tt=st[q];let St=null;if(d!==null)St=d.getViewport(Tt);else{const yt=f.getViewSubImage(h,Tt);St=yt.viewport,q===0&&(t.setRenderTargetTextures(_,yt.colorTexture,h.ignoreDepthValues?void 0:yt.depthStencilTexture),t.setRenderTarget(_))}let _t=v[q];_t===void 0&&(_t=new Dn,_t.layers.enable(q),_t.viewport=new Ye,v[q]=_t),_t.matrix.fromArray(Tt.transform.matrix),_t.projectionMatrix.fromArray(Tt.projectionMatrix),_t.viewport.set(St.x,St.y,St.width,St.height),q===0&&b.matrix.copy(_t.matrix),at===!0&&b.cameras.push(_t)}}for(let st=0;st<x.length;st++){const at=y[st],q=x[st];at!==null&&q!==void 0&&q.update(at,et,c||o)}if(nt&&nt(H,et),et.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:et.detectedPlanes});let st=null;for(const at of M)et.detectedPlanes.has(at)||(st===null&&(st=[]),st.push(at));if(st!==null)for(const at of st)M.delete(at),S.delete(at),n.dispatchEvent({type:"planeremoved",data:at});for(const at of et.detectedPlanes)if(!M.has(at))M.add(at),S.set(at,et.lastChangedTime),n.dispatchEvent({type:"planeadded",data:at});else{const q=S.get(at);at.lastChangedTime>q&&(S.set(at,at.lastChangedTime),n.dispatchEvent({type:"planechanged",data:at}))}}g=null}const ct=new Gf;ct.setAnimationLoop(C),this.setAnimationLoop=function(H){nt=H},this.dispose=function(){}}}function xx(a,t){function e(p,m){m.color.getRGB(p.fogColor.value,kf(a)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,_,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?i(p,m):m.isMeshToonMaterial?(i(p,m),u(p,m)):m.isMeshPhongMaterial?(i(p,m),c(p,m)):m.isMeshStandardMaterial?(i(p,m),f(p,m),m.isMeshPhysicalMaterial&&h(p,m,y)):m.isMeshMatcapMaterial?(i(p,m),d(p,m)):m.isMeshDepthMaterial?i(p,m):m.isMeshDistanceMaterial?(i(p,m),g(p,m)):m.isMeshNormalMaterial?i(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?s(p,m,_,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.bumpMap&&(p.bumpMap.value=m.bumpMap,p.bumpScale.value=m.bumpScale,m.side===Fn&&(p.bumpScale.value*=-1)),m.displacementMap&&(p.displacementMap.value=m.displacementMap,p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap),m.normalMap&&(p.normalMap.value=m.normalMap,p.normalScale.value.copy(m.normalScale),m.side===Fn&&p.normalScale.value.negate()),m.specularMap&&(p.specularMap.value=m.specularMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;const M=a.physicallyCorrectLights!==!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*M}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity);let x;m.map?x=m.map:m.specularMap?x=m.specularMap:m.displacementMap?x=m.displacementMap:m.normalMap?x=m.normalMap:m.bumpMap?x=m.bumpMap:m.roughnessMap?x=m.roughnessMap:m.metalnessMap?x=m.metalnessMap:m.alphaMap?x=m.alphaMap:m.emissiveMap?x=m.emissiveMap:m.clearcoatMap?x=m.clearcoatMap:m.clearcoatNormalMap?x=m.clearcoatNormalMap:m.clearcoatRoughnessMap?x=m.clearcoatRoughnessMap:m.iridescenceMap?x=m.iridescenceMap:m.iridescenceThicknessMap?x=m.iridescenceThicknessMap:m.specularIntensityMap?x=m.specularIntensityMap:m.specularColorMap?x=m.specularColorMap:m.transmissionMap?x=m.transmissionMap:m.thicknessMap?x=m.thicknessMap:m.sheenColorMap?x=m.sheenColorMap:m.sheenRoughnessMap&&(x=m.sheenRoughnessMap),x!==void 0&&(x.isWebGLRenderTarget&&(x=x.texture),x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uvTransform.value.copy(x.matrix));let y;m.aoMap?y=m.aoMap:m.lightMap&&(y=m.lightMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uv2Transform.value.copy(y.matrix))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function s(p,m,_,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=x*.5,m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y;m.map?y=m.map:m.alphaMap&&(y=m.alphaMap),y!==void 0&&(y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uvTransform.value.copy(y.matrix))}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _;m.map?_=m.map:m.alphaMap&&(_=m.alphaMap),_!==void 0&&(_.matrixAutoUpdate===!0&&_.updateMatrix(),p.uvTransform.value.copy(_.matrix))}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.roughness.value=m.roughness,p.metalness.value=m.metalness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap)),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),p.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===Fn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap)),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap)}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){p.referencePosition.value.copy(m.referencePosition),p.nearDistance.value=m.nearDistance,p.farDistance.value=m.farDistance}return{refreshFogUniforms:e,refreshMaterialUniforms:n}}function yx(a,t,e,n){let i={},r={},o=[];const s=e.isWebGL2?a.getParameter(35375):0;function l(x,y){const M=y.program;n.uniformBlockBinding(x,M)}function c(x,y){let M=i[x.id];M===void 0&&(g(x),M=u(x),i[x.id]=M,x.addEventListener("dispose",m));const S=y.program;n.updateUBOMapping(x,S);const T=t.render.frame;r[x.id]!==T&&(h(x),r[x.id]=T)}function u(x){const y=f();x.__bindingPointIndex=y;const M=a.createBuffer(),S=x.__size,T=x.usage;return a.bindBuffer(35345,M),a.bufferData(35345,S,T),a.bindBuffer(35345,null),a.bindBufferBase(35345,y,M),M}function f(){for(let x=0;x<s;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const y=i[x.id],M=x.uniforms,S=x.__cache;a.bindBuffer(35345,y);for(let T=0,A=M.length;T<A;T++){const v=M[T];if(d(v,T,S)===!0){const b=v.__offset,L=Array.isArray(v.value)?v.value:[v.value];let W=0;for(let k=0;k<L.length;k++){const F=L[k],I=p(F);typeof F=="number"?(v.__data[0]=F,a.bufferSubData(35345,b+W,v.__data)):F.isMatrix3?(v.__data[0]=F.elements[0],v.__data[1]=F.elements[1],v.__data[2]=F.elements[2],v.__data[3]=F.elements[0],v.__data[4]=F.elements[3],v.__data[5]=F.elements[4],v.__data[6]=F.elements[5],v.__data[7]=F.elements[0],v.__data[8]=F.elements[6],v.__data[9]=F.elements[7],v.__data[10]=F.elements[8],v.__data[11]=F.elements[0]):(F.toArray(v.__data,W),W+=I.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(35345,b,v.__data)}}a.bindBuffer(35345,null)}function d(x,y,M){const S=x.value;if(M[y]===void 0){if(typeof S=="number")M[y]=S;else{const T=Array.isArray(S)?S:[S],A=[];for(let v=0;v<T.length;v++)A.push(T[v].clone());M[y]=A}return!0}else if(typeof S=="number"){if(M[y]!==S)return M[y]=S,!0}else{const T=Array.isArray(M[y])?M[y]:[M[y]],A=Array.isArray(S)?S:[S];for(let v=0;v<T.length;v++){const b=T[v];if(b.equals(A[v])===!1)return b.copy(A[v]),!0}}return!1}function g(x){const y=x.uniforms;let M=0;const S=16;let T=0;for(let A=0,v=y.length;A<v;A++){const b=y[A],L={boundary:0,storage:0},W=Array.isArray(b.value)?b.value:[b.value];for(let k=0,F=W.length;k<F;k++){const I=W[k],B=p(I);L.boundary+=B.boundary,L.storage+=B.storage}if(b.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=M,A>0){T=M%S;const k=S-T;T!==0&&k-L.boundary<0&&(M+=S-T,b.__offset=M)}M+=L.storage}return T=M%S,T>0&&(M+=S-T),x.__size=M,x.__cache={},this}function p(x){const y={boundary:0,storage:0};return typeof x=="number"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),a.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function _(){for(const x in i)a.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:_}}function Mx(){const a=Ta("canvas");return a.style.display="block",a}function oc(a={}){this.isWebGLRenderer=!0;const t=a.canvas!==void 0?a.canvas:Mx(),e=a.context!==void 0?a.context:null,n=a.depth!==void 0?a.depth:!0,i=a.stencil!==void 0?a.stencil:!0,r=a.antialias!==void 0?a.antialias:!1,o=a.premultipliedAlpha!==void 0?a.premultipliedAlpha:!0,s=a.preserveDrawingBuffer!==void 0?a.preserveDrawingBuffer:!1,l=a.powerPreference!==void 0?a.powerPreference:"default",c=a.failIfMajorPerformanceCaveat!==void 0?a.failIfMajorPerformanceCaveat:!1;let u;e!==null?u=e.getContextAttributes().alpha:u=a.alpha!==void 0?a.alpha:!1;let f=null,h=null;const d=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=wr,this.physicallyCorrectLights=!1,this.toneMapping=wi,this.toneMappingExposure=1;const p=this;let m=!1,_=0,x=0,y=null,M=-1,S=null;const T=new Ye,A=new Ye;let v=null,b=t.width,L=t.height,W=1,k=null,F=null;const I=new Ye(0,0,b,L),B=new Ye(0,0,b,L);let j=!1;const $=new Fc;let Y=!1,nt=!1,C=null;const ct=new Te,H=new Ct,et=new N,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function at(){return y===null?W:1}let q=e;function Tt(w,R){for(let U=0;U<w.length;U++){const z=w[U],G=t.getContext(z,R);if(G!==null)return G}return null}try{const w={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:s,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oc}`),t.addEventListener("webglcontextlost",Dt,!1),t.addEventListener("webglcontextrestored",Lt,!1),t.addEventListener("webglcontextcreationerror",Xt,!1),q===null){const R=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&R.shift(),q=Tt(R,w),q===null)throw Tt(R)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}q.getShaderPrecisionFormat===void 0&&(q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let St,_t,yt,Vt,kt,dt,$t,ce,se,J,Zt,Ht,Ee,te,P,E,K,it,ut,lt,Ft,pt,tt,Et;function Mt(){St=new R0(q),_t=new E0(q,St,a),St.init(_t),pt=new px(q,St,_t),yt=new fx(q,St,_t),Vt=new z0,kt=new Kv,dt=new dx(q,St,yt,kt,_t,pt,Vt),$t=new C0(p),ce=new D0(p),se=new Hm(q,_t),tt=new w0(q,St,se,_t),J=new I0(q,se,Vt,tt),Zt=new U0(q,J,se,Vt),ut=new k0(q,_t,dt),E=new A0(kt),Ht=new Zv(p,$t,ce,St,_t,tt,E),Ee=new xx(p,kt),te=new tx,P=new ox(St,_t),it=new b0(p,$t,ce,yt,Zt,u,o),K=new hx(p,Zt,_t),Et=new yx(q,Vt,_t,yt),lt=new T0(q,St,Vt,_t),Ft=new O0(q,St,Vt,_t),Vt.programs=Ht.programs,p.capabilities=_t,p.extensions=St,p.properties=kt,p.renderLists=te,p.shadowMap=K,p.state=yt,p.info=Vt}Mt();const Pt=new vx(p,q);this.xr=Pt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const w=St.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=St.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(b,L,!1))},this.getSize=function(w){return w.set(b,L)},this.setSize=function(w,R,U){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}b=w,L=R,t.width=Math.floor(w*W),t.height=Math.floor(R*W),U!==!1&&(t.style.width=w+"px",t.style.height=R+"px"),this.setViewport(0,0,w,R)},this.getDrawingBufferSize=function(w){return w.set(b*W,L*W).floor()},this.setDrawingBufferSize=function(w,R,U){b=w,L=R,W=U,t.width=Math.floor(w*U),t.height=Math.floor(R*U),this.setViewport(0,0,w,R)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(I)},this.setViewport=function(w,R,U,z){w.isVector4?I.set(w.x,w.y,w.z,w.w):I.set(w,R,U,z),yt.viewport(T.copy(I).multiplyScalar(W).floor())},this.getScissor=function(w){return w.copy(B)},this.setScissor=function(w,R,U,z){w.isVector4?B.set(w.x,w.y,w.z,w.w):B.set(w,R,U,z),yt.scissor(A.copy(B).multiplyScalar(W).floor())},this.getScissorTest=function(){return j},this.setScissorTest=function(w){yt.setScissorTest(j=w)},this.setOpaqueSort=function(w){k=w},this.setTransparentSort=function(w){F=w},this.getClearColor=function(w){return w.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(w=!0,R=!0,U=!0){let z=0;w&&(z|=16384),R&&(z|=256),U&&(z|=1024),q.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",Lt,!1),t.removeEventListener("webglcontextcreationerror",Xt,!1),te.dispose(),P.dispose(),kt.dispose(),$t.dispose(),ce.dispose(),Zt.dispose(),tt.dispose(),Et.dispose(),Ht.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",mt),Pt.removeEventListener("sessionend",vt),C&&(C.dispose(),C=null),Yt.stop()};function Dt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),m=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),m=!1;const w=Vt.autoReset,R=K.enabled,U=K.autoUpdate,z=K.needsUpdate,G=K.type;Mt(),Vt.autoReset=w,K.enabled=R,K.autoUpdate=U,K.needsUpdate=z,K.type=G}function Xt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Kt(w){const R=w.target;R.removeEventListener("dispose",Kt),ue(R)}function ue(w){D(w),kt.remove(w)}function D(w){const R=kt.get(w).programs;R!==void 0&&(R.forEach(function(U){Ht.releaseProgram(U)}),w.isShaderMaterial&&Ht.releaseShaderCache(w))}this.renderBufferDirect=function(w,R,U,z,G,ht){R===null&&(R=st);const ft=G.isMesh&&G.matrixWorld.determinant()<0,Rt=ot(w,R,U,z,G);yt.setMaterial(z,ft);let bt=U.index,Ut=1;z.wireframe===!0&&(bt=J.getWireframeAttribute(U),Ut=2);const Gt=U.drawRange,zt=U.attributes.position;let qt=Gt.start*Ut,ee=(Gt.start+Gt.count)*Ut;ht!==null&&(qt=Math.max(qt,ht.start*Ut),ee=Math.min(ee,(ht.start+ht.count)*Ut)),bt!==null?(qt=Math.max(qt,0),ee=Math.min(ee,bt.count)):zt!=null&&(qt=Math.max(qt,0),ee=Math.min(ee,zt.count));const pe=ee-qt;if(pe<0||pe===1/0)return;tt.setup(G,z,Rt,U,bt);let ze,Wt=lt;if(bt!==null&&(ze=se.get(bt),Wt=Ft,Wt.setIndex(ze)),G.isMesh)z.wireframe===!0?(yt.setLineWidth(z.wireframeLinewidth*at()),Wt.setMode(1)):Wt.setMode(4);else if(G.isLine){let Ot=z.linewidth;Ot===void 0&&(Ot=1),yt.setLineWidth(Ot*at()),G.isLineSegments?Wt.setMode(1):G.isLineLoop?Wt.setMode(2):Wt.setMode(3)}else G.isPoints?Wt.setMode(0):G.isSprite&&Wt.setMode(4);if(G.isInstancedMesh)Wt.renderInstances(qt,pe,G.count);else if(U.isInstancedBufferGeometry){const Ot=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,Fe=Math.min(U.instanceCount,Ot);Wt.renderInstances(qt,pe,Fe)}else Wt.render(qt,pe)},this.compile=function(w,R){function U(z,G,ht){z.transparent===!0&&z.side===Oi&&z.forceSinglePass===!1?(z.side=Fn,z.needsUpdate=!0,Q(z,G,ht),z.side=qi,z.needsUpdate=!0,Q(z,G,ht),z.side=Oi):Q(z,G,ht)}h=P.get(w),h.init(),g.push(h),w.traverseVisible(function(z){z.isLight&&z.layers.test(R.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights(p.physicallyCorrectLights),w.traverse(function(z){const G=z.material;if(G)if(Array.isArray(G))for(let ht=0;ht<G.length;ht++){const ft=G[ht];U(ft,w,z)}else U(G,w,z)}),g.pop(),h=null};let Z=null;function rt(w){Z&&Z(w)}function mt(){Yt.stop()}function vt(){Yt.start()}const Yt=new Gf;Yt.setAnimationLoop(rt),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(w){Z=w,Pt.setAnimationLoop(w),w===null?Yt.stop():Yt.start()},Pt.addEventListener("sessionstart",mt),Pt.addEventListener("sessionend",vt),this.render=function(w,R){if(R!==void 0&&R.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(R),R=Pt.getCamera()),w.isScene===!0&&w.onBeforeRender(p,w,R,y),h=P.get(w,g.length),h.init(),g.push(h),ct.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),$.setFromProjectionMatrix(ct),nt=this.localClippingEnabled,Y=E.init(this.clippingPlanes,nt),f=te.get(w,d.length),f.init(),d.push(f),fe(w,R,0,p.sortObjects),f.finish(),p.sortObjects===!0&&f.sort(k,F),Y===!0&&E.beginShadows();const U=h.state.shadowsArray;if(K.render(U,w,R),Y===!0&&E.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(f,w),h.setupLights(p.physicallyCorrectLights),R.isArrayCamera){const z=R.cameras;for(let G=0,ht=z.length;G<ht;G++){const ft=z[G];de(f,w,ft,ft.viewport)}}else de(f,w,R);y!==null&&(dt.updateMultisampleRenderTarget(y),dt.updateRenderTargetMipmap(y)),w.isScene===!0&&w.onAfterRender(p,w,R),tt.resetDefaultState(),M=-1,S=null,g.pop(),g.length>0?h=g[g.length-1]:h=null,d.pop(),d.length>0?f=d[d.length-1]:f=null};function fe(w,R,U,z){if(w.visible===!1)return;if(w.layers.test(R.layers)){if(w.isGroup)U=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(R);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){z&&et.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ct);const ft=Zt.update(w),Rt=w.material;Rt.visible&&f.push(w,ft,Rt,U,et.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(w.isSkinnedMesh&&w.skeleton.frame!==Vt.render.frame&&(w.skeleton.update(),w.skeleton.frame=Vt.render.frame),!w.frustumCulled||$.intersectsObject(w))){z&&et.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ct);const ft=Zt.update(w),Rt=w.material;if(Array.isArray(Rt)){const bt=ft.groups;for(let Ut=0,Gt=bt.length;Ut<Gt;Ut++){const zt=bt[Ut],qt=Rt[zt.materialIndex];qt&&qt.visible&&f.push(w,ft,qt,U,et.z,zt)}}else Rt.visible&&f.push(w,ft,Rt,U,et.z,null)}}const ht=w.children;for(let ft=0,Rt=ht.length;ft<Rt;ft++)fe(ht[ft],R,U,z)}function de(w,R,U,z){const G=w.opaque,ht=w.transmissive,ft=w.transparent;h.setupLightsView(U),Y===!0&&E.setGlobalState(p.clippingPlanes,U),ht.length>0&&je(G,R,U),z&&yt.viewport(T.copy(z)),G.length>0&&O(G,R,U),ht.length>0&&O(ht,R,U),ft.length>0&&O(ft,R,U),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function je(w,R,U){const z=_t.isWebGL2;C===null&&(C=new Tr(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")?po:br,minFilter:fo,samples:z&&r===!0?4:0})),p.getDrawingBufferSize(H),z?C.setSize(H.x,H.y):C.setSize(rc(H.x),rc(H.y));const G=p.getRenderTarget();p.setRenderTarget(C),p.clear();const ht=p.toneMapping;p.toneMapping=wi,O(w,R,U),p.toneMapping=ht,dt.updateMultisampleRenderTarget(C),dt.updateRenderTargetMipmap(C),p.setRenderTarget(G)}function O(w,R,U){const z=R.isScene===!0?R.overrideMaterial:null;for(let G=0,ht=w.length;G<ht;G++){const ft=w[G],Rt=ft.object,bt=ft.geometry,Ut=z===null?ft.material:z,Gt=ft.group;Rt.layers.test(U.layers)&&V(Rt,R,U,bt,Ut,Gt)}}function V(w,R,U,z,G,ht){w.onBeforeRender(p,R,U,z,G,ht),w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(p,R,U,z,w,ht),G.transparent===!0&&G.side===Oi&&G.forceSinglePass===!1?(G.side=Fn,G.needsUpdate=!0,p.renderBufferDirect(U,R,z,G,w,ht),G.side=qi,G.needsUpdate=!0,p.renderBufferDirect(U,R,z,G,w,ht),G.side=Oi):p.renderBufferDirect(U,R,z,G,w,ht),w.onAfterRender(p,R,U,z,G,ht)}function Q(w,R,U){R.isScene!==!0&&(R=st);const z=kt.get(w),G=h.state.lights,ht=h.state.shadowsArray,ft=G.state.version,Rt=Ht.getParameters(w,G.state,ht,R,U),bt=Ht.getProgramCacheKey(Rt);let Ut=z.programs;z.environment=w.isMeshStandardMaterial?R.environment:null,z.fog=R.fog,z.envMap=(w.isMeshStandardMaterial?ce:$t).get(w.envMap||z.environment),Ut===void 0&&(w.addEventListener("dispose",Kt),Ut=new Map,z.programs=Ut);let Gt=Ut.get(bt);if(Gt!==void 0){if(z.currentProgram===Gt&&z.lightsStateVersion===ft)return X(w,Rt),Gt}else Rt.uniforms=Ht.getUniforms(w),w.onBuild(U,Rt,p),w.onBeforeCompile(Rt,p),Gt=Ht.acquireProgram(Rt,bt),Ut.set(bt,Gt),z.uniforms=Rt.uniforms;const zt=z.uniforms;(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(zt.clippingPlanes=E.uniform),X(w,Rt),z.needsLights=wt(w),z.lightsStateVersion=ft,z.needsLights&&(zt.ambientLightColor.value=G.state.ambient,zt.lightProbe.value=G.state.probe,zt.directionalLights.value=G.state.directional,zt.directionalLightShadows.value=G.state.directionalShadow,zt.spotLights.value=G.state.spot,zt.spotLightShadows.value=G.state.spotShadow,zt.rectAreaLights.value=G.state.rectArea,zt.ltc_1.value=G.state.rectAreaLTC1,zt.ltc_2.value=G.state.rectAreaLTC2,zt.pointLights.value=G.state.point,zt.pointLightShadows.value=G.state.pointShadow,zt.hemisphereLights.value=G.state.hemi,zt.directionalShadowMap.value=G.state.directionalShadowMap,zt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,zt.spotShadowMap.value=G.state.spotShadowMap,zt.spotLightMatrix.value=G.state.spotLightMatrix,zt.spotLightMap.value=G.state.spotLightMap,zt.pointShadowMap.value=G.state.pointShadowMap,zt.pointShadowMatrix.value=G.state.pointShadowMatrix);const qt=Gt.getUniforms(),ee=pa.seqWithValue(qt.seq,zt);return z.currentProgram=Gt,z.uniformsList=ee,Gt}function X(w,R){const U=kt.get(w);U.outputEncoding=R.outputEncoding,U.instancing=R.instancing,U.skinning=R.skinning,U.morphTargets=R.morphTargets,U.morphNormals=R.morphNormals,U.morphColors=R.morphColors,U.morphTargetsCount=R.morphTargetsCount,U.numClippingPlanes=R.numClippingPlanes,U.numIntersection=R.numClipIntersection,U.vertexAlphas=R.vertexAlphas,U.vertexTangents=R.vertexTangents,U.toneMapping=R.toneMapping}function ot(w,R,U,z,G){R.isScene!==!0&&(R=st),dt.resetTextureUnits();const ht=R.fog,ft=z.isMeshStandardMaterial?R.environment:null,Rt=y===null?p.outputEncoding:y.isXRRenderTarget===!0?y.texture.encoding:wr,bt=(z.isMeshStandardMaterial?ce:$t).get(z.envMap||ft),Ut=z.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,Gt=!!z.normalMap&&!!U.attributes.tangent,zt=!!U.morphAttributes.position,qt=!!U.morphAttributes.normal,ee=!!U.morphAttributes.color,pe=z.toneMapped?p.toneMapping:wi,ze=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Wt=ze!==void 0?ze.length:0,Ot=kt.get(z),Fe=h.state.lights;if(Y===!0&&(nt===!0||w!==S)){const Tn=w===S&&z.id===M;E.setState(z,w,Tn)}let It=!1;z.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Fe.state.version||Ot.outputEncoding!==Rt||G.isInstancedMesh&&Ot.instancing===!1||!G.isInstancedMesh&&Ot.instancing===!0||G.isSkinnedMesh&&Ot.skinning===!1||!G.isSkinnedMesh&&Ot.skinning===!0||Ot.envMap!==bt||z.fog===!0&&Ot.fog!==ht||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==E.numPlanes||Ot.numIntersection!==E.numIntersection)||Ot.vertexAlphas!==Ut||Ot.vertexTangents!==Gt||Ot.morphTargets!==zt||Ot.morphNormals!==qt||Ot.morphColors!==ee||Ot.toneMapping!==pe||_t.isWebGL2===!0&&Ot.morphTargetsCount!==Wt)&&(It=!0):(It=!0,Ot.__version=z.version);let ne=Ot.currentProgram;It===!0&&(ne=Q(z,R,G));let Nt=!1,Bt=!1,le=!1;const ie=ne.getUniforms(),me=Ot.uniforms;if(yt.useProgram(ne.program)&&(Nt=!0,Bt=!0,le=!0),z.id!==M&&(M=z.id,Bt=!0),Nt||S!==w){if(ie.setValue(q,"projectionMatrix",w.projectionMatrix),_t.logarithmicDepthBuffer&&ie.setValue(q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),S!==w&&(S=w,Bt=!0,le=!0),z.isShaderMaterial||z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshStandardMaterial||z.envMap){const Tn=ie.map.cameraPosition;Tn!==void 0&&Tn.setValue(q,et.setFromMatrixPosition(w.matrixWorld))}(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ie.setValue(q,"isOrthographic",w.isOrthographicCamera===!0),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial||z.isShadowMaterial||G.isSkinnedMesh)&&ie.setValue(q,"viewMatrix",w.matrixWorldInverse)}if(G.isSkinnedMesh){ie.setOptional(q,G,"bindMatrix"),ie.setOptional(q,G,"bindMatrixInverse");const Tn=G.skeleton;Tn&&(_t.floatVertexTextures?(Tn.boneTexture===null&&Tn.computeBoneTexture(),ie.setValue(q,"boneTexture",Tn.boneTexture,dt),ie.setValue(q,"boneTextureSize",Tn.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const ni=U.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0&&_t.isWebGL2===!0)&&ut.update(G,U,z,ne),(Bt||Ot.receiveShadow!==G.receiveShadow)&&(Ot.receiveShadow=G.receiveShadow,ie.setValue(q,"receiveShadow",G.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(me.envMap.value=bt,me.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),Bt&&(ie.setValue(q,"toneMappingExposure",p.toneMappingExposure),Ot.needsLights&&gt(me,le),ht&&z.fog===!0&&Ee.refreshFogUniforms(me,ht),Ee.refreshMaterialUniforms(me,z,W,L,C),pa.upload(q,Ot.uniformsList,me,dt)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(pa.upload(q,Ot.uniformsList,me,dt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ie.setValue(q,"center",G.center),ie.setValue(q,"modelViewMatrix",G.modelViewMatrix),ie.setValue(q,"normalMatrix",G.normalMatrix),ie.setValue(q,"modelMatrix",G.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Tn=z.uniformsGroups;for(let Ja=0,Ap=Tn.length;Ja<Ap;Ja++)if(_t.isWebGL2){const pu=Tn[Ja];Et.update(pu,ne),Et.bind(pu,ne)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ne}function gt(w,R){w.ambientLightColor.needsUpdate=R,w.lightProbe.needsUpdate=R,w.directionalLights.needsUpdate=R,w.directionalLightShadows.needsUpdate=R,w.pointLights.needsUpdate=R,w.pointLightShadows.needsUpdate=R,w.spotLights.needsUpdate=R,w.spotLightShadows.needsUpdate=R,w.rectAreaLights.needsUpdate=R,w.hemisphereLights.needsUpdate=R}function wt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(w,R,U){kt.get(w.texture).__webglTexture=R,kt.get(w.depthTexture).__webglTexture=U;const z=kt.get(w);z.__hasExternalTextures=!0,z.__hasExternalTextures&&(z.__autoAllocateDepthBuffer=U===void 0,z.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,R){const U=kt.get(w);U.__webglFramebuffer=R,U.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(w,R=0,U=0){y=w,_=R,x=U;let z=!0,G=null,ht=!1,ft=!1;if(w){const bt=kt.get(w);bt.__useDefaultFramebuffer!==void 0?(yt.bindFramebuffer(36160,null),z=!1):bt.__webglFramebuffer===void 0?dt.setupRenderTarget(w):bt.__hasExternalTextures&&dt.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);const Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);const Gt=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(G=Gt[R],ht=!0):_t.isWebGL2&&w.samples>0&&dt.useMultisampledRTT(w)===!1?G=kt.get(w).__webglMultisampledFramebuffer:G=Gt,T.copy(w.viewport),A.copy(w.scissor),v=w.scissorTest}else T.copy(I).multiplyScalar(W).floor(),A.copy(B).multiplyScalar(W).floor(),v=j;if(yt.bindFramebuffer(36160,G)&&_t.drawBuffers&&z&&yt.drawBuffers(w,G),yt.viewport(T),yt.scissor(A),yt.setScissorTest(v),ht){const bt=kt.get(w.texture);q.framebufferTexture2D(36160,36064,34069+R,bt.__webglTexture,U)}else if(ft){const bt=kt.get(w.texture),Ut=R||0;q.framebufferTextureLayer(36160,36064,bt.__webglTexture,U||0,Ut)}M=-1},this.readRenderTargetPixels=function(w,R,U,z,G,ht,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(Rt=Rt[ft]),Rt){yt.bindFramebuffer(36160,Rt);try{const bt=w.texture,Ut=bt.format,Gt=bt.type;if(Ut!==ei&&pt.convert(Ut)!==q.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const zt=Gt===po&&(St.has("EXT_color_buffer_half_float")||_t.isWebGL2&&St.has("EXT_color_buffer_float"));if(Gt!==br&&pt.convert(Gt)!==q.getParameter(35738)&&!(Gt===ur&&(_t.isWebGL2||St.has("OES_texture_float")||St.has("WEBGL_color_buffer_float")))&&!zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=w.width-z&&U>=0&&U<=w.height-G&&q.readPixels(R,U,z,G,pt.convert(Ut),pt.convert(Gt),ht)}finally{const bt=y!==null?kt.get(y).__webglFramebuffer:null;yt.bindFramebuffer(36160,bt)}}},this.copyFramebufferToTexture=function(w,R,U=0){const z=Math.pow(2,-U),G=Math.floor(R.image.width*z),ht=Math.floor(R.image.height*z);dt.setTexture2D(R,0),q.copyTexSubImage2D(3553,U,0,0,w.x,w.y,G,ht),yt.unbindTexture()},this.copyTextureToTexture=function(w,R,U,z=0){const G=R.image.width,ht=R.image.height,ft=pt.convert(U.format),Rt=pt.convert(U.type);dt.setTexture2D(U,0),q.pixelStorei(37440,U.flipY),q.pixelStorei(37441,U.premultiplyAlpha),q.pixelStorei(3317,U.unpackAlignment),R.isDataTexture?q.texSubImage2D(3553,z,w.x,w.y,G,ht,ft,Rt,R.image.data):R.isCompressedTexture?q.compressedTexSubImage2D(3553,z,w.x,w.y,R.mipmaps[0].width,R.mipmaps[0].height,ft,R.mipmaps[0].data):q.texSubImage2D(3553,z,w.x,w.y,ft,Rt,R.image),z===0&&U.generateMipmaps&&q.generateMipmap(3553),yt.unbindTexture()},this.copyTextureToTexture3D=function(w,R,U,z,G=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ht=w.max.x-w.min.x+1,ft=w.max.y-w.min.y+1,Rt=w.max.z-w.min.z+1,bt=pt.convert(z.format),Ut=pt.convert(z.type);let Gt;if(z.isData3DTexture)dt.setTexture3D(z,0),Gt=32879;else if(z.isDataArrayTexture)dt.setTexture2DArray(z,0),Gt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}q.pixelStorei(37440,z.flipY),q.pixelStorei(37441,z.premultiplyAlpha),q.pixelStorei(3317,z.unpackAlignment);const zt=q.getParameter(3314),qt=q.getParameter(32878),ee=q.getParameter(3316),pe=q.getParameter(3315),ze=q.getParameter(32877),Wt=U.isCompressedTexture?U.mipmaps[0]:U.image;q.pixelStorei(3314,Wt.width),q.pixelStorei(32878,Wt.height),q.pixelStorei(3316,w.min.x),q.pixelStorei(3315,w.min.y),q.pixelStorei(32877,w.min.z),U.isDataTexture||U.isData3DTexture?q.texSubImage3D(Gt,G,R.x,R.y,R.z,ht,ft,Rt,bt,Ut,Wt.data):U.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),q.compressedTexSubImage3D(Gt,G,R.x,R.y,R.z,ht,ft,Rt,bt,Wt.data)):q.texSubImage3D(Gt,G,R.x,R.y,R.z,ht,ft,Rt,bt,Ut,Wt),q.pixelStorei(3314,zt),q.pixelStorei(32878,qt),q.pixelStorei(3316,ee),q.pixelStorei(3315,pe),q.pixelStorei(32877,ze),G===0&&z.generateMipmaps&&q.generateMipmap(Gt),yt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?dt.setTextureCube(w,0):w.isData3DTexture?dt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?dt.setTexture2DArray(w,0):dt.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){_=0,x=0,y=null,yt.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class Sx extends oc{}Sx.prototype.isWebGL1Renderer=!0;class Th extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(t){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=t}}class bx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nc,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new N;class Aa{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Aa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ac extends ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yr;const Fs=new N,$r=new N,Jr=new N,jr=new Ct,Ns=new Ct,Yf=new Te,Yo=new N,ks=new N,$o=new N,Eh=new Ct,Pl=new Ct,Ah=new Ct;class wx extends Oe{constructor(t){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new sn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bx(e,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new Aa(n,3,0,!1)),Yr.setAttribute("uv",new Aa(n,2,3,!1))}this.geometry=Yr,this.material=t!==void 0?t:new ac,this.center=new Ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),Yf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-Jr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Jo(Yo.set(-.5,-.5,0),Jr,o,$r,i,r),Jo(ks.set(.5,-.5,0),Jr,o,$r,i,r),Jo($o.set(.5,.5,0),Jr,o,$r,i,r),Eh.set(0,0),Pl.set(1,0),Ah.set(1,1);let s=t.ray.intersectTriangle(Yo,ks,$o,!1,Fs);if(s===null&&(Jo(ks.set(-.5,.5,0),Jr,o,$r,i,r),Pl.set(0,1),s=t.ray.intersectTriangle(Yo,$o,ks,!1,Fs),s===null))return;const l=t.ray.origin.distanceTo(Fs);l<t.near||l>t.far||e.push({distance:l,point:Fs.clone(),uv:ai.getUV(Fs,Yo,ks,$o,Eh,Pl,Ah,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Jo(a,t,e,n,i,r){jr.subVectors(a,e).addScalar(.5).multiply(n),i!==void 0?(Ns.x=r*jr.x-i*jr.y,Ns.y=i*jr.x+r*jr.y):Ns.copy(jr),a.copy(t),a.x+=Ns.x,a.y+=Ns.y,a.applyMatrix4(Yf)}class $f extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ch=new N,Ph=new N,Lh=new Te,Ll=new zc,jo=new Ao;class Tx extends Oe{constructor(t=new sn,e=new $f){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ch.fromBufferAttribute(e,i-1),Ph.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ch.distanceTo(Ph);t.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(i),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;Lh.copy(i).invert(),Ll.copy(t.ray).applyMatrix4(Lh);const s=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=new N,u=new N,f=new N,h=new N,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){const _=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let y=_,M=x-1;y<M;y+=d){const S=g.getX(y),T=g.getX(y+1);if(c.fromBufferAttribute(m,S),u.fromBufferAttribute(m,T),Ll.distanceSqToSegment(c,u,h,f)>l)continue;h.applyMatrix4(this.matrixWorld);const v=t.ray.origin.distanceTo(h);v<t.near||v>t.far||e.push({distance:v,point:f.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{const _=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count);for(let y=_,M=x-1;y<M;y+=d){if(c.fromBufferAttribute(m,y),u.fromBufferAttribute(m,y+1),Ll.distanceSqToSegment(c,u,h,f)>l)continue;h.applyMatrix4(this.matrixWorld);const T=t.ray.origin.distanceTo(h);T<t.near||T>t.far||e.push({distance:T,point:f.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}}const Dh=new N,Rh=new N;class Ex extends Tx{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Dh.fromBufferAttribute(e,i),Rh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Dh.distanceTo(Rh);t.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jf extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ih=new Te,lc=new zc,Zo=new Ao,Ko=new N;class Ax extends Oe{constructor(t=new sn,e=new Jf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(i),Zo.radius+=r,t.ray.intersectsSphere(Zo)===!1)return;Ih.copy(i).invert(),lc.copy(t.ray).applyMatrix4(Ih);const s=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=n.index,f=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=h,p=d;g<p;g++){const m=c.getX(g);Ko.fromBufferAttribute(f,m),Oh(Ko,m,l,i,t,e,this)}}else{const h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=h,p=d;g<p;g++)Ko.fromBufferAttribute(f,g),Oh(Ko,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}}function Oh(a,t,e,n,i,r,o){const s=lc.distanceSqToPoint(a);if(s<e){const l=new N;lc.closestPointToPoint(a,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(s),point:l,index:t,face:null,object:o})}}class Cx extends xn{constructor(t,e,n,i,r,o,s,l,c){super(t,e,n,i,r,o,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let s=0,l=r-1,c;for(;s<=l;)if(i=Math.floor(s+(l-s)/2),c=n[i]-o,c<0)s=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,d=(o-u)/h;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),s=this.getPoint(r),l=e||(o.isVector2?new Ct:new N);return l.copy(s).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new N,i=[],r=[],o=[],s=new N,l=new Te;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),s.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],s),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),s.crossVectors(i[d-1],i[d]),s.length()>Number.EPSILON){s.normalize();const g=Math.acos(tn(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(s,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(tn(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(s.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Uc extends pi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=s,this.aRotation=l}getPoint(t,e){const n=e||new Ct,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const s=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Px extends Uc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Bc(){let a=0,t=0,e=0,n=0;function i(r,o,s,l){a=r,t=s,e=-3*r+3*o-2*s-l,n=2*r-2*o+s+l}return{initCatmullRom:function(r,o,s,l,c){i(o,s,c*(s-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,s,l,c,u,f){let h=(o-r)/c-(s-r)/(c+u)+(s-o)/u,d=(s-o)/u-(l-o)/(u+f)+(l-s)/f;h*=u,d*=u,i(o,s,h,d)},calc:function(r){const o=r*r,s=o*r;return a+t*r+e*o+n*s}}}const Qo=new N,Dl=new Bc,Rl=new Bc,Il=new Bc;class Lx extends pi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let s=Math.floor(o),l=o-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/r)+1)*r:l===0&&s===r-1&&(s=r-2,l=1);let c,u;this.closed||s>0?c=i[(s-1)%r]:(Qo.subVectors(i[0],i[1]).add(i[0]),c=Qo);const f=i[s%r],h=i[(s+1)%r];if(this.closed||s+2<r?u=i[(s+2)%r]:(Qo.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);p<1e-4&&(p=1),g<1e-4&&(g=p),m<1e-4&&(m=p),Dl.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,p,m),Rl.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,p,m),Il.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,p,m)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Rl.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Il.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Dl.calc(l),Rl.calc(l),Il.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zh(a,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,s=a*a,l=a*s;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*s+r*a+e}function Dx(a,t){const e=1-a;return e*e*t}function Rx(a,t){return 2*(1-a)*a*t}function Ix(a,t){return a*a*t}function Ks(a,t,e,n){return Dx(a,t)+Rx(a,e)+Ix(a,n)}function Ox(a,t){const e=1-a;return e*e*e*t}function zx(a,t){const e=1-a;return 3*e*e*a*t}function Fx(a,t){return 3*(1-a)*a*a*t}function Nx(a,t){return a*a*a*t}function Qs(a,t,e,n,i){return Ox(a,t)+zx(a,e)+Fx(a,n)+Nx(a,i)}class jf extends pi{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){const n=e,i=this.v0,r=this.v1,o=this.v2,s=this.v3;return n.set(Qs(t,i.x,r.x,o.x,s.x),Qs(t,i.y,r.y,o.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kx extends pi{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2,s=this.v3;return n.set(Qs(t,i.x,r.x,o.x,s.x),Qs(t,i.y,r.y,o.y,s.y),Qs(t,i.z,r.z,o.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gc extends pi{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e){const n=e||new Ct;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ux extends pi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zf extends pi{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,i.x,r.x,o.x),Ks(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bx extends pi{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,i.x,r.x,o.x),Ks(t,i.y,r.y,o.y),Ks(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kf extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),s=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(zh(s,l.x,c.x,u.x,f.x),zh(s,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}}var Gx=Object.freeze({__proto__:null,ArcCurve:Px,CatmullRomCurve3:Lx,CubicBezierCurve:jf,CubicBezierCurve3:kx,EllipseCurve:Uc,LineCurve:Gc,LineCurve3:Ux,QuadraticBezierCurve:Zf,QuadraticBezierCurve3:Bx,SplineCurve:Kf});class Vx extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);t.equals(e)||this.curves.push(new Gc(e,t))}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,s=this.curves[r],l=s.getLength(),c=l===0?0:1-o/l;return s.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],s=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(s);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Gx[i.type]().fromJSON(i))}return this}}class Wx extends Vx{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Gc(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Zf(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const s=new jf(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i),new Ct(r,o));return this.curves.push(s),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Kf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const s=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+s,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,s,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,o,s,l),this}absellipse(t,e,n,i,r,o,s,l){const c=new Uc(t,e,n,i,r,o,s,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Vc extends sn{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=tn(i,0,Math.PI*2);const r=[],o=[],s=[],l=[],c=[],u=1/e,f=new N,h=new Ct,d=new N,g=new N,p=new N;let m=0,_=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,d.x=_*1,d.y=-m,d.z=_*0,p.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(p.x,p.y,p.z);break;default:m=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,d.x=_*1,d.y=-m,d.z=_*0,g.copy(d),d.x+=p.x,d.y+=p.y,d.z+=p.z,d.normalize(),l.push(d.x,d.y,d.z),p.copy(g)}for(let x=0;x<=e;x++){const y=n+x*u*i,M=Math.sin(y),S=Math.cos(y);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*M,f.y=t[T].y,f.z=t[T].x*S,o.push(f.x,f.y,f.z),h.x=x/e,h.y=T/(t.length-1),s.push(h.x,h.y);const A=l[3*T+0]*M,v=l[3*T+1],b=l[3*T+0]*S;c.push(A,v,b)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const M=y+x*t.length,S=M,T=M+t.length,A=M+t.length+1,v=M+1;r.push(S,T,v),r.push(A,v,T)}this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("uv",new Le(s,2)),this.setAttribute("normal",new Le(c,3))}static fromJSON(t){return new Vc(t.points,t.segments,t.phiStart,t.phiLength)}}class Wc extends Vc{constructor(t=1,e=1,n=4,i=8){const r=new Wx;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Wc(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ca extends sn{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],d=[];let g=0;const p=[],m=n/2;let _=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function x(){const M=new N,S=new N;let T=0;const A=(e-t)/n;for(let v=0;v<=r;v++){const b=[],L=v/r,W=L*(e-t)+t;for(let k=0;k<=i;k++){const F=k/i,I=F*l+s,B=Math.sin(I),j=Math.cos(I);S.x=W*B,S.y=-L*n+m,S.z=W*j,f.push(S.x,S.y,S.z),M.set(B,A,j).normalize(),h.push(M.x,M.y,M.z),d.push(F,1-L),b.push(g++)}p.push(b)}for(let v=0;v<i;v++)for(let b=0;b<r;b++){const L=p[b][v],W=p[b+1][v],k=p[b+1][v+1],F=p[b][v+1];u.push(L,W,F),u.push(W,k,F),T+=6}c.addGroup(_,T,0),_+=T}function y(M){const S=g,T=new Ct,A=new N;let v=0;const b=M===!0?t:e,L=M===!0?1:-1;for(let k=1;k<=i;k++)f.push(0,m*L,0),h.push(0,L,0),d.push(.5,.5),g++;const W=g;for(let k=0;k<=i;k++){const I=k/i*l+s,B=Math.cos(I),j=Math.sin(I);A.x=b*j,A.y=m*L,A.z=b*B,f.push(A.x,A.y,A.z),h.push(0,L,0),T.x=B*.5+.5,T.y=j*.5*L+.5,d.push(T.x,T.y),g++}for(let k=0;k<i;k++){const F=S+k,I=W+k;M===!0?u.push(I,I+1,F):u.push(I+1,I,F),v+=3}c.addGroup(_,v,M===!0?1:2),_+=v}}static fromJSON(t){return new Ca(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rs extends sn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:s},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+s,Math.PI);let c=0;const u=[],f=new N,h=new N,d=[],g=[],p=[],m=[];for(let _=0;_<=n;_++){const x=[],y=_/n;let M=0;_==0&&o==0?M=.5/e:_==n&&l==Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){const T=S/e;f.x=-t*Math.cos(i+T*r)*Math.sin(o+y*s),f.y=t*Math.cos(o+y*s),f.z=t*Math.sin(i+T*r)*Math.sin(o+y*s),g.push(f.x,f.y,f.z),h.copy(f).normalize(),p.push(h.x,h.y,h.z),m.push(T+M,1-y),x.push(c++)}u.push(x)}for(let _=0;_<n;_++)for(let x=0;x<e;x++){const y=u[_][x+1],M=u[_][x],S=u[_+1][x],T=u[_+1][x+1];(_!==0||o>0)&&d.push(y,M,T),(_!==n-1||l<Math.PI)&&d.push(M,S,T)}this.setIndex(d),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(p,3)),this.setAttribute("uv",new Le(m,2))}static fromJSON(t){return new rs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pa extends sn{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],s=[],l=[],c=[],u=new N,f=new N,h=new N;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const p=g/i*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(p),f.y=(t+e*Math.cos(m))*Math.sin(p),f.z=e*Math.sin(m),s.push(f.x,f.y,f.z),u.x=t*Math.cos(p),u.y=t*Math.sin(p),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const p=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,_=(i+1)*(d-1)+g,x=(i+1)*d+g;o.push(p,m,x),o.push(m,_,x)}this.setIndex(o),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}static fromJSON(t){return new Pa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Us extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pf,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qf extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Hx extends Qf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ol=new Te,Fh=new N,Nh=new N;class Xx{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fc,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fh),Nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nh),e.updateMatrixWorld(),Ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ol)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qx extends Xx{constructor(){super(new Vf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kh extends Qf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new qx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Uh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Bh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Bh(){return(typeof performance>"u"?Date:performance).now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);function yi(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function td(a,t){a.prototype=Object.create(t.prototype),a.prototype.constructor=a,a.__proto__=t}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var kn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ys={duration:.5,overwrite:!1,delay:0},Hc,nn,Me,Xn=1e8,ve=1/Xn,cc=Math.PI*2,Yx=cc/4,$x=0,ed=Math.sqrt,Jx=Math.cos,jx=Math.sin,$e=function(t){return typeof t=="string"},Ae=function(t){return typeof t=="function"},Ei=function(t){return typeof t=="number"},Xc=function(t){return typeof t>"u"},di=function(t){return typeof t=="object"},yn=function(t){return t!==!1},qc=function(){return typeof window<"u"},ta=function(t){return Ae(t)||$e(t)},nd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},rn=Array.isArray,uc=/(?:-?\.?\d|\.)+/gi,id=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ss=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,zl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,rd=/[+-]=-?[.\d]+/,sd=/[^,'"\[\]\s]+/gi,Zx=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,be,ri,hc,Yc,Un={},La={},od,ad=function(t){return(La=Ar(t,Un))&&wn},$c=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},go=function(t,e){return!e&&console.warn(t)},ld=function(t,e){return t&&(Un[t]=e)&&La&&(La[t]=e)||Un},_o=function(){return 0},Kx={suppressEvents:!0,isStart:!0,kill:!1},ma={suppressEvents:!0,kill:!1},Qx={suppressEvents:!0},Jc={},Wi=[],fc={},cd,Ln={},Fl={},Gh=30,ga=[],jc="",Zc=function(t){var e=t[0],n,i;if(di(e)||Ae(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=ga.length;i--&&!ga[i].targetTest(e););n=ga[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Id(t[i],n)))||t.splice(i,1);return t},gr=function(t){return t._gsap||Zc(qn(t))[0]._gsap},ud=function(t,e,n){return(n=t[e])&&Ae(n)?t[e]():Xc(n)&&t.getAttribute&&t.getAttribute(e)||n},Mn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ce=function(t){return Math.round(t*1e5)/1e5||0},qe=function(t){return Math.round(t*1e7)/1e7||0},us=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},ty=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Da=function(){var t=Wi.length,e=Wi.slice(0),n,i;for(fc={},Wi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},hd=function(t,e,n,i){Wi.length&&!nn&&Da(),t.render(e,n,nn&&e<0&&(t._initted||t._startAt)),Wi.length&&!nn&&Da()},fd=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(sd).length<2?e:$e(t)?t.trim():t},dd=function(t){return t},$n=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},ey=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Ar=function(t,e){for(var n in e)t[n]=e[n];return t},Vh=function a(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=di(e[n])?a(t[n]||(t[n]={}),e[n]):e[n]);return t},Ra=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},to=function(t){var e=t.parent||be,n=t.keyframes?ey(rn(t.keyframes)):$n;if(yn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},ny=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},pd=function(t,e,n,i,r){var o=t[i],s;if(r)for(s=e[r];o&&o[r]>s;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Xa=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Yi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},_r=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},iy=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},dc=function(t,e,n,i){return t._startAt&&(nn?t._startAt.revert(ma):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},ry=function a(t){return!t||t._ts&&a(t.parent)},Wh=function(t){return t._repeat?Ms(t._tTime,t=t.duration()+t._rDelay)*t:0},Ms=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},Ia=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},qa=function(t){return t._end=qe(t._start+(t._tDur/Math.abs(t._ts||t._rts||ve)||0))},Ya=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=qe(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),qa(t),n._dirty||_r(n,t)),t},md=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Ia(t.rawTime(),e),(!e._dur||Co(0,e.totalDuration(),n)-e._tTime>ve)&&e.render(n,!0)),_r(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ve}},li=function(t,e,n,i){return e.parent&&Yi(e),e._start=qe((Ei(n)?n:n||t!==be?Gn(t,n,e):t._time)+e._delay),e._end=qe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),pd(t,e,"_first","_last",t._sort?"_start":0),pc(e)||(t._recent=e),i||md(t,e),t._ts<0&&Ya(t,t._tTime),t},gd=function(t,e){return(Un.ScrollTrigger||$c("scrollTrigger",e))&&Un.ScrollTrigger.create(e,t)},_d=function(t,e,n,i,r){if(Qc(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!nn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&cd!==Rn.frame)return Wi.push(t),t._lazy=[r,i],1},sy=function a(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||a(e))},pc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},oy=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&sy(t)&&!(!t._initted&&pc(t))||(t._ts<0||t._dp._ts<0)&&!pc(t))?0:1,s=t._rDelay,l=0,c,u,f;if(s&&t._repeat&&(l=Co(0,t._tDur,e),u=Ms(l,s),t._yoyo&&u&1&&(o=1-o),u!==Ms(t._tTime,s)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||nn||i||t._zTime===ve||!e&&t._zTime){if(!t._initted&&_d(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?ve:0),n||(n=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&dc(t,e,n,!0),t._onUpdate&&!n&&zn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&zn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Yi(t,1),!n&&!nn&&(zn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},ay=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Ss=function(t,e,n,i){var r=t._repeat,o=qe(e)||0,s=t._tTime/t._tDur;return s&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:qe(o*(r+1)+t._rDelay*r):o,s>0&&!i&&Ya(t,t._tTime=t._tDur*s),t.parent&&qa(t),n||_r(t.parent,t),t},Hh=function(t){return t instanceof mn?_r(t):Ss(t,t._dur)},ly={_start:0,endTime:_o,totalDuration:_o},Gn=function a(t,e,n){var i=t.labels,r=t._recent||ly,o=t.duration()>=Xn?r.endTime(!1):t._dur,s,l,c;return $e(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",s=e.indexOf("="),l==="<"||l===">"?(s>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(s<0?r:n).totalDuration()/100:1)):s<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(s-1)+e.substr(s+1)),c&&n&&(l=l/100*(rn(n)?n[0]:n).totalDuration()),s>1?a(t,e.substr(0,s-1),n)+l:o+l)):e==null?o:+e},eo=function(t,e,n){var i=Ei(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],s,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(s=o,l=n;l&&!("immediateRender"in s);)s=l.vars.defaults||{},l=yn(l.vars.inherit)&&l.parent;o.immediateRender=yn(s.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new Ie(e[0],o,e[r+1])},Zi=function(t,e){return t||t===0?e(t):e},Co=function(t,e,n){return n<t?t:n>e?e:n},en=function(t,e){return!$e(t)||!(e=Zx.exec(t))?"":e[1]},cy=function(t,e,n){return Zi(n,function(i){return Co(t,e,i)})},mc=[].slice,vd=function(t,e){return t&&di(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&di(t[0]))&&!t.nodeType&&t!==ri},uy=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return $e(i)&&!e||vd(i,1)?(r=n).push.apply(r,qn(i)):n.push(i)})||n},qn=function(t,e,n){return Me&&!e&&Me.selector?Me.selector(t):$e(t)&&!n&&(hc||!bs())?mc.call((e||Yc).querySelectorAll(t),0):rn(t)?uy(t,n):vd(t)?mc.call(t,0):t?[t]:[]},gc=function(t){return t=qn(t)[0]||go("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return qn(e,n.querySelectorAll?n:n===t?go("Invalid scope")||Yc.createElement("div"):t)}},xd=function(t){return t.sort(function(){return .5-Math.random()})},yd=function(t){if(Ae(t))return t;var e=di(t)?t:{each:t},n=vr(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},s=i>0&&i<1,l=isNaN(i)||s,c=e.axis,u=i,f=i;return $e(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!s&&l&&(u=i[0],f=i[1]),function(h,d,g){var p=(g||e).length,m=o[p],_,x,y,M,S,T,A,v,b;if(!m){if(b=e.grid==="auto"?0:(e.grid||[1,Xn])[1],!b){for(A=-Xn;A<(A=g[b++].getBoundingClientRect().left)&&b<p;);b<p&&b--}for(m=o[p]=[],_=l?Math.min(b,p)*u-.5:i%b,x=b===Xn?0:l?p*f/b-.5:i/b|0,A=0,v=Xn,T=0;T<p;T++)y=T%b-_,M=x-(T/b|0),m[T]=S=c?Math.abs(c==="y"?M:y):ed(y*y+M*M),S>A&&(A=S),S<v&&(v=S);i==="random"&&xd(m),m.max=A-v,m.min=v,m.v=p=(parseFloat(e.amount)||parseFloat(e.each)*(b>p?p-1:c?c==="y"?p/b:b:Math.max(b,p/b))||0)*(i==="edges"?-1:1),m.b=p<0?r-p:r,m.u=en(e.amount||e.each)||0,n=n&&p<0?Ld(n):n}return p=(m[h]-m.min)/m.max||0,qe(m.b+(n?n(p):p)*m.v)+m.u}},_c=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=qe(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Ei(n)?0:en(n))}},Md=function(t,e){var n=rn(t),i,r;return!n&&di(t)&&(i=n=t.radius||Xn,t.values?(t=qn(t.values),(r=!Ei(t[0]))&&(i*=i)):t=_c(t.increment)),Zi(e,n?Ae(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var s=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Xn,u=0,f=t.length,h,d;f--;)r?(h=t[f].x-s,d=t[f].y-l,h=h*h+d*d):h=Math.abs(t[f]-s),h<c&&(c=h,u=f);return u=!i||c<=i?t[u]:o,r||u===o||Ei(o)?u:u+en(o)}:_c(t))},Sd=function(t,e,n,i){return Zi(rn(t)?!e:n===!0?!!(n=0):!i,function(){return rn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},hy=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},fy=function(t,e){return function(n){return t(parseFloat(n))+(e||en(n))}},dy=function(t,e,n){return wd(t,e,0,1,n)},bd=function(t,e,n){return Zi(n,function(i){return t[~~e(i)]})},py=function a(t,e,n){var i=e-t;return rn(t)?bd(t,a(0,t.length),e):Zi(n,function(r){return(i+(r-t)%i)%i+t})},my=function a(t,e,n){var i=e-t,r=i*2;return rn(t)?bd(t,a(0,t.length-1),e):Zi(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},vo=function(t){for(var e=0,n="",i,r,o,s;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),s=t.charAt(i+7)==="[",r=t.substr(i+7,o-i-7).match(s?sd:uc),n+=t.substr(e,i-e)+Sd(s?r:+r[0],s?0:+r[1],+r[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},wd=function(t,e,n,i,r){var o=e-t,s=i-n;return Zi(r,function(l){return n+((l-t)/o*s||0)})},gy=function a(t,e,n,i){var r=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!r){var o=$e(t),s={},l,c,u,f,h;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(rn(t)&&!rn(e)){for(u=[],f=t.length,h=f-2,c=1;c<f;c++)u.push(a(t[c-1],t[c]));f--,r=function(g){g*=f;var p=Math.min(h,~~g);return u[p](g-p)},n=e}else i||(t=Ar(rn(t)?[]:{},t));if(!u){for(l in e)Kc.call(s,t,l,"get",e[l]);r=function(g){return nu(g,s)||(o?t.p:t)}}}return Zi(n,r)},Xh=function(t,e,n){var i=t.labels,r=Xn,o,s,l;for(o in i)s=i[o]-e,s<0==!!n&&s&&r>(s=Math.abs(s))&&(l=o,r=s);return l},zn=function(t,e,n){var i=t.vars,r=i[e],o=Me,s=t._ctx,l,c,u;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Wi.length&&Da(),s&&(Me=s),u=l?r.apply(c,l):r.call(c),Me=o,u},Xs=function(t){return Yi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!nn),t.progress()<1&&zn(t,"onInterrupt"),t},os,Td=[],Ed=function(t){if(t)if(t=!t.name&&t.default||t,qc()||t.headless){var e=t.name,n=Ae(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:_o,render:nu,add:Kc,kill:Ry,modifier:Dy,rawVars:0},o={targetTest:0,get:0,getSetter:eu,aliases:{},register:0};if(bs(),t!==i){if(Ln[e])return;$n(i,$n(Ra(t,r),o)),Ar(i.prototype,Ar(r,Ra(t,o))),Ln[i.prop=e]=i,t.targetTest&&(ga.push(i),Jc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}ld(e,i),t.register&&t.register(wn,i,Sn)}else Td.push(t)},ge=255,qs={aqua:[0,ge,ge],lime:[0,ge,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ge],navy:[0,0,128],white:[ge,ge,ge],olive:[128,128,0],yellow:[ge,ge,0],orange:[ge,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ge,0,0],pink:[ge,192,203],cyan:[0,ge,ge],transparent:[ge,ge,ge,0]},Nl=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ge+.5|0},Ad=function(t,e,n){var i=t?Ei(t)?[t>>16,t>>8&ge,t&ge]:0:qs.black,r,o,s,l,c,u,f,h,d,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),qs[t])i=qs[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),s=t.charAt(3),t="#"+r+r+o+o+s+s+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&ge,i&ge,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&ge,t&ge]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(uc),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=Nl(l+1/3,r,o),i[1]=Nl(l,r,o),i[2]=Nl(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(id),n&&i.length<4&&(i[3]=1),i}else i=t.match(uc)||qs.transparent;i=i.map(Number)}return e&&!g&&(r=i[0]/ge,o=i[1]/ge,s=i[2]/ge,f=Math.max(r,o,s),h=Math.min(r,o,s),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===r?(o-s)/d+(o<s?6:0):f===o?(s-r)/d+2:(r-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Cd=function(t){var e=[],n=[],i=-1;return t.split(Hi).forEach(function(r){var o=r.match(ss)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},qh=function(t,e,n){var i="",r=(t+i).match(Hi),o=e?"hsla(":"rgba(",s=0,l,c,u,f;if(!r)return t;if(r=r.map(function(h){return(h=Ad(h,e,1))&&o+(e?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Cd(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(Hi,"1").split(ss),f=c.length-1;s<f;s++)i+=c[s]+(~l.indexOf(s)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=t.split(Hi),f=c.length-1;s<f;s++)i+=c[s]+r[s];return i+c[f]},Hi=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in qs)a+="|"+t+"\\b";return new RegExp(a+")","gi")})(),_y=/hsl[a]?\(/,Pd=function(t){var e=t.join(" "),n;if(Hi.lastIndex=0,Hi.test(e))return n=_y.test(e),t[1]=qh(t[1],n),t[0]=qh(t[0],n,Cd(t[1])),!0},xo,Rn=(function(){var a=Date.now,t=500,e=33,n=a(),i=n,r=1e3/240,o=r,s=[],l,c,u,f,h,d,g=function p(m){var _=a()-i,x=m===!0,y,M,S,T;if((_>t||_<0)&&(n+=_-e),i+=_,S=i-n,y=S-o,(y>0||x)&&(T=++f.frame,h=S-f.time*1e3,f.time=S=S/1e3,o+=y+(y>=r?4:r-y),M=1),x||(l=c(p)),M)for(d=0;d<s.length;d++)s[d](S,h,T,m)};return f={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){od&&(!hc&&qc()&&(ri=hc=window,Yc=ri.document||{},Un.gsap=wn,(ri.gsapVersions||(ri.gsapVersions=[])).push(wn.version),ad(La||ri.GreenSockGlobals||!ri.gsap&&ri||{}),Td.forEach(Ed)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},xo=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),xo=0,c=_o},lagSmoothing:function(m,_){t=m||1/0,e=Math.min(_||33,t)},fps:function(m){r=1e3/(m||240),o=f.time*1e3+r},add:function(m,_,x){var y=_?function(M,S,T,A){m(M,S,T,A),f.remove(y)}:m;return f.remove(m),s[x?"unshift":"push"](y),bs(),y},remove:function(m,_){~(_=s.indexOf(m))&&s.splice(_,1)&&d>=_&&d--},_listeners:s},f})(),bs=function(){return!xo&&Rn.wake()},ae={},vy=/^[\d.\-M][\d.\-,\s]/,xy=/["']/g,yy=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,s,l,c;r<o;r++)l=n[r],s=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,s),e[i]=isNaN(c)?c.replace(xy,"").trim():+c,i=l.substr(s+1).trim();return e},My=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Sy=function(t){var e=(t+"").split("("),n=ae[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[yy(e[1])]:My(t).split(",").map(fd)):ae._CE&&vy.test(t)?ae._CE("",t):n},Ld=function(t){return function(e){return 1-t(1-e)}},Dd=function a(t,e){for(var n=t._first,i;n;)n instanceof mn?a(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?a(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},vr=function(t,e){return t&&(Ae(t)?t:ae[t]||Sy(t))||e},Rr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Mn(t,function(s){ae[s]=Un[s]=r,ae[o=s.toLowerCase()]=n;for(var l in r)ae[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ae[s+"."+l]=r[l]}),r},Rd=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},kl=function a(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/cc*(Math.asin(1/i)||0),s=function(u){return u===1?1:i*Math.pow(2,-10*u)*jx((u-o)*r)+1},l=t==="out"?s:t==="in"?function(c){return 1-s(1-c)}:Rd(s);return r=cc/r,l.config=function(c,u){return a(t,c,u)},l},Ul=function a(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:Rd(n);return i.config=function(r){return a(t,r)},i};Mn("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,t){var e=t<5?t+1:t;Rr(a+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ae.Linear.easeNone=ae.none=ae.Linear.easeIn;Rr("Elastic",kl("in"),kl("out"),kl());(function(a,t){var e=1/t,n=2*e,i=2.5*e,r=function(s){return s<e?a*s*s:s<n?a*Math.pow(s-1.5/t,2)+.75:s<i?a*(s-=2.25/t)*s+.9375:a*Math.pow(s-2.625/t,2)+.984375};Rr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Rr("Expo",function(a){return a?Math.pow(2,10*(a-1)):0});Rr("Circ",function(a){return-(ed(1-a*a)-1)});Rr("Sine",function(a){return a===1?1:-Jx(a*Yx)+1});Rr("Back",Ul("in"),Ul("out"),Ul());ae.SteppedEase=ae.steps=Un.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-ve;return function(s){return((i*Co(0,o,s)|0)+r)*n}}};ys.ease=ae["quad.out"];Mn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return jc+=a+","+a+"Params,"});var Id=function(t,e){this.id=$x++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:ud,this.set=e?e.getSetter:eu},yo=(function(){function a(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Ss(this,+e.duration,1,1),this.data=e.data,Me&&(this._ctx=Me,Me.data.push(this)),xo||Rn.wake()}var t=a.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Ss(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(bs(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Ya(this,n),!r._dp||r.parent||md(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&li(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ve||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),hd(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Wh(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Wh(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Ms(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-ve?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Ia(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-ve?0:this._rts,this.totalTime(Co(-Math.abs(this._delay),this._tDur,r),i!==!1),qa(this),iy(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(bs(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==ve&&(this._tTime-=ve)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&li(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(yn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ia(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Qx);var i=nn;return nn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),nn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Hh(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Hh(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Gn(this,n),yn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,yn(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ve:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ve,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-ve)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(r){var o=Ae(n)?n:dd,s=function(){var c=i.then;i.then=null,Ae(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),r(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?s():i._prom=s})},t.kill=function(){Xs(this)},a})();$n(yo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ve,_prom:0,_ps:!1,_rts:1});var mn=(function(a){td(t,a);function t(n,i){var r;return n===void 0&&(n={}),r=a.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=yn(n.sortChildren),be&&li(n.parent||be,yi(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&gd(yi(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return eo(0,arguments,this),this},e.from=function(i,r,o){return eo(1,arguments,this),this},e.fromTo=function(i,r,o,s){return eo(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,to(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ie(i,r,Gn(this,o),1),this},e.call=function(i,r,o){return li(this,Ie.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,s,l,c,u){return o.duration=r,o.stagger=o.stagger||s,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Ie(i,o,Gn(this,l)),this},e.staggerFrom=function(i,r,o,s,l,c,u){return o.runBackwards=1,to(o).immediateRender=yn(o.immediateRender),this.staggerTo(i,r,o,s,l,c,u)},e.staggerFromTo=function(i,r,o,s,l,c,u,f){return s.startAt=o,to(s).immediateRender=yn(s.immediateRender),this.staggerTo(i,r,s,l,c,u,f)},e.render=function(i,r,o){var s=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:qe(i),f=this._zTime<0!=i<0&&(this._initted||!c),h,d,g,p,m,_,x,y,M,S,T,A;if(this!==be&&u>l&&i>=0&&(u=l),u!==this._tTime||o||f){if(s!==this._time&&c&&(u+=this._time-s,i+=this._time-s),h=u,M=this._start,y=this._ts,_=!y,f&&(c||(s=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(h=qe(u%m),u===l?(p=this._repeat,h=c):(p=~~(u/m),p&&p===u/m&&(h=c,p--),h>c&&(h=c)),S=Ms(this._tTime,m),!s&&this._tTime&&S!==p&&this._tTime-S*m-this._dur<=0&&(S=p),T&&p&1&&(h=c-h,A=1),p!==S&&!this._lock){var v=T&&S&1,b=v===(T&&p&1);if(p<S&&(v=!v),s=v?0:u%c?c:u,this._lock=1,this.render(s||(A?0:qe(p*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&zn(this,"onRepeat"),this.vars.repeatRefresh&&!A&&(this.invalidate()._lock=1),s&&s!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,s=v?c:-1e-4,this.render(s,!0),this.vars.repeatRefresh&&!A&&this.invalidate()),this._lock=0,!this._ts&&!_)return this;Dd(this,A)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=ay(this,qe(s),qe(h)),x&&(u-=h-(h=x._start))),this._tTime=u,this._time=h,this._act=!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,s=0),!s&&h&&!r&&!p&&(zn(this,"onStart"),this._tTime!==u))return this;if(h>=s&&i>=0)for(d=this._first;d;){if(g=d._next,(d._act||h>=d._start)&&d._ts&&x!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,r,o),h!==this._time||!this._ts&&!_){x=0,g&&(u+=this._zTime=-ve);break}}d=g}else{d=this._last;for(var L=i<0?i:h;d;){if(g=d._prev,(d._act||L<=d._end)&&d._ts&&x!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(L-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(L-d._start)*d._ts,r,o||nn&&(d._initted||d._startAt)),h!==this._time||!this._ts&&!_){x=0,g&&(u+=this._zTime=L?-ve:ve);break}}d=g}}if(x&&!r&&(this.pause(),x.render(h>=s?0:-ve)._zTime=h>=s?1:-1,this._ts))return this._start=M,qa(this),this.render(i,r,o);this._onUpdate&&!r&&zn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&s)&&(M===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Yi(this,1),!r&&!(i<0&&!s)&&(u||s||!l)&&(zn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(Ei(r)||(r=Gn(this,r,i)),!(i instanceof yo)){if(rn(i))return i.forEach(function(s){return o.add(s,r)}),this;if($e(i))return this.addLabel(i,r);if(Ae(i))i=Ie.delayedCall(0,i);else return this}return this!==i?li(this,i,r):this},e.getChildren=function(i,r,o,s){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),s===void 0&&(s=-Xn);for(var l=[],c=this._first;c;)c._start>=s&&(c instanceof Ie?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return $e(i)?this.removeLabel(i):Ae(i)?this.killTweensOf(i):(Xa(this,i),i===this._recent&&(this._recent=this._last),_r(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qe(Rn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),a.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Gn(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var s=Ie.delayedCall(0,r||_o,o);return s.data="isPause",this._hasPause=1,li(this,s,Gn(this,i))},e.removePause=function(i){var r=this._first;for(i=Gn(this,i);r;)r._start===i&&r.data==="isPause"&&Yi(r),r=r._next},e.killTweensOf=function(i,r,o){for(var s=this.getTweensOf(i,o),l=s.length;l--;)Fi!==s[l]&&s[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],s=qn(i),l=this._first,c=Ei(r),u;l;)l instanceof Ie?ty(l._targets,s)&&(c?(!Fi||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(s,r)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,s=Gn(o,i),l=r,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,g=Ie.to(o,$n({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:s,overwrite:"auto",duration:r.duration||Math.abs((s-(c&&"time"in c?c.time:o._time))/o.timeScale())||ve,onStart:function(){if(o.pause(),!d){var m=r.duration||Math.abs((s-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&Ss(g,m,0,1).render(g._time,!0,!0),d=1}u&&u.apply(g,f||[])}},r));return h?g.render(0):g},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,$n({startAt:{time:Gn(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Xh(this,Gn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Xh(this,Gn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ve)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);for(var s=this._first,l=this.labels,c;s;)s._start>=o&&(s._start+=i,s._end+=i),s=s._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return _r(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return a.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),_r(this)},e.totalDuration=function(i){var r=0,o=this,s=o._last,l=Xn,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;s;)c=s._prev,s._dirty&&s.totalDuration(),u=s._start,u>l&&o._sort&&s._ts&&!o._lock?(o._lock=1,li(o,s,u-s._delay,1)._lock=0):l=u,u<0&&s._ts&&(r-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),s._end>r&&s._ts&&(r=s._end),s=c;Ss(o,o===be&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(be._ts&&(hd(be,Ia(i,be)),cd=Rn.frame),Rn.frame>=Gh){Gh+=kn.autoSleep||120;var r=be._first;if((!r||!r._ts)&&kn.autoSleep&&Rn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Rn.sleep()}}},t})(yo);$n(mn.prototype,{_lock:0,_hasPause:0,_forcing:0});var by=function(t,e,n,i,r,o,s){var l=new Sn(this._pt,t,e,0,1,Ud,null,r),c=0,u=0,f,h,d,g,p,m,_,x;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=vo(i)),o&&(x=[n,i],o(x,t,e),n=x[0],i=x[1]),h=n.match(zl)||[];f=zl.exec(i);)g=f[0],p=i.substring(c,f.index),d?d=(d+1)%5:p.substr(-5)==="rgba("&&(d=1),g!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:p||u===1?p:",",s:m,c:g.charAt(1)==="="?us(m,g)-m:parseFloat(g)-m,m:d&&d<4?Math.round:0},c=zl.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=s,(rd.test(i)||_)&&(l.e=0),this._pt=l,l},Kc=function(t,e,n,i,r,o,s,l,c,u){Ae(i)&&(i=i(r||0,t,o));var f=t[e],h=n!=="get"?n:Ae(f)?c?t[e.indexOf("set")||!Ae(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,d=Ae(f)?c?Cy:Nd:tu,g;if($e(i)&&(~i.indexOf("random(")&&(i=vo(i)),i.charAt(1)==="="&&(g=us(h,i)+(en(h)||0),(g||g===0)&&(i=g))),!u||h!==i||vc)return!isNaN(h*i)&&i!==""?(g=new Sn(this._pt,t,e,+h||0,i-(h||0),typeof f=="boolean"?Ly:kd,0,d),c&&(g.fp=c),s&&g.modifier(s,this,t),this._pt=g):(!f&&!(e in t)&&$c(e,i),by.call(this,t,e,h,i,d,l||kn.stringFilter,c))},wy=function(t,e,n,i,r){if(Ae(t)&&(t=no(t,r,e,n,i)),!di(t)||t.style&&t.nodeType||rn(t)||nd(t))return $e(t)?no(t,r,e,n,i):t;var o={},s;for(s in t)o[s]=no(t[s],r,e,n,i);return o},Od=function(t,e,n,i,r,o){var s,l,c,u;if(Ln[t]&&(s=new Ln[t]).init(r,s.rawVars?e[t]:wy(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Sn(n._pt,r,t,0,1,s.render,s,0,s.priority),n!==os))for(c=n._ptLookup[n._targets.indexOf(r)],u=s._props.length;u--;)c[s._props[u]]=l;return s},Fi,vc,Qc=function a(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,s=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,h=i.keyframes,d=i.autoRevert,g=t._dur,p=t._startAt,m=t._targets,_=t.parent,x=_&&_.data==="nested"?_.vars.targets:m,y=t._overwrite==="auto"&&!Hc,M=t.timeline,S,T,A,v,b,L,W,k,F,I,B,j,$;if(M&&(!h||!r)&&(r="none"),t._ease=vr(r,ys.ease),t._yEase=f?Ld(vr(f===!0?r:f,ys.ease)):0,f&&t._yoyo&&!t._repeat&&(f=t._yEase,t._yEase=t._ease,t._ease=f),t._from=!M&&!!i.runBackwards,!M||h&&!i.stagger){if(k=m[0]?gr(m[0]).harness:0,j=k&&i[k.prop],S=Ra(i,Jc),p&&(p._zTime<0&&p.progress(1),e<0&&u&&s&&!d?p.render(-1,!0):p.revert(u&&g?ma:Kx),p._lazy=0),o){if(Yi(t._startAt=Ie.set(m,$n({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!p&&yn(l),startAt:null,delay:0,onUpdate:c&&function(){return zn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(nn||!s&&!d)&&t._startAt.revert(ma),s&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&g&&!p){if(e&&(s=!1),A=$n({overwrite:!1,data:"isFromStart",lazy:s&&!p&&yn(l),immediateRender:s,stagger:0,parent:_},S),j&&(A[k.prop]=j),Yi(t._startAt=Ie.set(m,A)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(nn?t._startAt.revert(ma):t._startAt.render(-1,!0)),t._zTime=e,!s)a(t._startAt,ve,ve);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&yn(l)||l&&!g,T=0;T<m.length;T++){if(b=m[T],W=b._gsap||Zc(m)[T]._gsap,t._ptLookup[T]=I={},fc[W.id]&&Wi.length&&Da(),B=x===m?T:x.indexOf(b),k&&(F=new k).init(b,j||S,t,B,x)!==!1&&(t._pt=v=new Sn(t._pt,b,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(Y){I[Y]=v}),F.priority&&(L=1)),!k||j)for(A in S)Ln[A]&&(F=Od(A,S,t,B,b,x))?F.priority&&(L=1):I[A]=v=Kc.call(t,b,A,"get",S[A],B,x,0,i.stringFilter);t._op&&t._op[T]&&t.kill(b,t._op[T]),y&&t._pt&&(Fi=t,be.killTweensOf(b,I,t.globalTime(e)),$=!t.parent,Fi=0),t._pt&&l&&(fc[W.id]=1)}L&&Bd(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!$,h&&e<=0&&M.render(Xn,!0,!0)},Ty=function(t,e,n,i,r,o,s,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,f,h,d;if(!c)for(c=t._ptCache[e]=[],h=t._ptLookup,d=t._targets.length;d--;){if(u=h[d][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return vc=1,t.vars[e]="+=0",Qc(t,s),vc=0,l?go(e+" not eligible for reset"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=Ce(n)+en(f.e)),f.b&&(f.b=u.s+en(f.b))},Ey=function(t,e){var n=t[0]?gr(t[0]).harness:0,i=n&&n.aliases,r,o,s,l;if(!i)return e;r=Ar({},e);for(o in i)if(o in r)for(l=i[o].split(","),s=l.length;s--;)r[l[s]]=r[o];return r},Ay=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,s;if(rn(e))s=n[t]||(n[t]=[]),e.forEach(function(l,c){return s.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)s=n[o]||(n[o]=[]),o==="ease"||s.push({t:parseFloat(t),v:e[o],e:r})},no=function(t,e,n,i,r){return Ae(t)?t.call(e,n,i,r):$e(t)&&~t.indexOf("random(")?vo(t):t},zd=jc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Fd={};Mn(zd+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return Fd[a]=1});var Ie=(function(a){td(t,a);function t(n,i,r,o){var s;typeof i=="number"&&(r.duration=i,i=r,r=null),s=a.call(this,o?i:to(i))||this;var l=s.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,g=l.keyframes,p=l.defaults,m=l.scrollTrigger,_=l.yoyoEase,x=i.parent||be,y=(rn(n)||nd(n)?Ei(n[0]):"length"in i)?[n]:qn(n),M,S,T,A,v,b,L,W;if(s._targets=y.length?Zc(y):go("GSAP target "+n+" not found. https://gsap.com",!kn.nullTargetWarn)||[],s._ptLookup=[],s._overwrite=d,g||h||ta(c)||ta(u)){if(i=s.vars,M=s.timeline=new mn({data:"nested",defaults:p||{},targets:x&&x.data==="nested"?x.vars.targets:y}),M.kill(),M.parent=M._dp=yi(s),M._start=0,h||ta(c)||ta(u)){if(A=y.length,L=h&&yd(h),di(h))for(v in h)~zd.indexOf(v)&&(W||(W={}),W[v]=h[v]);for(S=0;S<A;S++)T=Ra(i,Fd),T.stagger=0,_&&(T.yoyoEase=_),W&&Ar(T,W),b=y[S],T.duration=+no(c,yi(s),S,b,y),T.delay=(+no(u,yi(s),S,b,y)||0)-s._delay,!h&&A===1&&T.delay&&(s._delay=u=T.delay,s._start+=u,T.delay=0),M.to(b,T,L?L(S,b,y):0),M._ease=ae.none;M.duration()?c=u=0:s.timeline=0}else if(g){to($n(M.vars.defaults,{ease:"none"})),M._ease=vr(g.ease||i.ease||"none");var k=0,F,I,B;if(rn(g))g.forEach(function(j){return M.to(y,j,">")}),M.duration();else{T={};for(v in g)v==="ease"||v==="easeEach"||Ay(v,g[v],T,g.easeEach);for(v in T)for(F=T[v].sort(function(j,$){return j.t-$.t}),k=0,S=0;S<F.length;S++)I=F[S],B={ease:I.e,duration:(I.t-(S?F[S-1].t:0))/100*c},B[v]=I.v,M.to(y,B,k),k+=B.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||s.duration(c=M.duration())}else s.timeline=0;return d===!0&&!Hc&&(Fi=yi(s),be.killTweensOf(y),Fi=0),li(x,yi(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),(f||!c&&!g&&s._start===qe(x._time)&&yn(f)&&ry(yi(s))&&x.data!=="nested")&&(s._tTime=-ve,s.render(Math.max(0,-u)||0)),m&&gd(yi(s),m),s}var e=t.prototype;return e.render=function(i,r,o){var s=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-ve&&!u?l:i<ve?0:i,h,d,g,p,m,_,x,y,M;if(!c)oy(this,i,r,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(h=f,y=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(p*100+i,r,o);if(h=qe(f%p),f===l?(g=this._repeat,h=c):(g=~~(f/p),g&&g===qe(f/p)&&(h=c,g--),h>c&&(h=c)),_=this._yoyo&&g&1,_&&(M=this._yEase,h=c-h),m=Ms(this._tTime,p),h===s&&!o&&this._initted&&g===m)return this._tTime=f,this;g!==m&&(y&&this._yEase&&Dd(y,_),this.vars.repeatRefresh&&!_&&!this._lock&&this._time!==p&&this._initted&&(this._lock=o=1,this.render(qe(p*g),!0).invalidate()._lock=0))}if(!this._initted){if(_d(this,u?i:h,o,r,f))return this._tTime=0,this;if(s!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=x=(M||this._ease)(h/c),this._from&&(this.ratio=x=1-x),h&&!s&&!r&&!g&&(zn(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(x,d.d),d=d._next;y&&y.render(i<0?i:y._dur*y._ease(h/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&dc(this,i,r,o),zn(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!r&&this.parent&&zn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&dc(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Yi(this,1),!r&&!(u&&!s)&&(f||s||_)&&(zn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),a.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,s,l){xo||Rn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Qc(this,c),u=this._ease(c/this._dur),Ty(this,i,r,o,s,u,c,l)?this.resetTo(i,r,o,s,1):(Ya(this,0),this.parent||pd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Xs(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Fi&&Fi.vars.overwrite!==!0)._first||Xs(this),this.parent&&o!==this.timeline.totalDuration()&&Ss(this,this._dur*this.timeline._tDur/o,0,1),this}var s=this._targets,l=i?qn(i):s,c=this._ptLookup,u=this._pt,f,h,d,g,p,m,_;if((!r||r==="all")&&ny(s,l))return r==="all"&&(this._pt=0),Xs(this);for(f=this._op=this._op||[],r!=="all"&&($e(r)&&(p={},Mn(r,function(x){return p[x]=1}),r=p),r=Ey(s,r)),_=s.length;_--;)if(~l.indexOf(s[_])){h=c[_],r==="all"?(f[_]=r,g=h,d={}):(d=f[_]=f[_]||{},g=r);for(p in g)m=h&&h[p],m&&((!("kill"in m.d)||m.d.kill(p)===!0)&&Xa(this,m,"_pt"),delete h[p]),d!=="all"&&(d[p]=1)}return this._initted&&!this._pt&&u&&Xs(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return eo(1,arguments)},t.delayedCall=function(i,r,o,s){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:s})},t.fromTo=function(i,r,o){return eo(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return be.killTweensOf(i,r,o)},t})(yo);$n(Ie.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Mn("staggerTo,staggerFrom,staggerFromTo",function(a){Ie[a]=function(){var t=new mn,e=mc.call(arguments,0);return e.splice(a==="staggerFromTo"?5:4,0,0),t[a].apply(t,e)}});var tu=function(t,e,n){return t[e]=n},Nd=function(t,e,n){return t[e](n)},Cy=function(t,e,n,i){return t[e](i.fp,n)},Py=function(t,e,n){return t.setAttribute(e,n)},eu=function(t,e){return Ae(t[e])?Nd:Xc(t[e])&&t.setAttribute?Py:tu},kd=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Ly=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Ud=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},nu=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Dy=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},Ry=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Xa(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Iy=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Bd=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},Sn=(function(){function a(e,n,i,r,o,s,l,c,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=s||kd,this.d=l||this,this.set=c||tu,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=a.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Iy,this.m=n,this.mt=r,this.tween=i},a})();Mn(jc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(a){return Jc[a]=1});Un.TweenMax=Un.TweenLite=Ie;Un.TimelineLite=Un.TimelineMax=mn;be=new mn({sortChildren:!1,defaults:ys,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});kn.stringFilter=Pd;var xr=[],_a={},Oy=[],Yh=0,zy=0,Bl=function(t){return(_a[t]||Oy).map(function(e){return e()})},xc=function(){var t=Date.now(),e=[];t-Yh>2&&(Bl("matchMediaInit"),xr.forEach(function(n){var i=n.queries,r=n.conditions,o,s,l,c;for(s in i)o=ri.matchMedia(i[s]).matches,o&&(l=1),o!==r[s]&&(r[s]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Bl("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Yh=t,Bl("matchMedia"))},Gd=(function(){function a(e,n){this.selector=n&&gc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=zy++,e&&this.add(e)}var t=a.prototype;return t.add=function(n,i,r){Ae(n)&&(r=i,i=n,n=Ae);var o=this,s=function(){var c=Me,u=o.selector,f;return c&&c!==o&&c.data.push(o),r&&(o.selector=gc(r)),Me=o,f=i.apply(o,arguments),Ae(f)&&o._r.push(f),Me=c,o.selector=u,o.isReverted=!1,f};return o.last=s,n===Ae?s(o,function(l){return o.add(null,l)}):n?o[n]=s:s},t.ignore=function(n){var i=Me;Me=null,n(this),Me=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof a?n.push.apply(n,i.getTweens()):i instanceof Ie&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var s=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return s.splice(s.indexOf(u),1)}));for(s.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof mn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ie)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(s){return s.kill&&s.kill()}),this.clear(),i)for(var o=xr.length;o--;)xr[o].id===this.id&&xr.splice(o,1)},t.revert=function(n){this.kill(n||{})},a})(),Fy=(function(){function a(e){this.contexts=[],this.scope=e,Me&&Me.data.push(this)}var t=a.prototype;return t.add=function(n,i,r){di(n)||(n={matches:n});var o=new Gd(0,r||this.scope),s=o.conditions={},l,c,u;Me&&!o.selector&&(o.selector=Me.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=ri.matchMedia(n[c]),l&&(xr.indexOf(o)<0&&xr.push(o),(s[c]=l.matches)&&(u=1),l.addListener?l.addListener(xc):l.addEventListener("change",xc)));return u&&i(o,function(f){return o.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},a})(),Oa={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Ed(i)})},timeline:function(t){return new mn(t)},getTweensOf:function(t,e){return be.getTweensOf(t,e)},getProperty:function(t,e,n,i){$e(t)&&(t=qn(t)[0]);var r=gr(t||{}).get,o=n?dd:fd;return n==="native"&&(n=""),t&&(e?o((Ln[e]&&Ln[e].get||r)(t,e,n,i)):function(s,l,c){return o((Ln[s]&&Ln[s].get||r)(t,s,l,c))})},quickSetter:function(t,e,n){if(t=qn(t),t.length>1){var i=t.map(function(u){return wn.quickSetter(u,e,n)}),r=i.length;return function(u){for(var f=r;f--;)i[f](u)}}t=t[0]||{};var o=Ln[e],s=gr(t),l=s.harness&&(s.harness.aliases||{})[e]||e,c=o?function(u){var f=new o;os._pt=0,f.init(t,n?u+n:u,os,0,[t]),f.render(1,f),os._pt&&nu(1,os)}:s.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,s,1)}},quickTo:function(t,e,n){var i,r=wn.to(t,Ar((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return r.resetTo(e,l,c,u)};return o.tween=r,o},isTweening:function(t){return be.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=vr(t.ease,ys.ease)),Vh(ys,t||{})},config:function(t){return Vh(kn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(s){return s&&!Ln[s]&&!Un[s]&&go(e+" effect requires "+s+" plugin.")}),Fl[e]=function(s,l,c){return n(qn(s),$n(l||{},r),c)},o&&(mn.prototype[e]=function(s,l,c){return this.add(Fl[e](s,di(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ae[t]=vr(e)},parseEase:function(t,e){return arguments.length?vr(t,e):ae},getById:function(t){return be.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new mn(t),i,r;for(n.smoothChildTiming=yn(t.smoothChildTiming),be.remove(n),n._dp=0,n._time=n._tTime=be._time,i=be._first;i;)r=i._next,(e||!(!i._dur&&i instanceof Ie&&i.vars.onComplete===i._targets[0]))&&li(n,i,i._start-i._delay),i=r;return li(be,n,0),n},context:function(t,e){return t?new Gd(t,e):Me},matchMedia:function(t){return new Fy(t)},matchMediaRefresh:function(){return xr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||xc()},addEventListener:function(t,e){var n=_a[t]||(_a[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=_a[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:py,wrapYoyo:my,distribute:yd,random:Sd,snap:Md,normalize:dy,getUnit:en,clamp:cy,splitColor:Ad,toArray:qn,selector:gc,mapRange:wd,pipe:hy,unitize:fy,interpolate:gy,shuffle:xd},install:ad,effects:Fl,ticker:Rn,updateRoot:mn.updateRoot,plugins:Ln,globalTimeline:be,core:{PropTween:Sn,globals:ld,Tween:Ie,Timeline:mn,Animation:yo,getCache:gr,_removeLinkedListItem:Xa,reverting:function(){return nn},context:function(t){return t&&Me&&(Me.data.push(t),t._ctx=Me),Me},suppressOverwrites:function(t){return Hc=t}}};Mn("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return Oa[a]=Ie[a]});Rn.add(mn.updateRoot);os=Oa.to({},{duration:0});var Ny=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},ky=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=Ny(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},Gl=function(t,e){return{name:t,rawVars:1,init:function(i,r,o){o._onInit=function(s){var l,c;if($e(r)&&(l={},Mn(r,function(u){return l[u]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}ky(s,r)}}}},wn=Oa.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,s,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",s=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),s.op=o,s.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)nn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Gl("roundProps",_c),Gl("modifiers"),Gl("snap",Md))||Oa;Ie.version=mn.version=wn.version="3.12.5";od=1;qc()&&bs();ae.Power0;ae.Power1;ae.Power2;ae.Power3;ae.Power4;ae.Linear;ae.Quad;ae.Cubic;ae.Quart;ae.Quint;ae.Strong;ae.Elastic;ae.Back;ae.SteppedEase;ae.Bounce;ae.Sine;ae.Expo;ae.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var $h,Ni,hs,iu,fr,Jh,ru,Uy=function(){return typeof window<"u"},Ai={},sr=180/Math.PI,fs=Math.PI/180,Zr=Math.atan2,jh=1e8,su=/([A-Z])/g,By=/(left|right|width|margin|padding|x)/i,Gy=/[\s,\(]\S/,ci={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},yc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Vy=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Wy=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Hy=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Vd=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Wd=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Xy=function(t,e,n){return t.style[e]=n},qy=function(t,e,n){return t.style.setProperty(e,n)},Yy=function(t,e,n){return t._gsap[e]=n},$y=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Jy=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},jy=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},we="transform",bn=we+"Origin",Zy=function a(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in Ai&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ci[t]||t,~t.indexOf(",")?t.split(",").forEach(function(s){return n.tfm[s]=Mi(i,s)}):this.tfm[t]=o.x?o[t]:Mi(i,t),t===bn&&(this.tfm.zOrigin=o.zOrigin);else return ci.transform.split(",").forEach(function(s){return a.call(n,s,e)});if(this.props.indexOf(we)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(bn,e,"")),t=we}(r||e)&&this.props.push(t,e,r[t])},Hd=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Ky=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(su,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=ru(),(!r||!r.isStart)&&!n[we]&&(Hd(n),i.zOrigin&&n[bn]&&(n[bn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Xd=function(t,e){var n={target:t,props:[],revert:Ky,save:Zy};return t._gsap||wn.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},qd,Mc=function(t,e){var n=Ni.createElementNS?Ni.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Ni.createElement(t);return n&&n.style?n:Ni.createElement(t)},hi=function a(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(su,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&a(t,ws(e)||e,1)||""},Zh="O,Moz,ms,Ms,Webkit".split(","),ws=function(t,e,n){var i=e||fr,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Zh[o]+t in r););return o<0?null:(o===3?"ms":o>=0?Zh[o]:"")+t},Sc=function(){Uy()&&window.document&&($h=window,Ni=$h.document,hs=Ni.documentElement,fr=Mc("div")||{style:{}},Mc("div"),we=ws(we),bn=we+"Origin",fr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",qd=!!ws("perspective"),ru=wn.core.reverting,iu=1)},Vl=function a(t){var e=Mc("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,r=this.style.cssText,o;if(hs.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=a}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),hs.removeChild(e),this.style.cssText=r,o},Kh=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Yd=function(t){var e;try{e=t.getBBox()}catch{e=Vl.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===Vl||(e=Vl.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Kh(t,["x","cx","x1"])||0,y:+Kh(t,["y","cy","y1"])||0,width:0,height:0}:e},$d=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Yd(t))},Cr=function(t,e){if(e){var n=t.style,i;e in Ai&&e!==bn&&(e=we),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(su,"-$1").toLowerCase())):n.removeAttribute(e)}},ki=function(t,e,n,i,r,o){var s=new Sn(t._pt,e,n,0,1,o?Wd:Vd);return t._pt=s,s.b=i,s.e=r,t._props.push(n),s},Qh={deg:1,rad:1,turn:1},Qy={grid:1,flex:1},$i=function a(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",s=fr.style,l=By.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=i==="px",d=i==="%",g,p,m,_;if(i===o||!r||Qh[i]||Qh[o])return r;if(o!=="px"&&!h&&(r=a(t,e,n,"px")),_=t.getCTM&&$d(t),(d||o==="%")&&(Ai[e]||~e.indexOf("adius")))return g=_?t.getBBox()[l?"width":"height"]:t[u],Ce(d?r/g*f:r/100*g);if(s[l?"width":"height"]=f+(h?o:i),p=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(p=(t.ownerSVGElement||{}).parentNode),(!p||p===Ni||!p.appendChild)&&(p=Ni.body),m=p._gsap,m&&d&&m.width&&l&&m.time===Rn.time&&!m.uncache)return Ce(r/m.width*f);if(d&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=f+i,g=t[u],x?t.style[e]=x:Cr(t,e)}else(d||o==="%")&&!Qy[hi(p,"display")]&&(s.position=hi(t,"position")),p===t&&(s.position="static"),p.appendChild(fr),g=fr[u],p.removeChild(fr),s.position="absolute";return l&&d&&(m=gr(p),m.time=Rn.time,m.width=p[u]),Ce(h?g*r/f:g&&r?f/g*r:0)},Mi=function(t,e,n,i){var r;return iu||Sc(),e in ci&&e!=="transform"&&(e=ci[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ai[e]&&e!=="transform"?(r=So(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Fa(hi(t,bn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=za[e]&&za[e](t,e,n)||hi(t,e)||ud(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?$i(t,e,r,n)+n:r},tM=function(t,e,n,i){if(!n||n==="none"){var r=ws(e,t,1),o=r&&hi(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=hi(t,"borderTopColor"))}var s=new Sn(this._pt,t.style,e,0,1,Ud),l=0,c=0,u,f,h,d,g,p,m,_,x,y,M,S;if(s.b=n,s.e=i,n+="",i+="",i==="auto"&&(p=t.style[e],t.style[e]=i,i=hi(t,e)||i,p?t.style[e]=p:Cr(t,e)),u=[n,i],Pd(u),n=u[0],i=u[1],h=n.match(ss)||[],S=i.match(ss)||[],S.length){for(;f=ss.exec(i);)m=f[0],x=i.substring(l,f.index),g?g=(g+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(g=1),m!==(p=h[c++]||"")&&(d=parseFloat(p)||0,M=p.substr((d+"").length),m.charAt(1)==="="&&(m=us(d,m)+M),_=parseFloat(m),y=m.substr((_+"").length),l=ss.lastIndex-y.length,y||(y=y||kn.units[e]||M,l===i.length&&(i+=y,s.e+=y)),M!==y&&(d=$i(t,e,p,y)||0),s._pt={_next:s._pt,p:x||c===1?x:",",s:d,c:_-d,m:g&&g<4||e==="zIndex"?Math.round:0});s.c=l<i.length?i.substring(l,i.length):""}else s.r=e==="display"&&i==="none"?Wd:Vd;return rd.test(i)&&(s.e=0),this._pt=s,s},tf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},eM=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=tf[n]||n,e[1]=tf[i]||i,e.join(" ")},nM=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,s,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)s=r[c],Ai[s]&&(l=1,s=s==="transformOrigin"?bn:we),Cr(n,s);l&&(Cr(n,we),o&&(o.svg&&n.removeAttribute("transform"),So(n,1),o.uncache=1,Hd(i)))}},za={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new Sn(t._pt,e,n,0,0,nM);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},Mo=[1,0,0,1,0,0],Jd={},jd=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},ef=function(t){var e=hi(t,we);return jd(e)?Mo:e.substr(7).match(id).map(Ce)},ou=function(t,e){var n=t._gsap||gr(t),i=t.style,r=ef(t),o,s,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Mo:r):(r===Mo&&!t.offsetParent&&t!==hs&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,s=t.nextElementSibling,hs.appendChild(t)),r=ef(t),l?i.display=l:Cr(t,"display"),c&&(s?o.insertBefore(t,s):o?o.appendChild(t):hs.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},bc=function(t,e,n,i,r,o){var s=t._gsap,l=r||ou(t,!0),c=s.xOrigin||0,u=s.yOrigin||0,f=s.xOffset||0,h=s.yOffset||0,d=l[0],g=l[1],p=l[2],m=l[3],_=l[4],x=l[5],y=e.split(" "),M=parseFloat(y[0])||0,S=parseFloat(y[1])||0,T,A,v,b;n?l!==Mo&&(A=d*m-g*p)&&(v=M*(m/A)+S*(-p/A)+(p*x-m*_)/A,b=M*(-g/A)+S*(d/A)-(d*x-g*_)/A,M=v,S=b):(T=Yd(t),M=T.x+(~y[0].indexOf("%")?M/100*T.width:M),S=T.y+(~(y[1]||y[0]).indexOf("%")?S/100*T.height:S)),i||i!==!1&&s.smooth?(_=M-c,x=S-u,s.xOffset=f+(_*d+x*p)-_,s.yOffset=h+(_*g+x*m)-x):s.xOffset=s.yOffset=0,s.xOrigin=M,s.yOrigin=S,s.smooth=!!i,s.origin=e,s.originIsAbsolute=!!n,t.style[bn]="0px 0px",o&&(ki(o,s,"xOrigin",c,M),ki(o,s,"yOrigin",u,S),ki(o,s,"xOffset",f,s.xOffset),ki(o,s,"yOffset",h,s.yOffset)),t.setAttribute("data-svg-origin",M+" "+S)},So=function(t,e){var n=t._gsap||new Id(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",s="deg",l=getComputedStyle(t),c=hi(t,bn)||"0",u,f,h,d,g,p,m,_,x,y,M,S,T,A,v,b,L,W,k,F,I,B,j,$,Y,nt,C,ct,H,et,st,at;return u=f=h=p=m=_=x=y=M=0,d=g=1,n.svg=!!(t.getCTM&&$d(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[we]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[we]!=="none"?l[we]:"")),i.scale=i.rotate=i.translate="none"),A=ou(t,n.svg),n.svg&&(n.uncache?(Y=t.getBBox(),c=n.xOrigin-Y.x+"px "+(n.yOrigin-Y.y)+"px",$=""):$=!e&&t.getAttribute("data-svg-origin"),bc(t,$||c,!!$||n.originIsAbsolute,n.smooth!==!1,A)),S=n.xOrigin||0,T=n.yOrigin||0,A!==Mo&&(W=A[0],k=A[1],F=A[2],I=A[3],u=B=A[4],f=j=A[5],A.length===6?(d=Math.sqrt(W*W+k*k),g=Math.sqrt(I*I+F*F),p=W||k?Zr(k,W)*sr:0,x=F||I?Zr(F,I)*sr+p:0,x&&(g*=Math.abs(Math.cos(x*fs))),n.svg&&(u-=S-(S*W+T*F),f-=T-(S*k+T*I))):(at=A[6],et=A[7],C=A[8],ct=A[9],H=A[10],st=A[11],u=A[12],f=A[13],h=A[14],v=Zr(at,H),m=v*sr,v&&(b=Math.cos(-v),L=Math.sin(-v),$=B*b+C*L,Y=j*b+ct*L,nt=at*b+H*L,C=B*-L+C*b,ct=j*-L+ct*b,H=at*-L+H*b,st=et*-L+st*b,B=$,j=Y,at=nt),v=Zr(-F,H),_=v*sr,v&&(b=Math.cos(-v),L=Math.sin(-v),$=W*b-C*L,Y=k*b-ct*L,nt=F*b-H*L,st=I*L+st*b,W=$,k=Y,F=nt),v=Zr(k,W),p=v*sr,v&&(b=Math.cos(v),L=Math.sin(v),$=W*b+k*L,Y=B*b+j*L,k=k*b-W*L,j=j*b-B*L,W=$,B=Y),m&&Math.abs(m)+Math.abs(p)>359.9&&(m=p=0,_=180-_),d=Ce(Math.sqrt(W*W+k*k+F*F)),g=Ce(Math.sqrt(j*j+at*at)),v=Zr(B,j),x=Math.abs(v)>2e-4?v*sr:0,M=st?1/(st<0?-st:st):0),n.svg&&($=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!jd(hi(t,we)),$&&t.setAttribute("transform",$))),Math.abs(x)>90&&Math.abs(x)<270&&(r?(d*=-1,x+=p<=0?180:-180,p+=p<=0?180:-180):(g*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Ce(d),n.scaleY=Ce(g),n.rotation=Ce(p)+s,n.rotationX=Ce(m)+s,n.rotationY=Ce(_)+s,n.skewX=x+s,n.skewY=y+s,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[bn]=Fa(c)),n.xOffset=n.yOffset=0,n.force3D=kn.force3D,n.renderTransform=n.svg?rM:qd?Zd:iM,n.uncache=0,n},Fa=function(t){return(t=t.split(" "))[0]+" "+t[1]},Wl=function(t,e,n){var i=en(e);return Ce(parseFloat(e)+parseFloat($i(t,"x",n+"px",i)))+i},iM=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Zd(t,e)},er="0deg",Bs="0px",nr=") ",Zd=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,s=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,h=n.skewX,d=n.skewY,g=n.scaleX,p=n.scaleY,m=n.transformPerspective,_=n.force3D,x=n.target,y=n.zOrigin,M="",S=_==="auto"&&t&&t!==1||_===!0;if(y&&(f!==er||u!==er)){var T=parseFloat(u)*fs,A=Math.sin(T),v=Math.cos(T),b;T=parseFloat(f)*fs,b=Math.cos(T),o=Wl(x,o,A*b*-y),s=Wl(x,s,-Math.sin(T)*-y),l=Wl(x,l,v*b*-y+y)}m!==Bs&&(M+="perspective("+m+nr),(i||r)&&(M+="translate("+i+"%, "+r+"%) "),(S||o!==Bs||s!==Bs||l!==Bs)&&(M+=l!==Bs||S?"translate3d("+o+", "+s+", "+l+") ":"translate("+o+", "+s+nr),c!==er&&(M+="rotate("+c+nr),u!==er&&(M+="rotateY("+u+nr),f!==er&&(M+="rotateX("+f+nr),(h!==er||d!==er)&&(M+="skew("+h+", "+d+nr),(g!==1||p!==1)&&(M+="scale("+g+", "+p+nr),x.style[we]=M||"translate(0, 0)"},rM=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,s=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,h=n.scaleY,d=n.target,g=n.xOrigin,p=n.yOrigin,m=n.xOffset,_=n.yOffset,x=n.forceCSS,y=parseFloat(o),M=parseFloat(s),S,T,A,v,b;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=fs,c*=fs,S=Math.cos(l)*f,T=Math.sin(l)*f,A=Math.sin(l-c)*-h,v=Math.cos(l-c)*h,c&&(u*=fs,b=Math.tan(c-u),b=Math.sqrt(1+b*b),A*=b,v*=b,u&&(b=Math.tan(u),b=Math.sqrt(1+b*b),S*=b,T*=b)),S=Ce(S),T=Ce(T),A=Ce(A),v=Ce(v)):(S=f,v=h,T=A=0),(y&&!~(o+"").indexOf("px")||M&&!~(s+"").indexOf("px"))&&(y=$i(d,"x",o,"px"),M=$i(d,"y",s,"px")),(g||p||m||_)&&(y=Ce(y+g-(g*S+p*A)+m),M=Ce(M+p-(g*T+p*v)+_)),(i||r)&&(b=d.getBBox(),y=Ce(y+i/100*b.width),M=Ce(M+r/100*b.height)),b="matrix("+S+","+T+","+A+","+v+","+y+","+M+")",d.setAttribute("transform",b),x&&(d.style[we]=b)},sM=function(t,e,n,i,r){var o=360,s=$e(r),l=parseFloat(r)*(s&&~r.indexOf("rad")?sr:1),c=l-i,u=i+c+"deg",f,h;return s&&(f=r.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*jh)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*jh)%o-~~(c/o)*o)),t._pt=h=new Sn(t._pt,e,n,i,c,Vy),h.e=u,h.u="deg",t._props.push(n),h},nf=function(t,e){for(var n in e)t[n]=e[n];return t},oM=function(t,e,n){var i=nf({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,s,l,c,u,f,h,d,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[we]=e,s=So(n,1),Cr(n,we),n.setAttribute("transform",c)):(c=getComputedStyle(n)[we],o[we]=e,s=So(n,1),o[we]=c);for(l in Ai)c=i[l],u=s[l],c!==u&&r.indexOf(l)<0&&(d=en(c),g=en(u),f=d!==g?$i(n,l,c,g):parseFloat(c),h=parseFloat(u),t._pt=new Sn(t._pt,s,l,f,h-f,yc),t._pt.u=g||0,t._props.push(l));nf(s,i)};Mn("padding,margin,Width,Radius",function(a,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(s){return t<2?a+s:"border"+s+a});za[t>1?"border"+a:a]=function(s,l,c,u,f){var h,d;if(arguments.length<4)return h=o.map(function(g){return Mi(s,g,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},o.forEach(function(g,p){return d[g]=h[p]=h[p]||h[(p-1)/2|0]}),s.init(l,d,f)}});var Kd={name:"css",register:Sc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,s=t.style,l=n.vars.startAt,c,u,f,h,d,g,p,m,_,x,y,M,S,T,A,v;iu||Sc(),this.styles=this.styles||Xd(t),v=this.styles.props,this.tween=n;for(p in e)if(p!=="autoRound"&&(u=e[p],!(Ln[p]&&Od(p,e,n,i,t,r)))){if(d=typeof u,g=za[p],d==="function"&&(u=u.call(n,i,t,r),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=vo(u)),g)g(this,t,p,u,n)&&(A=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(p)+"").trim(),u+="",Hi.lastIndex=0,Hi.test(c)||(m=en(c),_=en(u)),_?m!==_&&(c=$i(t,p,c,_)+_):m&&(u+=m),this.add(s,"setProperty",c,u,i,r,0,0,p),o.push(p),v.push(p,0,s[p]);else if(d!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(n,i,t,r):l[p],$e(c)&&~c.indexOf("random(")&&(c=vo(c)),en(c+"")||c==="auto"||(c+=kn.units[p]||en(Mi(t,p))||""),(c+"").charAt(1)==="="&&(c=Mi(t,p))):c=Mi(t,p),h=parseFloat(c),x=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),f=parseFloat(u),p in ci&&(p==="autoAlpha"&&(h===1&&Mi(t,"visibility")==="hidden"&&f&&(h=0),v.push("visibility",0,s.visibility),ki(this,s,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),p!=="scale"&&p!=="transform"&&(p=ci[p],~p.indexOf(",")&&(p=p.split(",")[0]))),y=p in Ai,y){if(this.styles.save(p),M||(S=t._gsap,S.renderTransform&&!e.parseTransform||So(t,e.parseTransform),T=e.smoothOrigin!==!1&&S.smooth,M=this._pt=new Sn(this._pt,s,we,0,1,S.renderTransform,S,0,-1),M.dep=1),p==="scale")this._pt=new Sn(this._pt,S,"scaleY",S.scaleY,(x?us(S.scaleY,x+f):f)-S.scaleY||0,yc),this._pt.u=0,o.push("scaleY",p),p+="X";else if(p==="transformOrigin"){v.push(bn,0,s[bn]),u=eM(u),S.svg?bc(t,u,0,T,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==S.zOrigin&&ki(this,S,"zOrigin",S.zOrigin,_),ki(this,s,p,Fa(c),Fa(u)));continue}else if(p==="svgOrigin"){bc(t,u,1,T,0,this);continue}else if(p in Jd){sM(this,S,p,h,x?us(h,x+u):u);continue}else if(p==="smoothOrigin"){ki(this,S,"smooth",S.smooth,u);continue}else if(p==="force3D"){S[p]=u;continue}else if(p==="transform"){oM(this,u,t);continue}}else p in s||(p=ws(p)||p);if(y||(f||f===0)&&(h||h===0)&&!Gy.test(u)&&p in s)m=(c+"").substr((h+"").length),f||(f=0),_=en(u)||(p in kn.units?kn.units[p]:m),m!==_&&(h=$i(t,p,c,_)),this._pt=new Sn(this._pt,y?S:s,p,h,(x?us(h,x+f):f)-h,!y&&(_==="px"||p==="zIndex")&&e.autoRound!==!1?Hy:yc),this._pt.u=_||0,m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=Wy);else if(p in s)tM.call(this,t,p,c,x?x+u:u);else if(p in t)this.add(t,p,c||t[p],x?x+u:u,i,r);else if(p!=="parseTransform"){$c(p,u);continue}y||(p in s?v.push(p,0,s[p]):v.push(p,1,c||t[p])),o.push(p)}}A&&Bd(this)},render:function(t,e){if(e.tween._time||!ru())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Mi,aliases:ci,getSetter:function(t,e,n){var i=ci[e];return i&&i.indexOf(",")<0&&(e=i),e in Ai&&e!==bn&&(t._gsap.x||Mi(t,"x"))?n&&Jh===n?e==="scale"?$y:Yy:(Jh=n||{})&&(e==="scale"?Jy:jy):t.style&&!Xc(t.style[e])?Xy:~e.indexOf("-")?qy:eu(t,e)},core:{_removeProperty:Cr,_getMatrix:ou}};wn.utils.checkPrefix=ws;wn.core.getStyleSaver=Xd;(function(a,t,e,n){var i=Mn(a+","+t+","+e,function(r){Ai[r]=1});Mn(t,function(r){kn.units[r]="deg",Jd[r]=1}),ci[i[13]]=a+","+t,Mn(n,function(r){var o=r.split(":");ci[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Mn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){kn.units[a]="px"});wn.registerPlugin(Kd);var Qd=wn.registerPlugin(Kd)||wn;Qd.core.Tween;function aM(a,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(a,n.key,n)}}function lM(a,t,e){return t&&aM(a.prototype,t),a}/*!
 * Observer 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Je,va,In,Ui,Bi,ds,tp,or,io,ep,bi,Kn,np,ip=function(){return Je||typeof window<"u"&&(Je=window.gsap)&&Je.registerPlugin&&Je},rp=1,as=[],Qt=[],fi=[],ro=Date.now,wc=function(t,e){return e},cM=function(){var t=io.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,Qt),i.push.apply(i,fi),Qt=n,fi=i,wc=function(o,s){return e[o](s)}},Xi=function(t,e){return~fi.indexOf(t)&&fi[fi.indexOf(t)+1][e]},so=function(t){return!!~ep.indexOf(t)},cn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},ln=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},ea="scrollLeft",na="scrollTop",Tc=function(){return bi&&bi.isPressed||Qt.cache++},Na=function(t,e){var n=function i(r){if(r||r===0){rp&&(In.history.scrollRestoration="manual");var o=bi&&bi.isPressed;r=i.v=Math.round(r)||(bi&&bi.iOS?1:0),t(r),i.cacheID=Qt.cache,o&&wc("ss",r)}else(e||Qt.cache!==i.cacheID||wc("ref"))&&(i.cacheID=Qt.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},gn={s:ea,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Na(function(a){return arguments.length?In.scrollTo(a,Ue.sc()):In.pageXOffset||Ui[ea]||Bi[ea]||ds[ea]||0})},Ue={s:na,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:gn,sc:Na(function(a){return arguments.length?In.scrollTo(gn.sc(),a):In.pageYOffset||Ui[na]||Bi[na]||ds[na]||0})},vn=function(t,e){return(e&&e._ctx&&e._ctx.selector||Je.utils.toArray)(t)[0]||(typeof t=="string"&&Je.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Ji=function(t,e){var n=e.s,i=e.sc;so(t)&&(t=Ui.scrollingElement||Bi);var r=Qt.indexOf(t),o=i===Ue.sc?1:2;!~r&&(r=Qt.push(t)-1),Qt[r+o]||cn(t,"scroll",Tc);var s=Qt[r+o],l=s||(Qt[r+o]=Na(Xi(t,n),!0)||(so(t)?i:Na(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,s||(l.smooth=Je.getProperty(t,"scrollBehavior")==="smooth"),l},Ec=function(t,e,n){var i=t,r=t,o=ro(),s=o,l=e||50,c=Math.max(500,l*3),u=function(g,p){var m=ro();p||m-o>l?(r=i,i=g,s=o,o=m):n?i+=g:i=r+(g-r)/(m-s)*(o-s)},f=function(){r=i=n?0:i,s=o=0},h=function(g){var p=s,m=r,_=ro();return(g||g===0)&&g!==i&&u(g),o===s||_-s>c?0:(i+(n?m:-m))/((n?_:o)-p)*1e3};return{update:u,reset:f,getVelocity:h}},Gs=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},rf=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},sp=function(){io=Je.core.globals().ScrollTrigger,io&&io.core&&cM()},op=function(t){return Je=t||ip(),!va&&Je&&typeof document<"u"&&document.body&&(In=window,Ui=document,Bi=Ui.documentElement,ds=Ui.body,ep=[In,Ui,Bi,ds],Je.utils.clamp,np=Je.core.context||function(){},or="onpointerenter"in ds?"pointer":"mouse",tp=Pe.isTouch=In.matchMedia&&In.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in In||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Kn=Pe.eventTypes=("ontouchstart"in Bi?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Bi?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return rp=0},500),sp(),va=1),va};gn.op=Ue;Qt.cache=0;var Pe=(function(){function a(e){this.init(e)}var t=a.prototype;return t.init=function(n){va||op(Je)||console.warn("Please gsap.registerPlugin(Observer)"),io||sp();var i=n.tolerance,r=n.dragMinimum,o=n.type,s=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,h=n.onStopDelay,d=n.ignore,g=n.wheelSpeed,p=n.event,m=n.onDragStart,_=n.onDragEnd,x=n.onDrag,y=n.onPress,M=n.onRelease,S=n.onRight,T=n.onLeft,A=n.onUp,v=n.onDown,b=n.onChangeX,L=n.onChangeY,W=n.onChange,k=n.onToggleX,F=n.onToggleY,I=n.onHover,B=n.onHoverEnd,j=n.onMove,$=n.ignoreCheck,Y=n.isNormalizer,nt=n.onGestureStart,C=n.onGestureEnd,ct=n.onWheel,H=n.onEnable,et=n.onDisable,st=n.onClick,at=n.scrollSpeed,q=n.capture,Tt=n.allowClicks,St=n.lockAxis,_t=n.onLockAxis;this.target=s=vn(s)||Bi,this.vars=n,d&&(d=Je.utils.toArray(d)),i=i||1e-9,r=r||0,g=g||1,at=at||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(In.getComputedStyle(ds).lineHeight)||22);var yt,Vt,kt,dt,$t,ce,se,J=this,Zt=0,Ht=0,Ee=n.passive||!u,te=Ji(s,gn),P=Ji(s,Ue),E=te(),K=P(),it=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Kn[0]==="pointerdown",ut=so(s),lt=s.ownerDocument||Ui,Ft=[0,0,0],pt=[0,0,0],tt=0,Et=function(){return tt=ro()},Mt=function(V,Q){return(J.event=V)&&d&&~d.indexOf(V.target)||Q&&it&&V.pointerType!=="touch"||$&&$(V,Q)},Pt=function(){J._vx.reset(),J._vy.reset(),Vt.pause(),f&&f(J)},Dt=function(){var V=J.deltaX=rf(Ft),Q=J.deltaY=rf(pt),X=Math.abs(V)>=i,ot=Math.abs(Q)>=i;W&&(X||ot)&&W(J,V,Q,Ft,pt),X&&(S&&J.deltaX>0&&S(J),T&&J.deltaX<0&&T(J),b&&b(J),k&&J.deltaX<0!=Zt<0&&k(J),Zt=J.deltaX,Ft[0]=Ft[1]=Ft[2]=0),ot&&(v&&J.deltaY>0&&v(J),A&&J.deltaY<0&&A(J),L&&L(J),F&&J.deltaY<0!=Ht<0&&F(J),Ht=J.deltaY,pt[0]=pt[1]=pt[2]=0),(dt||kt)&&(j&&j(J),kt&&(x(J),kt=!1),dt=!1),ce&&!(ce=!1)&&_t&&_t(J),$t&&(ct(J),$t=!1),yt=0},Lt=function(V,Q,X){Ft[X]+=V,pt[X]+=Q,J._vx.update(V),J._vy.update(Q),c?yt||(yt=requestAnimationFrame(Dt)):Dt()},Xt=function(V,Q){St&&!se&&(J.axis=se=Math.abs(V)>Math.abs(Q)?"x":"y",ce=!0),se!=="y"&&(Ft[2]+=V,J._vx.update(V,!0)),se!=="x"&&(pt[2]+=Q,J._vy.update(Q,!0)),c?yt||(yt=requestAnimationFrame(Dt)):Dt()},Kt=function(V){if(!Mt(V,1)){V=Gs(V,u);var Q=V.clientX,X=V.clientY,ot=Q-J.x,gt=X-J.y,wt=J.isDragging;J.x=Q,J.y=X,(wt||Math.abs(J.startX-Q)>=r||Math.abs(J.startY-X)>=r)&&(x&&(kt=!0),wt||(J.isDragging=!0),Xt(ot,gt),wt||m&&m(J))}},ue=J.onPress=function(O){Mt(O,1)||O&&O.button||(J.axis=se=null,Vt.pause(),J.isPressed=!0,O=Gs(O),Zt=Ht=0,J.startX=J.x=O.clientX,J.startY=J.y=O.clientY,J._vx.reset(),J._vy.reset(),cn(Y?s:lt,Kn[1],Kt,Ee,!0),J.deltaX=J.deltaY=0,y&&y(J))},D=J.onRelease=function(O){if(!Mt(O,1)){ln(Y?s:lt,Kn[1],Kt,!0);var V=!isNaN(J.y-J.startY),Q=J.isDragging,X=Q&&(Math.abs(J.x-J.startX)>3||Math.abs(J.y-J.startY)>3),ot=Gs(O);!X&&V&&(J._vx.reset(),J._vy.reset(),u&&Tt&&Je.delayedCall(.08,function(){if(ro()-tt>300&&!O.defaultPrevented){if(O.target.click)O.target.click();else if(lt.createEvent){var gt=lt.createEvent("MouseEvents");gt.initMouseEvent("click",!0,!0,In,1,ot.screenX,ot.screenY,ot.clientX,ot.clientY,!1,!1,!1,!1,0,null),O.target.dispatchEvent(gt)}}})),J.isDragging=J.isGesturing=J.isPressed=!1,f&&Q&&!Y&&Vt.restart(!0),_&&Q&&_(J),M&&M(J,X)}},Z=function(V){return V.touches&&V.touches.length>1&&(J.isGesturing=!0)&&nt(V,J.isDragging)},rt=function(){return(J.isGesturing=!1)||C(J)},mt=function(V){if(!Mt(V)){var Q=te(),X=P();Lt((Q-E)*at,(X-K)*at,1),E=Q,K=X,f&&Vt.restart(!0)}},vt=function(V){if(!Mt(V)){V=Gs(V,u),ct&&($t=!0);var Q=(V.deltaMode===1?l:V.deltaMode===2?In.innerHeight:1)*g;Lt(V.deltaX*Q,V.deltaY*Q,0),f&&!Y&&Vt.restart(!0)}},Yt=function(V){if(!Mt(V)){var Q=V.clientX,X=V.clientY,ot=Q-J.x,gt=X-J.y;J.x=Q,J.y=X,dt=!0,f&&Vt.restart(!0),(ot||gt)&&Xt(ot,gt)}},fe=function(V){J.event=V,I(J)},de=function(V){J.event=V,B(J)},je=function(V){return Mt(V)||Gs(V,u)&&st(J)};Vt=J._dc=Je.delayedCall(h||.25,Pt).pause(),J.deltaX=J.deltaY=0,J._vx=Ec(0,50,!0),J._vy=Ec(0,50,!0),J.scrollX=te,J.scrollY=P,J.isDragging=J.isGesturing=J.isPressed=!1,np(this),J.enable=function(O){return J.isEnabled||(cn(ut?lt:s,"scroll",Tc),o.indexOf("scroll")>=0&&cn(ut?lt:s,"scroll",mt,Ee,q),o.indexOf("wheel")>=0&&cn(s,"wheel",vt,Ee,q),(o.indexOf("touch")>=0&&tp||o.indexOf("pointer")>=0)&&(cn(s,Kn[0],ue,Ee,q),cn(lt,Kn[2],D),cn(lt,Kn[3],D),Tt&&cn(s,"click",Et,!0,!0),st&&cn(s,"click",je),nt&&cn(lt,"gesturestart",Z),C&&cn(lt,"gestureend",rt),I&&cn(s,or+"enter",fe),B&&cn(s,or+"leave",de),j&&cn(s,or+"move",Yt)),J.isEnabled=!0,O&&O.type&&ue(O),H&&H(J)),J},J.disable=function(){J.isEnabled&&(as.filter(function(O){return O!==J&&so(O.target)}).length||ln(ut?lt:s,"scroll",Tc),J.isPressed&&(J._vx.reset(),J._vy.reset(),ln(Y?s:lt,Kn[1],Kt,!0)),ln(ut?lt:s,"scroll",mt,q),ln(s,"wheel",vt,q),ln(s,Kn[0],ue,q),ln(lt,Kn[2],D),ln(lt,Kn[3],D),ln(s,"click",Et,!0),ln(s,"click",je),ln(lt,"gesturestart",Z),ln(lt,"gestureend",rt),ln(s,or+"enter",fe),ln(s,or+"leave",de),ln(s,or+"move",Yt),J.isEnabled=J.isPressed=J.isDragging=!1,et&&et(J))},J.kill=J.revert=function(){J.disable();var O=as.indexOf(J);O>=0&&as.splice(O,1),bi===J&&(bi=0)},as.push(J),Y&&so(s)&&(bi=J),J.enable(p)},lM(a,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),a})();Pe.version="3.12.5";Pe.create=function(a){return new Pe(a)};Pe.register=op;Pe.getAll=function(){return as.slice()};Pe.getById=function(a){return as.filter(function(t){return t.vars.id===a})[0]};ip()&&Je.registerPlugin(Pe);/*!
 * ScrollTrigger 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var At,es,oe,Se,Qn,ye,ap,ka,bo,oo,Ys,ia,Ke,$a,Ac,fn,sf,of,ns,lp,Hl,cp,hn,Cc,up,hp,Ii,Pc,au,ps,lu,Ua,Lc,Xl,ra=1,Qe=Date.now,ql=Qe(),Yn=0,$s=0,af=function(t,e,n){var i=Pn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},lf=function(t,e){return e&&(!Pn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},uM=function a(){return $s&&requestAnimationFrame(a)},cf=function(){return $a=1},uf=function(){return $a=0},si=function(t){return t},Js=function(t){return Math.round(t*1e5)/1e5||0},fp=function(){return typeof window<"u"},dp=function(){return At||fp()&&(At=window.gsap)&&At.registerPlugin&&At},Pr=function(t){return!!~ap.indexOf(t)},pp=function(t){return(t==="Height"?lu:oe["inner"+t])||Qn["client"+t]||ye["client"+t]},mp=function(t){return Xi(t,"getBoundingClientRect")||(Pr(t)?function(){return ba.width=oe.innerWidth,ba.height=lu,ba}:function(){return Si(t)})},hM=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=Xi(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?pp(r):t["client"+r])||0}},fM=function(t,e){return!e||~fi.indexOf(t)?mp(t):function(){return ba}},ui=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Xi(t,n))?o()-mp(t)()[r]:Pr(t)?(Qn[n]||ye[n])-pp(i):t[n]-t["offset"+i])},sa=function(t,e){for(var n=0;n<ns.length;n+=3)(!e||~e.indexOf(ns[n+1]))&&t(ns[n],ns[n+1],ns[n+2])},Pn=function(t){return typeof t=="string"},_n=function(t){return typeof t=="function"},js=function(t){return typeof t=="number"},ar=function(t){return typeof t=="object"},Vs=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Yl=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},Kr=Math.abs,gp="left",_p="top",cu="right",uu="bottom",yr="width",Mr="height",ao="Right",lo="Left",co="Top",uo="Bottom",Re="padding",Wn="margin",Ts="Width",hu="Height",ke="px",Hn=function(t){return oe.getComputedStyle(t)},dM=function(t){var e=Hn(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},hf=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Si=function(t,e){var n=e&&Hn(t)[Ac]!=="matrix(1, 0, 0, 1, 0, 0)"&&At.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},Ba=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},vp=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},pM=function(t){return function(e){return At.utils.snap(vp(t),e)}},fu=function(t){var e=At.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var s;if(!r)return e(i);if(r>0){for(i-=o,s=0;s<n.length;s++)if(n[s]>=i)return n[s];return n[s-1]}else for(s=n.length,i+=o;s--;)if(n[s]<=i)return n[s];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var s=e(i);return!r||Math.abs(s-i)<o||s-i<0==r<0?s:e(r<0?i-t:i+t)}},mM=function(t){return function(e,n){return fu(vp(t))(e,n.direction)}},oa=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},He=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},We=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},aa=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},ff={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},la={toggleActions:"play",anticipatePin:0},Ga={top:0,left:0,center:.5,bottom:1,right:1},xa=function(t,e){if(Pn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Ga?Ga[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},ca=function(t,e,n,i,r,o,s,l){var c=r.startColor,u=r.endColor,f=r.fontSize,h=r.indent,d=r.fontWeight,g=Se.createElement("div"),p=Pr(n)||Xi(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,_=p?ye:n,x=t.indexOf("start")!==-1,y=x?c:u,M="border-color:"+y+";font-size:"+f+";color:"+y+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((m||l)&&p?"fixed;":"absolute;"),(m||l||!p)&&(M+=(i===Ue?cu:uu)+":"+(o+parseFloat(h))+"px;"),s&&(M+="box-sizing:border-box;text-align:left;width:"+s.offsetWidth+"px;"),g._isStart=x,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=M,g.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(g,_.children[0]):_.appendChild(g),g._offset=g["offset"+i.op.d2],ya(g,0,i,x),g},ya=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],s=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Ts]=1,r["border"+s+Ts]=0,r[n.p]=e+"px",At.set(t,r)},jt=[],Dc={},wo,df=function(){return Qe()-Yn>34&&(wo||(wo=requestAnimationFrame(Ti)))},Qr=function(){(!hn||!hn.isPressed||hn.startX>ye.clientWidth)&&(Qt.cache++,hn?wo||(wo=requestAnimationFrame(Ti)):Ti(),Yn||Dr("scrollStart"),Yn=Qe())},$l=function(){hp=oe.innerWidth,up=oe.innerHeight},Zs=function(){Qt.cache++,!Ke&&!cp&&!Se.fullscreenElement&&!Se.webkitFullscreenElement&&(!Cc||hp!==oe.innerWidth||Math.abs(oe.innerHeight-up)>oe.innerHeight*.25)&&ka.restart(!0)},Lr={},gM=[],xp=function a(){return We(re,"scrollEnd",a)||dr(!0)},Dr=function(t){return Lr[t]&&Lr[t].map(function(e){return e()})||gM},Cn=[],yp=function(t){for(var e=0;e<Cn.length;e+=5)(!t||Cn[e+4]&&Cn[e+4].query===t)&&(Cn[e].style.cssText=Cn[e+1],Cn[e].getBBox&&Cn[e].setAttribute("transform",Cn[e+2]||""),Cn[e+3].uncache=1)},du=function(t,e){var n;for(fn=0;fn<jt.length;fn++)n=jt[fn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Ua=!0,e&&yp(e),e||Dr("revert")},Mp=function(t,e){Qt.cache++,(e||!dn)&&Qt.forEach(function(n){return _n(n)&&n.cacheID++&&(n.rec=0)}),Pn(t)&&(oe.history.scrollRestoration=au=t)},dn,Sr=0,pf,_M=function(){if(pf!==Sr){var t=pf=Sr;requestAnimationFrame(function(){return t===Sr&&dr(!0)})}},Sp=function(){ye.appendChild(ps),lu=!hn&&ps.offsetHeight||oe.innerHeight,ye.removeChild(ps)},mf=function(t){return bo(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},dr=function(t,e){if(Yn&&!t&&!Ua){He(re,"scrollEnd",xp);return}Sp(),dn=re.isRefreshing=!0,Qt.forEach(function(i){return _n(i)&&++i.cacheID&&(i.rec=i())});var n=Dr("refreshInit");lp&&re.sort(),e||du(),Qt.forEach(function(i){_n(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),jt.slice(0).forEach(function(i){return i.refresh()}),Ua=!1,jt.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),Lc=1,mf(!0),jt.forEach(function(i){var r=ui(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,s=i._startClamp&&i.start>=r;(o||s)&&i.setPositions(s?r-1:i.start,o?Math.max(s?r:i.start+1,r):i.end,!0)}),mf(!1),Lc=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Qt.forEach(function(i){_n(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Mp(au,1),ka.pause(),Sr++,dn=2,Ti(2),jt.forEach(function(i){return _n(i.vars.onRefresh)&&i.vars.onRefresh(i)}),dn=re.isRefreshing=!1,Dr("refresh")},Rc=0,Ma=1,ho,Ti=function(t){if(t===2||!dn&&!Ua){re.isUpdating=!0,ho&&ho.update(0);var e=jt.length,n=Qe(),i=n-ql>=50,r=e&&jt[0].scroll();if(Ma=Rc>r?-1:1,dn||(Rc=r),i&&(Yn&&!$a&&n-Yn>200&&(Yn=0,Dr("scrollEnd")),Ys=ql,ql=n),Ma<0){for(fn=e;fn-- >0;)jt[fn]&&jt[fn].update(0,i);Ma=1}else for(fn=0;fn<e;fn++)jt[fn]&&jt[fn].update(0,i);re.isUpdating=!1}wo=0},Ic=[gp,_p,uu,cu,Wn+uo,Wn+ao,Wn+co,Wn+lo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Sa=Ic.concat([yr,Mr,"boxSizing","max"+Ts,"max"+hu,"position",Wn,Re,Re+co,Re+ao,Re+uo,Re+lo]),vM=function(t,e,n){ms(n);var i=t._gsap;if(i.spacerIsNative)ms(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Jl=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=Ic.length,o=e.style,s=t.style,l;r--;)l=Ic[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),s[uu]=s[cu]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[yr]=Ba(t,gn)+ke,o[Mr]=Ba(t,Ue)+ke,o[Re]=s[Wn]=s[_p]=s[gp]="0",ms(i),s[yr]=s["max"+Ts]=n[yr],s[Mr]=s["max"+hu]=n[Mr],s[Re]=n[Re],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},xM=/([A-Z])/g,ms=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||At.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace(xM,"-$1").toLowerCase())}},ua=function(t){for(var e=Sa.length,n=t.style,i=[],r=0;r<e;r++)i.push(Sa[r],n[Sa[r]]);return i.t=t,i},yM=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,s;o<r;o+=2)s=t[o],i.push(s,s in e?e[s]:t[o+1]);return i.t=t.t,i},ba={left:0,top:0},gf=function(t,e,n,i,r,o,s,l,c,u,f,h,d,g){_n(t)&&(t=t(l)),Pn(t)&&t.substr(0,3)==="max"&&(t=h+(t.charAt(4)==="="?xa("0"+t.substr(3),n):0));var p=d?d.time():0,m,_,x;if(d&&d.seek(0),isNaN(t)||(t=+t),js(t))d&&(t=At.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,h,t)),s&&ya(s,n,i,!0);else{_n(e)&&(e=e(l));var y=(t||"0").split(" "),M,S,T,A;x=vn(e,l)||ye,M=Si(x)||{},(!M||!M.left&&!M.top)&&Hn(x).display==="none"&&(A=x.style.display,x.style.display="block",M=Si(x),A?x.style.display=A:x.style.removeProperty("display")),S=xa(y[0],M[i.d]),T=xa(y[1]||"0",n),t=M[i.p]-c[i.p]-u+S+r-T,s&&ya(s,T,i,n-T<20||s._isStart&&T>20),n-=n-T}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var v=t+n,b=o._isStart;m="scroll"+i.d2,ya(o,v,i,b&&v>20||!b&&(f?Math.max(ye[m],Qn[m]):o.parentNode[m])<=v+1),f&&(c=Si(s),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+ke))}return d&&x&&(m=Si(x),d.seek(h),_=Si(x),d._caScrollDist=m[i.p]-_[i.p],t=t/d._caScrollDist*h),d&&d.seek(p),d?t:Math.round(t)},MM=/(webkit|moz|length|cssText|inset)/i,_f=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,s;if(e===ye){t._stOrig=r.cssText,s=Hn(t);for(o in s)!+o&&!MM.test(o)&&s[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=s[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;At.core.getCache(t).uncache=1,e.appendChild(t)}},bp=function(t,e,n){var i=e,r=i;return function(o){var s=Math.round(t());return s!==i&&s!==r&&Math.abs(s-i)>3&&Math.abs(s-r)>3&&(o=s,n&&n()),r=i,i=o,o}},ha=function(t,e,n){var i={};i[e.p]="+="+n,At.set(t,i)},vf=function(t,e){var n=Ji(t,e),i="_scroll"+e.p2,r=function o(s,l,c,u,f){var h=o.tween,d=l.onComplete,g={};c=c||n();var p=bp(n,c,function(){h.kill(),o.tween=0});return f=u&&f||0,u=u||s-c,h&&h.kill(),l[i]=s,l.inherit=!1,l.modifiers=g,g[i]=function(){return p(c+u*h.ratio+f*h.ratio*h.ratio)},l.onUpdate=function(){Qt.cache++,o.tween&&Ti()},l.onComplete=function(){o.tween=0,d&&d.call(h)},h=o.tween=At.to(t,l),h};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},He(t,"wheel",n.wheelHandler),re.isTouch&&He(t,"touchmove",n.wheelHandler),r},re=(function(){function a(e,n){es||a.register(At)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Pc(this),this.init(e,n)}var t=a.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!$s){this.update=this.refresh=this.kill=si;return}n=hf(Pn(n)||js(n)||n.nodeType?{trigger:n}:n,la);var r=n,o=r.onUpdate,s=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,f=r.scrub,h=r.trigger,d=r.pin,g=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,_=r.onScrubComplete,x=r.onSnapComplete,y=r.once,M=r.snap,S=r.pinReparent,T=r.pinSpacer,A=r.containerAnimation,v=r.fastScrollEnd,b=r.preventOverlaps,L=n.horizontal||n.containerAnimation&&n.horizontal!==!1?gn:Ue,W=!f&&f!==0,k=vn(n.scroller||oe),F=At.core.getCache(k),I=Pr(k),B=("pinType"in n?n.pinType:Xi(k,"pinType")||I&&"fixed")==="fixed",j=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],$=W&&n.toggleActions.split(" "),Y="markers"in n?n.markers:la.markers,nt=I?0:parseFloat(Hn(k)["border"+L.p2+Ts])||0,C=this,ct=n.onRefreshInit&&function(){return n.onRefreshInit(C)},H=hM(k,I,L),et=fM(k,I),st=0,at=0,q=0,Tt=Ji(k,L),St,_t,yt,Vt,kt,dt,$t,ce,se,J,Zt,Ht,Ee,te,P,E,K,it,ut,lt,Ft,pt,tt,Et,Mt,Pt,Dt,Lt,Xt,Kt,ue,D,Z,rt,mt,vt,Yt,fe,de;if(C._startClamp=C._endClamp=!1,C._dir=L,m*=45,C.scroller=k,C.scroll=A?A.time.bind(A):Tt,Vt=Tt(),C.vars=n,i=i||n.animation,"refreshPriority"in n&&(lp=1,n.refreshPriority===-9999&&(ho=C)),F.tweenScroll=F.tweenScroll||{top:vf(k,Ue),left:vf(k,gn)},C.tweenTo=St=F.tweenScroll[L.p],C.scrubDuration=function(X){Z=js(X)&&X,Z?D?D.duration(X):D=At.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Z,paused:!0,onComplete:function(){return _&&_(C)}}):(D&&D.progress(1).kill(),D=0)},i&&(i.vars.lazy=!1,i._initted&&!C.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),C.animation=i.pause(),i.scrollTrigger=C,C.scrubDuration(f),Kt=0,l||(l=i.vars.id)),M&&((!ar(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in ye.style&&At.set(I?[ye,Qn]:k,{scrollBehavior:"auto"}),Qt.forEach(function(X){return _n(X)&&X.target===(I?Se.scrollingElement||Qn:k)&&(X.smooth=!1)}),yt=_n(M.snapTo)?M.snapTo:M.snapTo==="labels"?pM(i):M.snapTo==="labelsDirectional"?mM(i):M.directional!==!1?function(X,ot){return fu(M.snapTo)(X,Qe()-at<500?0:ot.direction)}:At.utils.snap(M.snapTo),rt=M.duration||{min:.1,max:2},rt=ar(rt)?oo(rt.min,rt.max):oo(rt,rt),mt=At.delayedCall(M.delay||Z/2||.1,function(){var X=Tt(),ot=Qe()-at<500,gt=St.tween;if((ot||Math.abs(C.getVelocity())<10)&&!gt&&!$a&&st!==X){var wt=(X-dt)/te,w=i&&!W?i.totalProgress():wt,R=ot?0:(w-ue)/(Qe()-Ys)*1e3||0,U=At.utils.clamp(-wt,1-wt,Kr(R/2)*R/.185),z=wt+(M.inertia===!1?0:U),G,ht,ft=M,Rt=ft.onStart,bt=ft.onInterrupt,Ut=ft.onComplete;if(G=yt(z,C),js(G)||(G=z),ht=Math.round(dt+G*te),X<=$t&&X>=dt&&ht!==X){if(gt&&!gt._initted&&gt.data<=Kr(ht-X))return;M.inertia===!1&&(U=G-wt),St(ht,{duration:rt(Kr(Math.max(Kr(z-w),Kr(G-w))*.185/R/.05||0)),ease:M.ease||"power3",data:Kr(ht-X),onInterrupt:function(){return mt.restart(!0)&&bt&&bt(C)},onComplete:function(){C.update(),st=Tt(),i&&(D?D.resetTo("totalProgress",G,i._tTime/i._tDur):i.progress(G)),Kt=ue=i&&!W?i.totalProgress():C.progress,x&&x(C),Ut&&Ut(C)}},X,U*te,ht-X-U*te),Rt&&Rt(C,St.tween)}}else C.isActive&&st!==X&&mt.restart(!0)}).pause()),l&&(Dc[l]=C),h=C.trigger=vn(h||d!==!0&&d),de=h&&h._gsap&&h._gsap.stRevert,de&&(de=de(C)),d=d===!0?h:vn(d),Pn(s)&&(s={targets:h,className:s}),d&&(g===!1||g===Wn||(g=!g&&d.parentNode&&d.parentNode.style&&Hn(d.parentNode).display==="flex"?!1:Re),C.pin=d,_t=At.core.getCache(d),_t.spacer?P=_t.pinState:(T&&(T=vn(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),_t.spacerIsNative=!!T,T&&(_t.spacerState=ua(T))),_t.spacer=it=T||Se.createElement("div"),it.classList.add("pin-spacer"),l&&it.classList.add("pin-spacer-"+l),_t.pinState=P=ua(d)),n.force3D!==!1&&At.set(d,{force3D:!0}),C.spacer=it=_t.spacer,Xt=Hn(d),Et=Xt[g+L.os2],lt=At.getProperty(d),Ft=At.quickSetter(d,L.a,ke),Jl(d,it,Xt),K=ua(d)),Y){Ht=ar(Y)?hf(Y,ff):ff,J=ca("scroller-start",l,k,L,Ht,0),Zt=ca("scroller-end",l,k,L,Ht,0,J),ut=J["offset"+L.op.d2];var je=vn(Xi(k,"content")||k);ce=this.markerStart=ca("start",l,je,L,Ht,ut,0,A),se=this.markerEnd=ca("end",l,je,L,Ht,ut,0,A),A&&(fe=At.quickSetter([ce,se],L.a,ke)),!B&&!(fi.length&&Xi(k,"fixedMarkers")===!0)&&(dM(I?ye:k),At.set([J,Zt],{force3D:!0}),Pt=At.quickSetter(J,L.a,ke),Lt=At.quickSetter(Zt,L.a,ke))}if(A){var O=A.vars.onUpdate,V=A.vars.onUpdateParams;A.eventCallback("onUpdate",function(){C.update(0,0,1),O&&O.apply(A,V||[])})}if(C.previous=function(){return jt[jt.indexOf(C)-1]},C.next=function(){return jt[jt.indexOf(C)+1]},C.revert=function(X,ot){if(!ot)return C.kill(!0);var gt=X!==!1||!C.enabled,wt=Ke;gt!==C.isReverted&&(gt&&(vt=Math.max(Tt(),C.scroll.rec||0),q=C.progress,Yt=i&&i.progress()),ce&&[ce,se,J,Zt].forEach(function(w){return w.style.display=gt?"none":"block"}),gt&&(Ke=C,C.update(gt)),d&&(!S||!C.isActive)&&(gt?vM(d,it,P):Jl(d,it,Hn(d),Mt)),gt||C.update(gt),Ke=wt,C.isReverted=gt)},C.refresh=function(X,ot,gt,wt){if(!((Ke||!C.enabled)&&!ot)){if(d&&X&&Yn){He(a,"scrollEnd",xp);return}!dn&&ct&&ct(C),Ke=C,St.tween&&!gt&&(St.tween.kill(),St.tween=0),D&&D.pause(),p&&i&&i.revert({kill:!1}).invalidate(),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var w=H(),R=et(),U=A?A.duration():ui(k,L),z=te<=.01,G=0,ht=wt||0,ft=ar(gt)?gt.end:n.end,Rt=n.endTrigger||h,bt=ar(gt)?gt.start:n.start||(n.start===0||!h?0:d?"0 0":"0 100%"),Ut=C.pinnedContainer=n.pinnedContainer&&vn(n.pinnedContainer,C),Gt=h&&Math.max(0,jt.indexOf(C))||0,zt=Gt,qt,ee,pe,ze,Wt,Ot,Fe,It,ne,Nt,Bt,le,ie;for(Y&&ar(gt)&&(le=At.getProperty(J,L.p),ie=At.getProperty(Zt,L.p));zt--;)Ot=jt[zt],Ot.end||Ot.refresh(0,1)||(Ke=C),Fe=Ot.pin,Fe&&(Fe===h||Fe===d||Fe===Ut)&&!Ot.isReverted&&(Nt||(Nt=[]),Nt.unshift(Ot),Ot.revert(!0,!0)),Ot!==jt[zt]&&(Gt--,zt--);for(_n(bt)&&(bt=bt(C)),bt=af(bt,"start",C),dt=gf(bt,h,w,L,Tt(),ce,J,C,R,nt,B,U,A,C._startClamp&&"_startClamp")||(d?-.001:0),_n(ft)&&(ft=ft(C)),Pn(ft)&&!ft.indexOf("+=")&&(~ft.indexOf(" ")?ft=(Pn(bt)?bt.split(" ")[0]:"")+ft:(G=xa(ft.substr(2),w),ft=Pn(bt)?bt:(A?At.utils.mapRange(0,A.duration(),A.scrollTrigger.start,A.scrollTrigger.end,dt):dt)+G,Rt=h)),ft=af(ft,"end",C),$t=Math.max(dt,gf(ft||(Rt?"100% 0":U),Rt,w,L,Tt()+G,se,Zt,C,R,nt,B,U,A,C._endClamp&&"_endClamp"))||-.001,G=0,zt=Gt;zt--;)Ot=jt[zt],Fe=Ot.pin,Fe&&Ot.start-Ot._pinPush<=dt&&!A&&Ot.end>0&&(qt=Ot.end-(C._startClamp?Math.max(0,Ot.start):Ot.start),(Fe===h&&Ot.start-Ot._pinPush<dt||Fe===Ut)&&isNaN(bt)&&(G+=qt*(1-Ot.progress)),Fe===d&&(ht+=qt));if(dt+=G,$t+=G,C._startClamp&&(C._startClamp+=G),C._endClamp&&!dn&&(C._endClamp=$t||-.001,$t=Math.min($t,ui(k,L))),te=$t-dt||(dt-=.01)&&.001,z&&(q=At.utils.clamp(0,1,At.utils.normalize(dt,$t,vt))),C._pinPush=ht,ce&&G&&(qt={},qt[L.a]="+="+G,Ut&&(qt[L.p]="-="+Tt()),At.set([ce,se],qt)),d&&!(Lc&&C.end>=ui(k,L)))qt=Hn(d),ze=L===Ue,pe=Tt(),pt=parseFloat(lt(L.a))+ht,!U&&$t>1&&(Bt=(I?Se.scrollingElement||Qn:k).style,Bt={style:Bt,value:Bt["overflow"+L.a.toUpperCase()]},I&&Hn(ye)["overflow"+L.a.toUpperCase()]!=="scroll"&&(Bt.style["overflow"+L.a.toUpperCase()]="scroll")),Jl(d,it,qt),K=ua(d),ee=Si(d,!0),It=B&&Ji(k,ze?gn:Ue)(),g?(Mt=[g+L.os2,te+ht+ke],Mt.t=it,zt=g===Re?Ba(d,L)+te+ht:0,zt&&(Mt.push(L.d,zt+ke),it.style.flexBasis!=="auto"&&(it.style.flexBasis=zt+ke)),ms(Mt),Ut&&jt.forEach(function(me){me.pin===Ut&&me.vars.pinSpacing!==!1&&(me._subPinOffset=!0)}),B&&Tt(vt)):(zt=Ba(d,L),zt&&it.style.flexBasis!=="auto"&&(it.style.flexBasis=zt+ke)),B&&(Wt={top:ee.top+(ze?pe-dt:It)+ke,left:ee.left+(ze?It:pe-dt)+ke,boxSizing:"border-box",position:"fixed"},Wt[yr]=Wt["max"+Ts]=Math.ceil(ee.width)+ke,Wt[Mr]=Wt["max"+hu]=Math.ceil(ee.height)+ke,Wt[Wn]=Wt[Wn+co]=Wt[Wn+ao]=Wt[Wn+uo]=Wt[Wn+lo]="0",Wt[Re]=qt[Re],Wt[Re+co]=qt[Re+co],Wt[Re+ao]=qt[Re+ao],Wt[Re+uo]=qt[Re+uo],Wt[Re+lo]=qt[Re+lo],E=yM(P,Wt,S),dn&&Tt(0)),i?(ne=i._initted,Hl(1),i.render(i.duration(),!0,!0),tt=lt(L.a)-pt+te+ht,Dt=Math.abs(te-tt)>1,B&&Dt&&E.splice(E.length-2,2),i.render(0,!0,!0),ne||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Hl(0)):tt=te,Bt&&(Bt.value?Bt.style["overflow"+L.a.toUpperCase()]=Bt.value:Bt.style.removeProperty("overflow-"+L.a));else if(h&&Tt()&&!A)for(ee=h.parentNode;ee&&ee!==ye;)ee._pinOffset&&(dt-=ee._pinOffset,$t-=ee._pinOffset),ee=ee.parentNode;Nt&&Nt.forEach(function(me){return me.revert(!1,!0)}),C.start=dt,C.end=$t,Vt=kt=dn?vt:Tt(),!A&&!dn&&(Vt<vt&&Tt(vt),C.scroll.rec=0),C.revert(!1,!0),at=Qe(),mt&&(st=-1,mt.restart(!0)),Ke=0,i&&W&&(i._initted||Yt)&&i.progress()!==Yt&&i.progress(Yt||0,!0).render(i.time(),!0,!0),(z||q!==C.progress||A||p)&&(i&&!W&&i.totalProgress(A&&dt<-.001&&!q?At.utils.normalize(dt,$t,0):q,!0),C.progress=z||(Vt-dt)/te===q?0:q),d&&g&&(it._pinOffset=Math.round(C.progress*tt)),D&&D.invalidate(),isNaN(le)||(le-=At.getProperty(J,L.p),ie-=At.getProperty(Zt,L.p),ha(J,L,le),ha(ce,L,le-(wt||0)),ha(Zt,L,ie),ha(se,L,ie-(wt||0))),z&&!dn&&C.update(),u&&!dn&&!Ee&&(Ee=!0,u(C),Ee=!1)}},C.getVelocity=function(){return(Tt()-kt)/(Qe()-Ys)*1e3||0},C.endAnimation=function(){Vs(C.callbackAnimation),i&&(D?D.progress(1):i.paused()?W||Vs(i,C.direction<0,1):Vs(i,i.reversed()))},C.labelToScroll=function(X){return i&&i.labels&&(dt||C.refresh()||dt)+i.labels[X]/i.duration()*te||0},C.getTrailing=function(X){var ot=jt.indexOf(C),gt=C.direction>0?jt.slice(0,ot).reverse():jt.slice(ot+1);return(Pn(X)?gt.filter(function(wt){return wt.vars.preventOverlaps===X}):gt).filter(function(wt){return C.direction>0?wt.end<=dt:wt.start>=$t})},C.update=function(X,ot,gt){if(!(A&&!gt&&!X)){var wt=dn===!0?vt:C.scroll(),w=X?0:(wt-dt)/te,R=w<0?0:w>1?1:w||0,U=C.progress,z,G,ht,ft,Rt,bt,Ut,Gt;if(ot&&(kt=Vt,Vt=A?Tt():wt,M&&(ue=Kt,Kt=i&&!W?i.totalProgress():R)),m&&d&&!Ke&&!ra&&Yn&&(!R&&dt<wt+(wt-kt)/(Qe()-Ys)*m?R=1e-4:R===1&&$t>wt+(wt-kt)/(Qe()-Ys)*m&&(R=.9999)),R!==U&&C.enabled){if(z=C.isActive=!!R&&R<1,G=!!U&&U<1,bt=z!==G,Rt=bt||!!R!=!!U,C.direction=R>U?1:-1,C.progress=R,Rt&&!Ke&&(ht=R&&!U?0:R===1?1:U===1?2:3,W&&(ft=!bt&&$[ht+1]!=="none"&&$[ht+1]||$[ht],Gt=i&&(ft==="complete"||ft==="reset"||ft in i))),b&&(bt||Gt)&&(Gt||f||!i)&&(_n(b)?b(C):C.getTrailing(b).forEach(function(pe){return pe.endAnimation()})),W||(D&&!Ke&&!ra?(D._dp._time-D._start!==D._time&&D.render(D._dp._time-D._start),D.resetTo?D.resetTo("totalProgress",R,i._tTime/i._tDur):(D.vars.totalProgress=R,D.invalidate().restart())):i&&i.totalProgress(R,!!(Ke&&(at||X)))),d){if(X&&g&&(it.style[g+L.os2]=Et),!B)Ft(Js(pt+tt*R));else if(Rt){if(Ut=!X&&R>U&&$t+1>wt&&wt+1>=ui(k,L),S)if(!X&&(z||Ut)){var zt=Si(d,!0),qt=wt-dt;_f(d,ye,zt.top+(L===Ue?qt:0)+ke,zt.left+(L===Ue?0:qt)+ke)}else _f(d,it);ms(z||Ut?E:K),Dt&&R<1&&z||Ft(pt+(R===1&&!Ut?tt:0))}}M&&!St.tween&&!Ke&&!ra&&mt.restart(!0),s&&(bt||y&&R&&(R<1||!Xl))&&bo(s.targets).forEach(function(pe){return pe.classList[z||y?"add":"remove"](s.className)}),o&&!W&&!X&&o(C),Rt&&!Ke?(W&&(Gt&&(ft==="complete"?i.pause().totalProgress(1):ft==="reset"?i.restart(!0).pause():ft==="restart"?i.restart(!0):i[ft]()),o&&o(C)),(bt||!Xl)&&(c&&bt&&Yl(C,c),j[ht]&&Yl(C,j[ht]),y&&(R===1?C.kill(!1,1):j[ht]=0),bt||(ht=R===1?1:3,j[ht]&&Yl(C,j[ht]))),v&&!z&&Math.abs(C.getVelocity())>(js(v)?v:2500)&&(Vs(C.callbackAnimation),D?D.progress(1):Vs(i,ft==="reverse"?1:!R,1))):W&&o&&!Ke&&o(C)}if(Lt){var ee=A?wt/A.duration()*(A._caScrollDist||0):wt;Pt(ee+(J._isFlipped?1:0)),Lt(ee)}fe&&fe(-wt/A.duration()*(A._caScrollDist||0))}},C.enable=function(X,ot){C.enabled||(C.enabled=!0,He(k,"resize",Zs),I||He(k,"scroll",Qr),ct&&He(a,"refreshInit",ct),X!==!1&&(C.progress=q=0,Vt=kt=st=Tt()),ot!==!1&&C.refresh())},C.getTween=function(X){return X&&St?St.tween:D},C.setPositions=function(X,ot,gt,wt){if(A){var w=A.scrollTrigger,R=A.duration(),U=w.end-w.start;X=w.start+U*X/R,ot=w.start+U*ot/R}C.refresh(!1,!1,{start:lf(X,gt&&!!C._startClamp),end:lf(ot,gt&&!!C._endClamp)},wt),C.update()},C.adjustPinSpacing=function(X){if(Mt&&X){var ot=Mt.indexOf(L.d)+1;Mt[ot]=parseFloat(Mt[ot])+X+ke,Mt[1]=parseFloat(Mt[1])+X+ke,ms(Mt)}},C.disable=function(X,ot){if(C.enabled&&(X!==!1&&C.revert(!0,!0),C.enabled=C.isActive=!1,ot||D&&D.pause(),vt=0,_t&&(_t.uncache=1),ct&&We(a,"refreshInit",ct),mt&&(mt.pause(),St.tween&&St.tween.kill()&&(St.tween=0)),!I)){for(var gt=jt.length;gt--;)if(jt[gt].scroller===k&&jt[gt]!==C)return;We(k,"resize",Zs),I||We(k,"scroll",Qr)}},C.kill=function(X,ot){C.disable(X,ot),D&&!ot&&D.kill(),l&&delete Dc[l];var gt=jt.indexOf(C);gt>=0&&jt.splice(gt,1),gt===fn&&Ma>0&&fn--,gt=0,jt.forEach(function(wt){return wt.scroller===C.scroller&&(gt=1)}),gt||dn||(C.scroll.rec=0),i&&(i.scrollTrigger=null,X&&i.revert({kill:!1}),ot||i.kill()),ce&&[ce,se,J,Zt].forEach(function(wt){return wt.parentNode&&wt.parentNode.removeChild(wt)}),ho===C&&(ho=0),d&&(_t&&(_t.uncache=1),gt=0,jt.forEach(function(wt){return wt.pin===d&&gt++}),gt||(_t.spacer=0)),n.onKill&&n.onKill(C)},jt.push(C),C.enable(!1,!1),de&&de(C),i&&i.add&&!te){var Q=C.update;C.update=function(){C.update=Q,dt||$t||C.refresh()},At.delayedCall(.01,C.update),te=.01,dt=$t=0}else C.refresh();d&&_M()},a.register=function(n){return es||(At=n||dp(),fp()&&window.document&&a.enable(),es=$s),es},a.defaults=function(n){if(n)for(var i in n)la[i]=n[i];return la},a.disable=function(n,i){$s=0,jt.forEach(function(o){return o[i?"kill":"disable"](n)}),We(oe,"wheel",Qr),We(Se,"scroll",Qr),clearInterval(ia),We(Se,"touchcancel",si),We(ye,"touchstart",si),oa(We,Se,"pointerdown,touchstart,mousedown",cf),oa(We,Se,"pointerup,touchend,mouseup",uf),ka.kill(),sa(We);for(var r=0;r<Qt.length;r+=3)aa(We,Qt[r],Qt[r+1]),aa(We,Qt[r],Qt[r+2])},a.enable=function(){if(oe=window,Se=document,Qn=Se.documentElement,ye=Se.body,At&&(bo=At.utils.toArray,oo=At.utils.clamp,Pc=At.core.context||si,Hl=At.core.suppressOverwrites||si,au=oe.history.scrollRestoration||"auto",Rc=oe.pageYOffset,At.core.globals("ScrollTrigger",a),ye)){$s=1,ps=document.createElement("div"),ps.style.height="100vh",ps.style.position="absolute",Sp(),uM(),Pe.register(At),a.isTouch=Pe.isTouch,Ii=Pe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Cc=Pe.isTouch===1,He(oe,"wheel",Qr),ap=[oe,Se,Qn,ye],At.matchMedia?(a.matchMedia=function(l){var c=At.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},At.addEventListener("matchMediaInit",function(){return du()}),At.addEventListener("matchMediaRevert",function(){return yp()}),At.addEventListener("matchMedia",function(){dr(0,1),Dr("matchMedia")}),At.matchMedia("(orientation: portrait)",function(){return $l(),$l})):console.warn("Requires GSAP 3.11.0 or later"),$l(),He(Se,"scroll",Qr);var n=ye.style,i=n.borderTopStyle,r=At.core.Animation.prototype,o,s;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=Si(ye),Ue.m=Math.round(o.top+Ue.sc())||0,gn.m=Math.round(o.left+gn.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),ia=setInterval(df,250),At.delayedCall(.5,function(){return ra=0}),He(Se,"touchcancel",si),He(ye,"touchstart",si),oa(He,Se,"pointerdown,touchstart,mousedown",cf),oa(He,Se,"pointerup,touchend,mouseup",uf),Ac=At.utils.checkPrefix("transform"),Sa.push(Ac),es=Qe(),ka=At.delayedCall(.2,dr).pause(),ns=[Se,"visibilitychange",function(){var l=oe.innerWidth,c=oe.innerHeight;Se.hidden?(sf=l,of=c):(sf!==l||of!==c)&&Zs()},Se,"DOMContentLoaded",dr,oe,"load",dr,oe,"resize",Zs],sa(He),jt.forEach(function(l){return l.enable(0,1)}),s=0;s<Qt.length;s+=3)aa(We,Qt[s],Qt[s+1]),aa(We,Qt[s],Qt[s+2])}},a.config=function(n){"limitCallbacks"in n&&(Xl=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(ia)||(ia=i)&&setInterval(df,i),"ignoreMobileResize"in n&&(Cc=a.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(sa(We)||sa(He,n.autoRefreshEvents||"none"),cp=(n.autoRefreshEvents+"").indexOf("resize")===-1)},a.scrollerProxy=function(n,i){var r=vn(n),o=Qt.indexOf(r),s=Pr(r);~o&&Qt.splice(o,s?6:2),i&&(s?fi.unshift(oe,i,ye,i,Qn,i):fi.unshift(r,i))},a.clearMatchMedia=function(n){jt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},a.isInViewport=function(n,i,r){var o=(Pn(n)?vn(n):n).getBoundingClientRect(),s=o[r?yr:Mr]*i||0;return r?o.right-s>0&&o.left+s<oe.innerWidth:o.bottom-s>0&&o.top+s<oe.innerHeight},a.positionInViewport=function(n,i,r){Pn(n)&&(n=vn(n));var o=n.getBoundingClientRect(),s=o[r?yr:Mr],l=i==null?s/2:i in Ga?Ga[i]*s:~i.indexOf("%")?parseFloat(i)*s/100:parseFloat(i)||0;return r?(o.left+l)/oe.innerWidth:(o.top+l)/oe.innerHeight},a.killAll=function(n){if(jt.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Lr.killAll||[];Lr={},i.forEach(function(r){return r()})}},a})();re.version="3.12.5";re.saveStyles=function(a){return a?bo(a).forEach(function(t){if(t&&t.style){var e=Cn.indexOf(t);e>=0&&Cn.splice(e,5),Cn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),At.core.getCache(t),Pc())}}):Cn};re.revert=function(a,t){return du(!a,t)};re.create=function(a,t){return new re(a,t)};re.refresh=function(a){return a?Zs():(es||re.register())&&dr(!0)};re.update=function(a){return++Qt.cache&&Ti(a===!0?2:0)};re.clearScrollMemory=Mp;re.maxScroll=function(a,t){return ui(a,t?gn:Ue)};re.getScrollFunc=function(a,t){return Ji(vn(a),t?gn:Ue)};re.getById=function(a){return Dc[a]};re.getAll=function(){return jt.filter(function(a){return a.vars.id!=="ScrollSmoother"})};re.isScrolling=function(){return!!Yn};re.snapDirectional=fu;re.addEventListener=function(a,t){var e=Lr[a]||(Lr[a]=[]);~e.indexOf(t)||e.push(t)};re.removeEventListener=function(a,t){var e=Lr[a],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};re.batch=function(a,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(c,u){var f=[],h=[],d=At.delayedCall(i,function(){u(f,h),f=[],h=[]}).pause();return function(g){f.length||d.restart(!0),f.push(g.trigger),h.push(g),r<=f.length&&d.progress(1)}},s;for(s in t)n[s]=s.substr(0,2)==="on"&&_n(t[s])&&s!=="onRefreshInit"?o(s,t[s]):t[s];return _n(r)&&(r=r(),He(re,"refresh",function(){return r=t.batchMax()})),bo(a).forEach(function(l){var c={};for(s in n)c[s]=n[s];c.trigger=l,e.push(re.create(c))}),e};var xf=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},jl=function a(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Pe.isTouch?" pinch-zoom":""):"none",t===Qn&&a(ye,e)},fa={auto:1,scroll:1},SM=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||At.core.getCache(r),s=Qe(),l;if(!o._isScrollT||s-o._isScrollT>2e3){for(;r&&r!==ye&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(fa[(l=Hn(r)).overflowY]||fa[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Pr(r)&&(fa[(l=Hn(r)).overflowY]||fa[l.overflowX]),o._isScrollT=s}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},wp=function(t,e,n,i){return Pe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&SM,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&He(Se,Pe.eventTypes[0],Mf,!1,!0)},onDisable:function(){return We(Se,Pe.eventTypes[0],Mf,!0)}})},bM=/(input|label|select|textarea)/i,yf,Mf=function(t){var e=bM.test(t.target.tagName);(e||yf)&&(t._gsapAllow=!0,yf=e)},wM=function(t){ar(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,s,l,c=vn(t.target)||Qn,u=At.core.globals().ScrollSmoother,f=u&&u.get(),h=Ii&&(t.content&&vn(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),d=Ji(c,Ue),g=Ji(c,gn),p=1,m=(Pe.isTouch&&oe.visualViewport?oe.visualViewport.scale*oe.visualViewport.width:oe.outerWidth)/oe.innerWidth,_=0,x=_n(i)?function(){return i(s)}:function(){return i||2.8},y,M,S=wp(c,t.type,!0,r),T=function(){return M=!1},A=si,v=si,b=function(){l=ui(c,Ue),v=oo(Ii?1:0,l),n&&(A=oo(0,ui(c,gn))),y=Sr},L=function(){h._gsap.y=Js(parseFloat(h._gsap.y)+d.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},W=function(){if(M){requestAnimationFrame(T);var Y=Js(s.deltaY/2),nt=v(d.v-Y);if(h&&nt!==d.v+d.offset){d.offset=nt-d.v;var C=Js((parseFloat(h&&h._gsap.y)||0)-d.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",h._gsap.y=C+"px",d.cacheID=Qt.cache,Ti()}return!0}d.offset&&L(),M=!0},k,F,I,B,j=function(){b(),k.isActive()&&k.vars.scrollY>l&&(d()>l?k.progress(1)&&d(l):k.resetTo("scrollY",l))};return h&&At.set(h,{y:"+=0"}),t.ignoreCheck=function($){return Ii&&$.type==="touchmove"&&W()||p>1.05&&$.type!=="touchstart"||s.isGesturing||$.touches&&$.touches.length>1},t.onPress=function(){M=!1;var $=p;p=Js((oe.visualViewport&&oe.visualViewport.scale||1)/m),k.pause(),$!==p&&jl(c,p>1.01?!0:n?!1:"x"),F=g(),I=d(),b(),y=Sr},t.onRelease=t.onGestureStart=function($,Y){if(d.offset&&L(),!Y)B.restart(!0);else{Qt.cache++;var nt=x(),C,ct;n&&(C=g(),ct=C+nt*.05*-$.velocityX/.227,nt*=xf(g,C,ct,ui(c,gn)),k.vars.scrollX=A(ct)),C=d(),ct=C+nt*.05*-$.velocityY/.227,nt*=xf(d,C,ct,ui(c,Ue)),k.vars.scrollY=v(ct),k.invalidate().duration(nt).play(.01),(Ii&&k.vars.scrollY>=l||C>=l-1)&&At.to({},{onUpdate:j,duration:nt})}o&&o($)},t.onWheel=function(){k._ts&&k.pause(),Qe()-_>1e3&&(y=0,_=Qe())},t.onChange=function($,Y,nt,C,ct){if(Sr!==y&&b(),Y&&n&&g(A(C[2]===Y?F+($.startX-$.x):g()+Y-C[1])),nt){d.offset&&L();var H=ct[2]===nt,et=H?I+$.startY-$.y:d()+nt-ct[1],st=v(et);H&&et!==st&&(I+=st-et),d(st)}(nt||Y)&&Ti()},t.onEnable=function(){jl(c,n?!1:"x"),re.addEventListener("refresh",j),He(oe,"resize",j),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),S.enable()},t.onDisable=function(){jl(c,!0),We(oe,"resize",j),re.removeEventListener("refresh",j),S.kill()},t.lockAxis=t.lockAxis!==!1,s=new Pe(t),s.iOS=Ii,Ii&&!d()&&d(1),Ii&&At.ticker.add(si),B=s._dc,k=At.to(s,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:bp(d,d(),function(){return k.pause()})},onUpdate:Ti,onComplete:B.vars.onComplete}),s};re.sort=function(a){return jt.sort(a||function(t,e){return(t.vars.refreshPriority||0)*-1e6+t.start-(e.start+(e.vars.refreshPriority||0)*-1e6)})};re.observe=function(a){return new Pe(a)};re.normalizeScroll=function(a){if(typeof a>"u")return hn;if(a===!0&&hn)return hn.enable();if(a===!1){hn&&hn.kill(),hn=a;return}var t=a instanceof Pe?a:wM(a);return hn&&hn.target===t.target&&hn.kill(),Pr(t.target)&&(hn=t),t};re.core={_getVelocityProp:Ec,_inputObserver:wp,_scrollers:Qt,_proxies:fi,bridge:{ss:function(){Yn||Dr("scrollStart"),Yn=Qe()},ref:function(){return Ke}}};dp()&&At.registerPlugin(re);function Tp(a,t,e){return Math.max(a,Math.min(t,e))}class TM{constructor(){this.isRunning=!1,this.value=0,this.from=0,this.to=0,this.currentTime=0}advance(t){var e;if(!this.isRunning)return;let n=!1;if(this.duration&&this.easing){this.currentTime+=t;const i=Tp(0,this.currentTime/this.duration,1);n=i>=1;const r=n?1:this.easing(i);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=(function(r,o,s,l){return(function(u,f,h){return(1-h)*u+h*f})(r,o,1-Math.exp(-s*l))})(this.value,this.to,60*this.lerp,t),Math.round(this.value)===this.to&&(this.value=this.to,n=!0)):(this.value=this.to,n=!0);n&&this.stop(),(e=this.onUpdate)===null||e===void 0||e.call(this,this.value,n)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:n,duration:i,easing:r,onStart:o,onUpdate:s}){this.from=this.value=t,this.to=e,this.lerp=n,this.duration=i,this.easing=r,this.currentTime=0,this.isRunning=!0,o==null||o(),this.onUpdate=s}}class EM{constructor(t,e,{autoResize:n=!0,debounce:i=250}={}){this.wrapper=t,this.content=e,this.width=0,this.height=0,this.scrollHeight=0,this.scrollWidth=0,this.resize=()=>{this.onWrapperResize(),this.onContentResize()},this.onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)},this.onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)},n&&(this.debouncedResize=(function(o,s){let l;return function(...c){let u=this;clearTimeout(l),l=setTimeout((()=>{l=void 0,o.apply(u,c)}),s)}})(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var t,e;(t=this.wrapperResizeObserver)===null||t===void 0||t.disconnect(),(e=this.contentResizeObserver)===null||e===void 0||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}}class Ep{constructor(){this.events={}}emit(t,...e){var n;let i=this.events[t]||[];for(let r=0,o=i.length;r<o;r++)(n=i[r])===null||n===void 0||n.call(i,...e)}on(t,e){var n;return!((n=this.events[t])===null||n===void 0)&&n.push(e)||(this.events[t]=[e]),()=>{var i;this.events[t]=(i=this.events[t])===null||i===void 0?void 0:i.filter((r=>e!==r))}}off(t,e){var n;this.events[t]=(n=this.events[t])===null||n===void 0?void 0:n.filter((i=>e!==i))}destroy(){this.events={}}}const Sf=100/6,Ri={passive:!1};class AM{constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){this.element=t,this.options=e,this.touchStart={x:0,y:0},this.lastDelta={x:0,y:0},this.window={width:0,height:0},this.emitter=new Ep,this.onTouchStart=n=>{const{clientX:i,clientY:r}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=i,this.touchStart.y=r,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})},this.onTouchMove=n=>{const{clientX:i,clientY:r}=n.targetTouches?n.targetTouches[0]:n,o=-(i-this.touchStart.x)*this.options.touchMultiplier,s=-(r-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=i,this.touchStart.y=r,this.lastDelta={x:o,y:s},this.emitter.emit("scroll",{deltaX:o,deltaY:s,event:n})},this.onTouchEnd=n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})},this.onWheel=n=>{let{deltaX:i,deltaY:r,deltaMode:o}=n;i*=o===1?Sf:o===2?this.window.width:1,r*=o===1?Sf:o===2?this.window.height:1,i*=this.options.wheelMultiplier,r*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:r,event:n})},this.onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}},window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ri),this.element.addEventListener("touchstart",this.onTouchStart,Ri),this.element.addEventListener("touchmove",this.onTouchMove,Ri),this.element.addEventListener("touchend",this.onTouchEnd,Ri)}on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,Ri),this.element.removeEventListener("touchstart",this.onTouchStart,Ri),this.element.removeEventListener("touchmove",this.onTouchMove,Ri),this.element.removeEventListener("touchend",this.onTouchEnd,Ri)}}class CM{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaMultiplier:s=35,duration:l,easing:c=(M=>Math.min(1,1.001-Math.pow(2,-10*M))),lerp:u=.1,infinite:f=!1,orientation:h="vertical",gestureOrientation:d="vertical",touchMultiplier:g=1,wheelMultiplier:p=1,autoResize:m=!0,prevent:_,virtualScroll:x,__experimental__naiveDimensions:y=!1}={}){this._isScrolling=!1,this._isStopped=!1,this._isLocked=!1,this._preventNextNativeScrollEvent=!1,this._resetVelocityTimeout=null,this.time=0,this.userData={},this.lastVelocity=0,this.velocity=0,this.direction=0,this.animate=new TM,this.emitter=new Ep,this.onPointerDown=M=>{M.button===1&&this.reset()},this.onVirtualScroll=M=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(M)===!1)return;const{deltaX:S,deltaY:T,event:A}=M;if(this.emitter.emit("virtual-scroll",{deltaX:S,deltaY:T,event:A}),A.ctrlKey)return;const v=A.type.includes("touch"),b=A.type.includes("wheel");if(this.isTouching=A.type==="touchstart"||A.type==="touchmove",this.options.syncTouch&&v&&A.type==="touchstart"&&!this.isStopped&&!this.isLocked)return void this.reset();const L=S===0&&T===0,W=this.options.gestureOrientation==="vertical"&&T===0||this.options.gestureOrientation==="horizontal"&&S===0;if(L||W)return;let k=A.composedPath();k=k.slice(0,k.indexOf(this.rootElement));const F=this.options.prevent;if(k.find(($=>{var Y,nt,C,ct,H;return $ instanceof HTMLElement&&(typeof F=="function"&&(F==null?void 0:F($))||((Y=$.hasAttribute)===null||Y===void 0?void 0:Y.call($,"data-lenis-prevent"))||v&&((nt=$.hasAttribute)===null||nt===void 0?void 0:nt.call($,"data-lenis-prevent-touch"))||b&&((C=$.hasAttribute)===null||C===void 0?void 0:C.call($,"data-lenis-prevent-wheel"))||((ct=$.classList)===null||ct===void 0?void 0:ct.contains("lenis"))&&!(!((H=$.classList)===null||H===void 0)&&H.contains("lenis-stopped")))})))return;if(this.isStopped||this.isLocked)return void A.preventDefault();if(!(this.options.syncTouch&&v||this.options.smoothWheel&&b))return this.isScrolling="native",void this.animate.stop();A.preventDefault();let I=T;this.options.gestureOrientation==="both"?I=Math.abs(T)>Math.abs(S)?T:S:this.options.gestureOrientation==="horizontal"&&(I=S);const B=v&&this.options.syncTouch,j=v&&A.type==="touchend"&&Math.abs(I)>5;j&&(I=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+I,Object.assign({programmatic:!1},B?{lerp:j?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}))},this.onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling==="native"){const M=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-M,this.direction=Math.sign(this.animatedScroll-M),this.isScrolling="native",this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout((()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()}),400))}},window.lenisVersion="1.1.13",t&&t!==document.documentElement&&t!==document.body||(t=window),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaMultiplier:s,duration:l,easing:c,lerp:u,infinite:f,gestureOrientation:d,orientation:h,touchMultiplier:g,wheelMultiplier:p,autoResize:m,prevent:_,virtualScroll:x,__experimental__naiveDimensions:y},this.dimensions=new EM(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new AM(n,{touchMultiplier:g,wheelMultiplier:p}),this.virtualScroll.on("scroll",this.onVirtualScroll)}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName()}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}setScroll(t){this.isHorizontal?this.rootElement.scrollLeft=t:this.rootElement.scrollTop=t}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.isStopped=!1,this.reset())}stop(){this.isStopped||(this.isStopped=!0,this.animate.stop(),this.reset())}raf(t){const e=t-(this.time||t);this.time=t,this.animate.advance(.001*e)}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,duration:r=this.options.duration,easing:o=this.options.easing,lerp:s=this.options.lerp,onStart:l,onComplete:c,force:u=!1,programmatic:f=!0,userData:h}={}){if(!this.isStopped&&!this.isLocked||u){if(typeof t=="string"&&["top","left","start"].includes(t))t=0;else if(typeof t=="string"&&["bottom","right","end"].includes(t))t=this.limit;else{let d;if(typeof t=="string"?d=document.querySelector(t):t instanceof HTMLElement&&(t!=null&&t.nodeType)&&(d=t),d){if(this.options.wrapper!==window){const p=this.rootElement.getBoundingClientRect();e-=this.isHorizontal?p.left:p.top}const g=d.getBoundingClientRect();t=(this.isHorizontal?g.left:g.top)+this.animatedScroll}}if(typeof t=="number"){if(t+=e,t=Math.round(t),this.options.infinite?f&&(this.targetScroll=this.animatedScroll=this.scroll):t=Tp(0,t,this.limit),t===this.targetScroll)return l==null||l(this),void(c==null||c(this));if(this.userData=h??{},n)return this.animatedScroll=this.targetScroll=t,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),c==null||c(this),void(this.userData={});f||(this.targetScroll=t),this.animate.fromTo(this.animatedScroll,t,{duration:r,easing:o,lerp:s,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",l==null||l(this)},onUpdate:(d,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),f&&(this.targetScroll=d),g||this.emit(),g&&(this.reset(),this.emit(),c==null||c(this),this.userData={},this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame((()=>{this._preventNextNativeScrollEvent=!1}))}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?(function(e,n){return(e%n+n)%n})(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let t="lenis";return this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}}const PM=a=>Math.max(0,Math.min(1,a)),LM=(a,t,e)=>PM(-a/Math.max(1,t-e));async function DM(a,t=fetch){const e=await t("https://os.mccreery.ai/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a.name,email:a.email,message:`Desired outcome: ${a.outcome}

Current friction: ${a.friction}`,source:"mccreery.ai"})}),n=await e.json().catch(()=>({}));if(!e.ok)throw new Error(n.detail||"Your brief could not be sent. Please try again or email Nate.");return n.message||"Your brief has been sent. I’ll be in touch."}(()=>{const a=O=>document.querySelector(O),t=O=>[...document.querySelectorAll(O)],e=(O,V=0,Q=1)=>Math.max(V,Math.min(Q,O)),n=(O,V,Q)=>e((O-V)/(Q-V)),i=(O,V,Q,X=.04)=>Math.min(n(O,V,V+X),1-n(O,Q-X,Q)),r=O=>1-Math.pow(1-O,3),o=O=>[1,3,5].map(V=>parseInt(O.slice(V,V+2),16)),s=(O,V,Q)=>"#"+o(O).map((X,ot)=>Math.round(X+(o(V)[ot]-X)*Q).toString(16).padStart(2,"0")).join(""),l=matchMedia("(prefers-reduced-motion: reduce)").matches,c=matchMedia("(pointer: fine)").matches,u=Qd,f=re,h=a("#stage"),d={x:0,y:0};let g=null;a("#yr").textContent=new Date().getFullYear();function p(O,V,Q,X,ot,gt){let wt=`M0 ${V} `;for(let w=0;w<=O;w+=O/100)wt+=`L${w.toFixed(1)} ${(Q-X*ot.reduce((R,[U,z],G)=>R+z*Math.sin(w*U+gt*(G+1)),0)).toFixed(1)} `;return wt+`L${O} ${V}Z`}const m=[[120,60,[[.004,1],[.011,.4],[.023,.15]],1.3],[170,55,[[.005,1],[.013,.35],[.03,.12]],4.1],[220,45,[[.006,1],[.017,.3],[.04,.1]],2.2],[250,38,[[.0045,1],[.012,.35],[.05,.08]],5.7],[200,70,[[.003,1],[.009,.4],[.02,.1]],3.3]];t("[data-ridge]").forEach(O=>{const[V,Q,X,ot]=m[O.dataset.ridge];O.querySelector("path").setAttribute("d",p(1600,400,V,Q,X,ot))}),t("[data-mini]").forEach(O=>{const V=+O.dataset.mini,Q=O.querySelector("path");Q.setAttribute("d",p(800,300,90+V%3*30,40-V%3*8,[[.007,1],[.019,.35],[.04,.1]],V*1.7+.4)),Q.setAttribute("fill",O.dataset.fill)});function _(O,V){const Q=O.getBoundingClientRect();if(!Q.width)return;const X=Math.min(devicePixelRatio||1,2),ot=O.getContext("2d");O.width=Q.width*X,O.height=Q.height*X,ot.setTransform(X,0,0,X,0,0);for(let gt=0;gt<V;gt++){const wt=Math.random()*Q.width,w=Math.random()*Q.height*.7,R=Math.random()*1.3+.2;ot.fillStyle=`rgba(236,233,226,${(Math.random()*.7+.2)*(1-w/Q.height)})`,ot.beginPath(),ot.arc(wt,w,R,0,7),ot.fill()}}const x=()=>{_(a("#stars"),Math.round(innerWidth/4)),t("[data-stars]").forEach(O=>_(O,120))},y={morning:{sky:["#8fa3c9","#d6b6c6","#f6cfa8"],sun:"#ffa966",ridges:["#a395b0","#76708a","#4e5a48","#1d2419"],stars:0,y:56},afternoon:{sky:["#4a71b0","#9cb2d6","#ead8c4"],sun:"#ffcf86",ridges:["#8b96ad","#5f6b82","#475a3d","#192117"],stars:0,y:30},evening:{sky:["#232c58","#7a5a8c","#f08a5d"],sun:"#ff6a2b",ridges:["#6a5a7c","#43395a","#2c3524","#0f140e"],stars:.3,y:64}},M={sky:["#04060d","#0c1330","#252f58"],ridges:["#1f2749","#151c3a","#0d1428","#07090f"]},S=["morning","afternoon","evening"],T=new Date().getHours();let A=T>=5&&T<12?"morning":T>=12&&T<17?"afternoon":"evening";a("#greet").textContent=T>=5&&T<12?"Good morning.":T>=12&&T<17?"Good afternoon.":T>=17&&T<22?"Good evening.":"Still here.";const v=t(".stage [data-ridge] path");let b=0;function L(){const O=y[A],V=n(b,.28,.86);O.sky.forEach((Q,X)=>h.style.setProperty(`--sky${X+1}`,s(Q,M.sky[X],V))),h.style.setProperty("--sunc",O.sun),h.style.setProperty("--sun-y",O.y+(106-O.y)*V+"%"),h.style.setProperty("--stars",O.stars+(1-O.stars)*V),v.forEach((Q,X)=>Q.setAttribute("fill",s(O.ridges[X],M.ridges[X],V)))}a("#clock-label").textContent="Light: "+A,a("#clock").addEventListener("click",()=>{A=S[(S.indexOf(A)+1)%3],a("#clock-label").textContent="Light: "+A,L()});const W=a("#headline"),k=t(".chap"),F=t(".hero-rail span"),I=t("#rows li"),B=a("#thought"),j=a("#auto-sticky"),$=a("#answer"),Y=a("#offline-chip"),nt="Confirm the client logo arrives";let C=!1;B.addEventListener("input",()=>C=!0);function ct(){h.style.setProperty("--p",b.toFixed(4));const O=1-n(b,.1,.17);if(W.style.opacity=O,W.style.transform=`translateY(${(1-O)*-50}px)`,W.style.pointerEvents=O<.2?"none":"",k.forEach(X=>{const ot=i(b,+X.dataset.a,+X.dataset.b);X.style.opacity=ot,X.style.transform=`translateY(${(1-ot)*30}px)`}),!C&&document.activeElement!==B){const X=Math.round(n(b,.2,.31)*nt.length);B.value=nt.slice(0,X),B.placeholder=X?"":"Write it down, find it, or ask…"}j.classList.toggle("on",b>.33&&b<.64),$.classList.toggle("on",b>.45&&b<.63);const V=b<.41?0:b<.62?1:2;I.forEach((X,ot)=>X.classList.toggle("on",ot===V)),Y.classList.toggle("lit",b>.83);const Q=n(b,.62,.74);h.style.setProperty("--card-o",(1-Q).toFixed(3)),h.style.setProperty("--card-y",`${Q*22-n(b,0,.6)*4}vh`),F.forEach((X,ot)=>X.classList.toggle("on",b>[.17,.41,.63,.83][ot]&&b<[.41,.63,.83,9][ot])),L(),g&&g.set(n(b,.55,.86))}if(a("#capture-form").addEventListener("submit",O=>{O.preventDefault();const V=B.value.trim();if(!V){B.focus();return}const Q=h.querySelectorAll(".sticky");Q.length>=4&&Q[0].remove();const X=h.querySelectorAll(".sticky").length%2===0,ot=document.createElement("div"),gt=a("#cardwrap").getBoundingClientRect(),wt=h.getBoundingClientRect(),w=innerWidth<900;ot.className="sticky",ot.style.setProperty("--rot",(X?-1:1)*(3+Math.random()*5)+"deg"),ot.style.setProperty("--fx",(X?60:-60)+"px"),ot.style.top=(w?gt.top-wt.top-60-Math.random()*30:gt.top-wt.top+150+Math.random()*60)+"px",ot.style[X?"left":"right"]=w?8+Math.random()*20+"px":`max(16px, calc(50% - ${gt.width/2+200}px + ${Math.random()*30}px))`,ot.textContent=V;const R=document.createElement("small");R.textContent="SAVED AS A STICKY",ot.append(R),h.append(ot),a("#saved-msg").textContent=`Saved “${V}” as a sticky in this preview.`,B.value="",C=!1}),l||(g=(()=>{const O=a("#thoughts");let V;try{V=new oc({canvas:O,alpha:!0,antialias:!0})}catch{return null}V.setPixelRatio(Math.min(devicePixelRatio||1,2));const Q=new Th,X=new Dn(45,1,.1,300),ot=new hr;Q.add(ot);const gt=It=>{const ne=document.createElement("canvas");ne.width=ne.height=128;const Nt=ne.getContext("2d"),Bt=Nt.createRadialGradient(64,64,8,64,64,64);return Bt.addColorStop(0,It+"aa"),Bt.addColorStop(1,It+"00"),Nt.fillStyle=Bt,Nt.fillRect(0,0,128,128),Nt.fillStyle=It,Nt.beginPath(),Nt.roundRect?Nt.roundRect(36,36,56,56,7):Nt.rect(36,36,56,56),Nt.fill(),Nt.fillStyle="rgba(40,30,10,.32)",Nt.fillRect(44,50,34,4),Nt.fillRect(44,60,26,4),new Cx(ne)},wt=["#f2d974","#f3c9a0","#bfe3c8","#d9d2f0","#c7dcf3"].map(It=>new ac({map:gt(It),transparent:!0,depthWrite:!1})),w=new ac({map:gt("#cfe0ff"),transparent:!0,depthWrite:!1}),R=O.clientWidth<O.clientHeight,U=R?.55:1,z=[],G=[];let ht=-1;[[-20,-4.5],[-10,-1.5],[0,-3.5],[10,-1],[20,-4.5]].forEach(([It,ne],Nt)=>{z.push({target:new N(It*U,ne,(Math.random()-.5)*6),hub:!0});const Bt=z.length-1;ht>=0&&G.push([ht,Bt]),ht=Bt;const le=6+Nt%3;for(let ie=0;ie<le;ie++){const me=ie/le*Math.PI*2+Math.random()*.5,ni=3+Math.random()*3.2;z.push({target:new N((It+Math.cos(me)*ni)*U,ne+Math.sin(me)*ni*.6,(Math.random()-.5)*8)}),G.push([Bt,z.length-1])}});for(let It=0;It<9;It++){const ne=1+Math.floor(Math.random()*(z.length-1)),Nt=1+Math.floor(Math.random()*(z.length-1));ne!==Nt&&!z[ne].hub&&!z[Nt].hub&&z[ne].target.distanceTo(z[Nt].target)<12&&G.push([ne,Nt])}z.forEach((It,ne)=>{It.start=new N(It.target.x*1.15+(Math.random()-.5)*8,-19-Math.random()*5,It.target.z),It.delay=It.hub?Math.random()*.12:.08+Math.random()*.4,It.sprite=new wx((It.hub?w:wt[ne%wt.length]).clone()),It.sprite.scale.setScalar(It.hub?2.6:1.5+Math.random()*.5),It.sprite.position.copy(It.start),It.phase=Math.random()*6,ot.add(It.sprite)});const ft=new Float32Array(G.length*6),Rt=new sn;Rt.setAttribute("position",new Nn(ft,3));const bt=new $f({color:5999871,transparent:!0,opacity:0,blending:wa,depthWrite:!1});ot.add(new Ex(Rt,bt));const Ut=new Float32Array(G.length*3),Gt=new sn;Gt.setAttribute("position",new Nn(Ut,3));const zt=new Jf({color:12374271,size:.55,transparent:!0,opacity:0,blending:wa,depthWrite:!1});ot.add(new Ax(Gt,zt));const qt=G.map(()=>.25+Math.random()*.35),ee=G.map(()=>Math.random());let pe=0,ze=!0,Wt=0;function Ot(){const It=O.clientWidth,ne=O.clientHeight,Nt=It/ne;V.setSize(It,ne,!1),X.aspect=Nt,X.position.set(0,0,Math.max(40,27*U/(Math.tan(22.5*Math.PI/180)*Nt))),X.updateProjectionMatrix()}Ot(),addEventListener("resize",Ot),new IntersectionObserver(([It])=>ze=It.isIntersecting).observe(h);const Fe=new Uh;return(function It(){if(requestAnimationFrame(It),!ze||pe<=0&&!It.drawn)return;It.drawn=pe>0;const ne=Fe.getElapsedTime();Wt+=(d.x-Wt)*.05,z.forEach(Nt=>{const Bt=r(e((pe-Nt.delay)/.5));Nt.sprite.position.lerpVectors(Nt.start,Nt.target,Bt),Nt.sprite.position.y+=Math.sin(ne*.8+Nt.phase)*.25*Bt,Nt.sprite.material.opacity=e(Bt*3)}),G.forEach(([Nt,Bt],le)=>{const ie=z[Nt].sprite.position,me=z[Bt].sprite.position,ni=(ne*qt[le]+ee[le])%1;ft[le*6]=ie.x,ft[le*6+1]=ie.y,ft[le*6+2]=ie.z,ft[le*6+3]=me.x,ft[le*6+4]=me.y,ft[le*6+5]=me.z,Ut[le*3]=ie.x+(me.x-ie.x)*ni,Ut[le*3+1]=ie.y+(me.y-ie.y)*ni,Ut[le*3+2]=ie.z+(me.z-ie.z)*ni}),Rt.attributes.position.needsUpdate=!0,Gt.attributes.position.needsUpdate=!0,bt.opacity=n(pe,.55,.95)*.75,zt.opacity=n(pe,.7,1),ot.rotation.y=Math.sin(ne*.12)*.12+Wt*.14,V.render(Q,X)})(),{set(It){pe=It}}})()),c&&!l){let O=0,V=0,Q=0;const X=()=>{d.x+=(O-d.x)*.08,d.y+=(V-d.y)*.08,h.style.setProperty("--mx",d.x.toFixed(3)),h.style.setProperty("--my",d.y.toFixed(3)),Q=Math.abs(O-d.x)+Math.abs(V-d.y)>.002?requestAnimationFrame(X):0};h.addEventListener("pointermove",U=>{O=U.clientX/innerWidth*2-1,V=U.clientY/innerHeight*2-1,Q||(Q=requestAnimationFrame(X))}),h.addEventListener("pointerleave",()=>{O=V=0,Q||(Q=requestAnimationFrame(X))});const ot=a(".glow");let gt=0,wt=0,w=0,R=0;addEventListener("pointermove",U=>{w=U.clientX,R=U.clientY,ot.classList.add("on")},{passive:!0}),(function U(){gt+=(w-gt)*.12,wt+=(R-wt)*.12,ot.style.transform=`translate(${gt}px,${wt}px)`,requestAnimationFrame(U)})()}const H=a(".hero"),et=a("#top");let st=!1;function at(){if(st=!1,et.classList.toggle("solid",scrollY>innerHeight*.5),l)return;const O=H.getBoundingClientRect(),V=LM(O.top,O.height,innerHeight);V!==b&&(b=V,ct())}addEventListener("scroll",()=>{st||(st=!0,requestAnimationFrame(at))},{passive:!0}),addEventListener("resize",x);const q=[["Request client logo","n-y","To do"],["Build the first draft","n-p","To do"],["Review homepage copy","n-m","In progress"],["Scope approved","n-l","Done"],["Confirm logo delivery","n-y","Next step"],["A new idea","n-s","Capture"],["Keep what inspires you","n-p","Research"],["Make a little progress","n-m","Next steps"],["The pieces, together","n-l","Project notes"],["A little room to think","n-y","Capture"]],Tt=O=>O.map(([V,Q,X],ot)=>`<span class="${Q}" style="--r:${(ot%3-1)*2.5}deg">${V}<small>${X}</small></span>`).join("");a("#row1").innerHTML=Tt(q).repeat(2),a("#row2").innerHTML=Tt([...q].reverse()).repeat(2);const St=[["MagnifyingGlass","Quick search","Find a note, a file, or something you copied."],["Clipboard","Clipboard","Bring something you copied back into your flow."],["NotePencil","New sticky","Catch the thought now. Organize it when you’re ready."],["Sparkle","Quick chat","Think with local AI and the notes you already have."],["House","The desk","Your notes, stacks, and next steps, in one place."]],_t=a("#carousel-wrap"),yt=a("#carousel"),Vt=a("#ring-lines"),kt=[...Vt.querySelectorAll("line")],dt=Vt.querySelector("ellipse"),$t=St.map(([O,V],Q)=>{const X=document.createElement("button");return X.type="button",X.className="tool",X.innerHTML=`<span class="ic"><img src="/assets/icons/${O}.svg" alt=""></span><strong>${V}</strong>`,X.addEventListener("click",()=>P(Q)),yt.append(X),X});let ce=0,se=0,J=-1,Zt=0,Ht=!1,Ee=0,te=0;function P(O){const V=Math.round(-se/72);let Q=((O-V)%5+5)%5;Q>2&&(Q-=5),se=-(V+Q)*72,Zt=performance.now()+5e3}a("#prev").addEventListener("click",()=>P((J+4)%5)),a("#next").addEventListener("click",()=>P((J+1)%5)),_t.addEventListener("pointerenter",()=>Zt=performance.now()+4e3),_t.addEventListener("pointermove",O=>{const V=_t.getBoundingClientRect();te=((O.clientX-V.left)/V.width-.5)*14,Ee=((O.clientY-V.top)/V.height-.5)*-10}),_t.addEventListener("pointerleave",()=>Ee=te=0),new IntersectionObserver(([O])=>Ht=O.isIntersecting).observe(_t);let E=0,K=0;(function O(){if(requestAnimationFrame(O),!Ht&&J!==-1)return;!l&&performance.now()>Zt&&(se-=.05),ce+=(se-ce)*(l?1:.07),E+=(Ee-E)*.08,K+=(te-K)*.08,yt.style.transform=`rotateX(${16+E}deg) rotateY(${K}deg)`;const V=_t.clientWidth,Q=_t.clientHeight,X=V/2,ot=Q/2,gt=Math.min(V*.36,230),wt=gt*.8;Vt.setAttribute("viewBox",`0 0 ${V} ${Q}`),dt.setAttribute("cx",X),dt.setAttribute("cy",ot),dt.setAttribute("rx",gt),dt.setAttribute("ry",wt);let w=0,R=-1;$t.forEach((U,z)=>{const G=(z*72+ce-90)*Math.PI/180,ht=Math.cos(G)*gt,ft=Math.sin(G)*wt,Rt=(1-Math.sin(G))/2;U.style.transform=`translate(${ht.toFixed(1)}px,${ft.toFixed(1)}px) scale(${(.86+.14*Rt).toFixed(3)})`,U.style.opacity=(.5+.5*Rt).toFixed(3);const bt=kt[z];bt.setAttribute("x1",X),bt.setAttribute("y1",ot),bt.setAttribute("x2",X+ht),bt.setAttribute("y2",ot+ft),Rt>R&&(R=Rt,w=z)}),w!==J&&(J=w,$t.forEach((U,z)=>U.classList.toggle("front",z===w)),kt.forEach((U,z)=>U.classList.toggle("on",z===w)),a("#tool-title").textContent=St[w][1],a("#tool-desc").textContent=St[w][2])})();const it=a("#switch"),ut=a("#net"),lt=a("#state");function Ft(O){it.setAttribute("aria-checked",O),ut.classList.toggle("offline",O),t(".node.remote em").forEach(V=>V.textContent=O?V.dataset.off:V.dataset.on),lt.textContent=O?"Offline mode blocks OSAT’s non-local network requests and pauses connected services. Your notes and built-in AI keep working.":"Online connections are a choice. If you choose a cloud model, its provider receives your prompt and included context."}it.addEventListener("click",()=>Ft(it.getAttribute("aria-checked")!=="true")),(()=>{const O=a("#bot");let V;try{V=new oc({canvas:O,alpha:!0,antialias:!0})}catch{return}V.setPixelRatio(Math.min(devicePixelRatio||1,2));const Q=new Th,X=new Dn(32,1,.1,50);X.position.set(0,.1,9.5),Q.add(new Hx(14673663,2759714,1.05));const ot=new kh(16767421,1.5);ot.position.set(3,4,5),Q.add(ot);const gt=new kh(5999871,1.4);gt.position.set(-4,2,-3),Q.add(gt);const wt=new Us({color:15328474,roughness:.62}),w=new Us({color:13222580,roughness:.7}),R=new hr;Q.add(R);const U=new Xe(new rs(1,64,64),wt);U.scale.set(1.3,1,1.05),R.add(U);const z=new Xe(new rs(1,64,32,Math.PI/2-.78,1.56,Math.PI/2-.5,1),new Us({color:1053468,roughness:.25,metalness:.2}));z.scale.set(1.3*1.012,1.012,1.05*1.012),R.add(z);const G=new Ea({color:9417983}),ht=new hr;R.add(ht),[-.34,.34].forEach(Nt=>{const Bt=new Xe(new Wc(.085,.16,8,16),G);Bt.position.set(Nt,.06,1.07),ht.add(Bt)});const ft=new Xe(new Pa(.14,.025,8,24,Math.PI),G);ft.rotation.z=Math.PI,ft.position.set(0,-.2,1.07),R.add(ft),[-1,1].forEach(Nt=>{const Bt=new Xe(new Ca(.22,.22,.2,32),w);Bt.rotation.z=Math.PI/2,Bt.position.set(Nt*1.3,0,0),R.add(Bt)});const Rt=new Xe(new Ca(.03,.03,.45,12),w);Rt.position.y=1.18,R.add(Rt);const bt=new Us({color:16738859,emissive:16738859,emissiveIntensity:1}),Ut=new Xe(new rs(.11,24,24),bt);Ut.position.y=1.45,R.add(Ut);const Gt=new Xe(new rs(1,48,48),wt);Gt.scale.set(.85,.55,.7),Gt.position.y=-1.35,R.add(Gt);const zt=new Xe(new Pa(1.95,.012,8,120),new Ea({color:5999871,transparent:!0,opacity:.5}));zt.rotation.x=1.25,Q.add(zt);const qt=["#f2d974","#bfe3c8","#f3c9a0"].map((Nt,Bt)=>{const le=new Xe(new As(.34,.34,.02),new Us({color:Nt,roughness:.8}));return Q.add(le),{n:le,o:Bt*2.1}});let ee=0,pe=0,ze=0,Wt=0,Ot=!1;addEventListener("pointermove",Nt=>{const Bt=O.getBoundingClientRect();ee=e((Nt.clientX-(Bt.left+Bt.width/2))/innerWidth*2,-1,1),pe=e((Nt.clientY-(Bt.top+Bt.height/2))/innerHeight*2,-1,1)},{passive:!0}),new IntersectionObserver(([Nt])=>Ot=Nt.isIntersecting).observe(O);function Fe(){const Nt=O.clientWidth;V.setSize(Nt,Nt,!1)}Fe(),addEventListener("resize",Fe);const It=new Uh;let ne=2;(function Nt(){if(requestAnimationFrame(Nt),!Ot)return;const Bt=It.getElapsedTime();if(Wt+=(ee*.7-Wt)*.07,ze+=(pe*.4-ze)*.07,R.rotation.set(ze,Wt,-Wt*.1),R.position.y=l?0:Math.sin(Bt*1.3)*.08,ht.position.set(ee*.05,-pe*.03,0),Bt>ne){const le=Bt-ne;ht.scale.y=le<.16?Math.abs(Math.cos(le/.16*Math.PI))*.9+.1:1,le>.16&&(ne=Bt+2.5+Math.random()*3)}bt.emissiveIntensity=.7+Math.sin(Bt*3)*.5,zt.rotation.z=Bt*.2,qt.forEach(({n:le,o:ie})=>{const me=Bt*.5+ie;le.position.set(Math.cos(me)*2,Math.sin(me)*.6+.1,Math.sin(me)*1.4),le.rotation.set(Bt,Bt*.7,0)}),V.render(Q,X)})()})(),c&&!l&&t(".card").forEach(O=>{O.addEventListener("pointermove",V=>{const Q=O.getBoundingClientRect(),X=(V.clientX-Q.left)/Q.width,ot=(V.clientY-Q.top)/Q.height;O.style.setProperty("--gx",X*100+"%"),O.style.setProperty("--gy",ot*100+"%"),O.style.transform=`rotateX(${(.5-ot)*8}deg) rotateY(${(X-.5)*10}deg)`}),O.addEventListener("pointerleave",()=>O.style.transform="")});const pt=a("#demo"),tt=a("#demo-video");a("#play").addEventListener("click",()=>{pt.showModal(),tt.play().catch(()=>{})}),pt.addEventListener("close",()=>tt.pause());let Et=0;const Mt=a("#brief-form"),Pt=["What would you like to do?","What’s getting in the way?","Where can I reach you?"];function Dt(){Mt.querySelectorAll("[data-step]").forEach(O=>O.hidden=+O.dataset.step!==Et),Mt.querySelectorAll(".steps i").forEach((O,V)=>O.classList.toggle("on",V<=Et)),a("#step-title").textContent=Pt[Et],a("#step-count").textContent=`Project brief · ${Et+1} of 3`,a("#back").hidden=Et===0,a("#next-step").textContent=Et===2?"Send my brief ↗":"Continue →"}const Lt=a("#next-step"),Xt=a("#back"),Kt=a("#form-error");let ue=!1;Mt.addEventListener("submit",async O=>{O.preventDefault();const V=[...Mt.querySelectorAll(`[data-step="${Et}"] [required]`)].find(Q=>!Q.checkValidity());if(V){V.reportValidity();return}if(Et<2){Et++,Dt(),a("#step-title").focus();return}if(!ue){ue=!0,Lt.disabled=Xt.disabled=!0,Lt.textContent="Sending…",Kt.hidden=!0;try{a("#done-msg").textContent=await DM(Object.fromEntries(new FormData(Mt))),Mt.hidden=!0,a("#done").hidden=!1}catch(Q){Kt.textContent=Q.message,Kt.hidden=!1}finally{ue=!1,Lt.disabled=Xt.disabled=!1,Mt.hidden||Dt()}}}),a("#back").addEventListener("click",()=>{Et--,Dt(),a("#step-title").focus()});const D=a("#brief");function Z(O){D.style.setProperty("--d",O.toFixed(3)),D.style.setProperty("--d1",s("#0b0e1a","#2a3157",O)),D.style.setProperty("--d2",s("#121833","#c98a8a",O)),D.style.setProperty("--d3",s("#141a33","#f4c49c",O))}Z(.8),[...a("#words").childNodes].forEach(O=>{if(O.nodeType!==3)return;const V=document.createDocumentFragment();O.textContent.split(/\s+/).filter(Boolean).forEach(Q=>{const X=document.createElement("span");X.className="w",X.textContent=Q,V.append(X)}),O.replaceWith(V)}),a("#wordmark").innerHTML=[..."McCreery.ai"].map(O=>`<span>${O}</span>`).join(""),x(),L(),ct(),at();const mt=a("#loader");if(l){mt.remove();return}u.registerPlugin(f);let vt=null;{vt=new CM({lerp:.09,smoothWheel:!0}),vt.on("scroll",f.update),u.ticker.add(V=>vt.raf(V*1e3)),u.ticker.lagSmoothing(0);const O=u.quickTo("#notes-band","skewX",{duration:.5,ease:"power3"});vt.on("scroll",({velocity:V})=>O(e(-V*.3,-8,8)))}document.addEventListener("click",O=>{const V=O.target.closest('a[href^="#"]');if(!V||!vt)return;const Q=document.querySelector(V.getAttribute("href"));Q&&(O.preventDefault(),vt.scrollTo(Q,{offset:-68,duration:1.6}))}),c&&t(".mag").forEach(O=>{const V=u.quickTo(O,"x",{duration:.4,ease:"power3"}),Q=u.quickTo(O,"y",{duration:.4,ease:"power3"});O.addEventListener("pointermove",X=>{const ot=O.getBoundingClientRect();V((X.clientX-ot.left-ot.width/2)*.25),Q((X.clientY-ot.top-ot.height/2)*.35)}),O.addEventListener("pointerleave",()=>{V(0),Q(0)})}),vt&&vt.stop(),document.body.classList.add("locked");const Yt=mt.querySelector(".word");Yt.innerHTML=[..."McCreery.ai"].map(O=>`<span>${O}</span>`).join("");const fe={n:0},de=a("#ld-n");u.set(".hero h1 .ln > span",{yPercent:115}),u.set(".hl-in",{opacity:0,y:24}),u.set("#cardwrap",{y:160,opacity:0}),u.timeline().from(".ld-line",{scaleX:0,transformOrigin:"50% 50%",duration:.9,ease:"power3.inOut"}).from(".ld-sun",{attr:{cy:60},duration:1.2,ease:"power3.out"},"-=.35").from(".ld-rings circle",{scale:.3,opacity:0,transformOrigin:"50% 50%",stagger:.12,duration:1,ease:"power2.out"},"-=1").from(Yt.children,{yPercent:110,stagger:.03,duration:.6,ease:"power3.out"},.3).from("#loader .cap",{opacity:0,duration:.5},.4).to(fe,{n:100,duration:2.1,ease:"power2.inOut",onUpdate:()=>{de.textContent=String(Math.round(fe.n)).padStart(2,"0")}},0).to("#loader .mark, #loader .cap, #loader .count, #loader .word",{opacity:0,duration:.35},"+=.1").to("#loader .top",{yPercent:-100,duration:1.1,ease:"expo.inOut"},"<.1").to("#loader .bot",{yPercent:100,duration:1.1,ease:"expo.inOut"},"<").to(".hero h1 .ln > span",{yPercent:0,duration:1.2,stagger:.1,ease:"expo.out"},"-=.45").to(".hl-in",{opacity:1,y:0,duration:.8,stagger:.08,ease:"power3.out"},"-=.9").to("#cardwrap",{y:0,opacity:1,duration:1.3,ease:"expo.out",clearProps:"transform,opacity"},"-=1").add(()=>{mt.remove(),document.body.classList.remove("locked"),vt&&vt.start(),f.refresh()}),u.fromTo("#words .w",{opacity:.14},{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:"#words",start:"top 80%",end:"bottom 45%",scrub:!0}});const je=u.matchMedia();je.add("(min-width: 900px)",()=>{const O=a("#day"),V=a("#day-track"),Q=a("#arc"),X=a("#arc-sun"),ot=Q.getTotalLength();O.classList.add("horizontal"),x();const gt=()=>V.scrollWidth-innerWidth,wt=u.to(V,{x:()=>-gt(),ease:"none",scrollTrigger:{trigger:"#day-pin",start:"top top",end:()=>"+="+gt(),pin:!0,scrub:1,invalidateOnRefresh:!0,onUpdate:w=>{const R=Q.getPointAtLength(w.progress*ot);X.setAttribute("cx",R.x),X.setAttribute("cy",R.y),X.setAttribute("fill",w.progress<.7?"#ff6a2b":"#e8ecff")}}});return t(".panel").forEach((w,R)=>{R&&(u.from(w.querySelector(".shot, .pan"),{yPercent:20,opacity:0,ease:"power2.out",scrollTrigger:{trigger:w,containerAnimation:wt,start:"left 85%",end:"left 35%",scrub:!0}}),u.from(w.querySelectorAll(".copy > *"),{x:90,opacity:0,stagger:.05,ease:"power2.out",scrollTrigger:{trigger:w,containerAnimation:wt,start:"left 80%",end:"left 30%",scrub:!0}}))}),t(".panel .ssun").forEach(w=>u.fromTo(w,{y:40},{y:-30,ease:"none",scrollTrigger:{trigger:w.closest(".panel"),containerAnimation:wt,start:"left right",end:"right left",scrub:!0}})),u.fromTo("#sky-img",{x:0},{x:()=>-(a("#sky-img").offsetWidth-a("#sky-img").parentElement.offsetWidth),ease:"none",scrollTrigger:{trigger:"#connections",containerAnimation:wt,start:"left 60%",end:"right right",scrub:!0,invalidateOnRefresh:!0}}),u.from("#capture .scene",{clipPath:"inset(20% 10% 20% 10% round 24px)",ease:"power2.out",scrollTrigger:{trigger:"#day-pin",start:"top 85%",end:"top 20%",scrub:!0}}),()=>O.classList.remove("horizontal")}),je.add("(max-width: 899px)",()=>{t(".scene").forEach(O=>u.from(O,{clipPath:"inset(18% 8% 18% 8% round 24px)",ease:"power2.out",scrollTrigger:{trigger:O,start:"top 92%",end:"top 45%",scrub:!0}}))}),t(".statement .tag, .day-head .tag, .h2, .display, .kick p, .svc, .card, .net, .switch, .form-card, .work-title").forEach(O=>{u.from(O,{y:60,opacity:0,duration:1.1,ease:"expo.out",clearProps:"transform,opacity",scrollTrigger:{trigger:O,start:"top 90%",once:!0}})}),u.from(".net .node",{scale:.4,opacity:0,stagger:.07,duration:.8,ease:"back.out(1.6)",clearProps:"opacity,scale,transform",scrollTrigger:{trigger:"#net",start:"top 75%",once:!0}}),f.create({trigger:"#net",start:"top 45%",once:!0,onEnter:()=>setTimeout(()=>Ft(!0),900)}),u.from("#carousel-wrap",{rotateX:50,scale:.7,opacity:0,duration:1.6,ease:"expo.out",scrollTrigger:{trigger:"#carousel-wrap",start:"top 85%",once:!0}}),u.from("#bot-stage",{scale:.7,opacity:0,duration:1.4,ease:"expo.out",scrollTrigger:{trigger:"#bot-stage",start:"top 85%",once:!0}}),Z(0),f.create({trigger:"#brief",start:"top 80%",end:"bottom bottom",scrub:!0,onUpdate:O=>Z(O.progress)}),u.from("#wordmark span",{yPercent:100,stagger:.04,duration:1.1,ease:"expo.out",scrollTrigger:{trigger:"footer",start:"top 92%",once:!0}}),addEventListener("load",()=>f.refresh())})();
