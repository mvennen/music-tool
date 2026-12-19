var QO=Object.create;var Xx=Object.defineProperty;var JO=Object.getOwnPropertyDescriptor;var ZO=Object.getOwnPropertyNames;var eP=Object.getPrototypeOf,tP=Object.prototype.hasOwnProperty;var Ee=(r,e)=>()=>(e||r((e={exports:{}}).exports,e),e.exports),Se=(r,e)=>{for(var t in e)Xx(r,t,{get:e[t],enumerable:!0})},rP=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of ZO(e))!tP.call(r,o)&&o!==t&&Xx(r,o,{get:()=>e[o],enumerable:!(n=JO(e,o))||n.enumerable});return r};var ru=(r,e,t)=>(t=r!=null?QO(eP(r)):{},rP(e||!r||!r.__esModule?Xx(t,"default",{value:r,enumerable:!0}):t,r));var GI=Ee((HY,WI)=>{WI.exports=Ge;var Ir=null;try{Ir=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Ge(r,e,t){this.low=r|0,this.high=e|0,this.unsigned=!!t}Ge.prototype.__isLong__;Object.defineProperty(Ge.prototype,"__isLong__",{value:!0});function rr(r){return(r&&r.__isLong__)===!0}Ge.isLong=rr;var DI={},FI={};function fi(r,e){var t,n,o;return e?(r>>>=0,(o=0<=r&&r<256)&&(n=FI[r],n)?n:(t=ze(r,(r|0)<0?-1:0,!0),o&&(FI[r]=t),t)):(r|=0,(o=-128<=r&&r<128)&&(n=DI[r],n)?n:(t=ze(r,r<0?-1:0,!1),o&&(DI[r]=t),t))}Ge.fromInt=fi;function Sr(r,e){if(isNaN(r))return e?mi:Cr;if(e){if(r<0)return mi;if(r>=BI)return VI}else{if(r<=-PI)return tr;if(r+1>=PI)return UI}return r<0?Sr(-r,e).neg():ze(r%bu|0,r/bu|0,e)}Ge.fromNumber=Sr;function ze(r,e,t){return new Ge(r,e,t)}Ge.fromBits=ze;var tm=Math.pow;function iy(r,e,t){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Cr;if(typeof e=="number"?(t=e,e=!1):e=!!e,t=t||10,t<2||36<t)throw RangeError("radix");var n;if((n=r.indexOf("-"))>0)throw Error("interior hyphen");if(n===0)return iy(r.substring(1),e,t).neg();for(var o=Sr(tm(t,8)),s=Cr,a=0;a<r.length;a+=8){var u=Math.min(8,r.length-a),c=parseInt(r.substring(a,a+u),t);if(u<8){var i=Sr(tm(t,u));s=s.mul(i).add(Sr(c))}else s=s.mul(o),s=s.add(Sr(c))}return s.unsigned=e,s}Ge.fromString=iy;function Or(r,e){return typeof r=="number"?Sr(r,e):typeof r=="string"?iy(r,e):ze(r.low,r.high,typeof e=="boolean"?e:r.unsigned)}Ge.fromValue=Or;var OI=65536,OP=1<<24,bu=OI*OI,BI=bu*bu,PI=BI/2,MI=fi(OP),Cr=fi(0);Ge.ZERO=Cr;var mi=fi(0,!0);Ge.UZERO=mi;var yu=fi(1);Ge.ONE=yu;var LI=fi(1,!0);Ge.UONE=LI;var ay=fi(-1);Ge.NEG_ONE=ay;var UI=ze(-1,2147483647,!1);Ge.MAX_VALUE=UI;var VI=ze(-1,-1,!0);Ge.MAX_UNSIGNED_VALUE=VI;var tr=ze(0,-2147483648,!1);Ge.MIN_VALUE=tr;var H=Ge.prototype;H.toInt=function(){return this.unsigned?this.low>>>0:this.low};H.toNumber=function(){return this.unsigned?(this.high>>>0)*bu+(this.low>>>0):this.high*bu+(this.low>>>0)};H.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(tr)){var t=Sr(e),n=this.div(t),o=n.mul(t).sub(this);return n.toString(e)+o.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var s=Sr(tm(e,6),this.unsigned),a=this,u="";;){var c=a.div(s),i=a.sub(c.mul(s)).toInt()>>>0,l=i.toString(e);if(a=c,a.isZero())return l+u;for(;l.length<6;)l="0"+l;u=""+l+u}};H.getHighBits=function(){return this.high};H.getHighBitsUnsigned=function(){return this.high>>>0};H.getLowBits=function(){return this.low};H.getLowBitsUnsigned=function(){return this.low>>>0};H.getNumBitsAbs=function(){if(this.isNegative())return this.eq(tr)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&!(e&1<<t);t--);return this.high!=0?t+33:t+1};H.isZero=function(){return this.high===0&&this.low===0};H.eqz=H.isZero;H.isNegative=function(){return!this.unsigned&&this.high<0};H.isPositive=function(){return this.unsigned||this.high>=0};H.isOdd=function(){return(this.low&1)===1};H.isEven=function(){return(this.low&1)===0};H.equals=function(e){return rr(e)||(e=Or(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low};H.eq=H.equals;H.notEquals=function(e){return!this.eq(e)};H.neq=H.notEquals;H.ne=H.notEquals;H.lessThan=function(e){return this.comp(e)<0};H.lt=H.lessThan;H.lessThanOrEqual=function(e){return this.comp(e)<=0};H.lte=H.lessThanOrEqual;H.le=H.lessThanOrEqual;H.greaterThan=function(e){return this.comp(e)>0};H.gt=H.greaterThan;H.greaterThanOrEqual=function(e){return this.comp(e)>=0};H.gte=H.greaterThanOrEqual;H.ge=H.greaterThanOrEqual;H.compare=function(e){if(rr(e)||(e=Or(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1};H.comp=H.compare;H.negate=function(){return!this.unsigned&&this.eq(tr)?tr:this.not().add(yu)};H.neg=H.negate;H.add=function(e){rr(e)||(e=Or(e));var t=this.high>>>16,n=this.high&65535,o=this.low>>>16,s=this.low&65535,a=e.high>>>16,u=e.high&65535,c=e.low>>>16,i=e.low&65535,l=0,p=0,m=0,f=0;return f+=s+i,m+=f>>>16,f&=65535,m+=o+c,p+=m>>>16,m&=65535,p+=n+u,l+=p>>>16,p&=65535,l+=t+a,l&=65535,ze(m<<16|f,l<<16|p,this.unsigned)};H.subtract=function(e){return rr(e)||(e=Or(e)),this.add(e.neg())};H.sub=H.subtract;H.multiply=function(e){if(this.isZero())return Cr;if(rr(e)||(e=Or(e)),Ir){var t=Ir.mul(this.low,this.high,e.low,e.high);return ze(t,Ir.get_high(),this.unsigned)}if(e.isZero())return Cr;if(this.eq(tr))return e.isOdd()?tr:Cr;if(e.eq(tr))return this.isOdd()?tr:Cr;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(MI)&&e.lt(MI))return Sr(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,o=this.high&65535,s=this.low>>>16,a=this.low&65535,u=e.high>>>16,c=e.high&65535,i=e.low>>>16,l=e.low&65535,p=0,m=0,f=0,d=0;return d+=a*l,f+=d>>>16,d&=65535,f+=s*l,m+=f>>>16,f&=65535,f+=a*i,m+=f>>>16,f&=65535,m+=o*l,p+=m>>>16,m&=65535,m+=s*i,p+=m>>>16,m&=65535,m+=a*c,p+=m>>>16,m&=65535,p+=n*l+o*i+s*c+a*u,p&=65535,ze(f<<16|d,p<<16|m,this.unsigned)};H.mul=H.multiply;H.divide=function(e){if(rr(e)||(e=Or(e)),e.isZero())throw Error("division by zero");if(Ir){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?Ir.div_u:Ir.div_s)(this.low,this.high,e.low,e.high);return ze(t,Ir.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?mi:Cr;var n,o,s;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return mi;if(e.gt(this.shru(1)))return LI;s=mi}else{if(this.eq(tr)){if(e.eq(yu)||e.eq(ay))return tr;if(e.eq(tr))return yu;var a=this.shr(1);return n=a.div(e).shl(1),n.eq(Cr)?e.isNegative()?yu:ay:(o=this.sub(e.mul(n)),s=n.add(o.div(e)),s)}else if(e.eq(tr))return this.unsigned?mi:Cr;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();s=Cr}for(o=this;o.gte(e);){n=Math.max(1,Math.floor(o.toNumber()/e.toNumber()));for(var u=Math.ceil(Math.log(n)/Math.LN2),c=u<=48?1:tm(2,u-48),i=Sr(n),l=i.mul(e);l.isNegative()||l.gt(o);)n-=c,i=Sr(n,this.unsigned),l=i.mul(e);i.isZero()&&(i=yu),s=s.add(i),o=o.sub(l)}return s};H.div=H.divide;H.modulo=function(e){if(rr(e)||(e=Or(e)),Ir){var t=(this.unsigned?Ir.rem_u:Ir.rem_s)(this.low,this.high,e.low,e.high);return ze(t,Ir.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))};H.mod=H.modulo;H.rem=H.modulo;H.not=function(){return ze(~this.low,~this.high,this.unsigned)};H.and=function(e){return rr(e)||(e=Or(e)),ze(this.low&e.low,this.high&e.high,this.unsigned)};H.or=function(e){return rr(e)||(e=Or(e)),ze(this.low|e.low,this.high|e.high,this.unsigned)};H.xor=function(e){return rr(e)||(e=Or(e)),ze(this.low^e.low,this.high^e.high,this.unsigned)};H.shiftLeft=function(e){return rr(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?ze(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):ze(0,this.low<<e-32,this.unsigned)};H.shl=H.shiftLeft;H.shiftRight=function(e){return rr(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?ze(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):ze(this.high>>e-32,this.high>=0?0:-1,this.unsigned)};H.shr=H.shiftRight;H.shiftRightUnsigned=function(e){if(rr(e)&&(e=e.toInt()),e&=63,e===0)return this;var t=this.high;if(e<32){var n=this.low;return ze(n>>>e|t<<32-e,t>>>e,this.unsigned)}else return e===32?ze(t,0,this.unsigned):ze(t>>>e-32,0,this.unsigned)};H.shru=H.shiftRightUnsigned;H.shr_u=H.shiftRightUnsigned;H.toSigned=function(){return this.unsigned?ze(this.low,this.high,!1):this};H.toUnsigned=function(){return this.unsigned?this:ze(this.low,this.high,!0)};H.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()};H.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]};H.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]};Ge.fromBytes=function(e,t,n){return n?Ge.fromBytesLE(e,t):Ge.fromBytesBE(e,t)};Ge.fromBytesLE=function(e,t){return new Ge(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)};Ge.fromBytesBE=function(e,t){return new Ge(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)}});var NS=Ee(()=>{});var _S=Ee(()=>{});var US=Ee((LS,nw)=>{(function(r,e,t){function n(u){var c=this,i=a();c.next=function(){var l=2091639*c.s0+c.c*23283064365386963e-26;return c.s0=c.s1,c.s1=c.s2,c.s2=l-(c.c=l|0)},c.c=1,c.s0=i(" "),c.s1=i(" "),c.s2=i(" "),c.s0-=i(u),c.s0<0&&(c.s0+=1),c.s1-=i(u),c.s1<0&&(c.s1+=1),c.s2-=i(u),c.s2<0&&(c.s2+=1),i=null}function o(u,c){return c.c=u.c,c.s0=u.s0,c.s1=u.s1,c.s2=u.s2,c}function s(u,c){var i=new n(u),l=c&&c.state,p=i.next;return p.int32=function(){return i.next()*4294967296|0},p.double=function(){return p()+(p()*2097152|0)*11102230246251565e-32},p.quick=p,l&&(typeof l=="object"&&o(l,i),p.state=function(){return o(i,{})}),p}function a(){var u=4022871197,c=function(i){i=String(i);for(var l=0;l<i.length;l++){u+=i.charCodeAt(l);var p=.02519603282416938*u;u=p>>>0,p-=u,p*=u,u=p>>>0,p-=u,u+=p*4294967296}return(u>>>0)*23283064365386963e-26};return c}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.alea=s})(LS,typeof nw=="object"&&nw,typeof define=="function"&&define)});var WS=Ee((VS,ow)=>{(function(r,e,t){function n(a){var u=this,c="";u.x=0,u.y=0,u.z=0,u.w=0,u.next=function(){var l=u.x^u.x<<11;return u.x=u.y,u.y=u.z,u.z=u.w,u.w^=u.w>>>19^l^l>>>8},a===(a|0)?u.x=a:c+=a;for(var i=0;i<c.length+64;i++)u.x^=c.charCodeAt(i)|0,u.next()}function o(a,u){return u.x=a.x,u.y=a.y,u.z=a.z,u.w=a.w,u}function s(a,u){var c=new n(a),i=u&&u.state,l=function(){return(c.next()>>>0)/4294967296};return l.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},l.int32=c.next,l.quick=l,i&&(typeof i=="object"&&o(i,c),l.state=function(){return o(c,{})}),l}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xor128=s})(VS,typeof ow=="object"&&ow,typeof define=="function"&&define)});var zS=Ee((GS,sw)=>{(function(r,e,t){function n(a){var u=this,c="";u.next=function(){var l=u.x^u.x>>>2;return u.x=u.y,u.y=u.z,u.z=u.w,u.w=u.v,(u.d=u.d+362437|0)+(u.v=u.v^u.v<<4^(l^l<<1))|0},u.x=0,u.y=0,u.z=0,u.w=0,u.v=0,a===(a|0)?u.x=a:c+=a;for(var i=0;i<c.length+64;i++)u.x^=c.charCodeAt(i)|0,i==c.length&&(u.d=u.x<<10^u.x>>>4),u.next()}function o(a,u){return u.x=a.x,u.y=a.y,u.z=a.z,u.w=a.w,u.v=a.v,u.d=a.d,u}function s(a,u){var c=new n(a),i=u&&u.state,l=function(){return(c.next()>>>0)/4294967296};return l.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},l.int32=c.next,l.quick=l,i&&(typeof i=="object"&&o(i,c),l.state=function(){return o(c,{})}),l}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xorwow=s})(GS,typeof sw=="object"&&sw,typeof define=="function"&&define)});var qS=Ee((HS,aw)=>{(function(r,e,t){function n(a){var u=this;u.next=function(){var i=u.x,l=u.i,p,m,f;return p=i[l],p^=p>>>7,m=p^p<<24,p=i[l+1&7],m^=p^p>>>10,p=i[l+3&7],m^=p^p>>>3,p=i[l+4&7],m^=p^p<<7,p=i[l+7&7],p=p^p<<13,m^=p^p<<9,i[l]=m,u.i=l+1&7,m};function c(i,l){var p,m,f=[];if(l===(l|0))m=f[0]=l;else for(l=""+l,p=0;p<l.length;++p)f[p&7]=f[p&7]<<15^l.charCodeAt(p)+f[p+1&7]<<13;for(;f.length<8;)f.push(0);for(p=0;p<8&&f[p]===0;++p);for(p==8?m=f[7]=-1:m=f[p],i.x=f,i.i=0,p=256;p>0;--p)i.next()}c(u,a)}function o(a,u){return u.x=a.x.slice(),u.i=a.i,u}function s(a,u){a==null&&(a=+new Date);var c=new n(a),i=u&&u.state,l=function(){return(c.next()>>>0)/4294967296};return l.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},l.int32=c.next,l.quick=l,i&&(i.x&&o(i,c),l.state=function(){return o(c,{})}),l}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xorshift7=s})(HS,typeof aw=="object"&&aw,typeof define=="function"&&define)});var jS=Ee((KS,iw)=>{(function(r,e,t){function n(a){var u=this;u.next=function(){var i=u.w,l=u.X,p=u.i,m,f;return u.w=i=i+1640531527|0,f=l[p+34&127],m=l[p=p+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=l[p]=f^m,u.i=p,f+(i^i>>>16)|0};function c(i,l){var p,m,f,d,g,h=[],x=128;for(l===(l|0)?(m=l,l=null):(l=l+"\0",m=0,x=Math.max(x,l.length)),f=0,d=-32;d<x;++d)l&&(m^=l.charCodeAt((d+32)%l.length)),d===0&&(g=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(g=g+1640531527|0,p=h[d&127]^=m+g,f=p==0?f+1:0);for(f>=128&&(h[(l&&l.length||0)&127]=-1),f=127,d=4*128;d>0;--d)m=h[f+34&127],p=h[f=f+1&127],m^=m<<13,p^=p<<17,m^=m>>>15,p^=p>>>12,h[f]=m^p;i.w=g,i.X=h,i.i=f}c(u,a)}function o(a,u){return u.i=a.i,u.w=a.w,u.X=a.X.slice(),u}function s(a,u){a==null&&(a=+new Date);var c=new n(a),i=u&&u.state,l=function(){return(c.next()>>>0)/4294967296};return l.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},l.int32=c.next,l.quick=l,i&&(i.X&&o(i,c),l.state=function(){return o(c,{})}),l}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xor4096=s})(KS,typeof iw=="object"&&iw,typeof define=="function"&&define)});var YS=Ee((XS,uw)=>{(function(r,e,t){function n(a){var u=this,c="";u.next=function(){var l=u.b,p=u.c,m=u.d,f=u.a;return l=l<<25^l>>>7^p,p=p-m|0,m=m<<24^m>>>8^f,f=f-l|0,u.b=l=l<<20^l>>>12^p,u.c=p=p-m|0,u.d=m<<16^p>>>16^f,u.a=f-l|0},u.a=0,u.b=0,u.c=-1640531527,u.d=1367130551,a===Math.floor(a)?(u.a=a/4294967296|0,u.b=a|0):c+=a;for(var i=0;i<c.length+20;i++)u.b^=c.charCodeAt(i)|0,u.next()}function o(a,u){return u.a=a.a,u.b=a.b,u.c=a.c,u.d=a.d,u}function s(a,u){var c=new n(a),i=u&&u.state,l=function(){return(c.next()>>>0)/4294967296};return l.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},l.int32=c.next,l.quick=l,i&&(typeof i=="object"&&o(i,c),l.state=function(){return o(c,{})}),l}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.tychei=s})(XS,typeof uw=="object"&&uw,typeof define=="function"&&define)});var QS=Ee(()=>{});var ZS=Ee((JS,vm)=>{(function(r,e,t){var n=256,o=6,s=52,a="random",u=t.pow(n,o),c=t.pow(2,s),i=c*2,l=n-1,p;function m(S,N,k){var A=[];N=N==!0?{entropy:!0}:N||{};var R=h(g(N.entropy?[S,v(e)]:S??x(),3),A),D=new f(A),M=function(){for(var B=D.g(o),V=u,G=0;B<c;)B=(B+G)*n,V*=n,G=D.g(1);for(;B>=i;)B/=2,V/=2,G>>>=1;return(B+G)/V};return M.int32=function(){return D.g(4)|0},M.quick=function(){return D.g(4)/4294967296},M.double=M,h(v(D.S),e),(N.pass||k||function(B,V,G,Z){return Z&&(Z.S&&d(Z,D),B.state=function(){return d(D,{})}),G?(t[a]=B,V):B})(M,R,"global"in N?N.global:this==t,N.state)}function f(S){var N,k=S.length,A=this,R=0,D=A.i=A.j=0,M=A.S=[];for(k||(S=[k++]);R<n;)M[R]=R++;for(R=0;R<n;R++)M[R]=M[D=l&D+S[R%k]+(N=M[R])],M[D]=N;(A.g=function(B){for(var V,G=0,Z=A.i,ae=A.j,ue=A.S;B--;)V=ue[Z=l&Z+1],G=G*n+ue[l&(ue[Z]=ue[ae=l&ae+V])+(ue[ae]=V)];return A.i=Z,A.j=ae,G})(n)}function d(S,N){return N.i=S.i,N.j=S.j,N.S=S.S.slice(),N}function g(S,N){var k=[],A=typeof S,R;if(N&&A=="object")for(R in S)try{k.push(g(S[R],N-1))}catch{}return k.length?k:A=="string"?S:S+"\0"}function h(S,N){for(var k=S+"",A,R=0;R<k.length;)N[l&R]=l&(A^=N[l&R]*19)+k.charCodeAt(R++);return v(N)}function x(){try{var S;return p&&(S=p.randomBytes)?S=S(n):(S=new Uint8Array(n),(r.crypto||r.msCrypto).getRandomValues(S)),v(S)}catch{var N=r.navigator,k=N&&N.plugins;return[+new Date,r,k,r.screen,v(e)]}}function v(S){return String.fromCharCode.apply(0,S)}if(h(t.random(),e),typeof vm=="object"&&vm.exports){vm.exports=m;try{p=QS()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):t["seed"+a]=m})(typeof self<"u"?self:JS,[],Math)});var tC=Ee((kpe,eC)=>{var wL=US(),vL=WS(),IL=zS(),SL=qS(),CL=jS(),TL=YS(),Ii=ZS();Ii.alea=wL;Ii.xor128=vL;Ii.xorwow=IL;Ii.xorshift7=SL;Ii.xor4096=CL;Ii.tychei=TL;eC.exports=Ii});var Hv=Ee(()=>{});var qv=Ee(()=>{});var BF=Ee(()=>{});var LF=Ee(()=>{});var UF=Ee(()=>{});var VF=Ee((Jd,jv)=>{var Kv=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),function(e){e=e||{};function t(){return Fe.buffer!=Nt&&_t(Fe.buffer),lp}function n(){return Fe.buffer!=Nt&&_t(Fe.buffer),pp}function o(){return Fe.buffer!=Nt&&_t(Fe.buffer),mp}function s(){return Fe.buffer!=Nt&&_t(Fe.buffer),fp}function a(){return Fe.buffer!=Nt&&_t(Fe.buffer),dp}function u(){return Fe.buffer!=Nt&&_t(Fe.buffer),hp}function c(){return Fe.buffer!=Nt&&_t(Fe.buffer),gp}var i=typeof e<"u"?e:{},l,p;i.ready=new Promise(function(E,F){l=E,p=F});var m;typeof process<"u"&&process.listeners&&(m={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var f=Object.assign({},i),d=[],g="./this.program",h=(E,F)=>{throw F},x=typeof window=="object",v=typeof importScripts=="function",S=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",N=i.ENVIRONMENT_IS_PTHREAD||!1,k="";function A(E){return i.locateFile?i.locateFile(E,k):k+E}var R,D,M,B;function V(E){if(E instanceof Js)return;ce("exiting due to exception: "+E)}if(S){var G=Hv(),Z=qv();v?k=Z.dirname(k)+"/":k=__dirname+"/",R=(F,z)=>(F=Yi(F)?new URL(F):Z.normalize(F),G.readFileSync(F,z?void 0:"utf8")),M=F=>{var z=R(F,!0);return z.buffer||(z=new Uint8Array(z)),z},D=(F,z,oe)=>{F=Yi(F)?new URL(F):Z.normalize(F),G.readFile(F,function(fe,me){fe?oe(fe):z(me.buffer)})},process.argv.length>1&&(g=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),process.on("uncaughtException",function(F){if(!(F instanceof Js))throw F}),process.on("unhandledRejection",function(F){throw F}),h=(F,z)=>{if(Ys())throw process.exitCode=F,z;V(z),process.exit(F)},i.inspect=function(){return"[Emscripten Module object]"};let E;try{E=BF()}catch(F){throw console.error('The "worker_threads" module is not supported in this node.js build - perhaps a newer version is needed?'),F}global.Worker=E.Worker}else(x||v)&&(v?k=self.location.href:typeof document<"u"&&document.currentScript&&(k=document.currentScript.src),typeof r<"u"&&r&&(k=r),k.indexOf("blob:")!==0?k=k.substr(0,k.replace(/[?#].*/,"").lastIndexOf("/")+1):k="",S||(R=E=>{var F=new XMLHttpRequest;return F.open("GET",E,!1),F.send(null),F.responseText},v&&(M=E=>{var F=new XMLHttpRequest;return F.open("GET",E,!1),F.responseType="arraybuffer",F.send(null),new Uint8Array(F.response)}),D=(E,F,z)=>{var oe=new XMLHttpRequest;oe.open("GET",E,!0),oe.responseType="arraybuffer",oe.onload=()=>{if(oe.status==200||oe.status==0&&oe.response){F(oe.response);return}z()},oe.onerror=z,oe.send(null)}),B=E=>document.title=E);S&&typeof performance>"u"&&(global.performance=LF().performance);var ae=console.log.bind(console),ue=console.warn.bind(console);S&&(ae=E=>G.writeSync(1,E+`
`),ue=E=>G.writeSync(2,E+`
`));var Ae=i.print||ae,ce=i.printErr||ue;Object.assign(i,f),f=null,i.arguments&&(d=i.arguments),i.thisProgram&&(g=i.thisProgram),i.quit&&(h=i.quit);var De=4,Qe=Atomics.load,ct=Atomics.store,Ft=Atomics.compareExchange,et;i.wasmBinary&&(et=i.wasmBinary);var st=i.noExitRuntime||!0;typeof WebAssembly!="object"&&Qs("no native wasm support detected");var Fe,vr,mr=!1,wn;function lc(E,F){E||Qs(F)}var pc=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function fh(E,F,z){F>>>=0;for(var oe=F+z,fe=F;E[fe]&&!(fe>=oe);)++fe;if(fe-F>16&&E.buffer&&pc)return pc.decode(E.buffer instanceof SharedArrayBuffer?E.slice(F,fe):E.subarray(F,fe));for(var me="";F<fe;){var j=E[F++];if(!(j&128)){me+=String.fromCharCode(j);continue}var re=E[F++]&63;if((j&224)==192){me+=String.fromCharCode((j&31)<<6|re);continue}var Je=E[F++]&63;if((j&240)==224?j=(j&15)<<12|re<<6|Je:j=(j&7)<<18|re<<12|Je<<6|E[F++]&63,j<65536)me+=String.fromCharCode(j);else{var dr=j-65536;me+=String.fromCharCode(55296|dr>>10,56320|dr&1023)}}return me}function ip(E,F){return E>>>=0,E?fh(n(),E,F):""}function up(E,F,z,oe){if(z>>>=0,!(oe>0))return 0;for(var fe=z,me=z+oe-1,j=0;j<E.length;++j){var re=E.charCodeAt(j);if(re>=55296&&re<=57343){var Je=E.charCodeAt(++j);re=65536+((re&1023)<<10)|Je&1023}if(re<=127){if(z>=me)break;F[z++>>>0]=re}else if(re<=2047){if(z+1>=me)break;F[z++>>>0]=192|re>>6,F[z++>>>0]=128|re&63}else if(re<=65535){if(z+2>=me)break;F[z++>>>0]=224|re>>12,F[z++>>>0]=128|re>>6&63,F[z++>>>0]=128|re&63}else{if(z+3>=me)break;F[z++>>>0]=240|re>>18,F[z++>>>0]=128|re>>12&63,F[z++>>>0]=128|re>>6&63,F[z++>>>0]=128|re&63}}return F[z>>>0]=0,z-fe}function cp(E,F,z){return up(E,n(),F,z)}var Nt,lp,pp,mp,dh,fp,dp,hp,gp;N&&(Nt=i.buffer);function _t(E){Nt=E,i.HEAP8=lp=new Int8Array(E),i.HEAP16=mp=new Int16Array(E),i.HEAP32=fp=new Int32Array(E),i.HEAPU8=pp=new Uint8Array(E),i.HEAPU16=dh=new Uint16Array(E),i.HEAPU32=dp=new Uint32Array(E),i.HEAPF32=hp=new Float32Array(E),i.HEAPF64=gp=new Float64Array(E)}var Ki=i.INITIAL_MEMORY||16777216;if(N)Fe=i.wasmMemory,Nt=i.buffer;else if(i.wasmMemory)Fe=i.wasmMemory;else if(Fe=new WebAssembly.Memory({initial:Ki/65536,maximum:65536,shared:!0}),!(Fe.buffer instanceof SharedArrayBuffer))throw ce("requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag"),S&&ce("(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)"),Error("bad memory");Fe&&(Nt=Fe.buffer),Ki=Nt.byteLength,_t(Nt);var go,xp=[],yp=[],xo=[],hh=!1;function Ys(){return st}function ji(){if(i.preRun)for(typeof i.preRun=="function"&&(i.preRun=[i.preRun]);i.preRun.length;)gh(i.preRun.shift());fc(xp)}function kt(){hh=!0,!N&&fc(yp)}function bp(){if(!N){if(i.postRun)for(typeof i.postRun=="function"&&(i.postRun=[i.postRun]);i.postRun.length;)dI(i.postRun.shift());fc(xo)}}function gh(E){xp.unshift(E)}function xh(E){yp.unshift(E)}function dI(E){xo.unshift(E)}var yo=0,Xi=null,vn=null;function yh(E){yo++,i.monitorRunDependencies&&i.monitorRunDependencies(yo)}function wp(E){if(yo--,i.monitorRunDependencies&&i.monitorRunDependencies(yo),yo==0&&(Xi!==null&&(clearInterval(Xi),Xi=null),vn)){var F=vn;vn=null,F()}}function Qs(E){i.onAbort&&i.onAbort(E),E="Aborted("+E+")",ce(E),mr=!0,wn=1,E+=". Build with -sASSERTIONS for more info.";var F=new WebAssembly.RuntimeError(E);throw p(F),F}var bh="data:application/octet-stream;base64,";function vp(E){return E.startsWith(bh)}function Yi(E){return E.startsWith("file://")}var Et;Et="tfjs-backend-wasm-threaded-simd.wasm",vp(Et)||(Et=A(Et));function Ip(E){try{if(E==Et&&et)return new Uint8Array(et);if(M)return M(E);throw"both async and sync fetching of the wasm failed"}catch(F){Qs(F)}}function wh(){if(!et&&(x||v)){if(typeof fetch=="function"&&!Yi(Et))return fetch(Et,{credentials:"same-origin"}).then(function(E){if(!E.ok)throw"failed to load wasm binary file at '"+Et+"'";return E.arrayBuffer()}).catch(function(){return Ip(Et)});if(D)return new Promise(function(E,F){D(Et,function(z){E(new Uint8Array(z))},F)})}return Promise.resolve().then(function(){return Ip(Et)})}function vh(){var E={env:Op,wasi_snapshot_preview1:Op};function F(j,re){var Je=j.exports;if(i.asm=Je,$h(i.asm._emscripten_tls_init),go=i.asm.__indirect_function_table,xh(i.asm.__wasm_call_ctors),vr=re,!N){var dr=pe.unusedWorkers.length;pe.unusedWorkers.forEach(function(Sn){pe.loadWasmModuleToWorker(Sn,function(){--dr||wp("wasm-instantiate")})})}}N||yh("wasm-instantiate");function z(j){F(j.instance,j.module)}function oe(j){return wh().then(function(re){return WebAssembly.instantiate(re,E)}).then(function(re){return re}).then(j,function(re){ce("failed to asynchronously prepare wasm: "+re),Qs(re)})}function fe(){return!et&&typeof WebAssembly.instantiateStreaming=="function"&&!vp(Et)&&!Yi(Et)&&!S&&typeof fetch=="function"?fetch(Et,{credentials:"same-origin"}).then(function(j){var re=WebAssembly.instantiateStreaming(j,E);return re.then(z,function(Je){return ce("wasm streaming compile failed: "+Je),ce("falling back to ArrayBuffer instantiation"),oe(z)})}):oe(z)}if(i.instantiateWasm)try{var me=i.instantiateWasm(E,F);return me}catch(j){ce("Module.instantiateWasm callback failed with error: "+j),p(j)}return fe().catch(p),{}}var hI,gI,Sp={};function Js(E){this.name="ExitStatus",this.message="Program terminated with exit("+E+")",this.status=E}function Ih(E){var F=pe.pthreads[E];delete pe.pthreads[E],F.terminate(),qx(E),pe.runningWorkers.splice(pe.runningWorkers.indexOf(F),1),F.pthread_ptr=0}function Sh(E){var F=pe.pthreads[E];F.postMessage({cmd:"cancel"})}function mc(E){var F=pe.pthreads[E];lc(F),pe.returnWorkerToPool(F)}function Ch(E){var F=pe.getNewWorker();if(!F)return 6;pe.runningWorkers.push(F),pe.pthreads[E.pthread_ptr]=F,F.pthread_ptr=E.pthread_ptr;var z={cmd:"run",start_routine:E.startRoutine,arg:E.arg,pthread_ptr:E.pthread_ptr};return F.runPthread=()=>{S&&F.ref(),F.postMessage(z,E.transferList),delete F.runPthread},F.loaded&&F.runPthread(),0}var Cp={varargs:void 0,get:function(){Cp.varargs+=4;var E=s()[Cp.varargs-4>>>2];return E},getStr:function(E){var F=ip(E);return F}};function Tp(E){if(N)return bo(1,1,E);wn=E,Ys()||(pe.terminateAllThreads(),i.onExit&&i.onExit(E),mr=!0),h(E,new Js(E))}function Th(E,F){if(wn=E,!F&&N)throw _p(E),"unwind";Tp(E)}var Np=Th;function Nh(E){if(E instanceof Js||E=="unwind")return wn;h(1,E)}var pe={unusedWorkers:[],runningWorkers:[],tlsInitFunctions:[],pthreads:{},init:function(){N?pe.initWorker():pe.initMainThread()},initMainThread:function(){for(var E=8;E--;)pe.allocateUnusedWorker()},initWorker:function(){st=!1},setExitStatus:function(E){wn=E},terminateAllThreads:function(){for(var E of Object.values(pe.pthreads))pe.returnWorkerToPool(E);for(var E of pe.unusedWorkers)E.terminate();pe.unusedWorkers=[]},returnWorkerToPool:function(E){var F=E.pthread_ptr;delete pe.pthreads[F],pe.unusedWorkers.push(E),pe.runningWorkers.splice(pe.runningWorkers.indexOf(E),1),E.pthread_ptr=0,S&&E.unref(),qx(F)},receiveObjectTransfer:function(E){},threadInitTLS:function(){pe.tlsInitFunctions.forEach(E=>E())},loadWasmModuleToWorker:function(E,F){E.onmessage=me=>{var j=me.data,re=j.cmd;if(E.pthread_ptr&&(pe.currentProxiedOperationCallerThread=E.pthread_ptr),j.targetThread&&j.targetThread!=Vp()){var Je=pe.pthreads[j.targetThread];Je?Je.postMessage(j,j.transferList):ce('Internal error! Worker sent a message "'+re+'" to target pthread '+j.targetThread+", but that thread no longer exists!"),pe.currentProxiedOperationCallerThread=void 0;return}re==="processProxyingQueue"?dc(j.queue):re==="spawnThread"?Ch(j):re==="cleanupThread"?mc(j.thread):re==="killThread"?Ih(j.thread):re==="cancelThread"?Sh(j.thread):re==="loaded"?(E.loaded=!0,S&&E.unref(),F&&F(E),E.runPthread&&E.runPthread()):re==="print"?Ae("Thread "+j.threadId+": "+j.text):re==="printErr"?ce("Thread "+j.threadId+": "+j.text):re==="alert"?alert("Thread "+j.threadId+": "+j.text):j.target==="setimmediate"?E.postMessage(j):re==="callHandler"?i[j.handler](...j.args):re&&ce("worker sent an unknown command "+re),pe.currentProxiedOperationCallerThread=void 0},E.onerror=me=>{var j="worker sent an error!";throw ce(j+" "+me.filename+":"+me.lineno+": "+me.message),me},S&&(E.on("message",function(me){E.onmessage({data:me})}),E.on("error",function(me){E.onerror(me)}),E.on("detachedExit",function(){}));var z=[],oe=["onExit","onAbort","print","printErr"];for(var fe of oe)i.hasOwnProperty(fe)&&z.push(fe);E.postMessage({cmd:"load",handlers:z,urlOrBlob:i.mainScriptUrlOrBlob||r,wasmMemory:Fe,wasmModule:vr})},allocateUnusedWorker:function(){var E,F=A("tfjs-backend-wasm-threaded-simd.worker.js");E=new Worker(F),pe.unusedWorkers.push(E)},getNewWorker:function(){return pe.unusedWorkers.length==0&&(pe.allocateUnusedWorker(),pe.loadWasmModuleToWorker(pe.unusedWorkers[0])),pe.unusedWorkers.pop()}};i.PThread=pe;function fc(E){for(;E.length>0;)E.shift()(i)}function _h(){var E=Vp(),F=s()[E+52>>>2],z=s()[E+56>>>2],oe=F-z;II(F,oe),Wp(F)}i.establishStackSpace=_h;function _p(E){if(N)return bo(2,0,E);try{Np(E)}catch(F){Nh(F)}}var Qi=[];function kh(E){var F=Qi[E];return F||(E>=Qi.length&&(Qi.length=E+1),Qi[E]=F=go.get(E)),F}function Eh(E,F){var z=kh(E)(F);Ys()?pe.setExitStatus(z):vI(z)}i.invokeEntryPoint=Eh;function $h(E){pe.tlsInitFunctions.push(E)}function Ah(E){yI(E,!v,1,!x),pe.threadInitTLS()}function Rh(E){N?postMessage({cmd:"cleanupThread",thread:E}):mc(E)}function kp(E,F,z,oe){return N?bo(3,1,E,F,z,oe):Ep(E,F,z,oe)}function Ep(E,F,z,oe){if(typeof SharedArrayBuffer>"u")return ce("Current environment does not support SharedArrayBuffer, pthreads are not available!"),6;var fe=[],me=0;if(N&&(fe.length===0||me))return kp(E,F,z,oe);if(me)return me;var j={startRoutine:z,pthread_ptr:E,arg:oe,transferList:fe};return N?(j.cmd="spawnThread",postMessage(j,fe),0):Ch(j)}function Dh(){return 65536}var Fh=!0;function Oh(){return Fh}function dc(E){Atomics.store(s(),E>>2,1),Vp()&&wI(E),Atomics.compareExchange(s(),E>>2,1,0)}i.executeNotifiedProxyingQueue=dc;function Ph(E,F,z,oe){if(E==F)setTimeout(()=>dc(oe));else if(N)postMessage({targetThread:E,cmd:"processProxyingQueue",queue:oe});else{var fe=pe.pthreads[E];if(!fe)return;fe.postMessage({cmd:"processProxyingQueue",queue:oe})}return 1}function Mh(E,F,z){return-1}function Bh(){Qs("")}function Zs(E){Zs.shown||(Zs.shown={}),Zs.shown[E]||(Zs.shown[E]=1,S&&(E="warning: "+E),ce(E))}function Lh(){S||v||Zs("Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread")}function Uh(){return Date.now()}function $p(){return 4294901760}function Vh(){return $p()}var hc;S?hc=()=>{var E=process.hrtime();return E[0]*1e3+E[1]/1e6}:hc=()=>performance.timeOrigin+performance.now();function Wh(E,F,z){n().copyWithin(E>>>0,F>>>0,F+z>>>0)}function Gh(){return S?UF().cpus().length:navigator.hardwareConcurrency}function zh(E){var F=Kx(),z=E();return Wp(F),z}function bo(E,F){var z=arguments.length-2,oe=arguments;return zh(()=>{for(var fe=z,me=Gp(fe*8),j=me>>3,re=0;re<z;re++){var Je=oe[2+re];c()[j+re>>>0]=Je}return bI(E,fe,me,F)})}var gc=[];function Hh(E,F,z){gc.length=F;for(var oe=z>>3,fe=0;fe<F;fe++)gc[fe]=c()[oe+fe>>>0];var me=E<0,j=me?Sp[-E-1]:eg[E];return j.apply(null,gc)}function qh(E){try{return Fe.grow(E-Nt.byteLength+65535>>>16),_t(Fe.buffer),1}catch{}}function Kh(E){var F=n().length;if(E=E>>>0,E<=F)return!1;var z=$p();if(E>z)return!1;let oe=(Je,dr)=>Je+(dr-Je%dr)%dr;for(var fe=1;fe<=4;fe*=2){var me=F*(1+.2/fe);me=Math.min(me,E+100663296);var j=Math.min(z,oe(Math.max(E,me),65536)),re=qh(j);if(re)return!0}return!1}function jh(){throw"unwind"}function Ap(E){return N?bo(4,1,E):52}function Rp(E,F,z,oe,fe){return N?bo(5,1,E,F,z,oe,fe):70}var Xh=[null,[],[]];function Yh(E,F){var z=Xh[E];F===0||F===10?((E===1?Ae:ce)(fh(z,0)),z.length=0):z.push(F)}function Dp(E,F,z,oe){if(N)return bo(6,1,E,F,z,oe);for(var fe=0,me=0;me<z;me++){var j=a()[F>>>2],re=a()[F+4>>>2];F+=8;for(var Je=0;Je<re;Je++)Yh(E,n()[j+Je>>>0]);fe+=re}return a()[oe>>>2]=fe,0}function Fp(E){var F=i["_"+E];return F}function Qh(E,F){t().set(E,F>>>0)}function Jh(E,F,z,oe,fe){var me={string:Zt=>{var tu=0;if(Zt!=null&&Zt!==0){var TI=(Zt.length<<2)+1;tu=Gp(TI),cp(Zt,tu,TI)}return tu},array:Zt=>{var tu=Gp(Zt.length);return Qh(Zt,tu),tu}};function j(Zt){return F==="string"?ip(Zt):F==="boolean"?!!Zt:Zt}var re=Fp(E),Je=[],dr=0;if(oe)for(var Sn=0;Sn<oe.length;Sn++){var CI=me[z[Sn]];CI?(dr===0&&(dr=Kx()),Je[Sn]=CI(oe[Sn])):Je[Sn]=oe[Sn]}var jx=re.apply(null,Je);function YO(Zt){return dr!==0&&Wp(dr),j(Zt)}return jx=YO(jx),jx}function Zh(E,F,z,oe){z=z||[];var fe=z.every(j=>j==="number"||j==="boolean"),me=F!=="string";return me&&fe&&!oe?Fp(E):function(){return Jh(E,F,z,arguments,oe)}}pe.init();var eg=[null,Tp,_p,kp,Ap,Rp,Dp],Op={__emscripten_init_main_thread_js:Ah,__emscripten_thread_cleanup:Rh,__pthread_create_js:Ep,_emscripten_default_pthread_stack_size:Dh,_emscripten_get_now_is_monotonic:Oh,_emscripten_notify_task_queue:Ph,_emscripten_set_offscreencanvas_size:Mh,abort:Bh,emscripten_check_blocking_allowed:Lh,emscripten_date_now:Uh,emscripten_get_heap_max:Vh,emscripten_get_now:hc,emscripten_memcpy_big:Wh,emscripten_num_logical_cores:Gh,emscripten_receive_on_main_thread_js:Hh,emscripten_resize_heap:Kh,emscripten_unwind_to_js_event_loop:jh,exit:Np,fd_close:Ap,fd_seek:Rp,fd_write:Dp,memory:Fe||i.wasmMemory},xI=vh(),tg=i.___wasm_call_ctors=function(){return(tg=i.___wasm_call_ctors=i.asm.__wasm_call_ctors).apply(null,arguments)},rg=i._init=function(){return(rg=i._init=i.asm.init).apply(null,arguments)},ng=i._init_with_threads_count=function(){return(ng=i._init_with_threads_count=i.asm.init_with_threads_count).apply(null,arguments)},og=i._get_threads_count=function(){return(og=i._get_threads_count=i.asm.get_threads_count).apply(null,arguments)},sg=i._register_tensor=function(){return(sg=i._register_tensor=i.asm.register_tensor).apply(null,arguments)},ag=i._dispose_data=function(){return(ag=i._dispose_data=i.asm.dispose_data).apply(null,arguments)},ig=i._dispose=function(){return(ig=i._dispose=i.asm.dispose).apply(null,arguments)},ug=i._Abs=function(){return(ug=i._Abs=i.asm.Abs).apply(null,arguments)},cg=i._Acos=function(){return(cg=i._Acos=i.asm.Acos).apply(null,arguments)},lg=i._Acosh=function(){return(lg=i._Acosh=i.asm.Acosh).apply(null,arguments)},pg=i._Add=function(){return(pg=i._Add=i.asm.Add).apply(null,arguments)},mg=i._AddN=function(){return(mg=i._AddN=i.asm.AddN).apply(null,arguments)},fg=i._All=function(){return(fg=i._All=i.asm.All).apply(null,arguments)},dg=i._Any=function(){return(dg=i._Any=i.asm.Any).apply(null,arguments)},hg=i._ArgMax=function(){return(hg=i._ArgMax=i.asm.ArgMax).apply(null,arguments)},gg=i._ArgMin=function(){return(gg=i._ArgMin=i.asm.ArgMin).apply(null,arguments)},xg=i._Asin=function(){return(xg=i._Asin=i.asm.Asin).apply(null,arguments)},yg=i._Asinh=function(){return(yg=i._Asinh=i.asm.Asinh).apply(null,arguments)},bg=i._Atan=function(){return(bg=i._Atan=i.asm.Atan).apply(null,arguments)},wg=i._Atan2=function(){return(wg=i._Atan2=i.asm.Atan2).apply(null,arguments)},vg=i._Atanh=function(){return(vg=i._Atanh=i.asm.Atanh).apply(null,arguments)},Ig=i._AvgPool=function(){return(Ig=i._AvgPool=i.asm.AvgPool).apply(null,arguments)},Sg=i._AvgPool3D=function(){return(Sg=i._AvgPool3D=i.asm.AvgPool3D).apply(null,arguments)},Cg=i._AvgPool3DGrad=function(){return(Cg=i._AvgPool3DGrad=i.asm.AvgPool3DGrad).apply(null,arguments)},Tg=i._AvgPoolGrad=function(){return(Tg=i._AvgPoolGrad=i.asm.AvgPoolGrad).apply(null,arguments)},Ng=i._BatchMatMul=function(){return(Ng=i._BatchMatMul=i.asm.BatchMatMul).apply(null,arguments)},_g=i._Bincount=function(){return(_g=i._Bincount=i.asm.Bincount).apply(null,arguments)},kg=i._BitwiseAnd=function(){return(kg=i._BitwiseAnd=i.asm.BitwiseAnd).apply(null,arguments)},Eg=i._Ceil=function(){return(Eg=i._Ceil=i.asm.Ceil).apply(null,arguments)},$g=i._ClipByValue=function(){return($g=i._ClipByValue=i.asm.ClipByValue).apply(null,arguments)},Ag=i._Conv2D=function(){return(Ag=i._Conv2D=i.asm.Conv2D).apply(null,arguments)},Rg=i._Conv2DBackpropInput=function(){return(Rg=i._Conv2DBackpropInput=i.asm.Conv2DBackpropInput).apply(null,arguments)},Dg=i._Conv3D=function(){return(Dg=i._Conv3D=i.asm.Conv3D).apply(null,arguments)},Fg=i._Conv3DBackpropFilterV2=function(){return(Fg=i._Conv3DBackpropFilterV2=i.asm.Conv3DBackpropFilterV2).apply(null,arguments)},Og=i._Conv3DBackpropInputV2=function(){return(Og=i._Conv3DBackpropInputV2=i.asm.Conv3DBackpropInputV2).apply(null,arguments)},Pg=i._Cos=function(){return(Pg=i._Cos=i.asm.Cos).apply(null,arguments)},Mg=i._Cosh=function(){return(Mg=i._Cosh=i.asm.Cosh).apply(null,arguments)},Bg=i._CropAndResize=function(){return(Bg=i._CropAndResize=i.asm.CropAndResize).apply(null,arguments)},Lg=i._Cumprod=function(){return(Lg=i._Cumprod=i.asm.Cumprod).apply(null,arguments)},Ug=i._Cumsum=function(){return(Ug=i._Cumsum=i.asm.Cumsum).apply(null,arguments)},Vg=i._DenseBincount=function(){return(Vg=i._DenseBincount=i.asm.DenseBincount).apply(null,arguments)},Wg=i._DepthToSpace=function(){return(Wg=i._DepthToSpace=i.asm.DepthToSpace).apply(null,arguments)},Gg=i._DepthwiseConv2dNative=function(){return(Gg=i._DepthwiseConv2dNative=i.asm.DepthwiseConv2dNative).apply(null,arguments)},zg=i._Diag=function(){return(zg=i._Diag=i.asm.Diag).apply(null,arguments)},Hg=i._Dilation2D=function(){return(Hg=i._Dilation2D=i.asm.Dilation2D).apply(null,arguments)},qg=i._Dilation2DBackpropFilter=function(){return(qg=i._Dilation2DBackpropFilter=i.asm.Dilation2DBackpropFilter).apply(null,arguments)},Kg=i._Dilation2DBackpropInput=function(){return(Kg=i._Dilation2DBackpropInput=i.asm.Dilation2DBackpropInput).apply(null,arguments)},jg=i._Elu=function(){return(jg=i._Elu=i.asm.Elu).apply(null,arguments)},Xg=i._EluGrad=function(){return(Xg=i._EluGrad=i.asm.EluGrad).apply(null,arguments)},Yg=i._Equal=function(){return(Yg=i._Equal=i.asm.Equal).apply(null,arguments)},Qg=i._Erf=function(){return(Qg=i._Erf=i.asm.Erf).apply(null,arguments)},Jg=i._Exp=function(){return(Jg=i._Exp=i.asm.Exp).apply(null,arguments)},Zg=i._Expm1=function(){return(Zg=i._Expm1=i.asm.Expm1).apply(null,arguments)},ex=i._FlipLeftRight=function(){return(ex=i._FlipLeftRight=i.asm.FlipLeftRight).apply(null,arguments)},tx=i._Floor=function(){return(tx=i._Floor=i.asm.Floor).apply(null,arguments)},rx=i._FloorDiv=function(){return(rx=i._FloorDiv=i.asm.FloorDiv).apply(null,arguments)},nx=i._FusedBatchNorm=function(){return(nx=i._FusedBatchNorm=i.asm.FusedBatchNorm).apply(null,arguments)},ox=i._FusedConv2D=function(){return(ox=i._FusedConv2D=i.asm.FusedConv2D).apply(null,arguments)},sx=i._FusedDepthwiseConv2D=function(){return(sx=i._FusedDepthwiseConv2D=i.asm.FusedDepthwiseConv2D).apply(null,arguments)},ax=i._Gather=function(){return(ax=i._Gather=i.asm.Gather).apply(null,arguments)},ix=i._GatherNd=function(){return(ix=i._GatherNd=i.asm.GatherNd).apply(null,arguments)},ux=i._Greater=function(){return(ux=i._Greater=i.asm.Greater).apply(null,arguments)},cx=i._GreaterEqual=function(){return(cx=i._GreaterEqual=i.asm.GreaterEqual).apply(null,arguments)},lx=i._IsFinite=function(){return(lx=i._IsFinite=i.asm.IsFinite).apply(null,arguments)},px=i._IsInf=function(){return(px=i._IsInf=i.asm.IsInf).apply(null,arguments)},mx=i._IsNan=function(){return(mx=i._IsNan=i.asm.IsNan).apply(null,arguments)},fx=i._LRN=function(){return(fx=i._LRN=i.asm.LRN).apply(null,arguments)},dx=i._LRNGrad=function(){return(dx=i._LRNGrad=i.asm.LRNGrad).apply(null,arguments)},hx=i._LeakyRelu=function(){return(hx=i._LeakyRelu=i.asm.LeakyRelu).apply(null,arguments)},gx=i._Less=function(){return(gx=i._Less=i.asm.Less).apply(null,arguments)},xx=i._LessEqual=function(){return(xx=i._LessEqual=i.asm.LessEqual).apply(null,arguments)},yx=i._LinSpace=function(){return(yx=i._LinSpace=i.asm.LinSpace).apply(null,arguments)},bx=i._Log=function(){return(bx=i._Log=i.asm.Log).apply(null,arguments)},wx=i._Log1p=function(){return(wx=i._Log1p=i.asm.Log1p).apply(null,arguments)},vx=i._LogicalAnd=function(){return(vx=i._LogicalAnd=i.asm.LogicalAnd).apply(null,arguments)},Ix=i._LogicalNot=function(){return(Ix=i._LogicalNot=i.asm.LogicalNot).apply(null,arguments)},Sx=i._LogicalOr=function(){return(Sx=i._LogicalOr=i.asm.LogicalOr).apply(null,arguments)},Cx=i._LogicalXor=function(){return(Cx=i._LogicalXor=i.asm.LogicalXor).apply(null,arguments)},Tx=i._Max=function(){return(Tx=i._Max=i.asm.Max).apply(null,arguments)},Nx=i._MaxPool=function(){return(Nx=i._MaxPool=i.asm.MaxPool).apply(null,arguments)},_x=i._MaxPool3D=function(){return(_x=i._MaxPool3D=i.asm.MaxPool3D).apply(null,arguments)},kx=i._MaxPool3DGrad=function(){return(kx=i._MaxPool3DGrad=i.asm.MaxPool3DGrad).apply(null,arguments)},Ex=i._MaxPoolGrad=function(){return(Ex=i._MaxPoolGrad=i.asm.MaxPoolGrad).apply(null,arguments)},$x=i._MaxPoolWithArgmax=function(){return($x=i._MaxPoolWithArgmax=i.asm.MaxPoolWithArgmax).apply(null,arguments)},Ax=i._Maximum=function(){return(Ax=i._Maximum=i.asm.Maximum).apply(null,arguments)},Rx=i._Mean=function(){return(Rx=i._Mean=i.asm.Mean).apply(null,arguments)},Dx=i._Min=function(){return(Dx=i._Min=i.asm.Min).apply(null,arguments)},Fx=i._Minimum=function(){return(Fx=i._Minimum=i.asm.Minimum).apply(null,arguments)},Ox=i._MirrorPad=function(){return(Ox=i._MirrorPad=i.asm.MirrorPad).apply(null,arguments)},Px=i._Mod=function(){return(Px=i._Mod=i.asm.Mod).apply(null,arguments)},Mx=i._Multinomial=function(){return(Mx=i._Multinomial=i.asm.Multinomial).apply(null,arguments)},Bx=i._Multiply=function(){return(Bx=i._Multiply=i.asm.Multiply).apply(null,arguments)},Lx=i._Neg=function(){return(Lx=i._Neg=i.asm.Neg).apply(null,arguments)},Ux=i._NonMaxSuppressionV3=function(){return(Ux=i._NonMaxSuppressionV3=i.asm.NonMaxSuppressionV3).apply(null,arguments)},Vx=i._NonMaxSuppressionV4=function(){return(Vx=i._NonMaxSuppressionV4=i.asm.NonMaxSuppressionV4).apply(null,arguments)},Pp=i._NonMaxSuppressionV5=function(){return(Pp=i._NonMaxSuppressionV5=i.asm.NonMaxSuppressionV5).apply(null,arguments)},Mp=i._NotEqual=function(){return(Mp=i._NotEqual=i.asm.NotEqual).apply(null,arguments)},xc=i._OneHot=function(){return(xc=i._OneHot=i.asm.OneHot).apply(null,arguments)},Wx=i._PadV2=function(){return(Wx=i._PadV2=i.asm.PadV2).apply(null,arguments)},Gx=i._Pow=function(){return(Gx=i._Pow=i.asm.Pow).apply(null,arguments)},Ji=i._Prelu=function(){return(Ji=i._Prelu=i.asm.Prelu).apply(null,arguments)},Bp=i._Prod=function(){return(Bp=i._Prod=i.asm.Prod).apply(null,arguments)},Zi=i._RealDiv=function(){return(Zi=i._RealDiv=i.asm.RealDiv).apply(null,arguments)},eu=i._Reciprocal=function(){return(eu=i._Reciprocal=i.asm.Reciprocal).apply(null,arguments)},zx=i._Relu=function(){return(zx=i._Relu=i.asm.Relu).apply(null,arguments)},P=i._Relu6=function(){return(P=i._Relu6=i.asm.Relu6).apply(null,arguments)},W=i._ResizeBilinear=function(){return(W=i._ResizeBilinear=i.asm.ResizeBilinear).apply(null,arguments)},ne=i._ResizeBilinearGrad=function(){return(ne=i._ResizeBilinearGrad=i.asm.ResizeBilinearGrad).apply(null,arguments)},ke=i._ResizeNearestNeighbor=function(){return(ke=i._ResizeNearestNeighbor=i.asm.ResizeNearestNeighbor).apply(null,arguments)},qe=i._ResizeNearestNeighborGrad=function(){return(qe=i._ResizeNearestNeighborGrad=i.asm.ResizeNearestNeighborGrad).apply(null,arguments)},Ke=i._Reverse=function(){return(Ke=i._Reverse=i.asm.Reverse).apply(null,arguments)},ve=i._RotateWithOffset=function(){return(ve=i._RotateWithOffset=i.asm.RotateWithOffset).apply(null,arguments)},we=i._Round=function(){return(we=i._Round=i.asm.Round).apply(null,arguments)},ut=i._Rsqrt=function(){return(ut=i._Rsqrt=i.asm.Rsqrt).apply(null,arguments)},fr=i._ScatterNd=function(){return(fr=i._ScatterNd=i.asm.ScatterNd).apply(null,arguments)},In=i._SearchSorted=function(){return(In=i._SearchSorted=i.asm.SearchSorted).apply(null,arguments)},Lp=i._SelectV2=function(){return(Lp=i._SelectV2=i.asm.SelectV2).apply(null,arguments)},yc=i._Selu=function(){return(yc=i._Selu=i.asm.Selu).apply(null,arguments)},Hx=i._Sigmoid=function(){return(Hx=i._Sigmoid=i.asm.Sigmoid).apply(null,arguments)},Ot=i._Sign=function(){return(Ot=i._Sign=i.asm.Sign).apply(null,arguments)},wo=i._Sin=function(){return(wo=i._Sin=i.asm.Sin).apply(null,arguments)},Up=i._Sinh=function(){return(Up=i._Sinh=i.asm.Sinh).apply(null,arguments)},yO=i._Softmax=function(){return(yO=i._Softmax=i.asm.Softmax).apply(null,arguments)},bO=i._Softplus=function(){return(bO=i._Softplus=i.asm.Softplus).apply(null,arguments)},wO=i._SparseFillEmptyRows=function(){return(wO=i._SparseFillEmptyRows=i.asm.SparseFillEmptyRows).apply(null,arguments)},vO=i._SparseReshape=function(){return(vO=i._SparseReshape=i.asm.SparseReshape).apply(null,arguments)},IO=i._SparseSegmentReduction=function(){return(IO=i._SparseSegmentReduction=i.asm.SparseSegmentReduction).apply(null,arguments)},SO=i._SparseToDense=function(){return(SO=i._SparseToDense=i.asm.SparseToDense).apply(null,arguments)},CO=i._Sqrt=function(){return(CO=i._Sqrt=i.asm.Sqrt).apply(null,arguments)},TO=i._Square=function(){return(TO=i._Square=i.asm.Square).apply(null,arguments)},NO=i._SquaredDifference=function(){return(NO=i._SquaredDifference=i.asm.SquaredDifference).apply(null,arguments)},_O=i._Step=function(){return(_O=i._Step=i.asm.Step).apply(null,arguments)},kO=i._StridedSlice=function(){return(kO=i._StridedSlice=i.asm.StridedSlice).apply(null,arguments)},EO=i._Sub=function(){return(EO=i._Sub=i.asm.Sub).apply(null,arguments)},$O=i._Sum=function(){return($O=i._Sum=i.asm.Sum).apply(null,arguments)},AO=i._Tan=function(){return(AO=i._Tan=i.asm.Tan).apply(null,arguments)},RO=i._Tanh=function(){return(RO=i._Tanh=i.asm.Tanh).apply(null,arguments)},DO=i._TensorScatterUpdate=function(){return(DO=i._TensorScatterUpdate=i.asm.TensorScatterUpdate).apply(null,arguments)},FO=i._Tile=function(){return(FO=i._Tile=i.asm.Tile).apply(null,arguments)},OO=i._TopK=function(){return(OO=i._TopK=i.asm.TopK).apply(null,arguments)},PO=i._Transform=function(){return(PO=i._Transform=i.asm.Transform).apply(null,arguments)},MO=i._Transpose=function(){return(MO=i._Transpose=i.asm.Transpose).apply(null,arguments)},BO=i.__FusedMatMul=function(){return(BO=i.__FusedMatMul=i.asm._FusedMatMul).apply(null,arguments)},LO=i._malloc=function(){return(LO=i._malloc=i.asm.malloc).apply(null,arguments)},UO=i._free=function(){return(UO=i._free=i.asm.free).apply(null,arguments)},VO=i.__emscripten_tls_init=function(){return(VO=i.__emscripten_tls_init=i.asm._emscripten_tls_init).apply(null,arguments)},Vp=i._pthread_self=function(){return(Vp=i._pthread_self=i.asm.pthread_self).apply(null,arguments)},WO=i.___errno_location=function(){return(WO=i.___errno_location=i.asm.__errno_location).apply(null,arguments)},yI=i.__emscripten_thread_init=function(){return(yI=i.__emscripten_thread_init=i.asm._emscripten_thread_init).apply(null,arguments)},GO=i.__emscripten_thread_crashed=function(){return(GO=i.__emscripten_thread_crashed=i.asm._emscripten_thread_crashed).apply(null,arguments)},zO=i._emscripten_main_thread_process_queued_calls=function(){return(zO=i._emscripten_main_thread_process_queued_calls=i.asm.emscripten_main_thread_process_queued_calls).apply(null,arguments)},HO=i._emscripten_main_browser_thread_id=function(){return(HO=i._emscripten_main_browser_thread_id=i.asm.emscripten_main_browser_thread_id).apply(null,arguments)},bI=i._emscripten_run_in_main_runtime_thread_js=function(){return(bI=i._emscripten_run_in_main_runtime_thread_js=i.asm.emscripten_run_in_main_runtime_thread_js).apply(null,arguments)},qO=i._emscripten_dispatch_to_thread_=function(){return(qO=i._emscripten_dispatch_to_thread_=i.asm.emscripten_dispatch_to_thread_).apply(null,arguments)},wI=i.__emscripten_proxy_execute_task_queue=function(){return(wI=i.__emscripten_proxy_execute_task_queue=i.asm._emscripten_proxy_execute_task_queue).apply(null,arguments)},qx=i.__emscripten_thread_free_data=function(){return(qx=i.__emscripten_thread_free_data=i.asm._emscripten_thread_free_data).apply(null,arguments)},vI=i.__emscripten_thread_exit=function(){return(vI=i.__emscripten_thread_exit=i.asm._emscripten_thread_exit).apply(null,arguments)},II=i._emscripten_stack_set_limits=function(){return(II=i._emscripten_stack_set_limits=i.asm.emscripten_stack_set_limits).apply(null,arguments)},Kx=i.stackSave=function(){return(Kx=i.stackSave=i.asm.stackSave).apply(null,arguments)},Wp=i.stackRestore=function(){return(Wp=i.stackRestore=i.asm.stackRestore).apply(null,arguments)},Gp=i.stackAlloc=function(){return(Gp=i.stackAlloc=i.asm.stackAlloc).apply(null,arguments)},KO=i.dynCall_iijjiiii=function(){return(KO=i.dynCall_iijjiiii=i.asm.dynCall_iijjiiii).apply(null,arguments)},jO=i.dynCall_jiji=function(){return(jO=i.dynCall_jiji=i.asm.dynCall_jiji).apply(null,arguments)};i.keepRuntimeAlive=Ys,i.wasmMemory=Fe,i.cwrap=Zh,i.ExitStatus=Js,i.PThread=pe;var zp;vn=function E(){zp||SI(),zp||(vn=E)};function SI(E){if(E=E||d,yo>0)return;if(N){l(i),kt(),startWorker(i);return}if(ji(),yo>0)return;function F(){zp||(zp=!0,i.calledRun=!0,!mr&&(kt(),l(i),i.onRuntimeInitialized&&i.onRuntimeInitialized(),bp()))}i.setStatus?(i.setStatus("Running..."),setTimeout(function(){setTimeout(function(){i.setStatus("")},1),F()},1)):F()}if(i.preInit)for(typeof i.preInit=="function"&&(i.preInit=[i.preInit]);i.preInit.length>0;)i.preInit.pop()();SI();var Hp;m&&(Hp={uncaughtException:process.listeners("uncaughtException").filter(function(E){return!m.uncaughtException.indexOf(E)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(E){return!m.unhandledRejection.indexOf(E)>-1})});var qp;if(typeof WasmBackendModule<"u")qp=WasmBackendModule;else if(typeof e<"u")qp=e;else throw new Error("Could not find wasm module in post.js");if(Hp){var XO=qp._dispose;qp._dispose=function(){XO(),Hp.uncaughtException.forEach(function(E){process.removeListener("uncaughtException",E)}),Hp.unhandledRejection.forEach(function(E){process.removeListener("unhandledRejection",E)})}}return e.ready}})();typeof Jd=="object"&&typeof jv=="object"?jv.exports=Kv:typeof define=="function"&&define.amd?define([],function(){return Kv}):typeof Jd=="object"&&(Jd.WasmBackendModuleThreadedSimd=Kv)});var GF=Ee((Iut,WF)=>{WF.exports.wasmWorkerContents=`"use strict";var Module={};var ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(ENVIRONMENT_IS_NODE){var nodeWorkerThreads=require("worker_threads");var parentPort=nodeWorkerThreads.parentPort;parentPort.on("message",data=>onmessage({data:data}));var fs=require("fs");Object.assign(global,{self:global,require:require,Module:Module,location:{href:__filename},Worker:nodeWorkerThreads.Worker,importScripts:function(f){(0,eval)(fs.readFileSync(f,"utf8")+"//# sourceURL="+f)},postMessage:function(msg){parentPort.postMessage(msg)},performance:global.performance||{now:function(){return Date.now()}}})}var initializedJS=false;var pendingNotifiedProxyingQueues=[];function threadPrintErr(){var text=Array.prototype.slice.call(arguments).join(" ");if(ENVIRONMENT_IS_NODE){fs.writeSync(2,text+"
");return}console.error(text)}function threadAlert(){var text=Array.prototype.slice.call(arguments).join(" ");postMessage({cmd:"alert",text:text,threadId:Module["_pthread_self"]()})}var err=threadPrintErr;self.alert=threadAlert;Module["instantiateWasm"]=(info,receiveInstance)=>{var instance=new WebAssembly.Instance(Module["wasmModule"],info);receiveInstance(instance);Module["wasmModule"]=null;return instance.exports};self.onunhandledrejection=e=>{throw e.reason??e};self.startWorker=instance=>{Module=instance;postMessage({"cmd":"loaded"})};self.onmessage=e=>{try{if(e.data.cmd==="load"){Module["wasmModule"]=e.data.wasmModule;for(const handler of e.data.handlers){Module[handler]=function(){postMessage({cmd:"callHandler",handler:handler,args:[...arguments]})}}Module["wasmMemory"]=e.data.wasmMemory;Module["buffer"]=Module["wasmMemory"].buffer;Module["ENVIRONMENT_IS_PTHREAD"]=true;if(typeof e.data.urlOrBlob=="string"){importScripts(e.data.urlOrBlob)}else{var objectUrl=URL.createObjectURL(e.data.urlOrBlob);importScripts(objectUrl);URL.revokeObjectURL(objectUrl)}WasmBackendModuleThreadedSimd(Module)}else if(e.data.cmd==="run"){Module["__emscripten_thread_init"](e.data.pthread_ptr,0,0,1);Module["establishStackSpace"]();Module["PThread"].receiveObjectTransfer(e.data);Module["PThread"].threadInitTLS();if(!initializedJS){pendingNotifiedProxyingQueues.forEach(queue=>{Module["executeNotifiedProxyingQueue"](queue)});pendingNotifiedProxyingQueues=[];initializedJS=true}try{Module["invokeEntryPoint"](e.data.start_routine,e.data.arg)}catch(ex){if(ex!="unwind"){if(ex instanceof Module["ExitStatus"]){if(Module["keepRuntimeAlive"]()){}else{Module["__emscripten_thread_exit"](ex.status)}}else{throw ex}}}}else if(e.data.cmd==="cancel"){if(Module["_pthread_self"]()){Module["__emscripten_thread_exit"](-1)}}else if(e.data.target==="setimmediate"){}else if(e.data.cmd==="processProxyingQueue"){if(initializedJS){Module["executeNotifiedProxyingQueue"](e.data.queue)}else{pendingNotifiedProxyingQueues.push(e.data.queue)}}else if(e.data.cmd){err("worker.js received unknown command "+e.data.cmd);err(e.data)}}catch(ex){if(Module["__emscripten_thread_crashed"]){Module["__emscripten_thread_crashed"]()}throw ex}};`});var zF=Ee((Zd,Yv)=>{var Xv=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),function(e){e=e||{};var t=typeof e<"u"?e:{},n,o;t.ready=new Promise(function(P,W){n=P,o=W});var s;typeof process<"u"&&process.listeners&&(s={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var a=Object.assign({},t),u=[],c="./this.program",i=(P,W)=>{throw W},l=typeof window=="object",p=typeof importScripts=="function",m=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",f="";function d(P){return t.locateFile?t.locateFile(P,f):f+P}var g,h,x,v;function S(P){if(P instanceof Xi)return;R("exiting due to exception: "+P)}if(m){var N=Hv(),k=qv();p?f=k.dirname(f)+"/":f=__dirname+"/",g=(P,W)=>(P=ji(P)?new URL(P):k.normalize(P),N.readFileSync(P,W?void 0:"utf8")),x=P=>{var W=g(P,!0);return W.buffer||(W=new Uint8Array(W)),W},h=(P,W,ne)=>{P=ji(P)?new URL(P):k.normalize(P),N.readFile(P,function(ke,qe){ke?ne(ke):W(qe.buffer)})},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),process.on("uncaughtException",function(P){if(!(P instanceof Xi))throw P}),process.on("unhandledRejection",function(P){throw P}),i=(P,W)=>{if(pp())throw process.exitCode=P,W;S(W),process.exit(P)},t.inspect=function(){return"[Emscripten Module object]"}}else(l||p)&&(p?f=self.location.href:typeof document<"u"&&document.currentScript&&(f=document.currentScript.src),r&&(f=r),f.indexOf("blob:")!==0?f=f.substr(0,f.replace(/[?#].*/,"").lastIndexOf("/")+1):f="",g=P=>{var W=new XMLHttpRequest;return W.open("GET",P,!1),W.send(null),W.responseText},p&&(x=P=>{var W=new XMLHttpRequest;return W.open("GET",P,!1),W.responseType="arraybuffer",W.send(null),new Uint8Array(W.response)}),h=(P,W,ne)=>{var ke=new XMLHttpRequest;ke.open("GET",P,!0),ke.responseType="arraybuffer",ke.onload=()=>{if(ke.status==200||ke.status==0&&ke.response){W(ke.response);return}ne()},ke.onerror=ne,ke.send(null)},v=P=>document.title=P);var A=t.print||console.log.bind(console),R=t.printErr||console.warn.bind(console);Object.assign(t,a),a=null,t.arguments&&(u=t.arguments),t.thisProgram&&(c=t.thisProgram),t.quit&&(i=t.quit);var D=4,M;t.wasmBinary&&(M=t.wasmBinary);var B=t.noExitRuntime||!0;typeof WebAssembly!="object"&&xo("no native wasm support detected");var V,G=!1,Z;function ae(P,W){P||xo(W)}var ue=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function Ae(P,W,ne){W>>>=0;for(var ke=W+ne,qe=W;P[qe]&&!(qe>=ke);)++qe;if(qe-W>16&&P.buffer&&ue)return ue.decode(P.subarray(W,qe));for(var Ke="";W<qe;){var ve=P[W++];if(!(ve&128)){Ke+=String.fromCharCode(ve);continue}var we=P[W++]&63;if((ve&224)==192){Ke+=String.fromCharCode((ve&31)<<6|we);continue}var ut=P[W++]&63;if((ve&240)==224?ve=(ve&15)<<12|we<<6|ut:ve=(ve&7)<<18|we<<12|ut<<6|P[W++]&63,ve<65536)Ke+=String.fromCharCode(ve);else{var fr=ve-65536;Ke+=String.fromCharCode(55296|fr>>10,56320|fr&1023)}}return Ke}function ce(P,W){return P>>>=0,P?Ae(et,P,W):""}function De(P,W,ne,ke){if(ne>>>=0,!(ke>0))return 0;for(var qe=ne,Ke=ne+ke-1,ve=0;ve<P.length;++ve){var we=P.charCodeAt(ve);if(we>=55296&&we<=57343){var ut=P.charCodeAt(++ve);we=65536+((we&1023)<<10)|ut&1023}if(we<=127){if(ne>=Ke)break;W[ne++>>>0]=we}else if(we<=2047){if(ne+1>=Ke)break;W[ne++>>>0]=192|we>>6,W[ne++>>>0]=128|we&63}else if(we<=65535){if(ne+2>=Ke)break;W[ne++>>>0]=224|we>>12,W[ne++>>>0]=128|we>>6&63,W[ne++>>>0]=128|we&63}else{if(ne+3>=Ke)break;W[ne++>>>0]=240|we>>18,W[ne++>>>0]=128|we>>12&63,W[ne++>>>0]=128|we>>6&63,W[ne++>>>0]=128|we&63}}return W[ne>>>0]=0,ne-qe}function Qe(P,W,ne){return De(P,et,W,ne)}var ct,Ft,et,st,Fe,vr,mr,wn,lc;function pc(P){ct=P,t.HEAP8=Ft=new Int8Array(P),t.HEAP16=st=new Int16Array(P),t.HEAP32=vr=new Int32Array(P),t.HEAPU8=et=new Uint8Array(P),t.HEAPU16=Fe=new Uint16Array(P),t.HEAPU32=mr=new Uint32Array(P),t.HEAPF32=wn=new Float32Array(P),t.HEAPF64=lc=new Float64Array(P)}var fh=t.INITIAL_MEMORY||16777216,ip,up=[],cp=[],Nt=[],lp=!1;function pp(){return B}function mp(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)dp(t.preRun.shift());vn(up)}function dh(){lp=!0,vn(cp)}function fp(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)gp(t.postRun.shift());vn(Nt)}function dp(P){up.unshift(P)}function hp(P){cp.unshift(P)}function gp(P){Nt.unshift(P)}var _t=0,Ki=null,go=null;function xp(P){_t++,t.monitorRunDependencies&&t.monitorRunDependencies(_t)}function yp(P){if(_t--,t.monitorRunDependencies&&t.monitorRunDependencies(_t),_t==0&&(Ki!==null&&(clearInterval(Ki),Ki=null),go)){var W=go;go=null,W()}}function xo(P){t.onAbort&&t.onAbort(P),P="Aborted("+P+")",R(P),G=!0,Z=1,P+=". Build with -sASSERTIONS for more info.";var W=new WebAssembly.RuntimeError(P);throw o(W),W}var hh="data:application/octet-stream;base64,";function Ys(P){return P.startsWith(hh)}function ji(P){return P.startsWith("file://")}var kt;kt="tfjs-backend-wasm.wasm",Ys(kt)||(kt=d(kt));function bp(P){try{if(P==kt&&M)return new Uint8Array(M);if(x)return x(P);throw"both async and sync fetching of the wasm failed"}catch(W){xo(W)}}function gh(){if(!M&&(l||p)){if(typeof fetch=="function"&&!ji(kt))return fetch(kt,{credentials:"same-origin"}).then(function(P){if(!P.ok)throw"failed to load wasm binary file at '"+kt+"'";return P.arrayBuffer()}).catch(function(){return bp(kt)});if(h)return new Promise(function(P,W){h(kt,function(ne){P(new Uint8Array(ne))},W)})}return Promise.resolve().then(function(){return bp(kt)})}function xh(){var P={env:mc,wasi_snapshot_preview1:mc};function W(ve,we){var ut=ve.exports;t.asm=ut,V=t.asm.memory,pc(V.buffer),ip=t.asm.__indirect_function_table,hp(t.asm.__wasm_call_ctors),yp("wasm-instantiate")}xp("wasm-instantiate");function ne(ve){W(ve.instance)}function ke(ve){return gh().then(function(we){return WebAssembly.instantiate(we,P)}).then(function(we){return we}).then(ve,function(we){R("failed to asynchronously prepare wasm: "+we),xo(we)})}function qe(){return!M&&typeof WebAssembly.instantiateStreaming=="function"&&!Ys(kt)&&!ji(kt)&&!m&&typeof fetch=="function"?fetch(kt,{credentials:"same-origin"}).then(function(ve){var we=WebAssembly.instantiateStreaming(ve,P);return we.then(ne,function(ut){return R("wasm streaming compile failed: "+ut),R("falling back to ArrayBuffer instantiation"),ke(ne)})}):ke(ne)}if(t.instantiateWasm)try{var Ke=t.instantiateWasm(P,W);return Ke}catch(ve){R("Module.instantiateWasm callback failed with error: "+ve),o(ve)}return qe().catch(o),{}}var dI,yo;function Xi(P){this.name="ExitStatus",this.message="Program terminated with exit("+P+")",this.status=P}function vn(P){for(;P.length>0;)P.shift()(t)}function yh(){xo("")}function wp(){return 4294901760}function Qs(){return wp()}function bh(P,W,ne){et.copyWithin(P>>>0,W>>>0,W+ne>>>0)}function vp(P){try{return V.grow(P-ct.byteLength+65535>>>16),pc(V.buffer),1}catch{}}function Yi(P){var W=et.length;P=P>>>0;var ne=wp();if(P>ne)return!1;let ke=(ut,fr)=>ut+(fr-ut%fr)%fr;for(var qe=1;qe<=4;qe*=2){var Ke=W*(1+.2/qe);Ke=Math.min(Ke,P+100663296);var ve=Math.min(ne,ke(Math.max(P,Ke),65536)),we=vp(ve);if(we)return!0}return!1}var Et={varargs:void 0,get:function(){Et.varargs+=4;var P=vr[Et.varargs-4>>>2];return P},getStr:function(P){var W=ce(P);return W}};function Ip(P){return 52}function wh(P,W,ne,ke,qe){return 70}var vh=[null,[],[]];function hI(P,W){var ne=vh[P];W===0||W===10?((P===1?A:R)(Ae(ne,0)),ne.length=0):ne.push(W)}function gI(P,W,ne,ke){for(var qe=0,Ke=0;Ke<ne;Ke++){var ve=mr[W>>>2],we=mr[W+4>>>2];W+=8;for(var ut=0;ut<we;ut++)hI(P,et[ve+ut>>>0]);qe+=we}return mr[ke>>>2]=qe,0}function Sp(P){var W=t["_"+P];return W}function Js(P,W){Ft.set(P,W>>>0)}function Ih(P,W,ne,ke,qe){var Ke={string:Ot=>{var wo=0;if(Ot!=null&&Ot!==0){var Up=(Ot.length<<2)+1;wo=xc(Up),Qe(Ot,wo,Up)}return wo},array:Ot=>{var wo=xc(Ot.length);return Js(Ot,wo),wo}};function ve(Ot){return W==="string"?ce(Ot):W==="boolean"?!!Ot:Ot}var we=Sp(P),ut=[],fr=0;if(ke)for(var In=0;In<ke.length;In++){var Lp=Ke[ne[In]];Lp?(fr===0&&(fr=Pp()),ut[In]=Lp(ke[In])):ut[In]=ke[In]}var yc=we.apply(null,ut);function Hx(Ot){return fr!==0&&Mp(fr),ve(Ot)}return yc=Hx(yc),yc}function Sh(P,W,ne,ke){ne=ne||[];var qe=ne.every(ve=>ve==="number"||ve==="boolean"),Ke=W!=="string";return Ke&&qe&&!ke?Sp(P):function(){return Ih(P,W,ne,arguments,ke)}}var mc={abort:yh,emscripten_get_heap_max:Qs,emscripten_memcpy_big:bh,emscripten_resize_heap:Yi,fd_close:Ip,fd_seek:wh,fd_write:gI},Ch=xh(),Cp=t.___wasm_call_ctors=function(){return(Cp=t.___wasm_call_ctors=t.asm.__wasm_call_ctors).apply(null,arguments)},Tp=t._init=function(){return(Tp=t._init=t.asm.init).apply(null,arguments)},Th=t._init_with_threads_count=function(){return(Th=t._init_with_threads_count=t.asm.init_with_threads_count).apply(null,arguments)},Np=t._get_threads_count=function(){return(Np=t._get_threads_count=t.asm.get_threads_count).apply(null,arguments)},Nh=t._register_tensor=function(){return(Nh=t._register_tensor=t.asm.register_tensor).apply(null,arguments)},pe=t._dispose_data=function(){return(pe=t._dispose_data=t.asm.dispose_data).apply(null,arguments)},fc=t._dispose=function(){return(fc=t._dispose=t.asm.dispose).apply(null,arguments)},_h=t._Abs=function(){return(_h=t._Abs=t.asm.Abs).apply(null,arguments)},_p=t._Acos=function(){return(_p=t._Acos=t.asm.Acos).apply(null,arguments)},Qi=t._Acosh=function(){return(Qi=t._Acosh=t.asm.Acosh).apply(null,arguments)},kh=t._Add=function(){return(kh=t._Add=t.asm.Add).apply(null,arguments)},Eh=t._AddN=function(){return(Eh=t._AddN=t.asm.AddN).apply(null,arguments)},$h=t._All=function(){return($h=t._All=t.asm.All).apply(null,arguments)},Ah=t._Any=function(){return(Ah=t._Any=t.asm.Any).apply(null,arguments)},Rh=t._ArgMax=function(){return(Rh=t._ArgMax=t.asm.ArgMax).apply(null,arguments)},kp=t._ArgMin=function(){return(kp=t._ArgMin=t.asm.ArgMin).apply(null,arguments)},Ep=t._Asin=function(){return(Ep=t._Asin=t.asm.Asin).apply(null,arguments)},Dh=t._Asinh=function(){return(Dh=t._Asinh=t.asm.Asinh).apply(null,arguments)},Fh=t._Atan=function(){return(Fh=t._Atan=t.asm.Atan).apply(null,arguments)},Oh=t._Atan2=function(){return(Oh=t._Atan2=t.asm.Atan2).apply(null,arguments)},dc=t._Atanh=function(){return(dc=t._Atanh=t.asm.Atanh).apply(null,arguments)},Ph=t._AvgPool=function(){return(Ph=t._AvgPool=t.asm.AvgPool).apply(null,arguments)},Mh=t._AvgPool3D=function(){return(Mh=t._AvgPool3D=t.asm.AvgPool3D).apply(null,arguments)},Bh=t._AvgPool3DGrad=function(){return(Bh=t._AvgPool3DGrad=t.asm.AvgPool3DGrad).apply(null,arguments)},Zs=t._AvgPoolGrad=function(){return(Zs=t._AvgPoolGrad=t.asm.AvgPoolGrad).apply(null,arguments)},Lh=t._BatchMatMul=function(){return(Lh=t._BatchMatMul=t.asm.BatchMatMul).apply(null,arguments)},Uh=t._Bincount=function(){return(Uh=t._Bincount=t.asm.Bincount).apply(null,arguments)},$p=t._BitwiseAnd=function(){return($p=t._BitwiseAnd=t.asm.BitwiseAnd).apply(null,arguments)},Vh=t._Ceil=function(){return(Vh=t._Ceil=t.asm.Ceil).apply(null,arguments)},hc=t._ClipByValue=function(){return(hc=t._ClipByValue=t.asm.ClipByValue).apply(null,arguments)},Wh=t._Conv2D=function(){return(Wh=t._Conv2D=t.asm.Conv2D).apply(null,arguments)},Gh=t._Conv2DBackpropInput=function(){return(Gh=t._Conv2DBackpropInput=t.asm.Conv2DBackpropInput).apply(null,arguments)},zh=t._Conv3D=function(){return(zh=t._Conv3D=t.asm.Conv3D).apply(null,arguments)},bo=t._Conv3DBackpropFilterV2=function(){return(bo=t._Conv3DBackpropFilterV2=t.asm.Conv3DBackpropFilterV2).apply(null,arguments)},gc=t._Conv3DBackpropInputV2=function(){return(gc=t._Conv3DBackpropInputV2=t.asm.Conv3DBackpropInputV2).apply(null,arguments)},Hh=t._Cos=function(){return(Hh=t._Cos=t.asm.Cos).apply(null,arguments)},qh=t._Cosh=function(){return(qh=t._Cosh=t.asm.Cosh).apply(null,arguments)},Kh=t._CropAndResize=function(){return(Kh=t._CropAndResize=t.asm.CropAndResize).apply(null,arguments)},jh=t._Cumprod=function(){return(jh=t._Cumprod=t.asm.Cumprod).apply(null,arguments)},Ap=t._Cumsum=function(){return(Ap=t._Cumsum=t.asm.Cumsum).apply(null,arguments)},Rp=t._DenseBincount=function(){return(Rp=t._DenseBincount=t.asm.DenseBincount).apply(null,arguments)},Xh=t._DepthToSpace=function(){return(Xh=t._DepthToSpace=t.asm.DepthToSpace).apply(null,arguments)},Yh=t._DepthwiseConv2dNative=function(){return(Yh=t._DepthwiseConv2dNative=t.asm.DepthwiseConv2dNative).apply(null,arguments)},Dp=t._Diag=function(){return(Dp=t._Diag=t.asm.Diag).apply(null,arguments)},Fp=t._Dilation2D=function(){return(Fp=t._Dilation2D=t.asm.Dilation2D).apply(null,arguments)},Qh=t._Dilation2DBackpropFilter=function(){return(Qh=t._Dilation2DBackpropFilter=t.asm.Dilation2DBackpropFilter).apply(null,arguments)},Jh=t._Dilation2DBackpropInput=function(){return(Jh=t._Dilation2DBackpropInput=t.asm.Dilation2DBackpropInput).apply(null,arguments)},Zh=t._Elu=function(){return(Zh=t._Elu=t.asm.Elu).apply(null,arguments)},eg=t._EluGrad=function(){return(eg=t._EluGrad=t.asm.EluGrad).apply(null,arguments)},Op=t._Equal=function(){return(Op=t._Equal=t.asm.Equal).apply(null,arguments)},xI=t._Erf=function(){return(xI=t._Erf=t.asm.Erf).apply(null,arguments)},tg=t._Exp=function(){return(tg=t._Exp=t.asm.Exp).apply(null,arguments)},rg=t._Expm1=function(){return(rg=t._Expm1=t.asm.Expm1).apply(null,arguments)},ng=t._FlipLeftRight=function(){return(ng=t._FlipLeftRight=t.asm.FlipLeftRight).apply(null,arguments)},og=t._Floor=function(){return(og=t._Floor=t.asm.Floor).apply(null,arguments)},sg=t._FloorDiv=function(){return(sg=t._FloorDiv=t.asm.FloorDiv).apply(null,arguments)},ag=t._FusedBatchNorm=function(){return(ag=t._FusedBatchNorm=t.asm.FusedBatchNorm).apply(null,arguments)},ig=t._FusedConv2D=function(){return(ig=t._FusedConv2D=t.asm.FusedConv2D).apply(null,arguments)},ug=t._FusedDepthwiseConv2D=function(){return(ug=t._FusedDepthwiseConv2D=t.asm.FusedDepthwiseConv2D).apply(null,arguments)},cg=t._Gather=function(){return(cg=t._Gather=t.asm.Gather).apply(null,arguments)},lg=t._GatherNd=function(){return(lg=t._GatherNd=t.asm.GatherNd).apply(null,arguments)},pg=t._Greater=function(){return(pg=t._Greater=t.asm.Greater).apply(null,arguments)},mg=t._GreaterEqual=function(){return(mg=t._GreaterEqual=t.asm.GreaterEqual).apply(null,arguments)},fg=t._IsFinite=function(){return(fg=t._IsFinite=t.asm.IsFinite).apply(null,arguments)},dg=t._IsInf=function(){return(dg=t._IsInf=t.asm.IsInf).apply(null,arguments)},hg=t._IsNan=function(){return(hg=t._IsNan=t.asm.IsNan).apply(null,arguments)},gg=t._LRN=function(){return(gg=t._LRN=t.asm.LRN).apply(null,arguments)},xg=t._LRNGrad=function(){return(xg=t._LRNGrad=t.asm.LRNGrad).apply(null,arguments)},yg=t._LeakyRelu=function(){return(yg=t._LeakyRelu=t.asm.LeakyRelu).apply(null,arguments)},bg=t._Less=function(){return(bg=t._Less=t.asm.Less).apply(null,arguments)},wg=t._LessEqual=function(){return(wg=t._LessEqual=t.asm.LessEqual).apply(null,arguments)},vg=t._LinSpace=function(){return(vg=t._LinSpace=t.asm.LinSpace).apply(null,arguments)},Ig=t._Log=function(){return(Ig=t._Log=t.asm.Log).apply(null,arguments)},Sg=t._Log1p=function(){return(Sg=t._Log1p=t.asm.Log1p).apply(null,arguments)},Cg=t._LogicalAnd=function(){return(Cg=t._LogicalAnd=t.asm.LogicalAnd).apply(null,arguments)},Tg=t._LogicalNot=function(){return(Tg=t._LogicalNot=t.asm.LogicalNot).apply(null,arguments)},Ng=t._LogicalOr=function(){return(Ng=t._LogicalOr=t.asm.LogicalOr).apply(null,arguments)},_g=t._LogicalXor=function(){return(_g=t._LogicalXor=t.asm.LogicalXor).apply(null,arguments)},kg=t._Max=function(){return(kg=t._Max=t.asm.Max).apply(null,arguments)},Eg=t._MaxPool=function(){return(Eg=t._MaxPool=t.asm.MaxPool).apply(null,arguments)},$g=t._MaxPool3D=function(){return($g=t._MaxPool3D=t.asm.MaxPool3D).apply(null,arguments)},Ag=t._MaxPool3DGrad=function(){return(Ag=t._MaxPool3DGrad=t.asm.MaxPool3DGrad).apply(null,arguments)},Rg=t._MaxPoolGrad=function(){return(Rg=t._MaxPoolGrad=t.asm.MaxPoolGrad).apply(null,arguments)},Dg=t._MaxPoolWithArgmax=function(){return(Dg=t._MaxPoolWithArgmax=t.asm.MaxPoolWithArgmax).apply(null,arguments)},Fg=t._Maximum=function(){return(Fg=t._Maximum=t.asm.Maximum).apply(null,arguments)},Og=t._Mean=function(){return(Og=t._Mean=t.asm.Mean).apply(null,arguments)},Pg=t._Min=function(){return(Pg=t._Min=t.asm.Min).apply(null,arguments)},Mg=t._Minimum=function(){return(Mg=t._Minimum=t.asm.Minimum).apply(null,arguments)},Bg=t._MirrorPad=function(){return(Bg=t._MirrorPad=t.asm.MirrorPad).apply(null,arguments)},Lg=t._Mod=function(){return(Lg=t._Mod=t.asm.Mod).apply(null,arguments)},Ug=t._Multinomial=function(){return(Ug=t._Multinomial=t.asm.Multinomial).apply(null,arguments)},Vg=t._Multiply=function(){return(Vg=t._Multiply=t.asm.Multiply).apply(null,arguments)},Wg=t._Neg=function(){return(Wg=t._Neg=t.asm.Neg).apply(null,arguments)},Gg=t._NonMaxSuppressionV3=function(){return(Gg=t._NonMaxSuppressionV3=t.asm.NonMaxSuppressionV3).apply(null,arguments)},zg=t._NonMaxSuppressionV4=function(){return(zg=t._NonMaxSuppressionV4=t.asm.NonMaxSuppressionV4).apply(null,arguments)},Hg=t._NonMaxSuppressionV5=function(){return(Hg=t._NonMaxSuppressionV5=t.asm.NonMaxSuppressionV5).apply(null,arguments)},qg=t._NotEqual=function(){return(qg=t._NotEqual=t.asm.NotEqual).apply(null,arguments)},Kg=t._OneHot=function(){return(Kg=t._OneHot=t.asm.OneHot).apply(null,arguments)},jg=t._PadV2=function(){return(jg=t._PadV2=t.asm.PadV2).apply(null,arguments)},Xg=t._Pow=function(){return(Xg=t._Pow=t.asm.Pow).apply(null,arguments)},Yg=t._Prelu=function(){return(Yg=t._Prelu=t.asm.Prelu).apply(null,arguments)},Qg=t._Prod=function(){return(Qg=t._Prod=t.asm.Prod).apply(null,arguments)},Jg=t._RealDiv=function(){return(Jg=t._RealDiv=t.asm.RealDiv).apply(null,arguments)},Zg=t._Reciprocal=function(){return(Zg=t._Reciprocal=t.asm.Reciprocal).apply(null,arguments)},ex=t._Relu=function(){return(ex=t._Relu=t.asm.Relu).apply(null,arguments)},tx=t._Relu6=function(){return(tx=t._Relu6=t.asm.Relu6).apply(null,arguments)},rx=t._ResizeBilinear=function(){return(rx=t._ResizeBilinear=t.asm.ResizeBilinear).apply(null,arguments)},nx=t._ResizeBilinearGrad=function(){return(nx=t._ResizeBilinearGrad=t.asm.ResizeBilinearGrad).apply(null,arguments)},ox=t._ResizeNearestNeighbor=function(){return(ox=t._ResizeNearestNeighbor=t.asm.ResizeNearestNeighbor).apply(null,arguments)},sx=t._ResizeNearestNeighborGrad=function(){return(sx=t._ResizeNearestNeighborGrad=t.asm.ResizeNearestNeighborGrad).apply(null,arguments)},ax=t._Reverse=function(){return(ax=t._Reverse=t.asm.Reverse).apply(null,arguments)},ix=t._RotateWithOffset=function(){return(ix=t._RotateWithOffset=t.asm.RotateWithOffset).apply(null,arguments)},ux=t._Round=function(){return(ux=t._Round=t.asm.Round).apply(null,arguments)},cx=t._Rsqrt=function(){return(cx=t._Rsqrt=t.asm.Rsqrt).apply(null,arguments)},lx=t._ScatterNd=function(){return(lx=t._ScatterNd=t.asm.ScatterNd).apply(null,arguments)},px=t._SearchSorted=function(){return(px=t._SearchSorted=t.asm.SearchSorted).apply(null,arguments)},mx=t._SelectV2=function(){return(mx=t._SelectV2=t.asm.SelectV2).apply(null,arguments)},fx=t._Selu=function(){return(fx=t._Selu=t.asm.Selu).apply(null,arguments)},dx=t._Sigmoid=function(){return(dx=t._Sigmoid=t.asm.Sigmoid).apply(null,arguments)},hx=t._Sign=function(){return(hx=t._Sign=t.asm.Sign).apply(null,arguments)},gx=t._Sin=function(){return(gx=t._Sin=t.asm.Sin).apply(null,arguments)},xx=t._Sinh=function(){return(xx=t._Sinh=t.asm.Sinh).apply(null,arguments)},yx=t._Softmax=function(){return(yx=t._Softmax=t.asm.Softmax).apply(null,arguments)},bx=t._Softplus=function(){return(bx=t._Softplus=t.asm.Softplus).apply(null,arguments)},wx=t._SparseFillEmptyRows=function(){return(wx=t._SparseFillEmptyRows=t.asm.SparseFillEmptyRows).apply(null,arguments)},vx=t._SparseReshape=function(){return(vx=t._SparseReshape=t.asm.SparseReshape).apply(null,arguments)},Ix=t._SparseSegmentReduction=function(){return(Ix=t._SparseSegmentReduction=t.asm.SparseSegmentReduction).apply(null,arguments)},Sx=t._SparseToDense=function(){return(Sx=t._SparseToDense=t.asm.SparseToDense).apply(null,arguments)},Cx=t._Sqrt=function(){return(Cx=t._Sqrt=t.asm.Sqrt).apply(null,arguments)},Tx=t._Square=function(){return(Tx=t._Square=t.asm.Square).apply(null,arguments)},Nx=t._SquaredDifference=function(){return(Nx=t._SquaredDifference=t.asm.SquaredDifference).apply(null,arguments)},_x=t._Step=function(){return(_x=t._Step=t.asm.Step).apply(null,arguments)},kx=t._StridedSlice=function(){return(kx=t._StridedSlice=t.asm.StridedSlice).apply(null,arguments)},Ex=t._Sub=function(){return(Ex=t._Sub=t.asm.Sub).apply(null,arguments)},$x=t._Sum=function(){return($x=t._Sum=t.asm.Sum).apply(null,arguments)},Ax=t._Tan=function(){return(Ax=t._Tan=t.asm.Tan).apply(null,arguments)},Rx=t._Tanh=function(){return(Rx=t._Tanh=t.asm.Tanh).apply(null,arguments)},Dx=t._TensorScatterUpdate=function(){return(Dx=t._TensorScatterUpdate=t.asm.TensorScatterUpdate).apply(null,arguments)},Fx=t._Tile=function(){return(Fx=t._Tile=t.asm.Tile).apply(null,arguments)},Ox=t._TopK=function(){return(Ox=t._TopK=t.asm.TopK).apply(null,arguments)},Px=t._Transform=function(){return(Px=t._Transform=t.asm.Transform).apply(null,arguments)},Mx=t._Transpose=function(){return(Mx=t._Transpose=t.asm.Transpose).apply(null,arguments)},Bx=t.__FusedMatMul=function(){return(Bx=t.__FusedMatMul=t.asm._FusedMatMul).apply(null,arguments)},Lx=t._malloc=function(){return(Lx=t._malloc=t.asm.malloc).apply(null,arguments)},Ux=t._free=function(){return(Ux=t._free=t.asm.free).apply(null,arguments)},Vx=t.___errno_location=function(){return(Vx=t.___errno_location=t.asm.__errno_location).apply(null,arguments)},Pp=t.stackSave=function(){return(Pp=t.stackSave=t.asm.stackSave).apply(null,arguments)},Mp=t.stackRestore=function(){return(Mp=t.stackRestore=t.asm.stackRestore).apply(null,arguments)},xc=t.stackAlloc=function(){return(xc=t.stackAlloc=t.asm.stackAlloc).apply(null,arguments)},Wx=t.dynCall_iijjiiii=function(){return(Wx=t.dynCall_iijjiiii=t.asm.dynCall_iijjiiii).apply(null,arguments)},Gx=t.dynCall_jiji=function(){return(Gx=t.dynCall_jiji=t.asm.dynCall_jiji).apply(null,arguments)};t.cwrap=Sh;var Ji;go=function P(){Ji||Bp(),Ji||(go=P)};function Bp(P){if(P=P||u,_t>0||(mp(),_t>0))return;function W(){Ji||(Ji=!0,t.calledRun=!0,!G&&(dh(),n(t),t.onRuntimeInitialized&&t.onRuntimeInitialized(),fp()))}t.setStatus?(t.setStatus("Running..."),setTimeout(function(){setTimeout(function(){t.setStatus("")},1),W()},1)):W()}if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.pop()();Bp();var Zi;s&&(Zi={uncaughtException:process.listeners("uncaughtException").filter(function(P){return!s.uncaughtException.indexOf(P)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(P){return!s.unhandledRejection.indexOf(P)>-1})});var eu;if(typeof e<"u")eu=e;else if(typeof WasmBackendModuleThreadedSimd<"u")eu=WasmBackendModuleThreadedSimd;else throw new Error("Could not find wasm module in post.js");if(Zi){var zx=eu._dispose;eu._dispose=function(){zx(),Zi.uncaughtException.forEach(function(P){process.removeListener("uncaughtException",P)}),Zi.unhandledRejection.forEach(function(P){process.removeListener("unhandledRejection",P)})}}return e.ready}})();typeof Zd=="object"&&typeof Yv=="object"?Yv.exports=Xv:typeof define=="function"&&define.amd?define([],function(){return Xv}):typeof Zd=="object"&&(Zd.WasmBackendModule=Xv)});var JF=Ee((Uut,QF)=>{function T5(r){var e=new Jt(r),t=e.readChunk();if(t.id!="MThd")throw"Bad MIDI file.  Expected 'MHdr', got: '"+t.id+"'";for(var n=N5(t.data),o=[],s=0;!e.eof()&&s<n.numTracks;s++){var a=e.readChunk();if(a.id!="MTrk")throw"Bad MIDI file.  Expected 'MTrk', got: '"+a.id+"'";var u=_5(a.data);o.push(u)}return{header:n,tracks:o}}function N5(r){var e=new Jt(r),t=e.readUInt16(),n=e.readUInt16(),o={format:t,numTracks:n},s=e.readUInt16();return s&32768?(o.framesPerSecond=256-(s>>8),o.ticksPerFrame=s&255):o.ticksPerBeat=s,o}function _5(r){for(var e=new Jt(r),t=[];!e.eof();){var n=s();t.push(n)}return t;var o;function s(){var a={};a.deltaTime=e.readVarInt();var u=e.readUInt8();if((u&240)===240)if(u===255){a.meta=!0;var c=e.readUInt8(),i=e.readVarInt();switch(c){case 0:if(a.type="sequenceNumber",i!==2)throw"Expected length for sequenceNumber event is 2, got "+i;return a.number=e.readUInt16(),a;case 1:return a.type="text",a.text=e.readString(i),a;case 2:return a.type="copyrightNotice",a.text=e.readString(i),a;case 3:return a.type="trackName",a.text=e.readString(i),a;case 4:return a.type="instrumentName",a.text=e.readString(i),a;case 5:return a.type="lyrics",a.text=e.readString(i),a;case 6:return a.type="marker",a.text=e.readString(i),a;case 7:return a.type="cuePoint",a.text=e.readString(i),a;case 32:if(a.type="channelPrefix",i!=1)throw"Expected length for channelPrefix event is 1, got "+i;return a.channel=e.readUInt8(),a;case 33:if(a.type="portPrefix",i!=1)throw"Expected length for portPrefix event is 1, got "+i;return a.port=e.readUInt8(),a;case 47:if(a.type="endOfTrack",i!=0)throw"Expected length for endOfTrack event is 0, got "+i;return a;case 81:if(a.type="setTempo",i!=3)throw"Expected length for setTempo event is 3, got "+i;return a.microsecondsPerBeat=e.readUInt24(),a;case 84:if(a.type="smpteOffset",i!=5)throw"Expected length for smpteOffset event is 5, got "+i;var l=e.readUInt8(),p={0:24,32:25,64:29,96:30};return a.frameRate=p[l&96],a.hour=l&31,a.min=e.readUInt8(),a.sec=e.readUInt8(),a.frame=e.readUInt8(),a.subFrame=e.readUInt8(),a;case 88:if(a.type="timeSignature",i!=2&&i!=4)throw"Expected length for timeSignature event is 4 or 2, got "+i;return a.numerator=e.readUInt8(),a.denominator=1<<e.readUInt8(),i===4?(a.metronome=e.readUInt8(),a.thirtyseconds=e.readUInt8()):(a.metronome=36,a.thirtyseconds=8),a;case 89:if(a.type="keySignature",i!=2)throw"Expected length for keySignature event is 2, got "+i;return a.key=e.readInt8(),a.scale=e.readUInt8(),a;case 127:return a.type="sequencerSpecific",a.data=e.readBytes(i),a;default:return a.type="unknownMeta",a.data=e.readBytes(i),a.metatypeByte=c,a}}else if(u==240){a.type="sysEx";var i=e.readVarInt();return a.data=e.readBytes(i),a}else if(u==247){a.type="endSysEx";var i=e.readVarInt();return a.data=e.readBytes(i),a}else throw"Unrecognised MIDI event type byte: "+u;else{var m;if(u&128)m=e.readUInt8(),o=u;else{if(o===null)throw"Running status byte encountered before status byte";m=u,u=o,a.running=!0}var f=u>>4;switch(a.channel=u&15,f){case 8:return a.type="noteOff",a.noteNumber=m,a.velocity=e.readUInt8(),a;case 9:var d=e.readUInt8();return a.type=d===0?"noteOff":"noteOn",a.noteNumber=m,a.velocity=d,d===0&&(a.byte9=!0),a;case 10:return a.type="noteAftertouch",a.noteNumber=m,a.amount=e.readUInt8(),a;case 11:return a.type="controller",a.controllerType=m,a.value=e.readUInt8(),a;case 12:return a.type="programChange",a.programNumber=m,a;case 13:return a.type="channelAftertouch",a.amount=m,a;case 14:return a.type="pitchBend",a.value=m+(e.readUInt8()<<7)-8192,a;default:throw"Unrecognised MIDI event type: "+f}}}}function Jt(r){this.buffer=r,this.bufferLen=this.buffer.length,this.pos=0}Jt.prototype.eof=function(){return this.pos>=this.bufferLen};Jt.prototype.readUInt8=function(){var r=this.buffer[this.pos];return this.pos+=1,r};Jt.prototype.readInt8=function(){var r=this.readUInt8();return r&128?r-256:r};Jt.prototype.readUInt16=function(){var r=this.readUInt8(),e=this.readUInt8();return(r<<8)+e};Jt.prototype.readInt16=function(){var r=this.readUInt16();return r&32768?r-65536:r};Jt.prototype.readUInt24=function(){var r=this.readUInt8(),e=this.readUInt8(),t=this.readUInt8();return(r<<16)+(e<<8)+t};Jt.prototype.readInt24=function(){var r=this.readUInt24();return r&8388608?r-16777216:r};Jt.prototype.readUInt32=function(){var r=this.readUInt8(),e=this.readUInt8(),t=this.readUInt8(),n=this.readUInt8();return(r<<24)+(e<<16)+(t<<8)+n};Jt.prototype.readBytes=function(r){var e=this.buffer.slice(this.pos,this.pos+r);return this.pos+=r,e};Jt.prototype.readString=function(r){var e=this.readBytes(r);return String.fromCharCode.apply(null,e)};Jt.prototype.readVarInt=function(){for(var r=0;!this.eof();){var e=this.readUInt8();if(e&128)r+=e&127,r<<=7;else return r+e}return r};Jt.prototype.readChunk=function(){var r=this.readString(4),e=this.readUInt32(),t=this.readBytes(e);return{id:r,length:e,data:t}};QF.exports=T5});var eO=Ee((Vut,ZF)=>{function k5(r,e){if(typeof r!="object")throw"Invalid MIDI data";e=e||{};var t=r.header||{},n=r.tracks||[],o,s=n.length,a=new wt;for(E5(a,t,s),o=0;o<s;o++)$5(a,n[o],e);return a.buffer}function E5(r,e,t){var n=e.format==null?1:e.format,o=128;e.timeDivision?o=e.timeDivision:e.ticksPerFrame&&e.framesPerSecond?o=-(e.framesPerSecond&255)<<8|e.ticksPerFrame&255:e.ticksPerBeat&&(o=e.ticksPerBeat&32767);var s=new wt;s.writeUInt16(n),s.writeUInt16(t),s.writeUInt16(o),r.writeChunk("MThd",s.buffer)}function $5(r,e,t){var n=new wt,o,s=e.length,a=null;for(o=0;o<s;o++)(t.running===!1||!t.running&&!e[o].running)&&(a=null),a=A5(n,e[o],a,t.useByte9ForNoteOff);r.writeChunk("MTrk",n.buffer)}function A5(r,e,t,n){var o=e.type,s=e.deltaTime,a=e.text||"",u=e.data||[],c=null;switch(r.writeVarInt(s),o){case"sequenceNumber":r.writeUInt8(255),r.writeUInt8(0),r.writeVarInt(2),r.writeUInt16(e.number);break;case"text":r.writeUInt8(255),r.writeUInt8(1),r.writeVarInt(a.length),r.writeString(a);break;case"copyrightNotice":r.writeUInt8(255),r.writeUInt8(2),r.writeVarInt(a.length),r.writeString(a);break;case"trackName":r.writeUInt8(255),r.writeUInt8(3),r.writeVarInt(a.length),r.writeString(a);break;case"instrumentName":r.writeUInt8(255),r.writeUInt8(4),r.writeVarInt(a.length),r.writeString(a);break;case"lyrics":r.writeUInt8(255),r.writeUInt8(5),r.writeVarInt(a.length),r.writeString(a);break;case"marker":r.writeUInt8(255),r.writeUInt8(6),r.writeVarInt(a.length),r.writeString(a);break;case"cuePoint":r.writeUInt8(255),r.writeUInt8(7),r.writeVarInt(a.length),r.writeString(a);break;case"channelPrefix":r.writeUInt8(255),r.writeUInt8(32),r.writeVarInt(1),r.writeUInt8(e.channel);break;case"portPrefix":r.writeUInt8(255),r.writeUInt8(33),r.writeVarInt(1),r.writeUInt8(e.port);break;case"endOfTrack":r.writeUInt8(255),r.writeUInt8(47),r.writeVarInt(0);break;case"setTempo":r.writeUInt8(255),r.writeUInt8(81),r.writeVarInt(3),r.writeUInt24(e.microsecondsPerBeat);break;case"smpteOffset":r.writeUInt8(255),r.writeUInt8(84),r.writeVarInt(5);var i={24:0,25:32,29:64,30:96},l=e.hour&31|i[e.frameRate];r.writeUInt8(l),r.writeUInt8(e.min),r.writeUInt8(e.sec),r.writeUInt8(e.frame),r.writeUInt8(e.subFrame);break;case"timeSignature":r.writeUInt8(255),r.writeUInt8(88),r.writeVarInt(4),r.writeUInt8(e.numerator);var p=Math.floor(Math.log(e.denominator)/Math.LN2)&255;r.writeUInt8(p),r.writeUInt8(e.metronome),r.writeUInt8(e.thirtyseconds||8);break;case"keySignature":r.writeUInt8(255),r.writeUInt8(89),r.writeVarInt(2),r.writeInt8(e.key),r.writeUInt8(e.scale);break;case"sequencerSpecific":r.writeUInt8(255),r.writeUInt8(127),r.writeVarInt(u.length),r.writeBytes(u);break;case"unknownMeta":e.metatypeByte!=null&&(r.writeUInt8(255),r.writeUInt8(e.metatypeByte),r.writeVarInt(u.length),r.writeBytes(u));break;case"sysEx":r.writeUInt8(240),r.writeVarInt(u.length),r.writeBytes(u);break;case"endSysEx":r.writeUInt8(247),r.writeVarInt(u.length),r.writeBytes(u);break;case"noteOff":var m=n!==!1&&e.byte9||n&&e.velocity==0?144:128;c=m|e.channel,c!==t&&r.writeUInt8(c),r.writeUInt8(e.noteNumber),r.writeUInt8(e.velocity);break;case"noteOn":c=144|e.channel,c!==t&&r.writeUInt8(c),r.writeUInt8(e.noteNumber),r.writeUInt8(e.velocity);break;case"noteAftertouch":c=160|e.channel,c!==t&&r.writeUInt8(c),r.writeUInt8(e.noteNumber),r.writeUInt8(e.amount);break;case"controller":c=176|e.channel,c!==t&&r.writeUInt8(c),r.writeUInt8(e.controllerType),r.writeUInt8(e.value);break;case"programChange":c=192|e.channel,c!==t&&r.writeUInt8(c),r.writeUInt8(e.programNumber);break;case"channelAftertouch":c=208|e.channel,c!==t&&r.writeUInt8(c),r.writeUInt8(e.amount);break;case"pitchBend":c=224|e.channel,c!==t&&r.writeUInt8(c);var f=8192+e.value,d=f&127,g=f>>7&127;r.writeUInt8(d),r.writeUInt8(g);break;default:throw"Unrecognized event type: "+o}return c}function wt(){this.buffer=[]}wt.prototype.writeUInt8=function(r){this.buffer.push(r&255)};wt.prototype.writeInt8=wt.prototype.writeUInt8;wt.prototype.writeUInt16=function(r){var e=r>>8&255,t=r&255;this.writeUInt8(e),this.writeUInt8(t)};wt.prototype.writeInt16=wt.prototype.writeUInt16;wt.prototype.writeUInt24=function(r){var e=r>>16&255,t=r>>8&255,n=r&255;this.writeUInt8(e),this.writeUInt8(t),this.writeUInt8(n)};wt.prototype.writeInt24=wt.prototype.writeUInt24;wt.prototype.writeUInt32=function(r){var e=r>>24&255,t=r>>16&255,n=r>>8&255,o=r&255;this.writeUInt8(e),this.writeUInt8(t),this.writeUInt8(n),this.writeUInt8(o)};wt.prototype.writeInt32=wt.prototype.writeUInt32;wt.prototype.writeBytes=function(r){this.buffer=this.buffer.concat(Array.prototype.slice.call(r,0))};wt.prototype.writeString=function(r){var e,t=r.length,n=[];for(e=0;e<t;e++)n.push(r.codePointAt(e));this.writeBytes(n)};wt.prototype.writeVarInt=function(r){if(r<0)throw"Cannot write negative variable-length integer";if(r<=127)this.writeUInt8(r);else{var e=r,t=[];for(t.push(e&127),e>>=7;e;){var n=e&127|128;t.push(n),e>>=7}this.writeBytes(t.reverse())}};wt.prototype.writeChunk=function(r,e){this.writeString(r),this.writeUInt32(e.length),this.writeBytes(e)};ZF.exports=k5});var tI=Ee(eI=>{eI.parseMidi=JF();eI.writeMidi=eO()});var rI=Ee(ic=>{"use strict";Object.defineProperty(ic,"__esModule",{value:!0});ic.insert=ic.search=void 0;function tO(r,e,t){t===void 0&&(t="ticks");var n=0,o=r.length,s=o;if(o>0&&r[o-1][t]<=e)return o-1;for(;n<s;){var a=Math.floor(n+(s-n)/2),u=r[a],c=r[a+1];if(u[t]===e){for(var i=a;i<r.length;i++){var l=r[i];l[t]===e&&(a=i)}return a}else{if(u[t]<e&&c[t]>e)return a;u[t]>e?s=a:u[t]<e&&(n=a+1)}}return-1}ic.search=tO;function R5(r,e,t){if(t===void 0&&(t="ticks"),r.length){var n=tO(r,e[t],t);r.splice(n+1,0,e)}else r.push(e)}ic.insert=R5});var rh=Ee(qi=>{"use strict";Object.defineProperty(qi,"__esModule",{value:!0});qi.Header=qi.keySignatureKeys=void 0;var nI=rI(),th=new WeakMap;qi.keySignatureKeys=["Cb","Gb","Db","Ab","Eb","Bb","F","C","G","D","A","E","B","F#","C#"];var D5=function(){function r(e){var t=this;if(this.tempos=[],this.timeSignatures=[],this.keySignatures=[],this.meta=[],this.name="",th.set(this,480),e){th.set(this,e.header.ticksPerBeat),e.tracks.forEach(function(o){o.forEach(function(s){s.meta&&(s.type==="timeSignature"?t.timeSignatures.push({ticks:s.absoluteTime,timeSignature:[s.numerator,s.denominator]}):s.type==="setTempo"?t.tempos.push({bpm:6e7/s.microsecondsPerBeat,ticks:s.absoluteTime}):s.type==="keySignature"&&t.keySignatures.push({key:qi.keySignatureKeys[s.key+7],scale:s.scale===0?"major":"minor",ticks:s.absoluteTime}))})});var n=0;e.tracks[0].forEach(function(o){n+=o.deltaTime,o.meta&&(o.type==="trackName"?t.name=o.text:(o.type==="text"||o.type==="cuePoint"||o.type==="marker"||o.type==="lyrics")&&t.meta.push({text:o.text,ticks:n,type:o.type}))}),this.update()}}return r.prototype.update=function(){var e=this,t=0,n=0;this.tempos.sort(function(o,s){return o.ticks-s.ticks}),this.tempos.forEach(function(o,s){var a=s>0?e.tempos[s-1].bpm:e.tempos[0].bpm,u=o.ticks/e.ppq-n,c=60/a*u;o.time=c+t,t=o.time,n+=u}),this.timeSignatures.sort(function(o,s){return o.ticks-s.ticks}),this.timeSignatures.forEach(function(o,s){var a=s>0?e.timeSignatures[s-1]:e.timeSignatures[0],u=(o.ticks-a.ticks)/e.ppq,c=u/a.timeSignature[0]/(a.timeSignature[1]/4);a.measures=a.measures||0,o.measures=c+a.measures})},r.prototype.ticksToSeconds=function(e){var t=(0,nI.search)(this.tempos,e);if(t!==-1){var n=this.tempos[t],o=n.time,s=(e-n.ticks)/this.ppq;return o+60/n.bpm*s}else{var a=e/this.ppq;return 60/120*a}},r.prototype.ticksToMeasures=function(e){var t=(0,nI.search)(this.timeSignatures,e);if(t!==-1){var n=this.timeSignatures[t],o=(e-n.ticks)/this.ppq;return n.measures+o/(n.timeSignature[0]/n.timeSignature[1])/4}else return e/this.ppq/4},Object.defineProperty(r.prototype,"ppq",{get:function(){return th.get(this)},enumerable:!1,configurable:!0}),r.prototype.secondsToTicks=function(e){var t=(0,nI.search)(this.tempos,e,"time");if(t!==-1){var n=this.tempos[t],o=n.time,s=e-o,a=s/(60/n.bpm);return Math.round(n.ticks+a*this.ppq)}else{var u=e/.5;return Math.round(u*this.ppq)}},r.prototype.toJSON=function(){return{keySignatures:this.keySignatures,meta:this.meta,name:this.name,ppq:this.ppq,tempos:this.tempos.map(function(e){return{bpm:e.bpm,ticks:e.ticks}}),timeSignatures:this.timeSignatures}},r.prototype.fromJSON=function(e){this.name=e.name,this.tempos=e.tempos.map(function(t){return Object.assign({},t)}),this.timeSignatures=e.timeSignatures.map(function(t){return Object.assign({},t)}),this.keySignatures=e.keySignatures.map(function(t){return Object.assign({},t)}),this.meta=e.meta.map(function(t){return Object.assign({},t)}),th.set(this,e.ppq),this.update()},r.prototype.setTempo=function(e){this.tempos=[{bpm:e,ticks:0}],this.update()},r}();qi.Header=D5});var sI=Ee(Ar=>{"use strict";Object.defineProperty(Ar,"__esModule",{value:!0});Ar.ControlChange=Ar.controlChangeIds=Ar.controlChangeNames=void 0;Ar.controlChangeNames={1:"modulationWheel",2:"breath",4:"footController",5:"portamentoTime",7:"volume",8:"balance",10:"pan",64:"sustain",65:"portamentoTime",66:"sostenuto",67:"softPedal",68:"legatoFootswitch",84:"portamentoControl"};Ar.controlChangeIds=Object.keys(Ar.controlChangeNames).reduce(function(r,e){return r[Ar.controlChangeNames[e]]=e,r},{});var oI=new WeakMap,rO=new WeakMap,F5=function(){function r(e,t){oI.set(this,t),rO.set(this,e.controllerType),this.ticks=e.absoluteTime,this.value=e.value}return Object.defineProperty(r.prototype,"number",{get:function(){return rO.get(this)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"name",{get:function(){return Ar.controlChangeNames[this.number]?Ar.controlChangeNames[this.number]:null},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"time",{get:function(){var e=oI.get(this);return e.ticksToSeconds(this.ticks)},set:function(e){var t=oI.get(this);this.ticks=t.secondsToTicks(e)},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{number:this.number,ticks:this.ticks,time:this.time,value:this.value}},r}();Ar.ControlChange=F5});var nO=Ee(oh=>{"use strict";Object.defineProperty(oh,"__esModule",{value:!0});oh.createControlChanges=void 0;var nh=sI();function O5(){return new Proxy({},{get:function(r,e){if(r[e])return r[e];if(nh.controlChangeIds.hasOwnProperty(e))return r[nh.controlChangeIds[e]]},set:function(r,e,t){return nh.controlChangeIds.hasOwnProperty(e)?r[nh.controlChangeIds[e]]=t:r[e]=t,!0}})}oh.createControlChanges=O5});var oO=Ee(sh=>{"use strict";Object.defineProperty(sh,"__esModule",{value:!0});sh.PitchBend=void 0;var aI=new WeakMap,P5=function(){function r(e,t){aI.set(this,t),this.ticks=e.absoluteTime,this.value=e.value}return Object.defineProperty(r.prototype,"time",{get:function(){var e=aI.get(this);return e.ticksToSeconds(this.ticks)},set:function(e){var t=aI.get(this);this.ticks=t.secondsToTicks(e)},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{ticks:this.ticks,time:this.time,value:this.value}},r}();sh.PitchBend=P5});var sO=Ee(js=>{"use strict";Object.defineProperty(js,"__esModule",{value:!0});js.DrumKitByPatchID=js.InstrumentFamilyByID=js.instrumentByPatchID=void 0;js.instrumentByPatchID=["acoustic grand piano","bright acoustic piano","electric grand piano","honky-tonk piano","electric piano 1","electric piano 2","harpsichord","clavi","celesta","glockenspiel","music box","vibraphone","marimba","xylophone","tubular bells","dulcimer","drawbar organ","percussive organ","rock organ","church organ","reed organ","accordion","harmonica","tango accordion","acoustic guitar (nylon)","acoustic guitar (steel)","electric guitar (jazz)","electric guitar (clean)","electric guitar (muted)","overdriven guitar","distortion guitar","guitar harmonics","acoustic bass","electric bass (finger)","electric bass (pick)","fretless bass","slap bass 1","slap bass 2","synth bass 1","synth bass 2","violin","viola","cello","contrabass","tremolo strings","pizzicato strings","orchestral harp","timpani","string ensemble 1","string ensemble 2","synthstrings 1","synthstrings 2","choir aahs","voice oohs","synth voice","orchestra hit","trumpet","trombone","tuba","muted trumpet","french horn","brass section","synthbrass 1","synthbrass 2","soprano sax","alto sax","tenor sax","baritone sax","oboe","english horn","bassoon","clarinet","piccolo","flute","recorder","pan flute","blown bottle","shakuhachi","whistle","ocarina","lead 1 (square)","lead 2 (sawtooth)","lead 3 (calliope)","lead 4 (chiff)","lead 5 (charang)","lead 6 (voice)","lead 7 (fifths)","lead 8 (bass + lead)","pad 1 (new age)","pad 2 (warm)","pad 3 (polysynth)","pad 4 (choir)","pad 5 (bowed)","pad 6 (metallic)","pad 7 (halo)","pad 8 (sweep)","fx 1 (rain)","fx 2 (soundtrack)","fx 3 (crystal)","fx 4 (atmosphere)","fx 5 (brightness)","fx 6 (goblins)","fx 7 (echoes)","fx 8 (sci-fi)","sitar","banjo","shamisen","koto","kalimba","bag pipe","fiddle","shanai","tinkle bell","agogo","steel drums","woodblock","taiko drum","melodic tom","synth drum","reverse cymbal","guitar fret noise","breath noise","seashore","bird tweet","telephone ring","helicopter","applause","gunshot"];js.InstrumentFamilyByID=["piano","chromatic percussion","organ","guitar","bass","strings","ensemble","brass","reed","pipe","synth lead","synth pad","synth effects","world","percussive","sound effects"];js.DrumKitByPatchID={0:"standard kit",8:"room kit",16:"power kit",24:"electronic kit",25:"tr-808 kit",32:"jazz kit",40:"brush kit",48:"orchestra kit",56:"sound fx kit"}});var iO=Ee(ih=>{"use strict";Object.defineProperty(ih,"__esModule",{value:!0});ih.Instrument=void 0;var ah=sO(),aO=new WeakMap,M5=function(){function r(e,t){if(this.number=0,aO.set(this,t),this.number=0,e){var n=e.find(function(o){return o.type==="programChange"});n&&(this.number=n.programNumber)}}return Object.defineProperty(r.prototype,"name",{get:function(){return this.percussion?ah.DrumKitByPatchID[this.number]:ah.instrumentByPatchID[this.number]},set:function(e){var t=ah.instrumentByPatchID.indexOf(e);t!==-1&&(this.number=t)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"family",{get:function(){return this.percussion?"drums":ah.InstrumentFamilyByID[Math.floor(this.number/8)]},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"percussion",{get:function(){var e=aO.get(this);return e.channel===9},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{family:this.family,number:this.number,name:this.name}},r.prototype.fromJSON=function(e){this.number=e.number},r}();ih.Instrument=M5});var cO=Ee(uh=>{"use strict";Object.defineProperty(uh,"__esModule",{value:!0});uh.Note=void 0;function B5(r){var e=Math.floor(r/12)-1;return uO(r)+e.toString()}function uO(r){var e=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],t=r%12;return e[t]}function L5(r){var e=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];return e.indexOf(r)}var U5=function(){var r=/^([a-g]{1}(?:b|#|x|bb)?)(-?[0-9]+)/i,e={cbb:-2,cb:-1,c:0,"c#":1,cx:2,dbb:0,db:1,d:2,"d#":3,dx:4,ebb:2,eb:3,e:4,"e#":5,ex:6,fbb:3,fb:4,f:5,"f#":6,fx:7,gbb:5,gb:6,g:7,"g#":8,gx:9,abb:7,ab:8,a:9,"a#":10,ax:11,bbb:9,bb:10,b:11,"b#":12,bx:13};return function(t){var n=r.exec(t),o=n[1],s=n[2],a=e[o.toLowerCase()];return a+(parseInt(s,10)+1)*12}}(),uc=new WeakMap,V5=function(){function r(e,t,n){uc.set(this,n),this.midi=e.midi,this.velocity=e.velocity,this.noteOffVelocity=t.velocity,this.ticks=e.ticks,this.durationTicks=t.ticks-e.ticks}return Object.defineProperty(r.prototype,"name",{get:function(){return B5(this.midi)},set:function(e){this.midi=U5(e)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"octave",{get:function(){return Math.floor(this.midi/12)-1},set:function(e){var t=e-this.octave;this.midi+=t*12},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"pitch",{get:function(){return uO(this.midi)},set:function(e){this.midi=12*(this.octave+1)+L5(e)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"duration",{get:function(){var e=uc.get(this);return e.ticksToSeconds(this.ticks+this.durationTicks)-e.ticksToSeconds(this.ticks)},set:function(e){var t=uc.get(this),n=t.secondsToTicks(this.time+e);this.durationTicks=n-this.ticks},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"time",{get:function(){var e=uc.get(this);return e.ticksToSeconds(this.ticks)},set:function(e){var t=uc.get(this);this.ticks=t.secondsToTicks(e)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"bars",{get:function(){var e=uc.get(this);return e.ticksToMeasures(this.ticks)},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{duration:this.duration,durationTicks:this.durationTicks,midi:this.midi,name:this.name,ticks:this.ticks,time:this.time,velocity:this.velocity}},r}();uh.Note=V5});var uI=Ee(lh=>{"use strict";Object.defineProperty(lh,"__esModule",{value:!0});lh.Track=void 0;var iI=rI(),W5=sI(),G5=nO(),z5=oO(),lO=iO(),H5=cO(),ch=new WeakMap,q5=function(){function r(e,t){var n=this;if(this.name="",this.notes=[],this.controlChanges=(0,G5.createControlChanges)(),this.pitchBends=[],ch.set(this,t),e){var o=e.find(function(m){return m.type==="trackName"});this.name=o?o.text:""}if(this.instrument=new lO.Instrument(e,this),this.channel=0,e){for(var s=e.filter(function(m){return m.type==="noteOn"}),a=e.filter(function(m){return m.type==="noteOff"}),u=function(){var m=s.shift();c.channel=m.channel;var f=a.findIndex(function(g){return g.noteNumber===m.noteNumber&&g.absoluteTime>=m.absoluteTime});if(f!==-1){var d=a.splice(f,1)[0];c.addNote({durationTicks:d.absoluteTime-m.absoluteTime,midi:m.noteNumber,noteOffVelocity:d.velocity/127,ticks:m.absoluteTime,velocity:m.velocity/127})}},c=this;s.length;)u();var i=e.filter(function(m){return m.type==="controller"});i.forEach(function(m){n.addCC({number:m.controllerType,ticks:m.absoluteTime,value:m.value/127})});var l=e.filter(function(m){return m.type==="pitchBend"});l.forEach(function(m){n.addPitchBend({ticks:m.absoluteTime,value:m.value/Math.pow(2,13)})});var p=e.find(function(m){return m.type==="endOfTrack"});this.endOfTrackTicks=p!==void 0?p.absoluteTime:void 0}}return r.prototype.addNote=function(e){var t=ch.get(this),n=new H5.Note({midi:0,ticks:0,velocity:1},{ticks:0,velocity:0},t);return Object.assign(n,e),(0,iI.insert)(this.notes,n,"ticks"),this},r.prototype.addCC=function(e){var t=ch.get(this),n=new W5.ControlChange({controllerType:e.number},t);return delete e.number,Object.assign(n,e),Array.isArray(this.controlChanges[n.number])||(this.controlChanges[n.number]=[]),(0,iI.insert)(this.controlChanges[n.number],n,"ticks"),this},r.prototype.addPitchBend=function(e){var t=ch.get(this),n=new z5.PitchBend({},t);return Object.assign(n,e),(0,iI.insert)(this.pitchBends,n,"ticks"),this},Object.defineProperty(r.prototype,"duration",{get:function(){if(!this.notes.length)return 0;for(var e=this.notes[this.notes.length-1].time+this.notes[this.notes.length-1].duration,t=0;t<this.notes.length-1;t++){var n=this.notes[t].time+this.notes[t].duration;e<n&&(e=n)}return e},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"durationTicks",{get:function(){if(!this.notes.length)return 0;for(var e=this.notes[this.notes.length-1].ticks+this.notes[this.notes.length-1].durationTicks,t=0;t<this.notes.length-1;t++){var n=this.notes[t].ticks+this.notes[t].durationTicks;e<n&&(e=n)}return e},enumerable:!1,configurable:!0}),r.prototype.fromJSON=function(e){var t=this;this.name=e.name,this.channel=e.channel,this.instrument=new lO.Instrument(void 0,this),this.instrument.fromJSON(e.instrument),e.endOfTrackTicks!==void 0&&(this.endOfTrackTicks=e.endOfTrackTicks);for(var n in e.controlChanges)e.controlChanges[n]&&e.controlChanges[n].forEach(function(o){t.addCC({number:o.number,ticks:o.ticks,value:o.value})});e.notes.forEach(function(o){t.addNote({durationTicks:o.durationTicks,midi:o.midi,ticks:o.ticks,velocity:o.velocity})})},r.prototype.toJSON=function(){for(var e={},t=0;t<127;t++)this.controlChanges.hasOwnProperty(t)&&(e[t]=this.controlChanges[t].map(function(o){return o.toJSON()}));var n={channel:this.channel,controlChanges:e,pitchBends:this.pitchBends.map(function(o){return o.toJSON()}),instrument:this.instrument.toJSON(),name:this.name,notes:this.notes.map(function(o){return o.toJSON()})};return this.endOfTrackTicks!==void 0&&(n.endOfTrackTicks=this.endOfTrackTicks),n},r}();lh.Track=q5});var mO=Ee(cI=>{"use strict";Object.defineProperty(cI,"__esModule",{value:!0});function K5(r){var e=[];return pO(r,e),e}cI.flatten=K5;function pO(r,e){for(var t=0;t<r.length;t++){var n=r[t];Array.isArray(n)?pO(n,e):e.push(n)}}});var fO=Ee(cc=>{"use strict";var Xs=cc&&cc.__spreadArray||function(r,e,t){if(t||arguments.length===2)for(var n=0,o=e.length,s;n<o;n++)(s||!(n in e))&&(s||(s=Array.prototype.slice.call(e,0,n)),s[n]=e[n]);return r.concat(s||Array.prototype.slice.call(e))};Object.defineProperty(cc,"__esModule",{value:!0});cc.encode=void 0;var j5=tI(),X5=rh(),Y5=mO();function Q5(r,e){return[{absoluteTime:r.ticks,channel:e,deltaTime:0,noteNumber:r.midi,type:"noteOn",velocity:Math.floor(r.velocity*127)},{absoluteTime:r.ticks+r.durationTicks,channel:e,deltaTime:0,noteNumber:r.midi,type:"noteOff",velocity:Math.floor(r.noteOffVelocity*127)}]}function J5(r){return(0,Y5.flatten)(r.notes.map(function(e){return Q5(e,r.channel)}))}function Z5(r,e){return{absoluteTime:r.ticks,channel:e,controllerType:r.number,deltaTime:0,type:"controller",value:Math.floor(r.value*127)}}function eY(r){for(var e=[],t=0;t<127;t++)r.controlChanges.hasOwnProperty(t)&&r.controlChanges[t].forEach(function(n){e.push(Z5(n,r.channel))});return e}function tY(r,e){return{absoluteTime:r.ticks,channel:e,deltaTime:0,type:"pitchBend",value:r.value}}function rY(r){var e=[];return r.pitchBends.forEach(function(t){e.push(tY(t,r.channel))}),e}function nY(r){return{absoluteTime:0,channel:r.channel,deltaTime:0,programNumber:r.instrument.number,type:"programChange"}}function oY(r){return{absoluteTime:0,deltaTime:0,meta:!0,text:r,type:"trackName"}}function sY(r){return{absoluteTime:r.ticks,deltaTime:0,meta:!0,microsecondsPerBeat:Math.floor(6e7/r.bpm),type:"setTempo"}}function aY(r){return{absoluteTime:r.ticks,deltaTime:0,denominator:r.timeSignature[1],meta:!0,metronome:24,numerator:r.timeSignature[0],thirtyseconds:8,type:"timeSignature"}}function iY(r){var e=X5.keySignatureKeys.indexOf(r.key);return{absoluteTime:r.ticks,deltaTime:0,key:e+7,meta:!0,scale:r.scale==="major"?0:1,type:"keySignature"}}function uY(r){return{absoluteTime:r.ticks,deltaTime:0,meta:!0,text:r.text,type:r.type}}function cY(r){var e={header:{format:1,numTracks:r.tracks.length+1,ticksPerBeat:r.header.ppq},tracks:Xs([Xs(Xs(Xs(Xs([{absoluteTime:0,deltaTime:0,meta:!0,text:r.header.name,type:"trackName"}],r.header.keySignatures.map(function(t){return iY(t)}),!0),r.header.meta.map(function(t){return uY(t)}),!0),r.header.tempos.map(function(t){return sY(t)}),!0),r.header.timeSignatures.map(function(t){return aY(t)}),!0)],r.tracks.map(function(t){return Xs(Xs(Xs([oY(t.name),nY(t)],J5(t),!0),eY(t),!0),rY(t),!0)}),!0)};return e.tracks=e.tracks.map(function(t){t=t.sort(function(o,s){return o.absoluteTime-s.absoluteTime});var n=0;return t.forEach(function(o){o.deltaTime=o.absoluteTime-n,n=o.absoluteTime,delete o.absoluteTime}),t.push({deltaTime:0,meta:!0,type:"endOfTrack"}),t}),new Uint8Array((0,j5.writeMidi)(e))}cc.encode=cY});var hO=Ee(Rr=>{"use strict";var lY=Rr&&Rr.__awaiter||function(r,e,t,n){function o(s){return s instanceof t?s:new t(function(a){a(s)})}return new(t||(t=Promise))(function(s,a){function u(l){try{i(n.next(l))}catch(p){a(p)}}function c(l){try{i(n.throw(l))}catch(p){a(p)}}function i(l){l.done?s(l.value):o(l.value).then(u,c)}i((n=n.apply(r,e||[])).next())})},pY=Rr&&Rr.__generator||function(r,e){var t={label:0,sent:function(){if(s[0]&1)throw s[1];return s[1]},trys:[],ops:[]},n,o,s,a;return a={next:u(0),throw:u(1),return:u(2)},typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function u(i){return function(l){return c([i,l])}}function c(i){if(n)throw new TypeError("Generator is already executing.");for(;t;)try{if(n=1,o&&(s=i[0]&2?o.return:i[0]?o.throw||((s=o.return)&&s.call(o),0):o.next)&&!(s=s.call(o,i[1])).done)return s;switch(o=0,s&&(i=[i[0]&2,s.value]),i[0]){case 0:case 1:s=i;break;case 4:return t.label++,{value:i[1],done:!1};case 5:t.label++,o=i[1],i=[0];continue;case 7:i=t.ops.pop(),t.trys.pop();continue;default:if(s=t.trys,!(s=s.length>0&&s[s.length-1])&&(i[0]===6||i[0]===2)){t=0;continue}if(i[0]===3&&(!s||i[1]>s[0]&&i[1]<s[3])){t.label=i[1];break}if(i[0]===6&&t.label<s[1]){t.label=s[1],s=i;break}if(s&&t.label<s[2]){t.label=s[2],t.ops.push(i);break}s[2]&&t.ops.pop(),t.trys.pop();continue}i=e.call(r,t)}catch(l){i=[6,l],o=0}finally{n=s=0}if(i[0]&5)throw i[1];return{value:i[0]?i[1]:void 0,done:!0}}};Object.defineProperty(Rr,"__esModule",{value:!0});Rr.Header=Rr.Track=Rr.Midi=void 0;var mY=tI(),dO=rh(),lI=uI(),fY=fO(),dY=function(){function r(e){var t=this,n=null;if(e){var o=e instanceof ArrayBuffer?new Uint8Array(e):e;n=(0,mY.parseMidi)(o),n.tracks.forEach(function(s){var a=0;s.forEach(function(u){a+=u.deltaTime,u.absoluteTime=a})}),n.tracks=xY(n.tracks)}this.header=new dO.Header(n),this.tracks=[],e&&(this.tracks=n.tracks.map(function(s){return new lI.Track(s,t.header)}),n.header.format===1&&this.tracks[0].duration===0&&this.tracks.shift())}return r.fromUrl=function(e){return lY(this,void 0,void 0,function(){var t,n;return pY(this,function(o){switch(o.label){case 0:return[4,fetch(e)];case 1:return t=o.sent(),t.ok?[4,t.arrayBuffer()]:[3,3];case 2:return n=o.sent(),[2,new r(n)];case 3:throw new Error("Could not load '".concat(e,"'"))}})})},Object.defineProperty(r.prototype,"name",{get:function(){return this.header.name},set:function(e){this.header.name=e},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"duration",{get:function(){var e=this.tracks.map(function(t){return t.duration});return Math.max.apply(Math,e)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"durationTicks",{get:function(){var e=this.tracks.map(function(t){return t.durationTicks});return Math.max.apply(Math,e)},enumerable:!1,configurable:!0}),r.prototype.addTrack=function(){var e=new lI.Track(void 0,this.header);return this.tracks.push(e),e},r.prototype.toArray=function(){return(0,fY.encode)(this)},r.prototype.toJSON=function(){return{header:this.header.toJSON(),tracks:this.tracks.map(function(e){return e.toJSON()})}},r.prototype.fromJSON=function(e){var t=this;this.header=new dO.Header,this.header.fromJSON(e.header),this.tracks=e.tracks.map(function(n){var o=new lI.Track(void 0,t.header);return o.fromJSON(n),o})},r.prototype.clone=function(){var e=new r;return e.fromJSON(this.toJSON()),e},r}();Rr.Midi=dY;var hY=uI();Object.defineProperty(Rr,"Track",{enumerable:!0,get:function(){return hY.Track}});var gY=rh();Object.defineProperty(Rr,"Header",{enumerable:!0,get:function(){return gY.Header}});function xY(r){for(var e=[],t=0;t<r.length;t++)for(var n=e.length,o=new Map,s=Array(16).fill(0),a=0,u=r[t];a<u.length;a++){var c=u[a],i=n,l=c.channel;if(l!==void 0){c.type==="programChange"&&(s[l]=c.programNumber);var p=s[l],m="".concat(p," ").concat(l);o.has(m)?i=o.get(m):(i=n+o.size,o.set(m,i))}e[i]||e.push([]),e[i].push(c)}return e}});var $l={};Se($l,{Abs:()=>Co,Acos:()=>na,Acosh:()=>oa,AdadeltaOptimizer:()=>Fs,AdagradOptimizer:()=>Os,AdamOptimizer:()=>Ps,AdamaxOptimizer:()=>Ms,Add:()=>Fr,AddN:()=>To,All:()=>No,Any:()=>_o,ArgMax:()=>sa,ArgMin:()=>aa,Asin:()=>ia,Asinh:()=>ua,Atan:()=>ca,Atan2:()=>pa,Atanh:()=>la,AvgPool:()=>ko,AvgPool3D:()=>ma,AvgPool3DGrad:()=>Ic,AvgPoolGrad:()=>vc,BatchMatMul:()=>Eo,BatchToSpaceND:()=>fa,Bincount:()=>$o,BitwiseAnd:()=>Tn,BroadcastArgs:()=>da,BroadcastTo:()=>CP,Cast:()=>Zr,Ceil:()=>Nn,ClipByValue:()=>Ao,Complex:()=>uu,ComplexAbs:()=>Sc,Concat:()=>ha,Conv2D:()=>Ro,Conv2DBackpropFilter:()=>Cc,Conv2DBackpropInput:()=>Do,Conv3D:()=>Fo,Conv3DBackpropFilterV2:()=>cu,Conv3DBackpropInputV2:()=>Oo,Cos:()=>ga,Cosh:()=>xa,CropAndResize:()=>Bo,Cumprod:()=>Po,Cumsum:()=>Mo,DataStorage:()=>vo,DenseBincount:()=>ya,DepthToSpace:()=>Lo,DepthwiseConv2dNative:()=>Uo,DepthwiseConv2dNativeBackpropFilter:()=>Tc,DepthwiseConv2dNativeBackpropInput:()=>Nc,Diag:()=>ba,Dilation2D:()=>Vo,Dilation2DBackpropFilter:()=>Qp,Dilation2DBackpropInput:()=>Yp,Draw:()=>Jp,ENV:()=>Xp,Einsum:()=>_c,Elu:()=>va,EluGrad:()=>lu,Environment:()=>iu,Equal:()=>_n,Erf:()=>Ia,Exp:()=>kn,ExpandDims:()=>Sa,Expm1:()=>En,FFT:()=>kc,Fill:()=>Ca,FlipLeftRight:()=>Wo,Floor:()=>$n,FloorDiv:()=>An,FromPixels:()=>hu,FusedBatchNorm:()=>Go,FusedConv2D:()=>jn,FusedDepthwiseConv2D:()=>Xn,GatherNd:()=>zo,GatherV2:()=>Ta,Greater:()=>Rn,GreaterEqual:()=>Dn,IFFT:()=>Ec,Identity:()=>en,Imag:()=>$c,IsFinite:()=>Na,IsInf:()=>_a,IsNan:()=>ka,KernelBackend:()=>Yr,LRN:()=>Ko,LRNGrad:()=>pu,LeakyRelu:()=>Ho,Less:()=>Fn,LessEqual:()=>On,LinSpace:()=>qo,Log:()=>Pn,Log1p:()=>Ea,LogSoftmax:()=>TP,LogicalAnd:()=>$a,LogicalNot:()=>Aa,LogicalOr:()=>Ra,LogicalXor:()=>oy,LowerBound:()=>NP,MatrixBandPart:()=>_P,Max:()=>jo,MaxPool:()=>Xo,MaxPool3D:()=>Da,MaxPool3DGrad:()=>Rc,MaxPoolGrad:()=>Ac,MaxPoolWithArgmax:()=>Fa,Maximum:()=>Mn,Mean:()=>Yo,Min:()=>Qo,Minimum:()=>Bn,MirrorPad:()=>Jo,Mod:()=>Oa,MomentumOptimizer:()=>Bs,Multinomial:()=>Zo,Multiply:()=>Ln,Neg:()=>es,NonMaxSuppressionV3:()=>ts,NonMaxSuppressionV4:()=>rs,NonMaxSuppressionV5:()=>ns,NotEqual:()=>Un,OP_SCOPE_SUFFIX:()=>cm,OneHot:()=>os,OnesLike:()=>Pa,Optimizer:()=>Dt,OptimizerConstructors:()=>Pu,Pack:()=>Ma,PadV2:()=>ss,Pool:()=>kP,Pow:()=>Ba,Prelu:()=>as,Prod:()=>Vn,RMSPropOptimizer:()=>Ls,RaggedGather:()=>Dc,RaggedRange:()=>Fc,RaggedTensorToTensor:()=>Oc,Range:()=>La,Rank:()=>sm,Real:()=>mu,RealDiv:()=>wa,Reciprocal:()=>Ua,Reduction:()=>He,Relu:()=>Va,Relu6:()=>Ga,Reshape:()=>Wa,ResizeBilinear:()=>us,ResizeBilinearGrad:()=>du,ResizeNearestNeighbor:()=>is,ResizeNearestNeighborGrad:()=>fu,Reverse:()=>cs,RotateWithOffset:()=>Is,Round:()=>za,Rsqrt:()=>Wn,SGDOptimizer:()=>hn,ScatterNd:()=>ls,SearchSorted:()=>ms,Select:()=>Ha,Selu:()=>qa,Sigmoid:()=>Gn,Sign:()=>Xa,Sin:()=>Ka,Sinh:()=>ja,Slice:()=>fs,Softmax:()=>hs,Softplus:()=>Ya,SpaceToBatchND:()=>Qa,SparseFillEmptyRows:()=>Za,SparseReshape:()=>gs,SparseSegmentMean:()=>ei,SparseSegmentSum:()=>ti,SparseToDense:()=>xs,SplitV:()=>Ja,Sqrt:()=>zn,Square:()=>Pc,SquaredDifference:()=>Hn,StaticRegexReplace:()=>ri,Step:()=>vs,StridedSlice:()=>ys,StringNGrams:()=>ni,StringSplit:()=>oi,StringToHashBucketFast:()=>si,Sub:()=>qn,Sum:()=>ds,Tan:()=>ai,Tanh:()=>ii,Tensor:()=>Re,TensorBuffer:()=>nr,TensorScatterUpdate:()=>ps,Tile:()=>tn,TopK:()=>bs,Transform:()=>ws,Transpose:()=>rn,Unique:()=>ui,Unpack:()=>ci,UnsortedSegmentSum:()=>Mc,UpperBound:()=>EP,Variable:()=>on,ZerosLike:()=>li,_FusedMatMul:()=>Kn,abs:()=>pt,acos:()=>Oy,acosh:()=>Py,add:()=>Y,addN:()=>My,all:()=>By,any:()=>Ly,argMax:()=>Uy,argMin:()=>Vy,asin:()=>Wy,asinh:()=>Gy,atan:()=>zy,atan2:()=>Hy,atanh:()=>qy,avgPool:()=>Jc,avgPool3d:()=>Yy,backend:()=>Ty,backend_util:()=>T,basicLSTMCell:()=>Qy,batchNorm:()=>eo,batchNorm2d:()=>Jy,batchNorm3d:()=>Zy,batchNorm4d:()=>eb,batchToSpaceND:()=>Zc,bincount:()=>el,bitwiseAnd:()=>tb,booleanMaskAsync:()=>sC,broadcastArgs:()=>rb,broadcastTo:()=>to,broadcast_util:()=>gr,browser:()=>n0,buffer:()=>he,cast:()=>ge,ceil:()=>nb,clipByValue:()=>ob,clone:()=>Ht,complex:()=>Bt,concat:()=>Pe,concat1d:()=>sb,concat2d:()=>ab,concat3d:()=>ib,concat4d:()=>ub,conv1d:()=>cb,conv2d:()=>ro,conv2dTranspose:()=>lb,conv3d:()=>pb,conv3dTranspose:()=>mb,copyRegisteredKernels:()=>FP,cos:()=>fb,cosh:()=>db,cosineWindow:()=>Du,cumprod:()=>hb,cumsum:()=>gb,customGrad:()=>At,denseBincount:()=>xb,deprecationWarn:()=>Sy,depthToSpace:()=>yb,depthwiseConv2d:()=>wi,device_util:()=>Yn,diag:()=>bb,dilation2d:()=>wb,disableDeprecationWarnings:()=>sM,dispose:()=>je,disposeVariables:()=>aM,div:()=>ye,divNoNan:()=>vb,dot:()=>Ib,dropout:()=>mC,einsum:()=>no,elu:()=>rl,enableDebugMode:()=>oM,enableProdMode:()=>nM,enclosingPowerOfTwo:()=>Nm,engine:()=>Tr,ensureShape:()=>Sb,env:()=>$,equal:()=>tl,erf:()=>Cb,euclideanNorm:()=>Nb,exp:()=>xr,expandDims:()=>Nr,expm1:()=>_b,eye:()=>nl,fft:()=>Ti,fill:()=>Ur,findBackend:()=>fM,findBackendFactory:()=>dM,floor:()=>ol,floorDiv:()=>Xc,fused:()=>_m,gather:()=>sl,gatherND:()=>lC,gather_util:()=>El,getBackend:()=>Cy,getGradient:()=>Zp,getKernel:()=>pi,getKernelsForBackend:()=>Lc,grad:()=>OS,grads:()=>PS,greater:()=>Es,greaterEqual:()=>al,ifft:()=>Ds,imag:()=>ao,image:()=>iT,inTopKAsync:()=>fC,io:()=>Ou,irfft:()=>vl,isFinite:()=>kb,isInf:()=>Eb,isNaN:()=>$b,keep:()=>Ut,kernel_impls:()=>zr,leakyRelu:()=>il,less:()=>Eu,lessEqual:()=>vi,linalg:()=>uT,linspace:()=>Ab,localResponseNormalization:()=>Rb,log:()=>mn,log1p:()=>ul,logSigmoid:()=>Db,logSoftmax:()=>Fb,logSumExp:()=>ll,logicalAnd:()=>$s,logicalNot:()=>pl,logicalOr:()=>ml,logicalXor:()=>Ob,losses:()=>cT,lowerBound:()=>Pb,matMul:()=>Ie,math:()=>r0,max:()=>Vr,maxPool:()=>fl,maxPool3d:()=>Mb,maxPoolWithArgmax:()=>Bb,maximum:()=>dl,mean:()=>As,memory:()=>iM,meshgrid:()=>Lb,min:()=>ku,minimum:()=>Rs,mirrorPad:()=>Ub,mod:()=>Vb,moments:()=>Wb,movingAverage:()=>aC,mul:()=>U,multiRNNCell:()=>Gb,multinomial:()=>zb,neg:()=>xt,nextFrame:()=>Mm,norm:()=>ks,notEqual:()=>hl,oneHot:()=>Au,ones:()=>Wr,onesLike:()=>Hb,op:()=>I,outerProduct:()=>qb,pad:()=>Gr,pad1d:()=>Kb,pad2d:()=>jb,pad3d:()=>Xb,pad4d:()=>Yb,pool:()=>Qb,pow:()=>pn,prelu:()=>xl,print:()=>jc,prod:()=>Jb,profile:()=>uM,raggedGather:()=>Zb,raggedRange:()=>ew,raggedTensorToTensor:()=>tw,rand:()=>rw,randomGamma:()=>fw,randomNormal:()=>yl,randomStandardNormal:()=>dw,randomUniform:()=>Ci,randomUniformInt:()=>hw,range:()=>io,ready:()=>pM,real:()=>fn,reciprocal:()=>gw,registerBackend:()=>qc,registerGradient:()=>AP,registerKernel:()=>xu,relu:()=>uo,relu6:()=>bl,removeBackend:()=>mM,reshape:()=>O,reverse:()=>sr,reverse1d:()=>xw,reverse2d:()=>yw,reverse3d:()=>bw,reverse4d:()=>ww,rfft:()=>Ni,round:()=>wl,rsqrt:()=>vw,scalar:()=>ee,scatterND:()=>iC,scatter_util:()=>lo,searchSorted:()=>$u,selu:()=>Iw,separableConv2d:()=>Sw,serialization:()=>Xw,setBackend:()=>lM,setPlatform:()=>hM,setdiff1dAsync:()=>Cw,sigmoid:()=>Lr,sign:()=>Tw,signal:()=>aT,sin:()=>Nw,sinh:()=>_w,slice:()=>be,slice1d:()=>kw,slice2d:()=>Ew,slice3d:()=>$w,slice4d:()=>Aw,slice_util:()=>rt,softmax:()=>Rw,softplus:()=>cl,spaceToBatchND:()=>gl,sparse:()=>lT,sparseToDense:()=>cC,spectral:()=>sT,split:()=>dn,sqrt:()=>Vt,square:()=>mt,squaredDifference:()=>Il,squeeze:()=>_i,stack:()=>Rt,step:()=>Sl,stridedSlice:()=>Dw,string:()=>pT,sub:()=>te,sum:()=>Ne,sumOutType:()=>Ts,tan:()=>Fw,tanh:()=>_u,tensor:()=>gt,tensor1d:()=>ft,tensor2d:()=>co,tensor3d:()=>Cl,tensor4d:()=>Ow,tensor5d:()=>Pw,tensor6d:()=>Mw,tensorScatterUpdate:()=>Lw,tensor_util:()=>yy,test_util:()=>mw,tidy:()=>ie,tile:()=>so,time:()=>cM,topk:()=>Uw,train:()=>pW,transpose:()=>ki,truncatedNormal:()=>Vw,unique:()=>Ww,unregisterGradient:()=>DP,unregisterKernel:()=>RP,unsortedSegmentSum:()=>Gw,unstack:()=>ar,upcastType:()=>vt,upperBound:()=>zw,util:()=>b,valueAndGrad:()=>MS,valueAndGrads:()=>BS,variable:()=>Hw,variableGrads:()=>ym,version_core:()=>PT,where:()=>or,whereAsync:()=>Tl,zeros:()=>yr,zerosLike:()=>at});var vo=class{constructor(e,t){this.backend=e,this.dataMover=t,this.data=new WeakMap,this.dataIdsCount=0}get(e){return this.data.has(e)||this.dataMover.moveData(this.backend,e),this.data.get(e)}set(e,t){this.dataIdsCount++,this.data.set(e,t)}has(e){return this.data.has(e)}delete(e){return this.dataIdsCount--,this.data.delete(e)}numDataIds(){return this.dataIdsCount}},Yr=class{refCount(e){return er("refCount")}incRef(e){return er("incRef")}timerAvailable(){return!0}time(e){return er("time")}read(e){return er("read")}readSync(e){return er("readSync")}readToGPU(e,t){return er("readToGPU")}numDataIds(){return er("numDataIds")}disposeData(e,t){return er("disposeData")}write(e,t,n){return er("write")}move(e,t,n,o,s){return er("move")}createTensorFromGPUData(e,t,n){return er("createTensorFromGPUData")}memory(){return er("memory")}floatPrecision(){return er("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return er("dispose")}};function er(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function NI(r){let e=r.length,t=0;for(;e>0;)t=Math.random()*e|0,e--,Kp(r,e,t)}function nP(r,e){if(r.length!==e.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${e.length}`);let t=r.length,n=0;for(;t>0;)n=Math.random()*t|0,t--,Kp(r,t,n),Kp(e,t,n)}function nu(r,e,t){return Math.max(r,Math.min(e,t))}function oP(r){return r%2===0?r:r+1}function Kp(r,e,t){let n=r[e];r[e]=r[t],r[t]=n}function sP(r){let e=0;for(let t=0;t<r.length;t++)e+=r[t];return e}function aP(r,e){let t=Math.random();return e*t+(1-t)*r}function iP(r,e){let t=0;for(let n=0;n<r.length;n++){let o=Number(r[n])-Number(e[n]);t+=o*o}return t}function _(r,e){if(!r)throw new Error(typeof e=="string"?e:e())}function Me(r,e,t=""){_(Pt(r,e),()=>t+` Shapes ${r} and ${e} must match`)}function hr(r){_(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function de(r){if(r.length===0)return 1;let e=r[0];for(let t=1;t<r.length;t++)e*=r[t];return e}function uP(r){return r.length===0}function Yx(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==null&&e[t]!==null&&r[t]!==e[t])return!1;return!0}function Pt(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0}function Cn(r){return r%1===0}function cP(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let e=Math.exp(2*r);return(e-1)/(e+1)}}function lP(r){let e=Math.ceil(Math.sqrt(r));return[e,Math.ceil(r/e)]}function pP(r){let e=new Uint32Array(r);for(let t=0;t<r;++t)e[t]=t;return NI(e),e}function ta(r,e){return e<=r.length?r:r+" ".repeat(e-r.length)}function mP(r,e=o=>0,t,n){return new Promise((o,s)=>{let a=0,u=()=>{if(r()){o();return}a++;let c=e(a);if(t!=null&&a>=t){s();return}n!=null?n(u,c):setTimeout(u,c)};u()})}function fP(r,e){let t=1,n=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)t*=r[s];else if(r[s]===-1){if(n!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${n} and dim ${s}`);n=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(n===-1){if(e>0&&e!==t)throw Error(`Size(${e}) must match the product of shape ${r}`);return r}if(t===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(e%t!==0)throw Error(`The implicit shape can't be a fractional number. Got ${e} / ${t}`);let o=r.slice();return o[n]=e/t,o}function Io(r,e){let t=e.length;return r=r==null?e.map((n,o)=>o):[].concat(r),_(r.every(n=>n>=-t&&n<t),()=>`All values in axis param must be in range [-${t}, ${t}) but got axis ${r}`),_(r.every(n=>Cn(n)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(n=>n<0?t+n:n)}function Qx(r,e){let t=[],n=[],o=e!=null&&Array.isArray(e)&&e.length===0,s=e==null||o?null:Io(e,r).sort(),a=0;for(let u=0;u<r.length;++u){if(s!=null){if(s[a]===u&&r[u]!==1)throw new Error(`Can't squeeze axis ${u} since its dim '${r[u]}' is not 1`);(s[a]==null||s[a]>u)&&r[u]===1&&(t.push(r[u]),n.push(u)),s[a]<=u&&a++}r[u]!==1&&(t.push(r[u]),n.push(u))}return{newShape:t,keptDims:n}}function Jx(r,e){return jp(r,e)}function jp(r,e){let t=null;if(r==null||r==="float32")t=new Float32Array(e);else if(r==="int32")t=new Int32Array(e);else if(r==="bool")t=new Uint8Array(e);else if(r==="string")t=new Array(e);else throw new Error(`Unknown data type ${r}`);return t}function Zx(r,e){for(let t=0;t<r.length;t++){let n=r[t];if(isNaN(n)||!isFinite(n))throw Error(`A tensor of type ${e} being uploaded contains ${n}.`)}}function ey(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function dP(r,e){return!(e==="complex64"||e==="float32"&&r!=="complex64"||e==="int32"&&r!=="float32"&&r!=="complex64"||e==="bool"&&r==="bool")}function ou(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function ty(r){if(r==null)return 0;let e=0;return r.forEach(t=>e+=t.length),e}function Dr(r){return typeof r=="string"||r instanceof String}function _I(r){return typeof r=="boolean"}function kI(r){return typeof r=="number"}function So(r){return Array.isArray(r)?So(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":kI(r)?"float32":Dr(r)?"string":_I(r)?"bool":"float32"}function Qr(r){return!!(r&&r.constructor&&r.call&&r.apply)}function su(r,e){for(let t=e;t<r;++t)if(r%t===0)return t;return r}function Jr(r){let e=r.length;if(e<2)return[];let t=new Array(e-1);t[e-2]=r[e-1];for(let n=e-3;n>=0;--n)t[n]=t[n+1]*r[n+1];return t}function EI(r,e,t,n=!1){let o=new Array;if(e.length===1){let s=e[0]*(n?2:1);for(let a=0;a<s;a++)o[a]=t[r+a]}else{let s=e[0],a=e.slice(1),u=a.reduce((c,i)=>c*i)*(n?2:1);for(let c=0;c<s;c++)o[c]=EI(r+c*u,a,t,n)}return o}function ea(r,e,t=!1){if(r.length===0)return e[0];let n=r.reduce((o,s)=>o*s)*(t?2:1);if(n===0)return[];if(n!==e.length)throw new Error(`[${r}] does not match the input size ${e.length}${t?" for a complex tensor":""}.`);return EI(0,r,e,t)}function hP(r,e){if(Array.isArray(r))return r;if(e==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(e==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(e==="bool"||e==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${e}`)}function bc(r,e){let t=au(r,e);for(let n=0;n<t.length;n++)t[n]=1;return t}function au(r,e){if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${e}`)}function gP(r,e){let t=r.reduce((n,o)=>n*o,1);if(e==null||e==="float32")return ea(r,new Float32Array(t));if(e==="int32")return ea(r,new Int32Array(t));if(e==="bool")return ea(r,new Uint8Array(t));throw new Error(`Unknown data type ${e}`)}function Ue(r){r.forEach(e=>{_(Number.isInteger(e)&&e>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function xP(r,e,t){if(e===0)return 0;if(e===1)return r[0];let n=r[r.length-1];for(let o=0;o<r.length-1;++o)n+=t[o]*r[o];return n}function yP(r,e,t){if(e===0)return[];if(e===1)return[r];let n=new Array(e);for(let o=0;o<n.length-1;++o)n[o]=Math.floor(r/t[o]),r-=n[o]*t[o];return n[n.length-1]=r,n}function ra(r){return r&&r.then&&typeof r.then=="function"}var $I="tfjsflags",iu=class{constructor(e){this.global=e,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=wP,this.populateURLFlags()}setPlatform(e,t){this.platform!=null&&($().getBool("IS_TEST")||$().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${e}.`)),this.platformName=e,this.platform=t}registerFlag(e,t,n){if(this.flagRegistry[e]={evaluationFn:t,setHook:n},this.urlFlags[e]!=null){let o=this.urlFlags[e];$().getBool("IS_TEST")||$().getBool("PROD")||console.warn(`Setting feature override from URL ${e}: ${o}.`),this.set(e,o)}}async getAsync(e){return e in this.flags?this.flags[e]:(this.flags[e]=await this.evaluateFlag(e),this.flags[e])}get(e){if(e in this.flags)return this.flags[e];let t=this.evaluateFlag(e);if(ra(t))throw new Error(`Flag ${e} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[e]=t,this.flags[e]}getNumber(e){return this.get(e)}getBool(e){return this.get(e)}getString(e){return this.get(e)}getFlags(){return this.flags}get features(){return this.flags}set(e,t){if(this.flagRegistry[e]==null)throw new Error(`Cannot set flag ${e} as it has not been registered.`);this.flags[e]=t,this.flagRegistry[e].setHook!=null&&this.flagRegistry[e].setHook(t)}evaluateFlag(e){if(this.flagRegistry[e]==null)throw new Error(`Cannot evaluate flag '${e}': no evaluation function found.`);return this.flagRegistry[e].evaluationFn()}setFlags(e){this.flags=Object.assign({},e)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let e=this.getQueryParams(this.global.location.search);$I in e&&e[$I].split(",").forEach(n=>{let[o,s]=n.split(":");this.urlFlags[o]=IP(o,s)})}};function wP(r){let e={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(t,...n)=>(vP(e,n[0],n[1]),n.join("="))),e}function vP(r,e,t){r[decodeURIComponent(e)]=decodeURIComponent(t||"")}function IP(r,e){let t=e.toLowerCase();return t==="true"||t==="false"?t==="true":`${+t}`===t?+t:e}function $(){return Xp}var Xp=null;function AI(r){Xp=r}var ry;function ny(){if(ry==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");ry=r}return ry}function SP(){let r=ny();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function wc(r,e){let t=SP();if(t.has(r))return t.get(r);{let n=e();return t.set(r,n),t.get(r)}}var Co="Abs",na="Acos",oa="Acosh",Fr="Add",To="AddN",No="All",_o="Any",sa="ArgMax",aa="ArgMin",ia="Asin",ua="Asinh",ca="Atan",la="Atanh",pa="Atan2",ko="AvgPool",vc="AvgPoolGrad",ma="AvgPool3D",Ic="AvgPool3DGrad",Eo="BatchMatMul",fa="BatchToSpaceND",$o="Bincount",Tn="BitwiseAnd",CP="BroadcastTo",da="BroadcastArgs",Zr="Cast",Nn="Ceil",Ao="ClipByValue",uu="Complex",Sc="ComplexAbs",ha="Concat",Ro="Conv2D",Cc="Conv2DBackpropFilter",Do="Conv2DBackpropInput",Fo="Conv3D",cu="Conv3DBackpropFilterV2",Oo="Conv3DBackpropInputV2",ga="Cos",xa="Cosh",Po="Cumprod",Mo="Cumsum",Bo="CropAndResize",ya="DenseBincount",Lo="DepthToSpace",Uo="DepthwiseConv2dNative",Tc="DepthwiseConv2dNativeBackpropFilter",Nc="DepthwiseConv2dNativeBackpropInput",ba="Diag",Vo="Dilation2D",Yp="Dilation2DBackpropInput",Qp="Dilation2DBackpropFilter",Jp="Draw",wa="RealDiv",_c="Einsum",va="Elu",lu="EluGrad",Ia="Erf",_n="Equal",kn="Exp",Sa="ExpandDims",En="Expm1",kc="FFT",Ca="Fill",Wo="FlipLeftRight",$n="Floor",An="FloorDiv",Go="FusedBatchNorm",Ta="GatherV2",zo="GatherNd",Rn="Greater",Dn="GreaterEqual",en="Identity",Ec="IFFT",$c="Imag",Na="IsFinite",_a="IsInf",ka="IsNan",Ho="LeakyRelu",Fn="Less",On="LessEqual",qo="LinSpace",Pn="Log",Ea="Log1p",$a="LogicalAnd",Aa="LogicalNot",Ra="LogicalOr",oy="LogicalXor",TP="LogSoftmax",NP="LowerBound",Ko="LRN",pu="LRNGrad",_P="MatrixBandPart",jo="Max",Mn="Maximum",Xo="MaxPool",Ac="MaxPoolGrad",Da="MaxPool3D",Rc="MaxPool3DGrad",Fa="MaxPoolWithArgmax",Yo="Mean",Qo="Min",Bn="Minimum",Jo="MirrorPad",Oa="Mod",Zo="Multinomial",Ln="Multiply",es="Neg",Un="NotEqual",ts="NonMaxSuppressionV3",rs="NonMaxSuppressionV4",ns="NonMaxSuppressionV5",Pa="OnesLike",os="OneHot",Ma="Pack",ss="PadV2",kP="Pool",Ba="Pow",as="Prelu",Vn="Prod",Dc="RaggedGather",Fc="RaggedRange",Oc="RaggedTensorToTensor",La="Range",mu="Real",Ua="Reciprocal",Va="Relu",Wa="Reshape",is="ResizeNearestNeighbor",fu="ResizeNearestNeighborGrad",us="ResizeBilinear",du="ResizeBilinearGrad",Ga="Relu6",cs="Reverse",za="Round",Wn="Rsqrt",ls="ScatterNd",ps="TensorScatterUpdate",ms="SearchSorted",Ha="Select",qa="Selu",fs="Slice",Ka="Sin",ja="Sinh",Xa="Sign",Gn="Sigmoid",Ya="Softplus",zn="Sqrt",ds="Sum",Qa="SpaceToBatchND",Ja="SplitV",hs="Softmax",Za="SparseFillEmptyRows",gs="SparseReshape",ei="SparseSegmentMean",ti="SparseSegmentSum",xs="SparseToDense",Hn="SquaredDifference",Pc="Square",ri="StaticRegexReplace",ys="StridedSlice",ni="StringNGrams",oi="StringSplit",si="StringToHashBucketFast",qn="Sub",ai="Tan",ii="Tanh",tn="Tile",bs="TopK",ws="Transform",rn="Transpose",ui="Unique",ci="Unpack",Mc="UnsortedSegmentSum",EP="UpperBound",li="ZerosLike",vs="Step",hu="FromPixels",Is="RotateWithOffset",Kn="_FusedMatMul",jn="FusedConv2D",Xn="FusedDepthwiseConv2D";function nn(...r){$().getBool("IS_TEST")||$().getBool("PROD")||console.warn(...r)}function $P(...r){$().getBool("IS_TEST")||$().getBool("PROD")||console.log(...r)}var gu=wc("kernelRegistry",()=>new Map),Bc=wc("gradRegistry",()=>new Map);function pi(r,e){let t=sy(r,e);return gu.get(t)}function Zp(r){return Bc.get(r)}function Lc(r){let e=gu.entries(),t=[];for(;;){let{done:n,value:o}=e.next();if(n)break;let[s,a]=o,[u]=s.split("_");u===r&&t.push(a)}return t}function xu(r){let{kernelName:e,backendName:t}=r,n=sy(e,t);gu.has(n)&&nn(`The kernel '${e}' for backend '${t}' is already registered`),gu.set(n,r)}function AP(r){let{kernelName:e}=r;Bc.has(e)&&$().getBool("DEBUG")&&nn(`Overriding the gradient for '${e}'`),Bc.set(e,r)}function RP(r,e){let t=sy(r,e);if(!gu.has(t))throw new Error(`The kernel '${r}' for backend '${e}' is not registered`);gu.delete(t)}function DP(r){if(!Bc.has(r))throw new Error(`The gradient '${r}' for backend is not registered`);Bc.delete(r)}function FP(r,e){Lc(r).forEach(n=>{let o=Object.assign({},n,{backendName:e});xu(o)})}function sy(r,e){return`${e}_${r}`}var b={};Se(b,{arraysEqual:()=>Pt,arraysEqualWithNull:()=>Yx,assert:()=>_,assertNonNegativeIntegerDimensions:()=>Ue,assertNonNull:()=>hr,assertShapesMatch:()=>Me,bytesFromStringArray:()=>ty,bytesPerElement:()=>ou,checkConversionForErrors:()=>Zx,clamp:()=>nu,computeStrides:()=>Jr,convertBackendValuesAndArrayBuffer:()=>hP,createScalarValue:()=>VP,createShuffledIndices:()=>pP,decodeString:()=>vu,distSquared:()=>iP,encodeString:()=>Cs,fetch:()=>GP,fingerPrint64:()=>UP,flatten:()=>Pr,getArrayFromDType:()=>jp,getTypedArrayFromDType:()=>Jx,hasEncodingLoss:()=>dP,hexToLong:()=>Uc,indexToLoc:()=>yP,inferDtype:()=>So,inferFromImplicitShape:()=>fP,isBoolean:()=>_I,isFunction:()=>Qr,isInt:()=>Cn,isNumber:()=>kI,isPromise:()=>ra,isScalarShape:()=>uP,isString:()=>Dr,isTypedArray:()=>Ze,isValidDtype:()=>ey,locToIndex:()=>xP,makeOnesTypedArray:()=>bc,makeZerosNestedTypedArray:()=>gP,makeZerosTypedArray:()=>au,nearestDivisor:()=>su,nearestLargerEven:()=>oP,now:()=>gi,parseAxisParam:()=>Io,randUniform:()=>aP,repeatedTry:()=>mP,rightPad:()=>ta,shuffle:()=>NI,shuffleCombo:()=>nP,sizeFromShape:()=>de,sizeToSquarishShape:()=>lP,squeezeShape:()=>Qx,sum:()=>sP,swap:()=>Kp,tanh:()=>cP,toNestedArray:()=>ea,toTypedArray:()=>wu});function em(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var cy=ru(GI());var hi=cy.default||cy;function Uc(r){return hi.fromString(r,!0,16)}var HI=Uc("c3a5c85c97cb3127"),di=Uc("b492b66fbe98f273"),Mt=Uc("9ae16a3b2f90404f");function uy(r){return r.xor(r.shru(47))}function qI(r,e,t){let n=r.slice(e,e+t);return hi.fromBytes(Array.from(n),!0,!0)}function Ve(r,e){return qI(r,e,8)}function zI(r,e){return qI(r,e,4)}function ht(r,e){return e===0?r:r.shru(e).or(r.shl(64-e))}function Ss(r,e,t=Uc("9ddfea08eb382d69")){let n=r.xor(e).mul(t);n=n.xor(n.shru(47));let o=e.xor(n).mul(t);return o=o.xor(o.shru(47)),o=o.mul(t),o}function PP(r,e,t,n,o,s){o=o.add(r),s=ht(s.add(o).add(n),21);let a=o;return o=o.add(e),o=o.add(t),s=s.add(ht(o,44)),[o.add(n),s.add(a)]}function rm(r,e,t,n){return PP(Ve(r,e),Ve(r,e+8),Ve(r,e+16),Ve(r,e+24),t,n)}function MP(r,e=r.length){if(e>=8){let t=Mt.add(e*2),n=Ve(r,0).add(Mt),o=Ve(r,e-8),s=ht(o,37).mul(t).add(n),a=ht(n,25).add(o).mul(t);return Ss(s,a,t)}if(e>=4){let t=Mt.add(e*2),n=zI(r,0);return Ss(n.shl(3).add(e),zI(r,e-4),t)}if(e>0){let t=r[0],n=r[e>>1],o=r[e-1],s=t+(n<<8),a=e+(o<<2);return uy(Mt.mul(s).xor(HI.mul(a))).mul(Mt)}return Mt}function BP(r,e=r.length){let t=Mt.add(e*2),n=Ve(r,0).mul(di),o=Ve(r,8),s=Ve(r,e-8).mul(t),a=Ve(r,e-16).mul(Mt);return Ss(ht(n.add(o),43).add(ht(s,30)).add(a),n.add(ht(o.add(Mt),18)).add(s),t)}function LP(r,e=r.length){let t=Mt.add(e*2),n=Ve(r,0).mul(Mt),o=Ve(r,8),s=Ve(r,e-8).mul(t),a=Ve(r,e-16).mul(Mt),u=ht(n.add(o),43).add(ht(s,30)).add(a),c=Ss(u,n.add(ht(o.add(Mt),18)).add(s),t),i=Ve(r,16).mul(t),l=Ve(r,24),p=u.add(Ve(r,e-32)).mul(t),m=c.add(Ve(r,e-24)).mul(t);return Ss(ht(i.add(l),43).add(ht(p,30)).add(m),i.add(ht(l.add(n),18)).add(p),t)}function UP(r,e=r.length){let t=hi.fromNumber(81,!0);if(e<=32)return e<=16?MP(r,e):BP(r,e);if(e<=64)return LP(r,e);let n=t,o=t.mul(di).add(113),s=uy(o.mul(Mt).add(113)).mul(Mt),a=[hi.UZERO,hi.UZERO],u=[hi.UZERO,hi.UZERO];n=n.mul(Mt).add(Ve(r,0));let c=0,i=(e-1>>6)*64,l=i+(e-1&63)-63;do n=ht(n.add(o).add(a[0]).add(Ve(r,c+8)),37).mul(di),o=ht(o.add(a[1]).add(Ve(r,c+48)),42).mul(di),n=n.xor(u[1]),o=o.add(a[0]).add(Ve(r,c+40)),s=ht(s.add(u[0]),33).mul(di),a=rm(r,c,a[1].mul(di),n.add(u[0])),u=rm(r,c+32,s.add(u[1]),o.add(Ve(r,c+16))),[s,n]=[n,s],c+=64;while(c!==i);let p=di.add(s.and(255).shl(1));return c=l,u[0]=u[0].add(e-1&63),a[0]=a[0].add(u[0]),u[0]=u[0].add(a[0]),n=ht(n.add(o).add(a[0]).add(Ve(r,c+8)),37).mul(p),o=ht(o.add(a[1]).add(Ve(r,c+48)),42).mul(p),n=n.xor(u[1].mul(9)),o=o.add(a[0].mul(9).add(Ve(r,c+40))),s=ht(s.add(u[0]),33).mul(p),a=rm(r,c,a[1].mul(p),n.add(u[0])),u=rm(r,c+32,s.add(u[1]),o.add(Ve(r,c+16))),[s,n]=[n,s],Ss(Ss(a[0],u[0],p).add(uy(o).mul(HI)).add(s),Ss(a[1],u[1],p).add(n),p)}function VP(r,e){return e==="string"?Cs(r):wu([r],e)}function WP(r,e){return r instanceof Float32Array&&e==="float32"||r instanceof Int32Array&&e==="int32"||r instanceof Uint8Array&&e==="bool"}function wu(r,e){if(e==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=Pr(r)),$().getBool("DEBUG")&&Zx(r,e),WP(r,e))return r;if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool"){let t=new Uint8Array(r.length);for(let n=0;n<t.length;++n)Math.round(r[n])!==0&&(t[n]=1);return t}else throw new Error(`Unknown data type ${e}`)}function gi(){return $().platform.now()}function GP(r,e){return $().platform.fetch(r,e)}function Cs(r,e="utf-8"){return e=e||"utf-8",$().platform.encode(r,e)}function vu(r,e="utf-8"){return e=e||"utf-8",$().platform.decode(r,e)}function Ze(r){return $().platform.isTypedArray!=null?$().platform.isTypedArray(r):em(r)}function Pr(r,e=[],t=!1){if(e==null&&(e=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||ra(r)||r==null||Ze(r)&&t)e.push(r);else if(Array.isArray(r)||Ze(r))for(let n=0;n<r.length;++n)Pr(r[n],e,t);else{let n=-1;for(let o of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(o)&&(n=Math.max(n,Number(o)));for(let o=0;o<=n;o++)Pr(r[o],e,t)}return e}var nm=class{constructor(e,t){this.backendTimer=e,this.logger=t,t==null&&(this.logger=new ly)}profileKernel(e,t,n){let o,s=()=>{o=n()},a,u=gi();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let i of o)i.dataSync();a=Promise.resolve({kernelMs:gi()-u})}if($().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let i=0;i<o.length;i++){let l=o[i];l.data().then(p=>{zP(p,l.dtype,e)})}return{kernelName:e,outputs:o,inputs:t,timeMs:a.then(i=>i.kernelMs),extraInfo:a.then(i=>i.getExtraProfileInfo!=null?i.getExtraProfileInfo():"")}}logKernelProfile(e){let{kernelName:t,outputs:n,timeMs:o,inputs:s,extraInfo:a}=e;n.forEach(u=>{Promise.all([u.data(),o,a]).then(c=>{this.logger.logKernelProfile(t,u,c[0],c[1],s,c[2])})})}};function zP(r,e,t){if(e!=="float32")return!1;for(let n=0;n<r.length;n++){let o=r[n];if(isNaN(o)||!isFinite(o))return console.warn(`Found ${o} in the result of '${t}'`),!0}return!1}var ly=class{logKernelProfile(e,t,n,o,s,a){let u=typeof o=="number"?ta(`${o}ms`,9):o.error,c=ta(e,25),i=t.rank,l=t.size,p=ta(t.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let g=d.shape||t.shape,h=g.length;m+=`${f}: ${h}D ${h>0?g:""} `}}console.log(`%c${c}	%c${u}	%c${i}D ${p}	%c${l}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function KI(r,e,t){let n={},o={};for(let c=0;c<e.length;c++)n[e[c].id]=!0;for(let c=0;c<r.length;c++){let i=r[c],l=i.inputs;for(let p in l){let m=l[p],f=!1;for(let d=0;d<e.length;d++)if(n[m.id]){i.outputs.forEach(g=>n[g.id]=!0),f=!0,o[i.id]=!0;break}if(f)break}}let s={};s[t.id]=!0;let a={};for(let c=r.length-1;c>=0;c--){let i=r[c],l=i.inputs;for(let p=0;p<i.outputs.length;p++)if(s[i.outputs[p].id]){for(let m in l)s[l[m].id]=!0,a[i.id]=!0;break}}let u=[];for(let c=0;c<r.length;c++){let i=r[c];if(o[i.id]&&a[i.id]){let l={};for(let m in i.inputs){let f=i.inputs[m];n[f.id]&&(l[m]=f)}let p=Object.assign({},i);p.inputs=l,p.outputs=i.outputs,u.push(p)}}return u}function jI(r,e,t,n){for(let o=e.length-1;o>=0;o--){let s=e[o],a=[];if(s.outputs.forEach(c=>{let i=r[c.id];i!=null?a.push(i):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let u=s.gradient(a);for(let c in s.inputs){if(!(c in u))throw new Error(`Cannot backprop through input ${c}. Available gradients found: ${Object.keys(u)}.`);let i=t(()=>u[c]());if(i.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${c} must have 'float32' dtype, but has '${i.dtype}'`);let l=s.inputs[c];if(!Pt(i.shape,l.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${c}' has shape '${i.shape}', which does not match the shape of the input '${l.shape}'`);if(r[l.id]==null)r[l.id]=i;else{let p=r[l.id];r[l.id]=n(p,i),p.dispose()}}}}var XI=20,Vc=3,py=7;function YI(r,e,t,n){let o=Jr(e),s=HP(r,e,t,o),a=e.length,u=om(r,e,t,o,s),c=["Tensor"];return n&&(c.push(`  dtype: ${t}`),c.push(`  rank: ${a}`),c.push(`  shape: [${e}]`),c.push("  values:")),c.push(u.map(i=>"    "+i).join(`
`)),c.join(`
`)}function HP(r,e,t,n){let o=de(e),s=n[n.length-1],a=new Array(s).fill(0),u=e.length,c=t==="complex64"?Gc(r):r;if(u>1)for(let i=0;i<o/s;i++){let l=i*s;for(let p=0;p<s;p++)a[p]=Math.max(a[p],Wc(c[l+p],0,t).length)}return a}function Wc(r,e,t){let n;return Array.isArray(r)?n=`${parseFloat(r[0].toFixed(py))} + ${parseFloat(r[1].toFixed(py))}j`:Dr(r)?n=`'${r}'`:t==="bool"?n=QI(r):n=parseFloat(r.toFixed(py)).toString(),ta(n,e)}function QI(r){return r===0?"false":"true"}function om(r,e,t,n,o,s=!0){let a=t==="complex64"?2:1,u=e[0],c=e.length;if(c===0){if(t==="complex64"){let g=Gc(r);return[Wc(g[0],0,t)]}return t==="bool"?[QI(r[0])]:[r[0].toString()]}if(c===1){if(u>XI){let h=Vc*a,x=Array.from(r.slice(0,h)),v=Array.from(r.slice((u-Vc)*a,u*a));return t==="complex64"&&(x=Gc(x),v=Gc(v)),["["+x.map((S,N)=>Wc(S,o[N],t)).join(", ")+", ..., "+v.map((S,N)=>Wc(S,o[u-Vc+N],t)).join(", ")+"]"]}return["["+(t==="complex64"?Gc(r):Array.from(r)).map((h,x)=>Wc(h,o[x],t)).join(", ")+"]"]}let i=e.slice(1),l=n.slice(1),p=n[0]*a,m=[];if(u>XI){for(let g=0;g<Vc;g++){let h=g*p,x=h+p;m.push(...om(r.slice(h,x),i,t,l,o,!1))}m.push("...");for(let g=u-Vc;g<u;g++){let h=g*p,x=h+p;m.push(...om(r.slice(h,x),i,t,l,o,g===u-1))}}else for(let g=0;g<u;g++){let h=g*p,x=h+p;m.push(...om(r.slice(h,x),i,t,l,o,g===u-1))}let f=c===2?",":"";m[0]="["+(u>0?m[0]+f:"");for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let d=`,
`;for(let g=2;g<c;g++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function Gc(r){let e=[];for(let t=0;t<r.length;t+=2)e.push([r[t],r[t+1]]);return e}var nr=class{constructor(e,t,n){if(this.dtype=t,this.shape=e.slice(),this.size=de(e),n!=null){let o=n.length;_(o===this.size,()=>`Length of values '${o}' does not match the size inferred by the shape '${this.size}'.`)}if(t==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=n||jp(t,this.size),this.strides=Jr(e)}set(e,...t){t.length===0&&(t=[0]),_(t.length===this.rank,()=>`The number of provided coordinates (${t.length}) must match the rank (${this.rank})`);let n=this.locToIndex(t);this.values[n]=e}get(...e){e.length===0&&(e=[0]);let t=0;for(let o of e){if(o<0||o>=this.shape[t]){let s=`Requested out of range element at ${e}.   Buffer shape=${this.shape}`;throw new Error(s)}t++}let n=e[e.length-1];for(let o=0;o<e.length-1;++o)n+=this.strides[o]*e[o];return this.values[n]}locToIndex(e){if(this.rank===0)return 0;if(this.rank===1)return e[0];let t=e[e.length-1];for(let n=0;n<e.length-1;++n)t+=this.strides[n]*e[n];return t}indexToLoc(e){if(this.rank===0)return[];if(this.rank===1)return[e];let t=new Array(this.shape.length);for(let n=0;n<t.length-1;++n)t[n]=Math.floor(e/this.strides[n]),e-=t[n]*this.strides[n];return t[t.length-1]=e,t}get rank(){return this.shape.length}toTensor(){return Mr().makeTensor(this.values,this.shape,this.dtype)}},Mr=null,Iu=null,qP=null;function JI(r){Mr=r}function ZI(r){Iu=r}function eS(r){qP=r}var Re=class{constructor(e,t,n,o){this.kept=!1,this.isDisposedInternal=!1,this.shape=e.slice(),this.dtype=t||"float32",this.size=de(e),this.strides=Jr(e),this.dataId=n,this.id=o,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let e=await this.data();return Iu.buffer(this.shape,this.dtype,e)}bufferSync(){return Iu.buffer(this.shape,this.dtype,this.dataSync())}async array(){let e=await this.data();return ea(this.shape,e,this.dtype==="complex64")}arraySync(){return ea(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let e=Mr().read(this.dataId);if(this.dtype==="string"){let t=await e;try{return t.map(n=>vu(n))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return e}dataToGPU(e){return this.throwIfDisposed(),Mr().readToGPU(this.dataId,e)}dataSync(){this.throwIfDisposed();let e=Mr().readSync(this.dataId);if(this.dtype==="string")try{return e.map(t=>vu(t))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return e}async bytes(){this.throwIfDisposed();let e=await Mr().read(this.dataId);return this.dtype==="string"?e:new Uint8Array(e.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),Mr().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(e=!1){return Iu.print(this,e)}clone(){return this.throwIfDisposed(),Iu.clone(this)}toString(e=!1){let t=this.dataSync();return YI(t,this.shape,this.dtype,e)}cast(e){return this.throwIfDisposed(),Iu.cast(this,e)}variable(e=!0,t,n){return this.throwIfDisposed(),Mr().makeVariable(this,e,t,n)}};Object.defineProperty(Re,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function my(){return wc("Tensor",()=>Re)}my();var on=class extends Re{constructor(e,t,n,o){super(e.shape,e.dtype,e.dataId,o),this.trainable=t,this.name=n}assign(e){if(e.dtype!==this.dtype)throw new Error(`dtype of the new value (${e.dtype}) and previous value (${this.dtype}) must match`);if(!Pt(e.shape,this.shape))throw new Error(`shape of the new value (${e.shape}) and previous value (${this.shape}) must match`);Mr().disposeTensor(this),this.dataId=e.dataId,Mr().incRef(this,null)}dispose(){Mr().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(on,Symbol.hasInstance,{value:r=>r instanceof Re&&r.assign!=null&&r.assign instanceof Function});var yy={};Se(yy,{assertTypesMatch:()=>xy,getTensorsInContainer:()=>zc,isTensorInList:()=>jP,makeTypesMatch:()=>le});var sm;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(sm||(sm={}));var fy;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(fy||(fy={}));var dy;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(dy||(dy={}));var hy;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(hy||(hy={}));var gy;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(gy||(gy={}));var KP={float32:hy,int32:fy,bool:dy,complex64:gy};function vt(r,e){if(r==="string"||e==="string"){if(r==="string"&&e==="string")return"string";throw new Error(`Can not upcast ${r} with ${e}`)}return KP[r][e]}function Ts(r){return vt(r,"int32")}function am(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function im(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function le(r,e){if(r.dtype===e.dtype)return[r,e];let t=vt(r.dtype,e.dtype);return[r.cast(t),e.cast(t)]}function xy(r,e){_(r.dtype===e.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${e.dtype}) input must match`)}function jP(r,e){return e.some(t=>t.id===r.id)}function zc(r){let e=[];return tS(r,e,new Set),e}function tS(r,e,t){if(r==null)return;if(r instanceof Re){e.push(r);return}if(!XP(r))return;let n=r;for(let o in n){let s=n[o];t.has(s)||(t.add(s),tS(s,e,t))}}function XP(r){return Array.isArray(r)||typeof r=="object"}function by(r){return r.kernelName!=null}var um=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(e=>e.name)))}}}dispose(){for(let e in this.registeredVariables)this.registeredVariables[e].dispose()}},Hc=class r{constructor(e){this.ENV=e,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new um}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let n=e[t];if(await this.initializeBackend(n).success){await this.setBackend(n);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:e,asyncInit:t}=this.initializeBackendsAndReturnBest();if(t)throw new Error(`The highest priority backend '${e}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(e)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(e){if(!(e in this.registry))if(e in this.registryFactory){let{asyncInit:t}=this.initializeBackend(e);if(t)return null}else return null;return this.registry[e]}findBackendFactory(e){return e in this.registryFactory?this.registryFactory[e].factory:null}registerBackend(e,t,n=1){return e in this.registryFactory?(nn(`${e} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[e]={factory:t,priority:n},!0)}async setBackend(e){if(this.registryFactory[e]==null)throw new Error(`Backend name '${e}' not found in registry`);if(this.backendName=e,this.registry[e]==null){this.backendInstance=null;let{success:t,asyncInit:n}=this.initializeBackend(e);if(!(n?await t:t))return!1}return this.backendInstance=this.registry[e],this.setupRegisteredKernels(),this.profiler=new nm(this.backendInstance),!0}setupRegisteredKernels(){Lc(this.backendName).forEach(t=>{t.setupFunc!=null&&t.setupFunc(this.backendInstance)})}disposeRegisteredKernels(e){Lc(e).forEach(n=>{n.disposeFunc!=null&&n.disposeFunc(this.registry[e])})}initializeBackend(e){let t=this.registryFactory[e];if(t==null)throw new Error(`Cannot initialize backend ${e}, no registration found.`);try{let n=t.factory();if(n&&!(n instanceof Yr)&&typeof n.then=="function"){let o=++this.pendingBackendInitId,s=n.then(a=>o<this.pendingBackendInitId?!1:(this.registry[e]=a,this.pendingBackendInit=null,!0)).catch(a=>(o<this.pendingBackendInitId||(this.pendingBackendInit=null,nn(`Initialization of backend ${e} failed`),nn(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[e]=n,{success:!0,asyncInit:!1}}catch(n){return nn(`Initialization of backend ${e} failed`),nn(n.stack||n.message),{success:!1,asyncInit:!1}}}removeBackend(e){if(!(e in this.registryFactory))throw new Error(`${e} backend not found in registry`);this.backendName===e&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,e in this.registry&&(this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e]),delete this.registryFactory[e],this.backendName===e&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((e,t)=>this.registryFactory[t].priority-this.registryFactory[e].priority)}initializeBackendsAndReturnBest(){let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let n=e[t],{success:o,asyncInit:s}=this.initializeBackend(n);if(s||o)return{name:n,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(e,t){let n=this.state.tensorInfo.get(t),o=n.backend,s=this.readSync(t),a=o.refCount(t);o.disposeData(t,!0),n.backend=e,e.move(t,s,n.shape,n.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(e,t){let n=null;if(t==null){if(typeof e!="function")throw new Error("Please provide a function to tidy()");t=e}else{if(typeof e!="string"&&!(e instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof t!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");n=e}let o;return this.scopedRun(()=>this.startScope(n),()=>this.endScope(o),()=>(o=t(),o instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),o))}scopedRun(e,t,n){e();try{let o=n();return t(),o}catch(o){throw t(),o}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(e){let t=C.runKernel(en,{x:e}),n={x:e},o=a=>({x:()=>{let u="float32",c={x:a},i={dtype:u};return C.runKernel(Zr,c,i)}}),s=[];return this.addTapeNode(this.state.activeScope.name,n,[t],o,s,{}),t}runKernel(e,t,n){if(this.backendName==null&&this.backend,!(pi(e,this.backendName)!=null))throw new Error(`Kernel '${e}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:e,inputs:t,attrs:n})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(e,t,n){let o=this.backend.numDataIds(),s=0;n.forEach(c=>{s+=c.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],u=o-t-s-a;if(u>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${u} data ids) after running '${e}'`)}runKernelFunc(e){let t,n=[],o=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let u;this.backendName==null&&this.backend;let c,i=by(e)?e.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(by(e)){let{kernelName:d,inputs:g,attrs:h}=e;this.backendName==null&&this.backend;let x=pi(d,this.backendName);_(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),u=()=>{let v=this.backend.numDataIds();c=x.kernelFunc({inputs:g,attrs:h,backend:this.backend});let S=Array.isArray(c)?c:[c];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,v,S);let N=S.map(k=>k.rank!=null?k:this.makeTensorFromTensorInfo(k));if(o){let k=this.getTensorsForGradient(d,g,N);n=this.saveTensorsForBackwardMode(k)}return N}}else{let{forwardFunc:d}=e,g=h=>{o&&(n=h.map(x=>this.keep(this.clone(x))))};u=()=>{let h=this.backend.numDataIds();c=this.tidy(()=>d(this.backend,g));let x=Array.isArray(c)?c:[c];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(i,h,x),x}}let{inputs:l,attrs:p}=e,m=by(e)?null:e.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?t=u():(f=this.profiler.profileKernel(i,l,()=>u()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),t=f.outputs)}),o&&this.addTapeNode(i,l,t,m,n,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:i,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(l).map(d=>l[d]!=null?l[d].shape:null),outputShapes:t.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(c)?t:t[0]}saveTensorsForBackwardMode(e){return e.map(n=>this.keep(this.clone(n)))}getTensorsForGradient(e,t,n){let o=Zp(e);if(o!=null){let s=o.inputsToSave||[],a=o.outputsToSave||[],u;o.saveAllInputs?(_(Array.isArray(t),()=>"saveAllInputs is true, expected inputs to be an array."),u=Object.keys(t).map(i=>t[i])):u=s.map(i=>t[i]);let c=n.filter((i,l)=>a[l]);return u.concat(c)}return[]}makeTensor(e,t,n,o){if(e==null)throw new Error("Values passed to engine.makeTensor() are null");n=n||"float32",o=o||this.backend;let s=e;n==="string"&&Dr(e[0])&&(s=e.map(c=>Cs(c)));let a=o.write(s,t,n),u=new Re(t,n,a,this.nextTensorId());if(this.trackTensor(u,o),n==="string"){let c=this.state.tensorInfo.get(a),i=ty(s);this.state.numBytes+=i-c.bytes,c.bytes=i}return u}makeTensorFromDataId(e,t,n,o){n=n||"float32";let s={dataId:e,shape:t,dtype:n};return this.makeTensorFromTensorInfo(s,o)}makeTensorFromTensorInfo(e,t){let{dataId:n,shape:o,dtype:s}=e,a=new Re(o,s,n,this.nextTensorId());return this.trackTensor(a,t),a}makeVariable(e,t=!0,n,o){n=n||this.nextVariableId().toString(),o!=null&&o!==e.dtype&&(e=e.cast(o));let s=new on(e,t,n,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(e,t){this.state.numTensors++,e.dtype==="string"&&this.state.numStringTensors++;let n=0;e.dtype!=="complex64"&&e.dtype!=="string"&&(n=e.size*ou(e.dtype)),this.state.numBytes+=n,this.state.tensorInfo.has(e.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(e.dataId,{backend:t||this.backend,dtype:e.dtype,shape:e.shape,bytes:n})),e instanceof on||this.track(e)}incRef(e,t){this.trackTensor(e,t),this.backend.incRef(e.dataId)}removeDataId(e,t){this.state.tensorInfo.has(e)&&this.state.tensorInfo.get(e).backend===t&&(this.state.tensorInfo.delete(e),this.state.numDataBuffers--)}disposeTensor(e){if(!this.state.tensorInfo.has(e.dataId))return;let t=this.state.tensorInfo.get(e.dataId);if(this.state.numTensors--,e.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=t.bytes),e.dtype!=="complex64"&&e.dtype!=="string"){let n=e.size*ou(e.dtype);this.state.numBytes-=n}t.backend.disposeData(e.dataId)&&this.removeDataId(e.dataId,t.backend)}disposeVariables(){for(let e in this.state.registeredVariables){let t=this.state.registeredVariables[e];this.disposeVariable(t)}}disposeVariable(e){this.disposeTensor(e),this.state.registeredVariables[e.name]!=null&&delete this.state.registeredVariables[e.name]}memory(){let e=this.backend.memory();return e.numTensors=this.state.numTensors,e.numDataBuffers=this.state.numDataBuffers,e.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(e.unreliable=!0,e.reasons==null&&(e.reasons=[]),e.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),e}async profile(e){this.state.profiling=!0;let t=this.state.numBytes,n=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await e(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(o=>o.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-t,this.state.activeProfile.newTensors=this.state.numTensors-n;for(let o of this.state.activeProfile.kernels)o.kernelTimeMs=await o.kernelTimeMs,o.extraInfo=await o.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(e,t,n,o,s,a){let u={id:this.state.nextTapeNodeId++,kernelName:e,inputs:t,outputs:n,saved:s},c=Zp(e);c!=null&&(o=c.gradFunc),o!=null&&(u.gradient=i=>(i=i.map((l,p)=>{if(l==null){let m=n[p],f=au(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return l}),o(i.length>1?i:i[0],s,a))),this.state.activeTape.push(u)}keep(e){return e.kept=!0,e}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(e){let t={track:[],name:"unnamed scope",id:this.state.nextScopeId++};e&&(t.name=e),this.state.scopeStack.push(t),this.state.activeScope=t}endScope(e){let t=zc(e),n=new Set(t.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!n.has(a.id)&&a.dispose()}let o=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],t.forEach(s=>{!s.kept&&s.scopeId===o.id&&this.track(s)})}gradients(e,t,n,o=!1){if(_(t.length>0,()=>"gradients() received an empty list of xs."),n!=null&&n.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${n.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",e));_(s instanceof Re,()=>"The result y returned by f() must be a tensor.");let a=KI(this.state.activeTape,t,s);if(!o&&a.length===0&&t.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let u={};u[s.id]=n??YP(s.shape),jI(u,a,i=>this.tidy(i),QP);let c=t.map(i=>u[i.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(i=>{for(let l of i.saved)l.dispose()}),this.state.activeTape=null),{value:s,grads:c}})}customGrad(e){return _(Qr(e),()=>"The f passed in customGrad(f) must be a function."),(...t)=>{_(t.every(u=>u instanceof Re),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let n,o={};t.forEach((u,c)=>{o[c]=u});let s=(u,c)=>(n=e(...t,c),_(n.value instanceof Re,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),_(Qr(n.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),n.value),a=(u,c)=>{let i=n.gradFunc(u,c),l=Array.isArray(i)?i:[i];_(l.length===t.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),_(l.every(m=>m instanceof Re),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return l.forEach((m,f)=>{p[f]=()=>m}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:o})}}readSync(e){return this.state.tensorInfo.get(e).backend.readSync(e)}read(e){return this.state.tensorInfo.get(e).backend.read(e)}readToGPU(e,t){return this.state.tensorInfo.get(e).backend.readToGPU(e,t)}async time(e){let t=gi(),n=await this.backend.time(e);return n.wallMs=gi()-t,n}track(e){return this.state.activeScope!=null&&(e.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(e)),e}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new um;for(let e in this.registry)this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Hc.nextTensorId=0;Hc.nextVariableId=0;function YP(r){let e=bc(de(r),"float32");return C.makeTensor(e,r,"float32")}function wy(){let r=ny();if(r._tfengine==null){let e=new iu(r);r._tfengine=new Hc(e)}return AI(r._tfengine.ENV),JI(()=>r._tfengine),r._tfengine}var C=wy();function QP(r,e){let t={a:r,b:e};return C.runKernel(Fr,t)}var Yn={};Se(Yn,{isBrowser:()=>Iy,isMobile:()=>eM,mockIsMobile:()=>ZP});function JP(){return typeof navigator<"u"&&navigator!=null}var vy;function ZP(r){vy=r}function eM(r){if(vy!==void 0)return vy;if(r||JP()){if(r||(r=navigator),r.product==="ReactNative")return!0;let e=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!e){let t=r;return t.userAgentData&&t.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(e)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(e.substr(0,4))}return!1}function Iy(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var zt=$();zt.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});zt.registerFlag("IS_BROWSER",()=>Iy());zt.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");zt.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));zt.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));zt.registerFlag("PROD",()=>!1);zt.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>zt.getBool("DEBUG"));zt.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);zt.registerFlag("IS_TEST",()=>!1);zt.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>zt.getBool("DEBUG"));zt.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);zt.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);zt.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function It(r,e){let t=r;if(Ze(r))return e==="string"?[]:[r.length];if(am(r)){let o=r.channels||"RGBA";return[r.height,r.width*o.length]}else if(im(r))return[r.buffer.size/(e==null?4:ou(e))];if(!Array.isArray(r))return[];let n=[];for(;Array.isArray(t)||Ze(t)&&e!=="string";)n.push(t.length),t=t[0];return Array.isArray(r)&&$().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&nS(r,n,[]),n}function nS(r,e,t){if(t=t||[],!Array.isArray(r)&&!Ze(r)){_(e.length===0,()=>`Element arr[${t.join("][")}] is a primitive, but should be an array/TypedArray of ${e[0]} elements`);return}_(e.length>0,()=>`Element arr[${t.join("][")}] should be a primitive, but is an array of ${r.length} elements`),_(r.length===e[0],()=>`Element arr[${t.join("][")}] should have ${e[0]} elements, but has ${r.length} elements`);let n=e.slice(1);for(let o=0;o<r.length;++o)nS(r[o],n,t.concat(o))}function rS(r,e,t,n){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==e||r==="numeric"&&e==="string")throw new Error(`Argument '${t}' passed to '${n}' must be ${r} tensor, but got ${e} tensor`)}}function w(r,e,t,n="numeric"){if(r instanceof my())return rS(n,r.dtype,e,t),r;let o=So(r);if(o!=="string"&&["bool","int32","float32"].indexOf(n)>=0&&(o=n),rS(n,o,e,t),r==null||!Ze(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let c=r==null?"null":r.constructor.name;throw new Error(`Argument '${e}' passed to '${t}' must be a Tensor or TensorLike, but got '${c}'`)}let s=It(r,o);!Ze(r)&&!Array.isArray(r)&&(r=[r]);let u=o!=="string"?wu(r,o):Pr(r,[],!0);return C.makeTensor(u,s,o)}function Qn(r,e,t,n="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${e} passed to ${t} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>w(s,`${e}[${a}]`,t,n))}var cm="__op";function I(r){let e=Object.keys(r);if(e.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${e.length} keys.`);let t=e[0],n=r[t];t.endsWith("_")&&(t=t.substring(0,t.length-1)),t=t+cm;let o=(...s)=>{C.startScope(t);try{let a=n(...s);return ra(a)&&console.error("Cannot return a Promise inside of tidy."),C.endScope(a),a}catch(a){throw C.endScope(null),a}};return Object.defineProperty(o,"name",{value:t,configurable:!0}),o}function tM(r,e){let t=w(r,"real","complex"),n=w(e,"imag","complex");Me(t.shape,n.shape,`real and imag shapes, ${t.shape} and ${n.shape}, must match in call to tf.complex().`);let o={real:t,imag:n};return C.runKernel(uu,o)}var Bt=I({complex_:tM});function Lt(r,e,t,n){if(n==null)n=So(r);else if(n==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(im(r)||am(r)){if(n!=="float32"&&n!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${n}.`);return C.backend.createTensorFromGPUData(r,e||t,n)}if(!Ze(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(e!=null){Ue(e);let o=de(e),s=de(t);_(o===s,()=>`Based on the provided shape, [${e}], the tensor should have ${o} values but has ${s}`);for(let a=0;a<t.length;++a){let u=t[a],c=a===t.length-1?u!==de(e.slice(a)):!0;_(t[a]===e[a]||!c,()=>`Error creating a new Tensor. Inferred shape (${t}) does not match the provided shape (${e}). `)}}return!Ze(r)&&!Array.isArray(r)&&(r=[r]),e=e||t,r=n!=="string"?wu(r,n):Pr(r,[],!0),C.makeTensor(r,e,n)}function gt(r,e,t){let n=It(r,t);return Lt(r,e,n,t)}var Jn={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var St=class r{static join(e){return new r(e).slice()}constructor(e){if(this.shards=[],this.previousShardIndex=0,e==null||(e instanceof Array||(e=[e]),e=e.map(n=>Ze(n)?n.buffer:n),e.length===0))return;this.bufferUniformSize=e[0].byteLength;let t=0;for(let n=0;n<e.length;n++){let o=e[n];n!==e.length-1&&o.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=t+o.byteLength;this.shards.push({buffer:o,start:t,end:s}),t=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(e=0,t=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(e=isNaN(Number(e))?0:e,t=isNaN(Number(t))?0:t,e=Math.max(0,e),t=Math.min(this.byteLength,t),t<=e)return new ArrayBuffer(0);let n=this.findShardForByte(e);if(n===-1)throw new Error(`Could not find start shard for byte ${e}`);let o=t-e,s=new ArrayBuffer(o),a=new Uint8Array(s),u=0;for(let c=n;c<this.shards.length;c++){let i=this.shards[c],p=e+u-i.start,m=u,d=Math.min(t,i.end)-i.start,g=new Uint8Array(i.buffer,p,d-p);if(a.set(g,m),u+=g.length,t<i.end)break}return s}findShardForByte(e){if(this.shards.length===0||e<0||e>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(e/this.bufferUniformSize),this.previousShardIndex;function t(o){return e<o.start?-1:e>=o.end?1:0}if(t(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let n=rM(this.shards,t);return n===-1?-1:(this.previousShardIndex=n,this.previousShardIndex)}};function rM(r,e){let t=0,n=r.length;for(;t<=n;){let o=Math.floor((n-t)/2)+t,s=e(r[o]);if(s===0)return o;s<0?n=o:t=o+1}return-1}function nM(){$().set("PROD",!0)}function oM(){$().set("DEBUG",!0)}function sM(){$().set("DEPRECATION_WARNINGS_ENABLED",!1),console.warn("TensorFlow.js deprecation warnings have been disabled.")}function Sy(r){$().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}eS(Sy);function aM(){C.disposeVariables()}function Tr(){return C}function iM(){return C.memory()}function uM(r){return C.profile(r)}function ie(r,e){return C.tidy(r,e)}function je(r){zc(r).forEach(t=>t.dispose())}function Ut(r){return C.keep(r)}function cM(r){return C.time(r)}function lM(r){return C.setBackend(r)}function pM(){return C.ready()}function Cy(){return C.backendName}function mM(r){C.removeBackend(r)}function fM(r){return C.findBackend(r)}function dM(r){return C.findBackendFactory(r)}function qc(r,e,t=1){return C.registerBackend(r,e,t)}function Ty(){return C.backend}function hM(r,e){$().setPlatform(r,e)}var Ns=4;async function aS(r,e){let t=[],n=[],o=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<o.length;++a){let u=o[a],c=Array.isArray(r)?r[a].tensor:r[u];if(c.dtype!=="float32"&&c.dtype!=="int32"&&c.dtype!=="bool"&&c.dtype!=="string"&&c.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${u}': ${c.dtype}`);let i={name:u,shape:c.shape,dtype:c.dtype};if(c.dtype==="string"){let l=new Promise(async p=>{let m=await c.bytes(),f=m.reduce((h,x)=>h+x.length,0)+Ns*m.length,d=new Uint8Array(f),g=0;for(let h=0;h<m.length;h++){let x=m[h],v=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(v,g),g+=Ns,d.set(x,g),g+=x.length}p(d)});n.push(l)}else n.push(c.data());e!=null&&(i.group=e),t.push(i)}let s=await Promise.all(n);return{data:yM(s),specs:t}}function lm(r,e){let t=new St(r),n={},o=0;for(let s of e){let a=gM(s,(u,c)=>t.slice(o+u,o+c));n[s.name]=iS(s,t.slice(o,o+a)),o+=a}return n}function gM(r,e){let t=de(r.shape),n;if("quantization"in r){let o=r.quantization;n=Jn[o.dtype]}else if(r.dtype==="string"){let o=0;for(let s=0;s<t;s++)o+=Ns+new Uint32Array(e(o,o+Ns))[0];return o}else n=Jn[r.dtype];return t*n}async function xM(r,e){let t=de(r.shape),n;if("quantization"in r){let o=r.quantization;n=Jn[o.dtype]}else if(r.dtype==="string"){let o=0;for(let s=0;s<t;s++)o+=Ns+new Uint32Array(await e(o,o+Ns))[0];return o}else n=Jn[r.dtype];return t*n}function iS(r,e){let t=r.name,n=r.dtype,o=r.shape,s=de(o),a,u=0;if("quantization"in r){let c=r.quantization;if(c.dtype==="uint8"||c.dtype==="uint16"){if(!("min"in c&&"scale"in c))throw new Error(`Weight ${r.name} with quantization ${c.dtype} doesn't have corresponding metadata min and scale.`)}else if(c.dtype==="float16"){if(n!=="float32")throw new Error(`Weight ${r.name} is quantized with ${c.dtype} which only supports weights of type float32 not ${n}.`)}else throw new Error(`Weight ${r.name} has unknown quantization dtype ${c.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let i=Jn[c.dtype],l=c.dtype==="uint8"?new Uint8Array(e):new Uint16Array(e);if(n==="float32")if(c.dtype==="uint8"||c.dtype==="uint16"){a=new Float32Array(l.length);for(let p=0;p<l.length;p++){let m=l[p];a[p]=m*c.scale+c.min}}else if(c.dtype==="float16")a=IM()(l);else throw new Error(`Unsupported quantization type ${c.dtype} for weight type float32.`);else if(n==="int32"){if(c.dtype!=="uint8"&&c.dtype!=="uint16")throw new Error(`Unsupported quantization type ${c.dtype} for weight type int32.`);a=new Int32Array(l.length);for(let p=0;p<l.length;p++){let m=l[p];a[p]=Math.round(m*c.scale+c.min)}}else throw new Error(`Unsupported dtype in weight '${t}': ${n}`);u+=s*i}else if(n==="string"){let c=de(r.shape);a=[];for(let i=0;i<c;i++){let l=new Uint32Array(e.slice(u,u+Ns))[0];u+=Ns;let p=new Uint8Array(e.slice(u,u+l));a.push(p),u+=l}}else{let c=Jn[n];if(n==="float32")a=new Float32Array(e);else if(n==="int32")a=new Int32Array(e);else if(n==="bool")a=new Uint8Array(e);else if(n==="complex64"){a=new Float32Array(e);let i=new Float32Array(a.length/2),l=new Float32Array(a.length/2);for(let d=0;d<i.length;d++)i[d]=a[d*2],l[d]=a[d*2+1];let p=gt(i,o,"float32"),m=gt(l,o,"float32"),f=Bt(p,m);return p.dispose(),m.dispose(),f}else throw new Error(`Unsupported dtype in weight '${t}': ${n}`);u+=s*c}return gt(a,o,n)}async function oS(r,e,t){let n=new Uint8Array(e);for(;n.byteLength<t;){let{done:o,value:s}=await r.read();if(o&&s==null){let u=t-n.byteLength;throw new Error(`Reader is done but ${u} bytes are still expected`)}let a=new Uint8Array(n.length+s.byteLength);a.set(n,0),a.set(new Uint8Array(s),n.length),n=a}return n.buffer}async function pm(r,e){let t={},n=r.getReader(),o=new ArrayBuffer(0);for(let s of e){let a=await xM(s,async(i,l)=>(o=await oS(n,o,l),o.slice(i,l)));o=await oS(n,o,a);let u=o.slice(0,a);o=o.slice(a);let c=iS(s,u);if(t[s.name]=c,Cy()==="webgpu"){let i=Ty();"uploadToGPU"in i&&de(c.shape)>=$().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&i.uploadToGPU(c.dataId)}}return t}function yM(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let e=0,t=[];r.forEach(s=>{if(e+=s.byteLength,t.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let n=new Uint8Array(e),o=0;return t.forEach(s=>{n.set(new Uint8Array(s.buffer),o),o+=s.byteLength}),n.buffer}var Ny=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function sS(r){return Ny?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function uS(r){if(Ny)return Buffer.from(r).toString("base64");let e=new Uint8Array(r),t="";for(let n=0,o=e.length;n<o;n++)t+=String.fromCharCode(e[n]);return btoa(t)}function cS(r){if(Ny){let n=Buffer.from(r,"base64");return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength)}let e=atob(r),t=new Uint8Array(e.length);for(let n=0;n<e.length;++n)t.set([e.charCodeAt(n)],n);return t.buffer}function lS(r){return St.join(r)}function _y(r){let e="/";for(r=r.trim();r.endsWith(e);)r=r.slice(0,r.length-1);let t=r.split(e);return t[t.length-1]}function mm(r,e){let t={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:e};return r.signature!=null&&(t.signature=r.signature),r.userDefinedMetadata!=null&&(t.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(t.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(t.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(t.trainingConfig=r.trainingConfig),t}function ky(r,e,t){let n={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(n.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!e)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!t)throw new Error("modelJSON has weightsManifest but weightData is null");n.weightSpecs=e,n.weightData=t}return r.signature!=null&&(n.signature=r.signature),r.userDefinedMetadata!=null&&(n.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(n.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(n.initializerSignature=r.initializerSignature),n}async function Su(r,e){let t,n;return r.weightsManifest!=null&&([t,n]=await e(r.weightsManifest)),ky(r,t,n)}function sn(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:sS(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:sS(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new St(r.weightData).byteLength}}function Kc(r){let e=[];for(let t of r)e.push(...t.weights);return e}function bM(){let r=t=>{let n=t<<13,o=0;for(;!(n&8388608);)o-=8388608,n<<=1;return n&=-8388609,o+=947912704,n|o},e=new Uint32Array(2048);e[0]=0;for(let t=1;t<1024;t++)e[t]=r(t);for(let t=1024;t<2048;t++)e[t]=939524096+(t-1024<<13);return e}function wM(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let e=1;e<31;e++)r[e]=e<<23;for(let e=33;e<63;e++)r[e]=2147483648+(e-32<<23);return r}function vM(){let r=new Uint32Array(64);for(let e=0;e<64;e++)r[e]=1024;return r[0]=r[32]=0,r}function IM(){let r=bM(),e=wM(),t=vM();return n=>{let o=new ArrayBuffer(4*n.length),s=new Uint32Array(o);for(let a=0;a<n.length;a++){let u=n[a],c=r[t[u>>10]+(u&1023)]+e[u>>10];s[a]=c}return new Float32Array(o)}}var lt=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(e){r.getInstance().saveRouters.push(e)}static registerLoadRouter(e){r.getInstance().loadRouters.push(e)}static getSaveHandlers(e){return r.getHandlers(e,"save")}static getLoadHandlers(e,t){return r.getHandlers(e,"load",t)}static getHandlers(e,t,n){let o=[];return(t==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let u=a(e,n);u!==null&&o.push(u)}),o}},pS=r=>lt.registerSaveRouter(r),mS=r=>lt.registerLoadRouter(r),fS=r=>lt.getSaveHandlers(r),dS=(r,e)=>lt.getLoadHandlers(r,e);var Ey="tensorflowjs",$y=1,xi="models_store",_s="model_info_store";function hS(){if(!$().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,e=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(e==null)throw new Error("The current browser does not appear to support IndexedDB.");return e}function Ay(r){let e=r.result;e.createObjectStore(xi,{keyPath:"modelPath"}),e.createObjectStore(_s,{keyPath:"modelPath"})}var an=class{constructor(e){if(this.indexedDB=hS(),e==null||!e)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=e}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,e)}async load(){return this.databaseAction(this.modelPath)}databaseAction(e,t){return new Promise((n,o)=>{let s=this.indexedDB.open(Ey,$y);s.onupgradeneeded=()=>Ay(s),s.onsuccess=()=>{let a=s.result;if(t==null){let u=a.transaction(xi,"readonly"),i=u.objectStore(xi).get(this.modelPath);i.onsuccess=()=>{if(i.result==null)return a.close(),o(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));n(i.result.modelArtifacts)},i.onerror=l=>(a.close(),o(i.error)),u.oncomplete=()=>a.close()}else{t.weightData=St.join(t.weightData);let u=sn(t),c=a.transaction(_s,"readwrite"),i=c.objectStore(_s),l;try{l=i.put({modelPath:this.modelPath,modelArtifactsInfo:u})}catch(m){return o(m)}let p;l.onsuccess=()=>{p=a.transaction(xi,"readwrite");let m=p.objectStore(xi),f;try{f=m.put({modelPath:this.modelPath,modelArtifacts:t,modelArtifactsInfo:u})}catch(d){return o(d)}f.onsuccess=()=>n({modelArtifactsInfo:u}),f.onerror=d=>{i=c.objectStore(_s);let g=i.delete(this.modelPath);g.onsuccess=()=>(a.close(),o(f.error)),g.onerror=h=>(a.close(),o(f.error))}},l.onerror=m=>(a.close(),o(l.error)),c.oncomplete=()=>{p==null?a.close():p.oncomplete=()=>a.close()}}},s.onerror=a=>o(s.error)})}};an.URL_SCHEME="indexeddb://";var gS=r=>$().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(an.URL_SCHEME)?SM(r.slice(an.URL_SCHEME.length)):null;lt.registerSaveRouter(gS);lt.registerLoadRouter(gS);function SM(r){return new an(r)}function CM(r){return r.startsWith(an.URL_SCHEME)?r.slice(an.URL_SCHEME.length):r}var fm=class{constructor(){this.indexedDB=hS()}async listModels(){return new Promise((e,t)=>{let n=this.indexedDB.open(Ey,$y);n.onupgradeneeded=()=>Ay(n),n.onsuccess=()=>{let o=n.result,s=o.transaction(_s,"readonly"),u=s.objectStore(_s).getAll();u.onsuccess=()=>{let c={};for(let i of u.result)c[i.modelPath]=i.modelArtifactsInfo;e(c)},u.onerror=c=>(o.close(),t(u.error)),s.oncomplete=()=>o.close()},n.onerror=o=>t(n.error)})}async removeModel(e){return e=CM(e),new Promise((t,n)=>{let o=this.indexedDB.open(Ey,$y);o.onupgradeneeded=()=>Ay(o),o.onsuccess=()=>{let s=o.result,a=s.transaction(_s,"readwrite"),u=a.objectStore(_s),c=u.get(e),i;c.onsuccess=()=>{if(c.result==null)return s.close(),n(new Error(`Cannot find model with path '${e}' in IndexedDB.`));{let l=u.delete(e),p=()=>{i=s.transaction(xi,"readwrite");let f=i.objectStore(xi).delete(e);f.onsuccess=()=>t(c.result.modelArtifactsInfo),f.onerror=d=>n(c.error)};l.onsuccess=p,l.onerror=m=>(p(),s.close(),n(c.error))}},c.onerror=l=>(s.close(),n(c.error)),a.oncomplete=()=>{i==null?s.close():i.oncomplete=()=>s.close()}},o.onerror=s=>n(o.error)})}};var Zn="/",Cu="tensorflowjs_models",xS="info",TM="model_topology",NM="weight_specs",_M="weight_data",kM="model_metadata";function yS(r){return{info:[Cu,r,xS].join(Zn),topology:[Cu,r,TM].join(Zn),weightSpecs:[Cu,r,NM].join(Zn),weightData:[Cu,r,_M].join(Zn),modelMetadata:[Cu,r,kM].join(Zn)}}function bS(r){for(let e of Object.values(r))window.localStorage.removeItem(e)}function EM(r){let e=r.split(Zn);if(e.length<3)throw new Error(`Invalid key format: ${r}`);return e.slice(1,e.length-1).join(Zn)}function $M(r){return r.startsWith(un.URL_SCHEME)?r.slice(un.URL_SCHEME.length):r}var un=class{constructor(e){if(!$().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,e==null||!e)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=e,this.keys=yS(this.modelPath)}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let t=JSON.stringify(e.modelTopology),n=JSON.stringify(e.weightSpecs),o=sn(e),s=St.join(e.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(o)),this.LS.setItem(this.keys.topology,t),this.LS.setItem(this.keys.weightSpecs,n),this.LS.setItem(this.keys.weightData,uS(s));let a={format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy,signature:e.signature!=null?e.signature:void 0,userDefinedMetadata:e.userDefinedMetadata!=null?e.userDefinedMetadata:void 0,modelInitializer:e.modelInitializer!=null?e.modelInitializer:void 0,initializerSignature:e.initializerSignature!=null?e.initializerSignature:void 0,trainingConfig:e.trainingConfig!=null?e.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(a)),{modelArtifactsInfo:o}}catch{throw bS(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${o.modelTopologyBytes}, weightSpecsBytes=${o.weightSpecsBytes}, weightDataBytes=${o.weightDataBytes}.`)}}}async load(){let e=JSON.parse(this.LS.getItem(this.keys.info));if(e==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(e.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let t={},n=JSON.parse(this.LS.getItem(this.keys.topology));if(n==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);t.modelTopology=n;let o=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(o==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);t.weightSpecs=o;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let u=JSON.parse(s);t.format=u.format,t.generatedBy=u.generatedBy,t.convertedBy=u.convertedBy,u.signature!=null&&(t.signature=u.signature),u.userDefinedMetadata!=null&&(t.userDefinedMetadata=u.userDefinedMetadata),u.modelInitializer!=null&&(t.modelInitializer=u.modelInitializer),u.initializerSignature!=null&&(t.initializerSignature=u.initializerSignature),u.trainingConfig!=null&&(t.trainingConfig=u.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return t.weightData=cS(a),t}};un.URL_SCHEME="localstorage://";var wS=r=>$().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(un.URL_SCHEME)?AM(r.slice(un.URL_SCHEME.length)):null;lt.registerSaveRouter(wS);lt.registerLoadRouter(wS);function AM(r){return new un(r)}var dm=class{constructor(){_($().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),_(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let e={},t=Cu+Zn,n=Zn+xS;for(let o=0;o<this.LS.length;++o){let s=this.LS.key(o);if(s.startsWith(t)&&s.endsWith(n)){let a=EM(s);e[a]=JSON.parse(this.LS.getItem(s))}}return e}async removeModel(e){e=$M(e);let t=yS(e);if(this.LS.getItem(t.info)==null)throw new Error(`Cannot find model at path '${e}'`);let n=JSON.parse(this.LS.getItem(t.info));return bS(t),n}};var Tu="://",Br=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(e,t){_(e!=null,()=>"scheme must not be undefined or null."),e.endsWith(Tu)&&(e=e.slice(0,e.indexOf(Tu))),_(e.length>0,()=>"scheme must not be an empty string.");let n=r.getInstance();_(n.managers[e]==null,()=>`A model store manager is already registered for scheme '${e}'.`),n.managers[e]=t}static getManager(e){let t=r.getInstance().managers[e];if(t==null)throw new Error(`Cannot find model manager for scheme '${e}'`);return t}static getSchemes(){return Object.keys(r.getInstance().managers)}};function hm(r){if(r.indexOf(Tu)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Br.getSchemes().join(",")}`);return{scheme:r.split(Tu)[0],path:r.split(Tu)[1]}}async function vS(r,e,t=!1){_(r!==e,()=>`Old path and new path are the same: '${r}'`);let n=lt.getLoadHandlers(r);_(n.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),_(n.length<2,()=>`Copying failed because more than one (${n.length}) load handlers for source URL ${r}.`);let o=n[0],s=lt.getSaveHandlers(e);_(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${e}.`),_(s.length<2,()=>`Copying failed because more than one (${n.length}) save handlers for destination URL ${e}.`);let a=s[0],u=hm(r).scheme,c=hm(r).path,i=u===hm(r).scheme,l=await o.load();t&&i&&await Br.getManager(u).removeModel(c);let p=await a.save(l);return t&&!i&&await Br.getManager(u).removeModel(c),p.modelArtifactsInfo}async function IS(){let r=Br.getSchemes(),e={};for(let t of r){let n=await Br.getManager(t).listModels();for(let o in n){let s=t+Tu+o;e[s]=n[o]}}return e}async function SS(r){let e=hm(r);return Br.getManager(e.scheme).removeModel(e.path)}async function CS(r,e){return vS(r,e,!1)}async function TS(r,e){return vS(r,e,!0)}var Ry=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(e,t){return fetch(e,t)}now(){return performance.now()}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${t}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(e)}decode(e,t){return new TextDecoder(t).decode(e)}setTimeoutCustom(e,t){if(typeof window>"u"||!$().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(e,t);return}this.functionRefs.push(e),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},t),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",n=>{if(n.source===window&&n.data.name===this.messageName){n.stopPropagation();let o=this.functionRefs[n.data.index];o(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(e){return em(e)}};if($().get("IS_BROWSER")){$().setPlatform("browser",new Ry);try{Br.registerManager(un.URL_SCHEME,new dm)}catch{}try{Br.registerManager(an.URL_SCHEME,new fm)}catch{}}var RM={importFetch:()=>NS()},Dy;var Fy=class{constructor(){this.util=_S(),this.textEncoder=new this.util.TextEncoder}fetch(e,t){return $().global.fetch!=null?$().global.fetch(e,t):(Dy==null&&(Dy=RM.importFetch()),Dy(e,t))}now(){let e=process.hrtime();return e[0]*1e3+e[1]/1e6}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${t}`);return this.textEncoder.encode(e)}decode(e,t){return e.length===0?"":new this.util.TextDecoder(t).decode(e)}isTypedArray(e){return this.util.types.isFloat32Array(e)||this.util.types.isInt32Array(e)||this.util.types.isUint8Array(e)||this.util.types.isUint8ClampedArray(e)}};$().get("IS_NODE")&&!$().get("IS_BROWSER")&&$().setPlatform("node",new Fy);function he(r,e="float32",t){return e=e||"float32",Ue(r),new nr(r,e,t)}function DM(r,e){let t=w(r,"x","cast");if(!ey(e))throw new Error(`Failed to cast to unknown dtype ${e}`);if(e==="string"&&t.dtype!=="string"||e!=="string"&&t.dtype==="string")throw new Error("Only strings can be casted to strings");let n={x:t},o={dtype:e};return C.runKernel(Zr,n,o)}var ge=I({cast_:DM});function FM(r){let t={x:w(r,"x","clone","string_or_numeric")};return C.runKernel(en,t)}var Ht=I({clone_:FM});function jc(r,e=!1){console.log(r.toString(e))}wy();var OM={buffer:he,cast:ge,clone:Ht,print:jc};ZI(OM);function PM(r,e){let t=w(r,"a","add"),n=w(e,"b","add");[t,n]=le(t,n);let o={a:t,b:n};return C.runKernel(Fr,o)}var Y=I({add_:PM});function MM(r,e){let t=w(r,"a","floorDiv"),n=w(e,"b","floorDiv");[t,n]=le(t,n);let o={a:t,b:n};return C.runKernel(An,o)}var Xc=I({floorDiv_:MM});function BM(r,e){let t=w(r,"a","div"),n=w(e,"b","div");if([t,n]=le(t,n),t.dtype==="int32"&&n.dtype==="int32")return Xc(t,n);let o={a:t,b:n},s={};return C.runKernel(wa,o,s)}var ye=I({div_:BM});function LM(r,e){let t=w(r,"a","mul"),n=w(e,"b","mul");[t,n]=le(t,n);let o={a:t,b:n};return C.runKernel(Ln,o)}var U=I({mul_:LM});function UM(r){let e=w(r,"x","abs");if(e.dtype==="complex64"){let t={x:e};return C.runKernel(Sc,t)}else{let t={x:e};return C.runKernel(Co,t)}}var pt=I({abs_:UM});function VM(r){let t={x:w(r,"x","acos")};return C.runKernel(na,t)}var Oy=I({acos_:VM});function WM(r){let t={x:w(r,"x","acosh")};return C.runKernel(oa,t)}var Py=I({acosh_:WM});function GM(r){_(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),_(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let e=r.map((o,s)=>w(o,`tensors${s}`,"addN")),t=e[0];e.forEach(o=>{if(o.dtype!==t.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),e.forEach(o=>{if(!Pt(o.shape,t.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let n=e;return C.runKernel(To,n)}var My=I({addN_:GM});function zM(r,e=null,t=!1){let o={x:w(r,"x","all","bool")},s={axis:e,keepDims:t};return C.runKernel(No,o,s)}var By=I({all_:zM});function HM(r,e=null,t=!1){let o={x:w(r,"x","any","bool")},s={axis:e,keepDims:t};return C.runKernel(_o,o,s)}var Ly=I({any_:HM});function qM(r,e=0){let n={x:w(r,"x","argMax")},o={axis:e};return C.runKernel(sa,n,o)}var Uy=I({argMax_:qM});function KM(r,e=0){let n={x:w(r,"x","argMin")},o={axis:e};return C.runKernel(aa,n,o)}var Vy=I({argMin_:KM});function jM(r){let t={x:w(r,"x","asin")};return C.runKernel(ia,t)}var Wy=I({asin_:jM});function XM(r){let t={x:w(r,"x","asinh")};return C.runKernel(ua,t)}var Gy=I({asinh_:XM});function YM(r){let t={x:w(r,"x","atan")};return C.runKernel(ca,t)}var zy=I({atan_:YM});function QM(r,e){let t=w(r,"a","atan2"),n=w(e,"b","atan2");[t,n]=le(t,n);let o={a:t,b:n};return C.runKernel(pa,o)}var Hy=I({atan2_:QM});function JM(r){let t={x:w(r,"x","atanh")};return C.runKernel(la,t)}var qy=I({atanh_:JM});function ZM(r,e,t,n,o="NHWC",s){let a=r[3],u=[...e,a],c=ES(o);return bi(r,u,t,s,n,null,null,c)}function jy(r,e,t,n,o,s,a="channelsLast"){let[u,c]=Yc(e),i;if(a==="channelsLast")i=[u,c,r[3],r[3]];else if(a==="channelsFirst")i=[u,c,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return bi(r,i,t,n,o,s,!1,a)}function eB(r,e,t,n,o,s,a="NDHWC"){let[u,c,i]=Ky(e),l,p;if(a==="NDHWC")p="channelsLast",l=[u,c,i,r[4],r[4]];else if(a==="NCDHW")p="channelsFirst",l=[u,c,i,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return kS(r,l,t,n,o,!1,p,s)}function bi(r,e,t,n,o,s,a=!1,u="channelsLast"){let[c,i,l,p]=[-1,-1,-1,-1];if(u==="channelsLast")[c,i,l,p]=r;else if(u==="channelsFirst")[c,p,i,l]=r;else throw new Error(`Unknown dataFormat ${u}`);let[m,f,,d]=e,[g,h]=Yc(t),[x,v]=Yc(n),S=Nu(m,x),N=Nu(f,v),{padInfo:k,outHeight:A,outWidth:R}=nB(o,i,l,g,h,S,N,s,u),D=a?d*p:d,M;return u==="channelsFirst"?M=[c,D,A,R]:u==="channelsLast"&&(M=[c,A,R,D]),{batchSize:c,dataFormat:u,inHeight:i,inWidth:l,inChannels:p,outHeight:A,outWidth:R,outChannels:D,padInfo:k,strideHeight:g,strideWidth:h,filterHeight:m,filterWidth:f,effectiveFilterHeight:S,effectiveFilterWidth:N,dilationHeight:x,dilationWidth:v,inShape:r,outShape:M,filterShape:e}}function kS(r,e,t,n,o,s=!1,a="channelsLast",u){let[c,i,l,p,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[c,i,l,p,m]=r;else if(a==="channelsFirst")[c,m,i,l,p]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,g,,h]=e,[x,v,S]=Ky(t),[N,k,A]=Ky(n),R=Nu(f,N),D=Nu(d,k),M=Nu(g,A),{padInfo:B,outDepth:V,outHeight:G,outWidth:Z}=oB(o,i,l,p,x,v,S,R,D,M,u),ae=s?h*m:h,ue;return a==="channelsFirst"?ue=[c,ae,V,G,Z]:a==="channelsLast"&&(ue=[c,V,G,Z,ae]),{batchSize:c,dataFormat:a,inDepth:i,inHeight:l,inWidth:p,inChannels:m,outDepth:V,outHeight:G,outWidth:Z,outChannels:ae,padInfo:B,strideDepth:x,strideHeight:v,strideWidth:S,filterDepth:f,filterHeight:d,filterWidth:g,effectiveFilterDepth:R,effectiveFilterHeight:D,effectiveFilterWidth:M,dilationDepth:N,dilationHeight:k,dilationWidth:A,inShape:r,outShape:ue,filterShape:e}}function tB(r,e,t,n,o){n==null&&(n=Xy(r,e,t));let s=r[0],a=r[1],u=Qc((s-e+2*n)/t+1,o),c=Qc((a-e+2*n)/t+1,o);return[u,c]}function rB(r,e,t,n,o,s){o==null&&(o=Xy(r,e[0],n[0]));let a=[0,0,0,t];for(let u=0;u<3;u++)r[u]+2*o>=e[u]&&(a[u]=Qc((r[u]-e[u]+2*o)/n[u]+1,s));return a}function Xy(r,e,t,n=1){let o=Nu(e,n);return Math.floor((r[0]*(t-1)-t+o)/2)}function Yc(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function Ky(r){return typeof r=="number"?[r,r,r]:r}function Nu(r,e){return e<=1?r:r+(r-1)*(e-1)}function nB(r,e,t,n,o,s,a,u,c){let i,l,p;if(typeof r=="number"){i={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=tB([e,t],s,n,r,u);l=f[0],p=f[1]}else if(r==="same"){l=Math.ceil(e/n),p=Math.ceil(t/o);let m=Math.max(0,(l-1)*n+s-e),f=Math.max(0,(p-1)*o+a-t),d=Math.floor(m/2),g=m-d,h=Math.floor(f/2),x=f-h;i={top:d,bottom:g,left:h,right:x,type:"SAME"}}else if(r==="valid")i={top:0,bottom:0,left:0,right:0,type:"VALID"},l=Math.ceil((e-s+1)/n),p=Math.ceil((t-a+1)/o);else if(typeof r=="object"){let m=c==="channelsLast"?r[1][0]:r[2][0],f=c==="channelsLast"?r[1][1]:r[2][1],d=c==="channelsLast"?r[2][0]:r[3][0],g=c==="channelsLast"?r[2][1]:r[3][1];i={top:m,bottom:f,left:d,right:g,type:m===0&&f===0&&d===0&&g===0?"VALID":"EXPLICIT"},l=Qc((e-s+m+f)/n+1,u),p=Qc((t-a+d+g)/o+1,u)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:i,outHeight:l,outWidth:p}}function oB(r,e,t,n,o,s,a,u,c,i,l){let p,m,f,d;if(r==="valid"&&(r=0),typeof r=="number"){p={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let h=rB([e,t,n,1],[u,c,i],1,[o,s,a],r,l);m=h[0],f=h[1],d=h[2]}else if(r==="same"){m=Math.ceil(e/o),f=Math.ceil(t/s),d=Math.ceil(n/a);let g=(m-1)*o+u-e,h=(f-1)*s+c-t,x=(d-1)*a+i-n,v=Math.floor(g/2),S=g-v,N=Math.floor(h/2),k=h-N,A=Math.floor(x/2),R=x-A;p={top:N,bottom:k,left:A,right:R,front:v,back:S,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:p,outDepth:m,outHeight:f,outWidth:d}}function Qc(r,e){if(!e)return Math.trunc(r);switch(e){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${e}`)}}function yi(r){let[e,t,n]=Yc(r);return e===1&&t===1&&n===1}function $t(r,e){return yi(r)||yi(e)}function cn(r){return Yc(r).every(e=>e>0)}function ES(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function tt(r,e,t){if(t!=null){if(typeof e=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);if(typeof e=="number")_(Cn(e),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);else if(typeof e=="object")e.forEach(n=>{n.forEach(o=>{_(Cn(o),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${o}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${e}`)}}function sB(r,e){let n={x:w(r,"x","reshape","string_or_numeric")},o={shape:e};return C.runKernel(Wa,n,o)}var O=I({reshape_:sB});function aB(r,e,t,n,o){let s=w(r,"x","avgPool","float32"),a=1;_($t(t,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${t} and dilations '${a}'`);let u=s,c=!1;s.rank===3&&(c=!0,u=O(s,[1,s.shape[0],s.shape[1],s.shape[2]])),_(u.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${u.rank}.`),tt("avgPool",n,o);let i={x:u},l={filterSize:e,strides:t,pad:n,dimRoundingMode:o},p=C.runKernel(ko,i,l);return p=ge(p,s.dtype),c?O(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Jc=I({avgPool_:aB});function iB(r,e,t,n,o,s="NDHWC"){let a=w(r,"x","avgPool3d","float32"),u=a,c=!1;a.rank===4&&(c=!0,u=O(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),_(u.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${u.rank}.`),_(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),_(typeof t=="number"&&t>0||Array.isArray(t)&&t[0]>0&&t[1]>0&&t[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${t}'`),tt("avgPool3d",n,o);let i={x:u},l={filterSize:e,strides:t,pad:n,dimRoundingMode:o,dataFormat:s},p=C.runKernel(ma,i,l);return p=ge(p,u.dtype),c?O(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var Yy=I({avgPool3d_:iB});function uB(r,e=0){_(r.length>=1,()=>"Pass at least one tensor to concat");let t=Qn(r,"tensors","concat","string_or_numeric");if(t[0].dtype==="complex64"&&t.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),t.length===1)return Ht(t[0]);let n=t,o={axis:e};return C.runKernel(ha,n,o)}var Pe=I({concat_:uB});function cB(r,e,t=!1,n=!1){let o=w(r,"a","matMul"),s=w(e,"b","matMul");[o,s]=le(o,s);let a={a:o,b:s},u={transposeA:t,transposeB:n};return C.runKernel(Eo,a,u)}var Ie=I({matMul_:cB});function lB(r){let t={x:w(r,"x","sigmoid","float32")};return C.runKernel(Gn,t)}var Lr=I({sigmoid_:lB});function pB(r,e,t){let n=w(r,"x","slice","string_or_numeric");if(n.rank===0)throw new Error("Slicing scalar is not possible");let o={x:n},s={begin:e,size:t};return C.runKernel(fs,o,s)}var be=I({slice_:pB});function mB(r){let t={x:w(r,"x","tanh","float32")};return C.runKernel(ii,t)}var _u=I({tanh_:mB});function fB(r,e,t,n,o,s){let a=w(r,"forgetBias","basicLSTMCell"),u=w(e,"lstmKernel","basicLSTMCell"),c=w(t,"lstmBias","basicLSTMCell"),i=w(n,"data","basicLSTMCell"),l=w(o,"c","basicLSTMCell"),p=w(s,"h","basicLSTMCell"),m=Pe([i,p],1),f=Ie(m,u),d=Y(f,c),g=d.shape[0],h=d.shape[1]/4,x=[g,h],v=be(d,[0,0],x),S=be(d,[0,h],x),N=be(d,[0,h*2],x),k=be(d,[0,h*3],x),A=Y(U(Lr(v),_u(S)),U(l,Lr(Y(a,N)))),R=U(_u(A),Lr(k));return[A,R]}var Qy=I({basicLSTMCell_:fB});function dB(r,e,t){let n=w(r,"x","batchToSpaceND"),o=e.reduce((u,c)=>u*c);_(n.rank>=1+e.length,()=>`input rank is ${n.rank} but should be > than blockShape.length ${e.length}`),_(t.length===e.length,()=>`crops.length is ${t.length} but should be equal to blockShape.length  ${e.length}`),_(n.shape[0]%o===0,()=>`input tensor batch is ${n.shape[0]} but is not divisible by the product of the elements of blockShape ${e.join(" * ")} === ${o}`);let s={x:n},a={blockShape:e,crops:t};return C.runKernel(fa,s,a)}var Zc=I({batchToSpaceND_:dB});function $S(r){let e;return r.rank===0||r.rank===1?e=O(r,[1,1,1,r.size]):r.rank===2?e=O(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?e=O(r,[1,r.shape[0],r.shape[1],r.shape[2]]):e=r,e}function hB(r,e,t,n,o,s){s==null&&(s=.001);let a=w(r,"x","batchNorm"),u=w(e,"mean","batchNorm"),c=w(t,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let l;n!=null&&(l=w(n,"offset","batchNorm")),_(u.rank===c.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),_(l==null||u.rank===l.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),_(i==null||u.rank===i.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:$S(a),scale:i,offset:l,mean:u,variance:c},f={varianceEpsilon:s},d=C.runKernel(Go,m,f);return O(d,a.shape)}var eo=I({batchNorm_:hB});function gB(r,e,t,n,o,s){let a=w(r,"x","batchNorm"),u=w(e,"mean","batchNorm"),c=w(t,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let l;return n!=null&&(l=w(n,"offset","batchNorm")),_(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),_(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${u.rank}.`),_(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${c.rank}.`),i!=null&&_(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${i.rank}.`),l!=null&&_(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${l.rank}.`),eo(a,u,c,l,i,s)}var Jy=I({batchNorm2d_:gB});function xB(r,e,t,n,o,s){let a=w(r,"x","batchNorm"),u=w(e,"mean","batchNorm"),c=w(t,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let l;return n!=null&&(l=w(n,"offset","batchNorm")),_(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),_(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${u.rank}.`),_(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${c.rank}.`),i!=null&&_(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${i.rank}.`),l!=null&&_(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${l.rank}.`),eo(a,u,c,l,i,s)}var Zy=I({batchNorm3d_:xB});function yB(r,e,t,n,o,s){let a=w(r,"x","batchNorm"),u=w(e,"mean","batchNorm"),c=w(t,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let l;return n!=null&&(l=w(n,"offset","batchNorm")),_(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),_(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${u.rank}.`),_(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${c.rank}.`),i!=null&&_(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${i.rank}.`),l!=null&&_(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${l.rank}.`),eo(a,u,c,l,i,s)}var eb=I({batchNorm4d_:yB});function bB(r,e,t){let n=w(r,"x","bincount"),o=w(e,"weights","bincount");_(n.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${n.dtype}`),_(t>=0,()=>`size must be non-negative, but got ${t}.`),_(o.size===n.size||o.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${n.shape}, weights shape: ${o.shape}.`);let s={x:n,weights:o},a={size:t};return C.runKernel($o,s,a)}var el=I({bincount_:bB});function wB(r,e){let t=w(r,"x","bitwiseAnd"),n=w(e,"y","bitwiseAnd");if(!Pt(t.shape,n.shape))throw new Error(`BitwiseAnd: Tensors must have the same shape. x: ${t.shape}, y: ${n.shape}`);if(t.dtype!=="int32"||n.dtype!=="int32")throw new Error(`BitwiseAnd: Only supports 'int32' values in tensor, found type of x: ${t.dtype} and type of y: ${n.dtype}`);let o={a:t,b:n};return C.runKernel(Tn,o)}var tb=I({bitwiseAnd_:wB});function vB(r,e){let t=w(r,"s0","broadcastArgs","int32"),n=w(e,"s1","broadcastArgs","int32");if(t.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${t.rank}`);if(n.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${n.rank}`);let o={s0:t,s1:n};return C.runKernel(da,o)}var rb=I({broadcastArgs_:vB});function IB(r,e){let t=w(r,"broadcastTo","x"),n=t.shape;if(Ue(e),e.length<t.rank)throw new Error(`broadcastTo(): shape.length=${e.length} < input.rank=${t.rank}.`);if(e.length>t.rank){let i=t.shape.slice();for(;i.length<e.length;)i.unshift(1);t=O(t,i)}let o=t.shape,s=Array.from(e);for(let i=e.length-1;i>=0;i--)if(o[i]===e[i])s[i]=1;else if(t.shape[i]!==1)throw new Error(`broadcastTo(): [${n}] cannot be broadcast to [${e}].`);if(s.map((i,l)=>i>1?l:-1).filter(i=>i>=0).length===0)return Ht(t);let u={x:t},c={reps:s};return C.runKernel(tn,u,c)}var to=I({broadcastTo_:IB});function SB(r){let t={x:w(r,"x","ceil","float32")};return C.runKernel(Nn,t)}var nb=I({ceil_:SB});function Ur(r,e,t){Ue(r),t=t||So(e);let n={shape:r,value:e,dtype:t};return C.runKernel(Ca,{},n)}function CB(r,e,t){let n=w(r,"x","clipByValue");if(_(e<=t,()=>`Error in clip: min (${e}) must be less than or equal to max (${t}).`),e===t)return Ur(n.shape,e,n.dtype);let o={x:n},s={clipValueMin:e,clipValueMax:t};return C.runKernel(Ao,o,s)}var ob=I({clipByValue_:CB});function TB(r){return Pe(r,0)}var sb=I({concat1d_:TB});function NB(r,e){return Pe(r,e)}var ab=I({concat2d_:NB});function _B(r,e){return Pe(r,e)}var ib=I({concat3d_:_B});function kB(r,e){return Pe(r,e)}var ub=I({concat4d_:kB});function EB(r,e,t,n,o="NHWC",s=[1,1],a){let u=w(r,"x","conv2d","float32"),c=w(e,"filter","conv2d","float32"),i=u,l=!1;u.rank===3&&(l=!0,i=O(u,[1,u.shape[0],u.shape[1],u.shape[2]])),_(i.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${i.rank}.`),_(c.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${c.rank}.`),tt("conv2d",n,a);let p=o==="NHWC"?i.shape[3]:i.shape[1];_(p===c.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${c.shape[2]}.`),_($t(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),_(cn(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),_(cn(t),()=>"Error in conv2D: Strides should be larger than 0.");let m={x:i,filter:c},f={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a},d=C.runKernel(Ro,m,f);return l?O(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var ro=I({conv2d_:EB});function $B(r,e,t,n,o="NWC",s=1,a){let u=w(r,"x","conv1d"),c=w(e,"filter","conv1d"),i=u,l=!1;u.rank===2&&(l=!0,i=O(u,[1,u.shape[0],u.shape[1]])),_(i.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${i.rank}.`),_(c.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${c.rank}.`),tt("conv1d",n,a),_(i.shape[2]===c.shape[1],()=>`Error in conv1d: depth of input (${i.shape[2]}) must match input depth for filter ${c.shape[1]}.`),_($t(t,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${t} and dilation '${s}'`),_(cn(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),_(cn(t),()=>"Error in conv1D: Stride should be larger than 0."),_(o==="NWC",()=>`Error in conv1d: got dataFormat of ${o} but only NWC is currently supported.`);let p=O(c,[1,c.shape[0],c.shape[1],c.shape[2]]),m=O(i,[i.shape[0],1,i.shape[1],i.shape[2]]),h=ro(m,p,[1,t],n,"NHWC",[1,s],a);return l?O(h,[h.shape[2],h.shape[3]]):O(h,[h.shape[0],h.shape[2],h.shape[3]])}var cb=I({conv1d_:$B});function AB(r,e,t,n,o,s="NHWC",a){_(r.length===e.rank,()=>`Length of inShape (${r.length}) and rank of dy (${e.rank}) must match`);let u=r,c=e,i=!1;e.rank===3&&(i=!0,c=O(e,[1,e.shape[0],e.shape[1],e.shape[2]]),u=[1,r[0],r[1],r[2]]),_(u.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${u.length}.`),_(c.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${c.rank}`),_(t.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${t.rank}`);let l=s==="NHWC"?u[3]:u[1],p=s==="NHWC"?c.shape[3]:c.shape[1];_(l===t.shape[2],()=>`Error in conv2dDerInput: depth of input (${l}) must match input depth for filter ${t.shape[2]}.`),_(p===t.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${t.shape[3]}.`),tt("conv2dDerInput",o,a);let m={dy:c,filter:t},f={strides:n,pad:o,dataFormat:s,dimRoundingMode:a,inputShape:u},d=C.runKernel(Do,m,f);return i?O(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var gm=I({conv2DBackpropInput_:AB});function RB(r,e,t,n,o,s){let a=w(r,"x","conv2dTranspose"),u=w(e,"filter","conv2dTranspose");return gm(t,a,u,n,o,"NHWC",s)}var lb=I({conv2dTranspose_:RB});function DB(r,e,t,n,o="NDHWC",s=[1,1,1]){let a=w(r,"x","conv3d"),u=w(e,"filter","conv3d"),c=a,i=!1;a.rank===4&&(i=!0,c=O(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),_(c.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${c.rank}.`),_(u.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${u.rank}.`),_(c.shape[4]===u.shape[3],()=>`Error in conv3d: depth of input (${c.shape[4]}) must match input depth for filter ${u.shape[3]}.`),_($t(t,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),_(o==="NDHWC",()=>`Error in conv3d: got dataFormat of ${o} but only NDHWC is currently supported.`),_(cn(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),_(cn(t),()=>"Error in conv3D: Strides should be larger than 0.");let l={x:c,filter:u},p={strides:t,pad:n,dataFormat:o,dilations:s},m=C.runKernel(Fo,l,p);return i?O(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var pb=I({conv3d_:DB});function FB(r,e,t,n,o){_(r.length===e.rank,()=>`Length of inShape (${r.length}) and rank of dy (${e.rank}) must match`);let s=r,a=e,u=!1;e.rank===4&&(u=!0,a=O(e,[1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let c=s[4],i=a.shape[4];_(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),_(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),_(t.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${t.rank}`),_(c===t.shape[3],()=>`Error in conv3dDerInput: depth of input (${c}) must match input depth for filter ${t.shape[3]}.`),_(i===t.shape[4],()=>`Error in conv3dDerInput: depth of output (${i}) must match output depth for filter ${t.shape[4]}.`);let l={dy:a,filter:t},p={pad:o,strides:n,inputShape:s},m=C.runKernel(Oo,l,p);return u?O(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var AS=I({conv3DBackpropInput_:FB});function OB(r,e,t,n,o){let s=w(r,"x","conv3dTranspose"),a=w(e,"filter","conv3dTranspose");return AS(t,s,a,n,o)}var mb=I({conv3dTranspose_:OB});function PB(r){let t={x:w(r,"x","cos","float32")};return C.runKernel(ga,t)}var fb=I({cos_:PB});function MB(r){let t={x:w(r,"x","cosh","float32")};return C.runKernel(xa,t)}var db=I({cosh_:MB});function BB(r,e=0,t=!1,n=!1){let s={x:w(r,"x","cumprod")},a={axis:e,exclusive:t,reverse:n};return C.runKernel(Po,s,a)}var hb=I({cumprod_:BB});function LB(r,e=0,t=!1,n=!1){let s={x:w(r,"x","cumsum")},a={axis:e,exclusive:t,reverse:n};return C.runKernel(Mo,s,a)}var gb=I({cumsum_:LB});function UB(r,e,t,n=!1){let o=w(r,"x","denseBincount"),s=w(e,"weights","denseBincount");_(o.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${o.dtype}`),_(o.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${o.rank}.`),_(t>=0,()=>`size must be non-negative, but got ${t}.`),_(s.size===o.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${o.shape}, weights shape: ${s.shape}.`);let a={x:o,weights:s},u={size:t,binaryOutput:n};return C.runKernel(ya,a,u)}var xb=I({denseBincount_:UB});function VB(r,e,t="NHWC"){let n=w(r,"x","depthToSpace","float32"),o=t==="NHWC"?n.shape[1]:n.shape[2],s=t==="NHWC"?n.shape[2]:n.shape[3],a=t==="NHWC"?n.shape[3]:n.shape[1];_(e>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${e}`),_(o*e>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${o} and ${e}  for depthToSpace with input shape
    ${n.shape}`),_(s*e>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${e} for depthToSpace with input shape
        ${n.shape}`),_(a%(e*e)===0,()=>`Dimension size must be evenly divisible by ${e*e} but is ${a} for depthToSpace with input shape ${n.shape}`);let u={x:n},c={blockSize:e,dataFormat:t};return C.runKernel(Lo,u,c)}var yb=I({depthToSpace_:VB});function WB(r,e,t,n,o="NHWC",s=[1,1],a){let u=w(r,"x","depthwiseConv2d","float32"),c=w(e,"filter","depthwiseConv2d","float32"),i=u,l=!1;u.rank===3&&(l=!0,i=O(u,[1,u.shape[0],u.shape[1],u.shape[2]])),_(i.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${i.rank}.`),_(c.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${c.rank}.`);let p=o==="NHWC"?i.shape[3]:i.shape[1];_(p===c.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${c.shape[2]}.`),tt("depthwiseConv2d",n,a);let m={x:i,filter:c},f={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a},d=C.runKernel(Uo,m,f);return l?O(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var wi=I({depthwiseConv2d_:WB});function GB(r){let t={x:w(r,"x","diag")};return C.runKernel(ba,t)}var bb=I({diag_:GB});function zB(r,e,t,n,o=[1,1],s="NHWC"){let a=w(r,"x","dilation2d"),u=w(e,"filter","dilation2d");_(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),_(u.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${u.rank}.`),_(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let c=a,i=!1;a.rank===3&&(c=O(a,[1,a.shape[0],a.shape[1],a.shape[2]]),i=!0),_(c.shape[3]===u.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${c.shape[3]} vs ${u.shape[2]}`);let l={x:c,filter:u},p={strides:t,pad:n,dilations:o},m=C.runKernel(Vo,l,p);return i?O(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var wb=I({dilation2d_:zB});var gr={};Se(gr,{assertAndGetBroadcastShape:()=>Te,getBroadcastDims:()=>RS,getReductionAxes:()=>xm});function RS(r,e){let t=r.length,n=[];for(let o=0;o<t;o++){let s=t-1-o,a=r[s]||1;(e[e.length-1-o]||1)>1&&a===1&&n.unshift(s)}return n}function xm(r,e){let t=[];for(let n=0;n<e.length;n++){let o=r[r.length-n-1],s=e.length-n-1,a=e[s];(o==null||o===1&&a>1)&&t.unshift(s)}return t}function Te(r,e){let t=Math.max(r.length,e.length),n=new Array(t);for(let o=0;o<t;o++){let s=r[r.length-o-1];s==null&&(s=1);let a=e[e.length-o-1];if(a==null&&(a=1),s===1)n[t-o-1]=a;else if(a===1)n[t-o-1]=s;else if(s!==a){let u=`Operands could not be broadcast together with shapes ${r} and ${e}.`;throw Error(u)}else n[t-o-1]=s}return n}function HB(r,e){let t=w(r,"a","equal","string_or_numeric"),n=w(e,"b","equal","string_or_numeric");[t,n]=le(t,n),Te(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(_n,o)}var tl=I({equal_:HB});function qB(r,e,t){let n=w(e,"a","where"),o=w(t,"b","where"),s=w(r,"condition","where","bool"),a=Te(Te(s.shape,n.shape),o.shape),u=to(s,a),c=to(n,a),i=to(o,a),l={condition:u,t:c,e:i};return C.runKernel(Ha,l)}var or=I({where_:qB});function KB(r){let t={x:w(r,"x","zerosLike")};return C.runKernel(li,t)}var at=I({zerosLike_:KB});function jB(r,e){let t=w(r,"a","div"),n=w(e,"b","div");[t,n]=le(t,n);let o=ye(t,n),s=at(o),a=tl(n,s);return or(a,s,o)}var vb=I({divNoNan_:jB});function XB(r,e){let t=w(r,"t1","dot"),n=w(e,"t2","dot");_((t.rank===1||t.rank===2)&&(n.rank===1||n.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${t.rank} and ${n.rank}.`);let o=t.rank===1?t.size:t.shape[1],s=n.rank===1?n.size:n.shape[0];if(_(o===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${o} and ${s}.`),t.rank===1&&n.rank===1){let a=O(t,[1,-1]),u=O(n,[-1,1]),c=Ie(a,u);return O(c,[])}else if(t.rank===1&&n.rank===2){let a=O(t,[1,-1]),u=O(n,[n.shape[0],n.shape[1]]),c=Ie(a,u);return O(c,[c.size])}else if(t.rank===2&&n.rank===1){let a=O(n,[-1,1]),u=Ie(t,a);return O(u,[u.size])}else{let a=O(n,[n.shape[0],n.shape[1]]);return Ie(t,a)}}var Ib=I({dot_:XB});function YB(r,...e){let t=e.map((o,s)=>w(o,`tensors${s}`,"einsum")),n={equation:r};return C.runKernel(_c,t,n)}var no=I({einsum_:YB});function QB(r){let t={x:w(r,"x","elu","float32")};return C.runKernel(va,t)}var rl=I({elu_:QB});function JB(r,e){let t=w(r,"x","ensureShape","string_or_numeric");if(!Yx(t.shape,e))throw new Error(`EnsureShape: Shape of tensor ${t.shape} is not compatible with expected shape ${e}`);return r}var Sb=I({ensureShape_:JB});function ZB(r){let e=w(r,"x","erf");_(e.dtype==="int32"||e.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),e.dtype==="int32"&&(e=ge(e,"float32"));let t={x:e};return C.runKernel(Ia,t)}var Cb=I({erf_:ZB});function Tb(r,e){for(let t=0;t<r.length;++t)if(r[r.length-t-1]!==e-1-t)return!1;return!0}function DS(r,e,t){let n=r.length+e.length,o=[],s=0,a=0;for(let u=0;u<n;u++)t.indexOf(u)===-1?o.push(r[s++]):o.push(e[a++]);return o}function e3(r,e){let t=[],n=r.length;for(let s=0;s<n;s++)e.indexOf(s)===-1&&t.push(r[s]);let o=e.map(s=>r[s]);return[t,o]}function oo(r,e){let t=e.map(n=>1);return DS(r,t,e)}function t3(r,e,t){_(Tb(e,t),()=>`${r} supports only inner-most axes for now. Got axes ${e} and rank-${t} input.`)}function r3(r,e){if(Tb(r,e))return null;let t=[];for(let n=0;n<e;++n)r.indexOf(n)===-1&&t.push(n);return r.forEach(n=>t.push(n)),t}function n3(r){return r.map((e,t)=>[t,e]).sort((e,t)=>e[1]-t[1]).map(e=>e[0])}function o3(r,e){let t=[];for(let n=e-r;n<e;++n)t.push(n);return t}function a3(r,e=null,t=!1){let o={x:w(r,"x","max")},s={reductionIndices:e,keepDims:t};return C.runKernel(jo,o,s)}var Vr=I({max_:a3});function i3(r,e=null,t=!1){let o={x:w(r,"x","min")},s={axis:e,keepDims:t};return C.runKernel(Qo,o,s)}var ku=I({min_:i3});function u3(r,e){let t=w(r,"base","pow"),n=w(e,"exp","pow");[t,n]=le(t,n);let o={a:t,b:n};return C.runKernel(Ba,o)}var pn=I({pow_:u3});function ee(r,e){if((Ze(r)&&e!=="string"||Array.isArray(r))&&e!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(e==="string"&&Ze(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Lt(r,[],[],e)}function c3(r){let t={x:w(r,"x","sqrt","float32")};return C.runKernel(zn,t)}var Vt=I({sqrt_:c3});function l3(r){let e=w(r,"x","square"),t={};return C.runKernel("Square",{x:e},t)}var mt=I({square_:l3});function p3(r,e=null,t=!1){let n=w(r,"x","sum");n.dtype==="bool"&&(n=ge(n,"int32"));let o={x:n},s={axis:e,keepDims:t};return C.runKernel(ds,o,s)}var Ne=I({sum_:p3});function m3(r,e="euclidean",t=null,n=!1){r=w(r,"x","norm");let o=FS(r,e,t),s=o.shape;if(n){let a=Io(t,r.shape);s=oo(o.shape,a)}return O(o,s)}function FS(r,e,t=null){if(r.rank===0)return pt(r);if(r.rank!==1&&t===null)return FS(O(r,[-1]),e,t);if(r.rank===1||typeof t=="number"||Array.isArray(t)&&t.length===1){if(e===1)return Ne(pt(r),t);if(e===1/0)return Vr(pt(r),t);if(e===-1/0)return ku(pt(r),t);if(e==="euclidean"||e===2)return Vt(Ne(pn(pt(r),ee(2,"int32")),t));throw new Error(`Error in norm: invalid ord value: ${e}`)}if(Array.isArray(t)&&t.length===2){if(e===1)return Vr(Ne(pt(r),t[0]),t[1]-1);if(e===1/0)return Vr(Ne(pt(r),t[1]),t[0]);if(e===-1/0)return ku(Ne(pt(r),t[1]),t[0]);if(e==="fro"||e==="euclidean")return Vt(Ne(mt(r),t));throw new Error(`Error in norm: invalid ord value: ${e}`)}throw new Error(`Error in norm: invalid axis: ${t}`)}var ks=I({norm_:m3});function f3(r,e=null,t=!1){return ks(r,"euclidean",e,t)}var Nb=I({euclideanNorm_:f3});function d3(r){let t={x:w(r,"x","exp")};return C.runKernel(kn,t)}var xr=I({exp_:d3});function h3(r,e=0){let t=w(r,"x","expandDims","string_or_numeric");_(e<=t.rank,()=>"Axis must be <= rank of the tensor");let n={input:t},o={dim:e};return C.runKernel(Sa,n,o)}var Nr=I({expandDims_:h3});function g3(r){let t={x:w(r,"x","expm1")};return C.runKernel(En,t)}var _b=I({expm1_:g3});function x3(r,e){let t=w(r,"x","tile","string_or_numeric");_(t.rank===e.length,()=>`Error in transpose: rank of input ${t.rank} must match length of reps ${e}.`);let n={x:t},o={reps:e};return C.runKernel(tn,n,o)}var so=I({tile_:x3});function y3(r,e,t,n="float32"){e==null&&(e=r);let o=he([r,e],n),s=r<=e?r:e;for(let u=0;u<s;++u)o.set(1,u,u);let a=O(o.toTensor(),[r,e]);if(t==null)return a;if(t.length===1)return so(Nr(a,0),[t[0],1,1]);if(t.length===2)return so(Nr(Nr(a,0),0),[t[0],t[1],1,1]);if(t.length===3)return so(Nr(Nr(Nr(a,0),0),0),[t[0],t[1],t[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${t.length}D.`)}var nl=I({eye_:y3});function b3(r){let t={x:w(r,"x","floor","float32")};return C.runKernel($n,t)}var ol=I({floor_:b3});function w3(r,e,t=0,n=0){let o=w(r,"x","gather"),s=w(e,"indices","gather","int32"),a={x:o,indices:s},u={axis:t,batchDims:n};return C.runKernel(Ta,a,u)}var sl=I({gather_:w3});function v3(r,e){let t=w(r,"a","greater","string_or_numeric"),n=w(e,"b","greater","string_or_numeric");[t,n]=le(t,n),Te(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Rn,o)}var Es=I({greater_:v3});function I3(r,e){let t=w(r,"a","greaterEqual","string_or_numeric"),n=w(e,"b","greaterEqual","string_or_numeric");[t,n]=le(t,n),Te(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Dn,o)}var al=I({greaterEqual_:I3});function S3(r){let t={input:w(r,"input","imag")};return C.runKernel($c,t)}var ao=I({imag_:S3});function C3(r){let t={x:w(r,"x","isFinite")};return C.runKernel(Na,t)}var kb=I({isFinite_:C3});function T3(r){let t={x:w(r,"x","isInf")};return C.runKernel(_a,t)}var Eb=I({isInf_:T3});function N3(r){let t={x:w(r,"x","isNaN")};return C.runKernel(ka,t)}var $b=I({isNaN_:N3});function _3(r,e=.2){let n={x:w(r,"x","leakyRelu")},o={alpha:e};return C.runKernel(Ho,n,o)}var il=I({leakyRelu_:_3});function k3(r,e){let t=w(r,"a","less","string_or_numeric"),n=w(e,"b","less","string_or_numeric");[t,n]=le(t,n),Te(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Fn,o)}var Eu=I({less_:k3});function E3(r,e){let t=w(r,"a","lessEqual","string_or_numeric"),n=w(e,"b","lessEqual","string_or_numeric");[t,n]=le(t,n),Te(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(On,o)}var vi=I({lessEqual_:E3});function Ab(r,e,t){if(t<=0)throw new Error("The number of values should be positive.");let n={start:r,stop:e,num:t};return C.runKernel(qo,{},n)}function $3(r,e=5,t=1,n=1,o=.5){let s=w(r,"x","localResponseNormalization");_(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),_(Cn(e),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${e}.`);let a=s,u=!1;s.rank===3&&(u=!0,a=O(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let c={x:a},i={depthRadius:e,bias:t,alpha:n,beta:o},l=C.runKernel(Ko,c,i);return u?O(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Rb=I({localResponseNormalization_:$3});function A3(r){let t={x:w(r,"x","log","float32")};return C.runKernel(Pn,t)}var mn=I({log_:A3});function R3(r){let t={x:w(r,"x","log1p")};return C.runKernel(Ea,t)}var ul=I({log1p_:R3});function OS(r){return _(Qr(r),()=>"The f passed in grad(f) must be a function"),(e,t)=>{let n=w(e,"x","tf.grad","string_or_numeric"),o=t!=null?w(t,"dy","tf.grad"):null;return C.tidy(()=>{let{value:s,grads:a}=C.gradients(()=>r(n),[n],o);return o!=null&&Me(s.shape,o.shape,"The shape of dy passed in grad(f)(x, dy) must match the shape returned by f(x)"),bm(a),a[0]})}}function PS(r){return _(Qr(r),()=>"The f passed in grads(f) must be a function"),(e,t)=>{_(Array.isArray(e),()=>"The args passed in grads(f)(args) must be an array of `Tensor`s or `TensorLike`s");let n=Qn(e,"args","tf.grads","string_or_numeric"),o=t!=null?w(t,"dy","tf.grads"):null;return C.tidy(()=>{let{value:s,grads:a}=C.gradients(()=>r(...n),n,o);return o!=null&&Me(s.shape,o.shape,"The shape of dy passed in grads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),bm(a),a})}}function MS(r){return _(Qr(r),()=>"The f passed in valueAndGrad(f) must be a function"),(e,t)=>{_(e instanceof Re,()=>"The x passed in valueAndGrad(f)(x) must be a tensor"),_(t==null||t instanceof Re,()=>"The dy passed in valueAndGrad(f)(x, dy) must be a tensor");let{grads:n,value:o}=C.gradients(()=>r(e),[e],t);return bm(n),{grad:n[0],value:o}}}function BS(r){return _(Qr(r),()=>"The f passed in valueAndGrads(f) must be a function"),(e,t)=>{_(Array.isArray(e)&&e.every(o=>o instanceof Re),()=>"The args passed in valueAndGrads(f)(args) must be array of tensors"),_(t==null||t instanceof Re,()=>"The dy passed in valueAndGrads(f)(args, dy) must be a tensor");let n=C.gradients(()=>r(...e),e,t);return t!=null&&Me(n.value.shape,t.shape,"The shape of dy passed in valueAndGrads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),bm(n.grads),n}}function ym(r,e){_(Qr(r),()=>"The f passed in variableGrads(f) must be a function"),_(e==null||Array.isArray(e)&&e.every(i=>i instanceof on),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let t=e!=null;if(!t){e=[];for(let i in C.registeredVariables)e.push(C.registeredVariables[i])}let n=t?e.filter(i=>!i.trainable):null,o=e.length;e=e.filter(i=>i.trainable),_(e.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${o} variables is trainable.`);let s=!0,{value:a,grads:u}=C.gradients(r,e,null,s);_(u.some(i=>i!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),_(a.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${a.rank} tensor`);let c={};return e.forEach((i,l)=>{u[l]!=null&&(c[i.name]=u[l])}),n?.forEach(i=>c[i.name]=null),{value:a,grads:c}}function At(r){return C.customGrad(r)}function bm(r){if(r.filter(t=>t==null).length>0)throw new Error(`Cannot compute gradient of y=f(x) with respect to x. Make sure that
    the f you passed encloses all operations that lead from x to y.`)}function D3(r){let t={x:w(r,"x","neg")};return C.runKernel(es,t)}var xt=I({neg_:D3});function F3(r){let t={x:w(r,"x","softplus")};return C.runKernel(Ya,t)}var cl=I({softplus_:F3});function O3(r){let e=w(r,"x","logSigmoid");return At(n=>({value:xt(cl(xt(n))),gradFunc:a=>U(a,Lr(xt(n)))}))(e)}var Db=I({logSigmoid_:O3});function P3(r,e){let t=w(r,"a","sub"),n=w(e,"b","sub");[t,n]=le(t,n);let o={a:t,b:n};return C.runKernel(qn,o)}var te=I({sub_:P3});function M3(r,e=-1){let t=w(r,"logits","logSoftmax");if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${t.rank} and axis was ${e}`);return At((o,s)=>{let u=Vr(o,e,!0),c=te(o,u),i=te(ge(c,"float32"),mn(Ne(xr(c),e,!0)));return s([i]),{value:i,gradFunc:(p,m)=>{let[f]=m,d=!0,g=xr(f);return te(p,U(Ne(p,e,d),g))}}})(t)}var Fb=I({logSoftmax_:M3});function B3(r,e=null,t=!1){let n=w(r,"x","logSumExp"),o=Io(e,n.shape),s=Vr(n,o,!0),a=te(n,s),u=xr(a),c=Ne(u,o),i=mn(c),l=Y(O(s,i.shape),i);if(t){let p=oo(l.shape,o);return O(l,p)}return l}var ll=I({logSumExp_:B3});function L3(r,e){let t=w(r,"a","logicalAnd","bool"),n=w(e,"b","logicalAnd","bool");Te(t.shape,n.shape);let o={a:t,b:n};return C.runKernel($a,o)}var $s=I({logicalAnd_:L3});function U3(r){let t={x:w(r,"x","logicalNot","bool")};return C.runKernel(Aa,t)}var pl=I({logicalNot_:U3});function V3(r,e){let t=w(r,"a","logicalOr","bool"),n=w(e,"b","logicalOr","bool");Te(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Ra,o)}var ml=I({logicalOr_:V3});function W3(r,e){let t=w(r,"a","logicalXor","bool"),n=w(e,"b","logicalXor","bool");return Te(t.shape,n.shape),$s(ml(r,e),pl($s(r,e)))}var Ob=I({logicalXor_:W3});var wm=2147483648;function G3(r,e,t="left"){let n=w(r,"sortedSequence","searchSorted"),o=w(e,"values","searchSorted"),s=n.shape[n.shape.length-1],a=o.shape[o.shape.length-1],u=O(n,[-1,s]),c=O(o,[-1,a]);if(u.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(u.shape[0]!==c.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(de(c.shape)>=wm)throw new Error(`values tensor size must less than ${wm}`);if(u.shape[1]>=wm)throw new Error(`trailing dim_size must less than ${wm} for int32 output type, was ${u.shape[1]}`);let i={sortedSequence:u,values:c},l={side:t};return C.runKernel(ms,i,l)}var $u=I({searchSorted_:G3});function Pb(r,e){return $u(r,e,"left")}function z3(r,e,t,n,o){let s=w(r,"x","maxPool"),a=1,u=s,c=!1;s.rank===3&&(c=!0,u=O(s,[1,s.shape[0],s.shape[1],s.shape[2]])),_(u.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${u.rank}.`),_($t(t,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${t} and dilations '${a}'`),tt("maxPool",n,o);let i={x:u},l={filterSize:e,strides:t,pad:n,dimRoundingMode:o},p=C.runKernel(Xo,i,l);return c?O(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var fl=I({maxPool_:z3});function H3(r,e=[1,1,1],t,n,o,s="NDHWC"){let a=w(r,"x","maxPool3d"),u=a,c=!1;a.rank===4&&(c=!0,u=O(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),_(u.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${u.rank}.`),_(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),tt("maxPool3d",n,o);let i={x:u},l={filterSize:e,strides:t,pad:n,dimRoundingMode:o,dataFormat:s},p=C.runKernel(Da,i,l);return c?O(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var Mb=I({maxPool3d_:H3});function q3(r,e,t,n,o=!1){let a={x:w(r,"x","maxPoolWithArgmax")},u={filterSize:e,strides:t,pad:n,includeBatchInIndex:o},c=C.runKernel(Fa,a,u);return{result:c[0],indexes:c[1]}}var Bb=I({maxPoolWithArgmax_:q3});function K3(r,e){let t=w(r,"a","maximum"),n=w(e,"b","maximum");[t,n]=le(t,n),t.dtype==="bool"&&(t=ge(t,"int32"),n=ge(n,"int32")),Te(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Mn,o)}var dl=I({maximum_:K3});function j3(r,e=null,t=!1){let o={x:w(r,"x","mean")},s={axis:e,keepDims:t};return C.runKernel(Yo,o,s)}var As=I({mean_:j3});function yr(r,e="float32"){if(Ue(r),e==="complex64"){let n=yr(r,"float32"),o=yr(r,"float32");return Bt(n,o)}let t=au(de(r),e);return C.makeTensor(t,r,e)}function Wr(r,e="float32"){if(Ue(r),e==="complex64"){let n=Wr(r,"float32"),o=yr(r,"float32");return Bt(n,o)}let t=bc(de(r),e);return C.makeTensor(t,r,e)}function Lb(r,e,{indexing:t="xy"}={}){if(t!=="xy"&&t!=="ij")throw new TypeError(`${t} is not a valid third argument to meshgrid`);if(r===void 0)return[];let n=w(r,"x","meshgrid",r instanceof Re?r.dtype:"float32");if(e===void 0)return[n];let o=w(e,"y","meshgrid",e instanceof Re?e.dtype:"float32"),s=de(n.shape),a=de(o.shape);return t==="xy"?(n=O(n,[1,-1]),o=O(o,[-1,1]),[Ie(Wr([a,1],n.dtype),n),Ie(o,Wr([1,s],o.dtype))]):(n=O(n,[-1,1]),o=O(o,[1,-1]),[Ie(n,Wr([1,a],n.dtype)),Ie(Wr([s,1],o.dtype),o)])}function X3(r,e){let t=w(r,"a","minimum"),n=w(e,"b","minimum");[t,n]=le(t,n),t.dtype==="bool"&&(t=ge(t,"int32"),n=ge(n,"int32")),Te(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Bn,o)}var Rs=I({minimum_:X3});function Y3(r,e,t){_(t==="reflect"||t==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${t}.`);let n=w(r,"x","mirrorPad");if(n.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");_(e.length===n.rank,()=>`Padding doesn't match input. Must be ${n.rank}. Got ${e.length}.`);let o=t==="reflect"?1:0;for(let u=0;u<n.rank;u++)_(e[u].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),_(e[u][0]>=0&&e[u][0]<=n.shape[u]-o&&e[u][1]>=0&&e[u][1]<=n.shape[u]-o,()=>`Padding in dimension ${u} cannot be greater than or equal to ${n.shape[u]-o} or less than 0 for input of shape ${n.shape}`);let s={paddings:e,mode:t},a={x:n};return C.runKernel(Jo,a,s)}var Ub=I({mirrorPad_:Y3});function Q3(r,e){let t=w(r,"a","mod"),n=w(e,"b","mod");[t,n]=le(t,n);let o={a:t,b:n};return C.runKernel(Oa,o)}var Vb=I({mod_:Q3});function J3(r,e=null,t=!1){r=w(r,"x","moments");let n=Io(e,r.shape),o=As(r,n,t),s=o.shape;t||(s=oo(o.shape,n));let a=mt(te(ge(r,"float32"),O(o,s))),u=As(a,n,t);return{mean:o,variance:u}}var Wb=I({moments_:J3});function Z3(r,e,t,n){let o=w(e,"data","multiRNNCell"),s=Qn(t,"c","multiRNNCell"),a=Qn(n,"h","multiRNNCell"),u=o,c=[];for(let p=0;p<r.length;p++){let m=r[p](u,s[p],a[p]);c.push(m[0]),c.push(m[1]),u=m[1]}let i=[],l=[];for(let p=0;p<c.length;p+=2)i.push(c[p]),l.push(c[p+1]);return[i,l]}var Gb=I({multiRNNCell_:Z3});function eL(r,e,t,n=!1){let o=w(r,"logits","multinomial"),s=o.size,a=o.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);t=t||Math.random();let c={logits:a===1?O(o,[1,-1]):o},i={numSamples:e,seed:t,normalized:n},l=C.runKernel(Zo,c,i);return a===1?O(l,[l.size]):l}var zb=I({multinomial_:eL});function tL(r,e){let t=w(r,"a","notEqual","string_or_numeric"),n=w(e,"b","notEqual","string_or_numeric");[t,n]=le(t,n),Te(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Un,o)}var hl=I({notEqual_:tL});function rL(r,e,t=1,n=0,o="int32"){if(e<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${e}`);let a={indices:w(r,"indices","oneHot","int32")},u={dtype:o,depth:e,onValue:t,offValue:n};return C.runKernel(os,a,u)}var Au=I({oneHot_:rL});function nL(r){let t={x:w(r,"x","onesLike")};return C.runKernel(Pa,t)}var Hb=I({onesLike_:nL});function oL(r,e){let t=w(r,"v1","outerProduct"),n=w(e,"v2","outerProduct");_(t.rank===1&&n.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${t.rank} and ${n.rank}.`);let o=O(t,[-1,1]),s=O(n,[1,-1]);return Ie(o,s)}var qb=I({outerProduct_:oL});function sL(r,e,t=0){let n=w(r,"x","pad");if(n.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let o={paddings:e,constantValue:t},s={x:n};return C.runKernel(ss,s,o)}var Gr=I({pad_:sL});function aL(r,e,t=0){return _(e.length===2,()=>"Invalid number of paddings. Must be length of 2."),Gr(r,[e],t)}var Kb=I({pad1d_:aL});function iL(r,e,t=0){return _(e.length===2&&e[0].length===2&&e[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Gr(r,e,t)}var jb=I({pad2d_:iL});function uL(r,e,t=0){return _(e.length===3&&e[0].length===2&&e[1].length===2&&e[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Gr(r,e,t)}var Xb=I({pad3d_:uL});function cL(r,e,t=0){return _(e.length===4&&e[0].length===2&&e[1].length===2&&e[2].length===2&&e[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Gr(r,e,t)}var Yb=I({pad4d_:cL});function lL(r,e,t){let n=w(r,"x","spaceToBatchND");_(n.rank>=1+e.length,()=>`input rank ${n.rank} should be > than [blockShape] ${e.length}`),_(t.length===e.length,()=>`paddings.shape[0] ${t.length} must be equal to [blockShape] ${e.length}`),_(n.shape.reduce((a,u,c)=>c>0&&c<=e.length?a&&(u+t[c-1][0]+t[c-1][1])%e[c-1]===0:a,!0),()=>`input spatial dimensions ${n.shape.slice(1)} with paddings ${t.toString()} must be divisible by blockShapes ${e.toString()}`);let o={x:n},s={blockShape:e,paddings:t};return C.runKernel(Qa,o,s)}var gl=I({spaceToBatchND_:lL});function pL(r,e,t,n,o,s,a){o==null&&(o=[1,1]),s==null&&(s=1),n===0&&(n="valid");let u=w(r,"x","maxPool"),c=u,i=!1;u.rank===3&&(i=!0,c=O(u,[1,u.shape[0],u.shape[1],u.shape[2]])),_($t(s,o),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${o}'`);let l=jy(c.shape,e,s,o,n),p=[l.dilationHeight,l.dilationWidth],m;n==="same"?m=fL([l.filterHeight,l.filterWidth],p):m=[[0,0],[0,0]];let f=p[0]===1&&p[1]===1,[d,g]=mL([l.inHeight,l.inWidth],p,m),h=f?n:"valid",x=f?c:gl(c,p,d),S=(t==="avg"?()=>Jc(x,e,s,h,a):()=>fl(x,e,s,h,a))(),N=f?S:Zc(S,p,g);return i?O(N,[N.shape[1],N.shape[2],N.shape[3]]):N}function mL(r,e,t){let n=t.map(l=>l[0]),o=t.map(l=>l[1]),s=r.concat(n,o),a=e.map((l,p)=>(l-s[p]%l)%l),u=o.map((l,p)=>l+a[p]),c=e.map((l,p)=>[n[p],u[p]]),i=e.map((l,p)=>[0,a[p]]);return[c,i]}function fL(r,e){let n=r.map((a,u)=>a+(a-1)*(e[u]-1)).map(a=>a-1),o=n.map(a=>Math.floor(a/2)),s=n.map((a,u)=>a-o[u]);return n.map((a,u)=>[o[u],s[u]])}var Qb=I({pool_:pL});function dL(r,e){let t=w(r,"x","prelu"),n=w(e,"alpha","prelu"),o={x:t,alpha:n};return C.runKernel(as,o)}var xl=I({prelu_:dL});function hL(r,e=null,t=!1){let n=w(r,"x","prod");n.dtype==="bool"&&(n=ge(n,"int32"));let o={x:n},s={axis:e,keepDims:t};return C.runKernel(Vn,o,s)}var Jb=I({prod_:hL});function gL(r,e,t,n){let o=r.map((l,p)=>w(l,`tensors${p}`,"raggedGather","int32")),s=w(e,"paramsDenseValues","raggedGather"),a=w(t,"indices","raggedGather","int32"),u={paramsNestedSplits:o,paramsDenseValues:s,indices:a},c={outputRaggedRank:n},i=C.runKernel(Dc,u,c);return{outputNestedSplits:i.slice(0,i.length-1),outputDenseValues:i[i.length-1]}}var Zb=I({raggedGather_:gL});function xL(r,e,t){let n=w(r,"starts","raggedRange"),o=w(e,"limits","raggedRange",n.dtype),s=w(t,"deltas","raggedRange",n.dtype),a={starts:n,limits:o,deltas:s},u=C.runKernel(Fc,a);return{rtNestedSplits:u[0],rtDenseValues:u[1]}}var ew=I({raggedRange_:xL});function yL(r,e,t,n,o){let s=w(r,"shape","raggedTensorToTensor","int32"),a=w(e,"values","raggedTensorToTensor"),u=w(t,"defaultValue","raggedTensorToTensor",a.dtype),c=n.map((p,m)=>w(p,`tensors${m}`,"raggedTensorToTensor","int32")),i={shape:s,values:a,defaultValue:u,rowPartitionTensors:c},l={rowPartitionTypes:o};return C.runKernel(Oc,i,l)}var tw=I({raggedTensorToTensor_:yL});function bL(r,e,t){Ue(r);let n=de(r),o=null;if(t==null||t==="float32")o=new Float32Array(n);else if(t==="int32")o=new Int32Array(n);else if(t==="bool")o=new Uint8Array(n);else throw new Error(`Unknown data type ${t}`);for(let s=0;s<n;s++)o[s]=e();return C.makeTensor(o,r,t)}var rw=I({rand_:bL});var Cm=ru(tC());var mw={};Se(mw,{TEST_EPSILON_FLOAT16:()=>rC,createVideoElement:()=>DL,encodeStrings:()=>nC,expectArrayBuffersEqual:()=>RL,expectArraysClose:()=>_L,expectArraysEqual:()=>EL,expectNumbersClose:()=>$L,expectPromiseToFail:()=>kL,expectValuesInRange:()=>AL,play:()=>FL,testEpsilon:()=>lw});var NL=.001,rC=.1;function _L(r,e,t){return t==null&&(t=lw()),cw(r,e,(n,o)=>pw(n,o,t))}function lw(){return C.backend.floatPrecision()===32?NL:rC}function cw(r,e,t){let n=!0;if((Ze(r)||Ze(e))&&(n=!1),Ze(r)&&Ze(e)&&(n=!0),n){let a=r.constructor.name,u=e.constructor.name;if(a!==u)throw new Error(`Arrays are of different type. Actual: ${a}. Expected: ${u}`)}if(Array.isArray(r)&&Array.isArray(e)){let a=It(r),u=It(e);if(!Pt(a,u))throw new Error(`Arrays have different shapes. Actual: [${a}]. Expected: [${u}]`)}let o=Ze(r)?r:Pr(r),s=Ze(e)?e:Pr(e);if(o.length!==s.length)throw new Error(`Arrays have different lengths actual: ${o.length} vs expected: ${s.length}.
Actual:   ${o}.
Expected: ${s}.`);for(let a=0;a<s.length;++a){let u=o[a],c=s[a];if(!t(u,c))throw new Error(`Arrays differ: actual[${a}] = ${u}, expected[${a}] = ${c}.
Actual:   ${o}.
Expected: ${s}.`)}typeof expect<"u"&&expect().nothing()}function kL(r,e){r().then(()=>e.fail(),()=>e()),typeof expect<"u"&&expect().nothing()}function EL(r,e){let t=typeof e=="string"||typeof e=="number"||typeof e=="boolean"?[e]:e;return Dr(r)||Dr(r[0])||Dr(e)||Dr(e[0])?cw(r,t,(n,o)=>n==o):cw(r,e,(n,o)=>pw(n,o,0))}function $L(r,e,t){if(t==null&&(t=lw()),!pw(r,e,t))throw new Error(`Numbers differ: actual === ${r}, expected === ${e}`);typeof expect<"u"&&expect().nothing()}function pw(r,e,t){return!isFinite(r)&&!isFinite(e)?!0:!(isNaN(r)||isNaN(e)||Math.abs(r-e)>t)}function AL(r,e,t){for(let n=0;n<r.length;n++)if(r[n]<e||r[n]>t)throw new Error(`Value out of range:${r[n]} low: ${e}, high: ${t}`)}function RL(r,e){let t=new Float32Array(r),n=new Float32Array(e);if(t.length!==n.length)throw new Error(`Expected ArrayBuffer to be of length ${n.length}, but it was ${t.length}`);for(let o=0;o<n.length;o++)if(t[o]!==n[o])throw new Error(`Expected ArrayBuffer value at ${o} to be ${n[o]} but got ${t[o]} instead`)}function nC(r){for(let e=0;e<r.length;e++){let t=r[e];Array.isArray(t)?nC(t):r[e]=Cs(t)}return r}function DL(r){let e=document.createElement("video");return"playsInline"in e&&(e.playsInline=!0),e.muted=!0,e.loop=!0,e.style.position="fixed",e.style.left="0px",e.style.top="0px",e.preload="auto",e.appendChild(r),new Promise(t=>{e.addEventListener("loadeddata",n=>t(e)),e.load()})}async function FL(r){await r.play(),"requestVideoFrameCallback"in r&&await new Promise(e=>{r.requestVideoFrameCallback(e)})}var Si=class{constructor(e,t,n,o,s){this.mean=e,this.stdDev=t,this.dtype=n,this.nextVal=NaN,this.truncated=o,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=Cm.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let o=this.nextVal;return this.nextVal=NaN,o}let e,t,n=!1;for(;!n;){let o,s,a;do o=2*this.random()-1,s=2*this.random()-1,a=o*o+s*s;while(a>=1||a===0);let u=Math.sqrt(-2*Math.log(a)/a);e=this.mean+this.stdDev*o*u,t=this.mean+this.stdDev*s*u,(!this.truncated||this.isValidTruncated(e))&&(n=!0)}return(!this.truncated||this.isValidTruncated(t))&&(this.nextVal=this.convertValue(t)),this.convertValue(e)}convertValue(e){return this.dtype==null||this.dtype==="float32"?e:Math.round(e)}isValidTruncated(e){return e<=this.upper&&e>=this.lower}},Im=class{constructor(e,t,n,o){this.alpha=e,this.beta=1/t,this.dtype=n;let s=o||Math.random();this.randu=Cm.alea(s.toString()),this.randn=new Si(0,1,n,!1,this.randu()),e<1?this.d=e+2/3:this.d=e-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let e,t,n,o,s,a;for(;;){do o=this.randn.nextValue(),a=1+this.c*o;while(a<=0);if(a*=a*a,e=o*o,t=1-.331*e*e,n=.5*e+this.d*(1-a+Math.log(a)),s=this.randu(),s<t||Math.log(s)<n)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(e){return this.dtype==="float32"?e:Math.round(e)}},Sm=class{constructor(e=0,t=1,n,o){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=e,this.range=t-e,this.dtype=n,o==null&&(o=Math.random()),typeof o=="number"&&(o=o.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${e} - ${t} <= 1 and dtype is not float`);this.random=Cm.alea(o)}convertValue(e){return this.canReturnFloat()?e:Math.round(e)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function OL(r,e,t=1,n="float32",o){if(Ue(r),t==null&&(t=1),n==null&&(n="float32"),n!=="float32"&&n!=="int32")throw new Error(`Unsupported data type ${n}`);let s=new Im(e,t,n,o),a=he(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var fw=I({randomGamma_:OL});function PL(r,e=0,t=1,n,o){if(Ue(r),n!=null&&n==="bool")throw new Error(`Unsupported data type ${n}`);let s=new Si(e,t,n,!1,o),a=he(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var yl=I({randomNormal_:PL});function ML(r,e,t){if(e!=null&&e==="bool")throw new Error(`Unsupported data type ${e}`);return yl(r,0,1,e,t)}var dw=I({randomStandardNormal_:ML});function BL(r,e=0,t=1,n="float32",o){Ue(r);let s=he(r,n),a=new Sm(e,t,null,o);for(let u=0;u<s.values.length;u++)s.values[u]=a.nextValue();return s.toTensor()}var Ci=I({randomUniform_:BL});function LL(r,e,t,n){return Ci(r,e,t,"int32",n)}var hw=I({randomUniformInt_:LL});function io(r,e,t=1,n="float32"){if(t===0)throw new Error("Cannot have a step of zero");let o={start:r,stop:e,step:t,dtype:n};return C.runKernel(La,{},o)}function UL(r){let t={input:w(r,"input","real")};return C.runKernel(mu,t)}var fn=I({real_:UL});function VL(r){let t={x:w(r,"x","reciprocal")};return C.runKernel(Ua,t)}var gw=I({reciprocal_:VL});function WL(r){let t={x:w(r,"x","relu")};return C.runKernel(Va,t)}var uo=I({relu_:WL});function GL(r){let t={x:w(r,"x","relu6")};return C.runKernel(Ga,t)}var bl=I({relu6_:GL});function zL(r,e){let n={x:w(r,"x","reverse")},o={dims:e};return C.runKernel(cs,n,o)}var sr=I({reverse_:zL});function HL(r){let e=w(r,"x","reverse");return _(e.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${e.rank}.`),sr(e,0)}var xw=I({reverse1d_:HL});function qL(r,e){let t=w(r,"x","reverse");return _(t.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${t.rank}.`),sr(t,e)}var yw=I({reverse2d_:qL});function KL(r,e){let t=w(r,"x","reverse");return _(t.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${t.rank}.`),sr(t,e)}var bw=I({reverse3d_:KL});function jL(r,e){let t=w(r,"x","reverse");return _(t.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${t.rank}.`),sr(t,e)}var ww=I({reverse4d_:jL});function XL(r){let t={x:w(r,"x","round")};return C.runKernel(za,t)}var wl=I({round_:XL});function YL(r){let t={x:w(r,"x","rsqrt","float32")};return C.runKernel(Wn,t)}var vw=I({rsqrt_:YL});function QL(r){let t={x:w(r,"x","selu")};return C.runKernel(qa,t)}var Iw=I({selu_:QL});function JL(r,e,t,n,o,s=[1,1],a="NHWC"){let u=w(r,"x","separableConv2d"),c=w(e,"depthwiseFilter","separableConv2d"),i=w(t,"pointwiseFilter","separableConv2d"),l=u,p=!1;if(u.rank===3&&(p=!0,l=O(u,[1,u.shape[0],u.shape[1],u.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");_(l.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${l.rank}.`),_(c.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${c.rank}.`),_(i.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${c.rank}.`),_(i.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${i.shape[0]}.`),_(i.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${i.shape[1]}.`);let m=c.shape[2],f=c.shape[3];_(i.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${i.shape[2]}.`);let d=wi(l,c,n,o,a,s),h=ro(d,i,1,"valid",a);return p?O(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var Sw=I({separableConv2d_:JL});async function ZL(r,e){let t=w(r,"x","setdiff1d"),n=w(e,"y","setdiff1d");_(t.dtype===n.dtype,()=>`x and y should have the same dtype, but got x (${t.dtype}) and y (${n.dtype}).`),_(t.rank===1,()=>`x should be 1D tensor, but got x (${t.shape}).`),_(n.rank===1,()=>`y should be 1D tensor, but got y (${n.shape}).`);let o=await t.data(),s=await n.data(),a=new Set(s),u=0;for(let l=0;l<o.length;l++)a.has(o[l])||u++;let c=new nr([u],t.dtype),i=new nr([u],"int32");for(let l=0,p=0;l<o.length;l++)a.has(o[l])||(c.values[p]=o[l],i.values[p]=l,p++);return[c.toTensor(),i.toTensor()]}var Cw=ZL;function eU(r){let t={x:w(r,"x","sign")};return C.runKernel(Xa,t)}var Tw=I({sign_:eU});function tU(r){let t={x:w(r,"x","sin","float32")};return C.runKernel(Ka,t)}var Nw=I({sin_:tU});function rU(r){let t={x:w(r,"x","sinh")};return C.runKernel(ja,t)}var _w=I({sinh_:rU});function nU(r,e,t){let n=w(r,"x","slice1d");return _(n.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${n.rank} tensor`),be(n,[e],[t])}var kw=I({slice1d_:nU});function oU(r,e,t){let n=w(r,"x","slice2d");return _(n.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${n.rank} tensor`),be(n,e,t)}var Ew=I({slice2d_:oU});function sU(r,e,t){let n=w(r,"x","slice3d");return _(n.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${n.rank} tensor`),be(n,e,t)}var $w=I({slice3d_:sU});function aU(r,e,t){let n=w(r,"x","slice4d");return _(n.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${n.rank} tensor`),be(n,e,t)}var Aw=I({slice4d_:aU});function iU(r,e=-1){let t=w(r,"logits","softmax","float32");if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${t.rank} and dim was ${e}`);let n={logits:t},o={dim:e};return C.runKernel(hs,n,o)}var Rw=I({softmax_:iU});function uU(r){_(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let e={input:r};return C.runKernel(kc,e)}var Ti=I({fft_:uU});function cU(r){_(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let e={input:r};return C.runKernel(Ec,e)}var Ds=I({ifft_:cU});function lU(r){let e=r.shape[r.shape.length-1],t=r.size/e,n;if(e<=2){let o=O(r,[t,e]);n=Ds(o)}else{let o=[t,2*(e-1)],s=O(fn(r),[t,e]),a=O(ao(r),[t,e]),u=sr(be(s,[0,1],[t,e-2]),1),c=U(sr(be(a,[0,1],[t,e-2]),1),ee(-1)),i=Pe([s,u],1),l=Pe([a,c],1),p=O(Bt(i,l),[o[0],o[1]]);n=Ds(p)}if(n=fn(n),r.rank===3&&r.shape[0]!==0){let o=n,s=r.shape[0];n=O(n,[s,n.shape[0]/s,n.shape[1]]),o.dispose()}return n}var vl=I({irfft_:lU});function pU(r,e,t=0){let o={x:w(r,"x","split")},s={numOrSizeSplits:e,axis:t};return C.runKernel(Ja,o,s)}var dn=I({split_:pU});function mU(r,e){_(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let t=r.shape[r.shape.length-1],n=r.size/t,o;if(e!=null&&e<t){let d=r.shape.map(h=>0),g=r.shape.map(h=>h);g[r.shape.length-1]=e,o=be(r,d,g),t=e}else if(e!=null&&e>t){let d=r.shape.map(g=>g);d[r.shape.length-1]=e-t,o=Pe([r,yr(d)],r.shape.length-1),t=e}else o=r;let s=at(o),a=O(Bt(o,s),[n,t]),u=Ti(a),c=Math.floor(t/2)+1,i=fn(u),l=ao(u),p=dn(i,[c,t-c],i.shape.length-1),m=dn(l,[c,t-c],l.shape.length-1),f=o.shape.slice();return f[o.shape.length-1]=c,O(Bt(p[0],m[0]),f)}var Ni=I({rfft_:mU});function fU(r,e){let t=w(r,"a","squaredDifference"),n=w(e,"b","squaredDifference");[t,n]=le(t,n),Te(t.shape,n.shape);let o={a:t,b:n},s={};return C.runKernel(Hn,o,s)}var Il=I({squaredDifference_:fU});function dU(r,e){let t=w(r,"x","squeeze","string_or_numeric");return O(t,Qx(t.shape,e).newShape)}var _i=I({squeeze_:dU});function hU(r,e=0){let t=Qn(r,"tensors","stack","string_or_numeric");_(t.length>=1,()=>"Pass at least one tensor to tf.stack"),t.length>0&&_(e<=t[0].rank,()=>"Axis must be <= rank of the tensor");let n=t,o={axis:e};return C.runKernel(Ma,n,o)}var Rt=I({stack_:hU});function gU(r,e=0){let n={x:w(r,"x","step")},o={alpha:e};return C.runKernel(vs,n,o)}var Sl=I({step_:gU});function xU(r,e,t,n,o=0,s=0,a=0,u=0,c=0){let l={x:w(r,"x","stridedSlice","string_or_numeric")},p={begin:e,end:t,strides:n,beginMask:o,endMask:s,ellipsisMask:a,newAxisMask:u,shrinkAxisMask:c};return C.runKernel(ys,l,p)}var Dw=I({stridedSlice_:xU});function yU(r){let t={x:w(r,"x","tan","float32")};return C.runKernel(ai,t)}var Fw=I({tan_:yU});function ft(r,e){hr(r);let t=It(r,e);if(t.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Lt(r,null,t,e)}function co(r,e,t){if(hr(r),e!=null&&e.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let n=It(r,t);if(n.length!==2&&n.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Lt(r,e,n,t)}function Cl(r,e,t){if(hr(r),e!=null&&e.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let n=It(r,t);if(n.length!==3&&n.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Lt(r,e,n,t)}function Ow(r,e,t){if(hr(r),e!=null&&e.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let n=It(r,t);if(n.length!==4&&n.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Lt(r,e,n,t)}function Pw(r,e,t){if(hr(r),e!=null&&e.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let n=It(r,t);if(n.length!==5&&n.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Lt(r,e,n,t)}function Mw(r,e,t){if(hr(r),e!=null&&e.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let n=It(r,t);if(n.length!==6&&n.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return e=e||n,Lt(r,e,n,t)}var lo={};Se(lo,{calculateShapes:()=>oC,validateInput:()=>Ru,validateUpdateShape:()=>Bw});function Bw(r,e,t){let n=e.rank>1?e.shape[e.rank-1]:1,o=e.rank>1?e.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${t.shape}, indices.shape: ${e.shape}, shape: ${r}, sliceDim: ${n}, and batchDim: ${o}.`;if(t.rank<o)throw new Error(s+` update.rank < ${o}. `);if(r.length<n+(t.rank-o))throw new Error(s+` Output shape length < ${n+(t.rank-o)}`);if(t.rank!==o+r.length-n)throw new Error(s+` update.rank != ${o+r.length-n}`);for(let a=0;a<o;++a)if(t.shape[a]!==e.shape[a])throw new Error(s+` updates.shape[${a}] (${t.shape[a]}) != indices.shape[${a}] (${e.shape[a]}).`);for(let a=0;a<t.rank-o;++a)if(t.shape[a+o]!==r[a+n])throw new Error(s+` updates.shape[${a+o}] (${t.shape[a+o]}) != shape[${a+o}] (${r[a+o]})`)}function Ru(r,e,t){if(e.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${e.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(e.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${e.dtype}`);if(t.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${t}`);if(t.length===0){if(e.size===0)throw new Error(`Indices specified for empty output. indices shape: ${e.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}Bw(t,e,r)}function oC(r,e,t){let n=e.shape.length,o=n>1?e.shape[n-1]:1,s=t.length,a=1;for(let p=o;p<s;++p)a*=t[p];let u=o<1?1:o,c=de(e.shape)/u,i=[...Jr(t.slice(0,o)),1],l=de(t);return{sliceRank:o,numUpdates:c,sliceSize:a,strides:i,outputSize:l}}function bU(r,e,t){let n=w(r,"tensor","tensorScatterupdate"),o=w(e,"indices","tensorScatterupdate","int32"),s=w(t,"updates","tensorScatterupdate");if(Ru(s,o,n.shape),n.dtype!==s.dtype)throw new Error(`tensor and updates must have the same dtype, instead they are ${n.dtype} and ${s.dtype}.`);let a={tensor:n,indices:o,updates:s},u={};return C.runKernel(ps,a,u)}var Lw=I({tensorScatterUpdate_:bU});function wU(r,e=1,t=!0){let n=w(r,"x","topk");if(n.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let o=n.shape[n.shape.length-1];if(e<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${e}`);if(e>o)throw new Error(`'k' passed to topk() must be <= the last dimension (${o}) but got ${e}`);let s={x:n},a={k:e,sorted:t},[u,c]=C.runKernel(bs,s,a);return{values:u,indices:c}}var Uw=I({topk_:wU});function vU(r,e=0,t=1,n,o){if(Ue(r),n!=null&&n==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new Si(e,t,n,!0,o),a=he(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var Vw=I({truncatedNormal_:vU});function IU(r,e=0){let t=w(r,"x","unique","string_or_numeric");_(t.rank>0,()=>"The input tensor must be at least 1D");let n={x:t},o={axis:e},[s,a]=C.runKernel(ui,n,o);return{values:s,indices:a}}var Ww=I({unique_:IU});function SU(r,e,t){let n=w(r,"x","unsortedSegmentSum"),o=w(e,"segmentIds","unsortedSegmentSum","int32");_(Cn(t),()=>"numSegments must be of dtype int");let s={x:n,segmentIds:o},a={numSegments:t};return C.runKernel(Mc,s,a)}var Gw=I({unsortedSegmentSum_:SU});function CU(r,e=0){let t=w(r,"x","unstack","string_or_numeric");_(e>=-t.shape.length&&e<t.shape.length,()=>`Axis = ${e} is not in [-${t.shape.length}, ${t.shape.length})`);let n={value:t},o={axis:e};return C.runKernel(ci,n,o)}var ar=I({unstack_:CU});function zw(r,e){return $u(r,e,"right")}function Hw(r,e=!0,t,n){return C.makeVariable(r,e,t,n)}function Tm(r,e){let t=[];for(let s=0;s<e.length;s++)e[s]&&t.push(s);let n=he(r,"int32"),o=he([t.length,r.length],"int32");for(let s=0;s<t.length;s++){let a=n.indexToLoc(t[s]),u=s*r.length;o.values.set(a,u)}return o.toTensor()}async function TU(r){let e=w(r,"condition","whereAsync","bool"),t=await e.data(),n=Tm(e.shape,t);return r!==e&&e.dispose(),n}var Tl=TU;async function NU(r,e,t){let n=w(r,"tensor","boolMask"),o=w(e,"mask","boolMask","bool"),s=t??0,a=o.rank,u=n.shape;_(a>0,()=>"mask cannot be scalar"),Me(u.slice(s,s+a),o.shape,"mask's shape must match the first K dimensions of tensor's shape,");let c=1;for(let g=s;g<s+a;g++)c*=u[g];let i=u.slice(0,s).concat([c],u.slice(s+a)),l=O(n,i),p=O(o,[-1]),m=await Tl(p),f=_i(m,[1]),d=sl(l,f,s);return r!==n&&n.dispose(),e!==o&&o.dispose(),f.dispose(),l.dispose(),p.dispose(),m.dispose(),d}var sC=NU;function _U(r,e,t){let n=w(r,"x","transpose");if(e==null&&(e=n.shape.map((a,u)=>u).reverse()),_(n.rank===e.length,()=>`Error in transpose: rank of input ${n.rank} must match length of perm ${e}.`),e.forEach(a=>{_(a>=0&&a<n.rank,()=>`All entries in 'perm' must be between 0 and ${n.rank-1} but got ${e}`)}),n.rank<=1)return n.clone();let o={x:n},s={perm:e};return n.dtype==="complex64"?ie(()=>{let a=fn(n),u=ao(n);return a=C.runKernel(rn,{x:a},s),u=C.runKernel(rn,{x:u},s),t&&(u=xt(u)),Bt(a,u)}):C.runKernel(rn,o,s)}var ki=I({transpose_:_U});function kU(r,e,t,n,o=!0){let s=w(r,"v","movingAverage"),a=w(e,"x","movingAverage"),u=w(t,"decay","movingAverage");xy(s,a),_(Pt(s.shape,a.shape),()=>"Shape mismatch in v and x");let c=ee(1),i=te(c,u),l=U(te(a,s),i);if(o){_(n!=null,()=>"When using zeroDebias: true, step is required.");let p=w(n,"step","movingAverage");l=ye(l,te(c,pn(u,p)))}return Y(s,l)}var aC=I({movingAverage_:kU});function EU(r,e,t){Ue(t);let n=w(r,"indices","scatterND","int32"),o=w(e,"updates","scatterND");Ru(o,n,t);let s={indices:n,updates:o},a={shape:t};return C.runKernel(ls,s,a)}var iC=I({scatterND_:EU});function uC(r,e,t,n){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let o=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(t.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${t.length}, should be: ${s}.`);let a=e.size;if(!(e.rank===0||e.rank===1&&a===o))throw new Error(`sparseValues has incorrect shape ${e.shape}, should be [] or [${o}]`);if(e.dtype!==n.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function AU(r,e,t,n=0){Ue(t);let o=w(r,"sparseIndices","sparseToDense","int32"),s=w(e,"sparseValues","sparseToDense","string_or_numeric"),a=w(n,"defaultValue","sparseToDense",s.dtype);uC(o,s,t,a);let u={sparseIndices:o,sparseValues:s,defaultValue:a},c={outputShape:t};return C.runKernel(xs,u,c)}var cC=I({sparseToDense_:AU});function RU(r,e){let t=w(e,"indices","gatherND","int32"),o={params:w(r,"x","gatherND","string_or_numeric"),indices:t};return C.runKernel(zo,o)}var lC=I({gatherND_:RU});function pC(r,e){if(e==null)return r.shape.slice();if(Pt(r.shape,e))return e;if(r.shape.length===e.length){let t=[];for(let n=0;n<r.shape.length;n++)e[n]==null&&r.shape[n]!=null?t.push(r.shape[n]):t.push(e[n]);return t}return e}function DU(r,e,t,n){let o=w(r,"x","dropout");if(_(o.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${o.dtype} tensor instead.`),_(e>=0&&e<1,()=>`rate must be a float in the range [0, 1), but got ${e}.`),e===0)return r instanceof Re?o.clone():o;let s=pC(o,t),a=1-e,u=ye(ol(Y(Ci(s,0,1,"float32",n),a)),a);return U(o,u)}var mC=I({dropout_:DU});function Nm(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function Du(r,e,t){let n=1-r%2,o=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+n-1);o[s]=e-t*Math.cos(a)}return ft(o,"float32")}async function FU(r,e,t=1){let n=w(r,"predictions","inTopK"),o=w(e,"targets","inTopK");_(n.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${n.rank}`),_(n.rank-1===o.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${n.rank} and targets rank ${o.rank}`),Me(n.shape.slice(0,n.shape.length-1),o.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=n.shape[n.shape.length-1];_(t>0&&t<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${t}`);let a=await n.data(),u=await o.data(),[c,i]=[a.length/s,s],l=Jx("bool",c);for(let p=0;p<c;p++){let m=p*i,f=a.subarray(m,m+i),d=[];for(let g=0;g<f.length;g++)d.push({value:f[g],index:g});d.sort((g,h)=>h.value-g.value),l[p]=0;for(let g=0;g<t;g++)if(d[g].index===u[p]){l[p]=1;break}}return r!==n&&n.dispose(),e!==o&&o.dispose(),gt(l,o.shape,"bool")}var fC=FU;var _m={};Se(_m,{conv2d:()=>hC,depthwiseConv2d:()=>yC,matMul:()=>bC});function OU(r,e,t,n,o,s="NHWC",a){let u=r;r.rank===3&&(u=O(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let c=e;c.rank===3&&(c=O(e,[1,e.shape[0],e.shape[1],e.shape[2]])),_(u.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${u.shape}.`),_(c.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${c.shape}.`),_(t.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${t}.`);let i=s==="NHWC"?u.shape[3]:u.shape[1],l=s==="NHWC"?c.shape[3]:c.shape[1];_(i===t[2],()=>`Error in conv2dDerFilter: depth of input ${i}) must match input depth in filter (${t[2]}.`),_(l===t[3],()=>`Error in conv2dDerFilter: depth of dy (${l}) must match output depth for filter (${t[3]}).`),tt("conv2dDerFilter",o,a);let p={x:u,dy:c},m={strides:n,pad:o,dataFormat:s,dimRoundingMode:a,filterShape:t};return C.runKernel(Cc,p,m)}var dC=I({conv2DBackpropFilter_:OU});function Ei(r,e,t){if(t==null||t==="linear")return r;if(t==="relu")return U(r,Sl(e));throw new Error(`Cannot compute gradient for fused activation ${t}.`)}function $i(r,e){let t=e,n=xm(r.shape,e.shape);return n.length>0&&(t=Ne(t,n)),O(t,r.shape)}function Ai(r,e,t,n){if(e==="linear")return r;if(e==="relu")return uo(r);if(e==="elu")return rl(r);if(e==="relu6")return bl(r);if(e==="prelu")return xl(r,t);if(e==="leakyrelu")return il(r,n);if(e==="sigmoid")return Lr(r);throw new Error(`Unknown fused activation ${e}.`)}var Ri=(r,e)=>!(r>0)||e==="linear";function PU({x:r,filter:e,strides:t,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:u,activation:c="linear",preluActivationWeights:i,leakyreluAlpha:l}){if(c=c||"linear",Ri(C.state.gradientDepth,c)===!1){_(o==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${o} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let A=ro(r,e,t,n,o,s,a);return u!=null&&(A=Y(A,u)),Ai(A,c,i,l)}let p=w(r,"x","conv2d","float32"),m=w(e,"filter","conv2d","float32"),f=p,d=!1;p.rank===3&&(d=!0,f=O(p,[1,p.shape[0],p.shape[1],p.shape[2]])),_(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),_(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),tt("fused conv2d",n,a);let g=o==="NHWC"?f.shape[3]:f.shape[1];_(m.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${m.shape[2]}.`),_($t(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`);let h=bi(f.shape,m.shape,t,s,n,a),x;u!=null&&(x=w(u,"bias","fused conv2d"),[x]=le(x,p),o==="NHWC"?Te(h.outShape,x.shape):(_(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),_(x.shape.length===0||x.shape[0]===h.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${h.outChannels})`)));let v;if(i!=null){let A=i.shape;if(_(A.length<=1||A.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${A.length}.`),A.length===1)_(A[0]===1||A[0]===h.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the number of output channels (${h.outChannels}).`);else if(A.length===3)try{Te(A,h.outShape)}catch{let D=`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the output shape of the conv2d (${h.outShape}).`;throw Error(D)}v=w(i,"prelu weights","fused conv2d")}let S=(A,R)=>{_(o==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${o} but only NHWC is currently supported.`);let[D,M,B,V]=R,G=Ei(A,B,c);_(yi(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let Z=gm(M.shape,G,D,t,n),ae=dC(M,G,D.shape,t,n),ue=[Z,ae];if(V!=null){let Ae=$i(V,G);ue.push(Ae)}return ue},N={x:f,filter:m,bias:x,preluActivationWeights:v},k={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a,activation:c,leakyreluAlpha:l};return u==null?At((R,D,M)=>{let B=C.runKernel(jn,N,k);return M([D,R,B]),d&&(B=O(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:S}})(f,m):At((R,D,M,B)=>{let V=C.runKernel(jn,N,k);return B([D,R,V,M]),d&&(V=O(V,[V.shape[1],V.shape[2],V.shape[3]])),{value:V,gradFunc:S}})(f,m,x)}var hC=I({fusedConv2d_:PU});function MU(r,e,t,n,o,s=[1,1],a){let u=r;r.rank===3&&(u=O(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let c=e;c.rank===3&&(c=O(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let i={x:u,dy:c},l={strides:n,pad:o,dimRoundingMode:a,dilations:s,filterShape:t};return C.runKernel(Tc,i,l)}var gC=I({depthwiseConv2dNativeBackpropFilter_:MU});function BU(r,e,t,n,o,s=[1,1],a){let u=e,c=!1;e.rank===3&&(c=!0,u=O(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let i={dy:u,filter:t},l={strides:n,pad:o,dimRoundingMode:a,dilations:s,inputShape:r},p=C.runKernel(Nc,i,l);return c?O(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var xC=I({depthwiseConv2dNativeBackpropInput_:BU});function LU({x:r,filter:e,strides:t,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:u,activation:c="linear",preluActivationWeights:i,leakyreluAlpha:l}){if(Ri(C.state.gradientDepth,c)===!1){let k=wi(r,e,t,n,o,s,a);return u!=null&&(k=Y(k,u)),Ai(k,c,i,l)}let p=w(r,"x","depthwiseConv2d","float32"),m=w(e,"filter","depthwiseConv2d","float32"),f=p,d=!1;p.rank===3&&(d=!0,f=O(p,[1,p.shape[0],p.shape[1],p.shape[2]])),_(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),_(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),_(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),_($t(t,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),tt("fused depthwiseConv2d",n,a);let g=bi(f.shape,m.shape,t,s,n,a,!0),h;u!=null&&(h=w(u,"bias","fused conv2d"),[h]=le(h,p),Te(g.outShape,h.shape));let x;i!=null&&(x=w(i,"prelu weights","fused depthwiseConv2d"));let v=(k,A)=>{_(yi(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[R,D,M,B]=A,V=Ei(k,M,c),G=xC(D.shape,V,R,t,n,s,a),Z=gC(D,V,R.shape,t,n,s,a);if(B!=null){let ae=$i(h,V);return[G,Z,ae]}return[G,Z]},S={x:f,filter:m,bias:h,preluActivationWeights:x},N={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a,activation:c,leakyreluAlpha:l};return u==null?At((A,R,D)=>{let M=C.runKernel(Xn,S,N);return D([R,A,M]),d&&(M=O(M,[M.shape[1],M.shape[2],M.shape[3]])),{value:M,gradFunc:v}})(f,m):At((A,R,D,M)=>{let B=C.runKernel(Xn,S,N);return M([R,A,B,D]),d&&(B=O(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:v}})(f,m,h)}var yC=I({fusedDepthwiseConv2d_:LU});function UU({a:r,b:e,transposeA:t=!1,transposeB:n=!1,bias:o,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:u=.2}){if(Ri(C.state.gradientDepth,s)===!1){let V=Ie(r,e,t,n);return o!=null&&(V=Y(V,o)),Ai(V,s,a,u)}let c=w(r,"a","fused matMul"),i=w(e,"b","fused matMul");[c,i]=le(c,i);let l=t?c.shape[c.rank-2]:c.shape[c.rank-1],p=n?i.shape[i.rank-1]:i.shape[i.rank-2],m=t?c.shape[c.rank-1]:c.shape[c.rank-2],f=n?i.shape[i.rank-2]:i.shape[i.rank-1],d=c.shape.slice(0,-2),g=i.shape.slice(0,-2),h=de(d),x=de(g);_(l===p,()=>`Error in fused matMul: inner shapes (${l}) and (${p}) of Tensors with shapes ${c.shape} and ${i.shape} and transposeA=${t} and transposeB=${n} must match.`);let S=Te(c.shape.slice(0,-2),i.shape.slice(0,-2)).concat([m,f]),N=t?O(c,[h,l,m]):O(c,[h,m,l]),k=n?O(i,[x,f,p]):O(i,[x,p,f]),A;o!=null&&(A=w(o,"bias","fused matMul"),[A]=le(A,c),Te(S,A.shape));let R;a!=null&&(R=w(a,"prelu weights","fused matMul"));let D=(V,G)=>{let[Z,ae,ue,Ae]=G,ce=Ei(O(V,ue.shape),ue,s),De,Qe;if(!t&&!n?(De=Ie(ce,ae,!1,!0),Qe=Ie(Z,ce,!0,!1)):!t&&n?(De=Ie(ce,ae,!1,!1),Qe=Ie(ce,Z,!0,!1)):t&&!n?(De=Ie(ae,ce,!1,!0),Qe=Ie(Z,ce,!1,!1)):(De=Ie(ae,ce,!0,!0),Qe=Ie(ce,Z,!0,!0)),o!=null){let ct=$i(Ae,ce);return[De,Qe,ct]}else return[De,Qe]},M={a:N,b:k,bias:A,preluActivationWeights:R},B={transposeA:t,transposeB:n,activation:s,leakyreluAlpha:u};return o==null?At((G,Z,ae)=>{let ue=C.runKernel(Kn,M,B);return ae([G,Z,ue]),{value:O(ue,S),gradFunc:D}})(N,k):At((G,Z,ae,ue)=>{let Ae=C.runKernel(Kn,M,B);return ue([G,Z,Ae,ae]),{value:O(Ae,S),gradFunc:D}})(N,k,A)}var bC=I({fusedMatMul_:UU});function VU(r){return Du(r,.54,.46)}var wC=I({hammingWindow_:VU});function WU(r){return Du(r,.5,.5)}var km=I({hannWindow_:WU});function GU(r,e,t,n=!1,o=0){let s=0,a=[];for(;s+e<=r.size;)a.push(be(r,s,e)),s+=t;if(n)for(;s<r.size;){let u=s+e-r.size,c=Pe([be(r,s,e-u),Ur([u],o)]);a.push(c),s+=t}return a.length===0?co([],[0,e]):O(Pe(a),[a.length,e])}var Em=I({frame_:GU});function zU(r,e,t,n,o=km){n==null&&(n=Nm(e));let s=Em(r,e,t),a=U(s,o(e));return Ni(a,n)}var vC=I({stft_:zU});function HU(r,e,t,n,o="bilinear",s=0){let a=w(r,"image","cropAndResize"),u=w(e,"boxes","cropAndResize","float32"),c=w(t,"boxInd","cropAndResize","int32"),i=u.shape[0];_(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),_(u.rank===2&&u.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${i},4] but had shape ${u.shape}.`),_(c.rank===1&&c.shape[0]===i,()=>`Error in cropAndResize: boxInd must be have size [${i}] but had shape ${u.shape}.`),_(n.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${n.length}.`),_(n[0]>=1&&n[1]>=1,()=>`cropSize must be atleast [1,1], but was ${n}`),_(o==="bilinear"||o==="nearest",()=>`method must be bilinear or nearest, but was ${o}`);let l={image:a,boxes:u,boxInd:c},p={method:o,extrapolationValue:s,cropSize:n};return C.runKernel(Bo,l,p)}var IC=I({cropAndResize_:HU});function qU(r){let e=w(r,"image","flipLeftRight","float32");_(e.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${e.rank}.`);let t={image:e};return C.runKernel(Wo,t,{})}var SC=I({flipLeftRight_:qU});function KU(r){let e=w(r,"image","grayscaleToRGB"),t=e.rank-1,n=e.shape[t];_(e.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${e.rank}.`),_(n===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${n}.`);let o=new Array(e.rank);return o.fill(1,0,t),o[t]=3,so(e,o)}var CC=I({grayscaleToRGB_:KU});function jU(r){let e=w(r,"image","RGBToGrayscale"),t=e.rank-1,n=e.shape[t];_(e.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${e.rank}.`),_(n===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${n}.`);let o=e.dtype,s=ge(e,"float32"),a=ft([.2989,.587,.114]),u;switch(e.rank){case 2:u=no("ij,j->i",s,a);break;case 3:u=no("ijk,k->ij",s,a);break;case 4:u=no("ijkl,l->ijk",s,a);break;case 5:u=no("ijklm,m->ijkl",s,a);break;case 6:u=no("ijklmn,n->ijklm",s,a);break;default:throw new Error("Not a valid tensor rank.")}return u=Nr(u,-1),ge(u,o)}var TC=I({rgbToGrayscale_:jU});function XU(r,e,t=0,n=.5){let o=w(r,"image","rotateWithOffset","float32");_(o.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${o.rank}.`);let s={image:o},a={radians:e,fillValue:t,center:n};return C.runKernel(Is,s,a)}var NC=I({rotateWithOffset_:XU});function _r(r,e,t,n,o,s){n==null&&(n=.5),o==null&&(o=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return t=Math.min(t,a),_(0<=n&&n<=1,()=>`iouThreshold must be in [0, 1], but was '${n}'`),_(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),_(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),_(e.rank===1,()=>"scores must be a 1D tensor"),_(e.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${e.shape[0]}`),_(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:t,iouThreshold:n,scoreThreshold:o,softNmsSigma:s}}function YU(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY){let s=w(r,"boxes","nonMaxSuppression","float32"),a=w(e,"scores","nonMaxSuppression","float32"),u=_r(s,a,t,n,o);t=u.maxOutputSize,n=u.iouThreshold,o=u.scoreThreshold;let c={maxOutputSize:t,iouThreshold:n,scoreThreshold:o};return C.runKernel(ts,{boxes:s,scores:a},c)}var _C=I({nonMaxSuppression_:YU});function kC(r,e,t){let n=QU(r,e,t),o=n<0?-(n+1):n;r.splice(o,0,e)}function QU(r,e,t){return ZU(r,e,t||JU)}function JU(r,e){return r>e?1:r<e?-1:0}function ZU(r,e,t){let n=0,o=r.length,s=0,a=!1;for(;n<o;){s=n+(o-n>>>1);let u=t(e,r[s]);u>0?n=s+1:(o=s,a=!u)}return a?n:-n-1}function $m(r,e,t,n,o){return qw(r,e,t,n,o,0)}function Am(r,e,t,n,o,s){return qw(r,e,t,n,o,0,!1,s,!0)}function Rm(r,e,t,n,o,s){return qw(r,e,t,n,o,s,!0)}function qw(r,e,t,n,o,s,a=!1,u=!1,c=!1){let i=[];for(let h=0;h<e.length;h++)e[h]>o&&i.push({score:e[h],boxIndex:h,suppressBeginIndex:0});i.sort(EC);let l=s>0?-.5/s:0,p=[],m=[];for(;p.length<t&&i.length>0;){let h=i.pop(),{score:x,boxIndex:v,suppressBeginIndex:S}=h;if(x<o)break;let N=!1;for(let k=p.length-1;k>=S;--k){let A=eV(r,v,p[k]);if(A>=n){N=!0;break}if(h.score=h.score*tV(n,l,A),h.score<=o)break}h.suppressBeginIndex=p.length,N||(h.score===x?(p.push(v),m.push(h.score)):h.score>o&&kC(i,h,EC))}let f=p.length,d=t-f;u&&d>0&&(p.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let g={selectedIndices:p};return a&&(g.selectedScores=m),c&&(g.validOutputs=f),g}function eV(r,e,t){let n=r.subarray(e*4,e*4+4),o=r.subarray(t*4,t*4+4),s=Math.min(n[0],n[2]),a=Math.min(n[1],n[3]),u=Math.max(n[0],n[2]),c=Math.max(n[1],n[3]),i=Math.min(o[0],o[2]),l=Math.min(o[1],o[3]),p=Math.max(o[0],o[2]),m=Math.max(o[1],o[3]),f=(u-s)*(c-a),d=(p-i)*(m-l);if(f<=0||d<=0)return 0;let g=Math.max(s,i),h=Math.max(a,l),x=Math.min(u,p),v=Math.min(c,m),S=Math.max(x-g,0)*Math.max(v-h,0);return S/(f+d-S)}function tV(r,e,t){let n=Math.exp(e*t*t);return t<=r?n:0}function EC(r,e){return r.score-e.score||r.score===e.score&&e.boxIndex-r.boxIndex}async function rV(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY){let s=w(r,"boxes","nonMaxSuppressionAsync"),a=w(e,"scores","nonMaxSuppressionAsync"),u=_r(s,a,t,n,o);t=u.maxOutputSize,n=u.iouThreshold,o=u.scoreThreshold;let c=await Promise.all([s.data(),a.data()]),i=c[0],l=c[1],{selectedIndices:p}=$m(i,l,t,n,o);return s!==r&&s.dispose(),a!==e&&a.dispose(),ft(p,"int32")}var $C=rV;function nV(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=0){let a=w(r,"boxes","nonMaxSuppression"),u=w(e,"scores","nonMaxSuppression"),c=_r(a,u,t,n,o,s);t=c.maxOutputSize,n=c.iouThreshold,o=c.scoreThreshold,s=c.softNmsSigma;let i={boxes:a,scores:u},l={maxOutputSize:t,iouThreshold:n,scoreThreshold:o,softNmsSigma:s},p=C.runKernel(ns,i,l);return{selectedIndices:p[0],selectedScores:p[1]}}var AC=I({nonMaxSuppressionWithScore_:nV});async function oV(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=0){let a=w(r,"boxes","nonMaxSuppressionAsync"),u=w(e,"scores","nonMaxSuppressionAsync"),c=_r(a,u,t,n,o,s);t=c.maxOutputSize,n=c.iouThreshold,o=c.scoreThreshold,s=c.softNmsSigma;let i=await Promise.all([a.data(),u.data()]),l=i[0],p=i[1],{selectedIndices:m,selectedScores:f}=Rm(l,p,t,n,o,s);return a!==r&&a.dispose(),u!==e&&u.dispose(),{selectedIndices:ft(m,"int32"),selectedScores:ft(f)}}var RC=oV;function sV(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=!1){let a=w(r,"boxes","nonMaxSuppression"),u=w(e,"scores","nonMaxSuppression"),c=_r(a,u,t,n,o,null),i=c.maxOutputSize,l=c.iouThreshold,p=c.scoreThreshold,m={boxes:a,scores:u},f={maxOutputSize:i,iouThreshold:l,scoreThreshold:p,padToMaxOutputSize:s},d=C.runKernel(rs,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var DC=I({nonMaxSuppressionPadded_:sV});async function aV(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=!1){let a=w(r,"boxes","nonMaxSuppressionAsync"),u=w(e,"scores","nonMaxSuppressionAsync"),c=_r(a,u,t,n,o,null),i=c.maxOutputSize,l=c.iouThreshold,p=c.scoreThreshold,[m,f]=await Promise.all([a.data(),u.data()]),{selectedIndices:d,validOutputs:g}=Am(m,f,i,l,p,s);return a!==r&&a.dispose(),u!==e&&u.dispose(),{selectedIndices:ft(d,"int32"),validOutputs:ee(g,"int32")}}var FC=aV;function iV(r,e,t=!1,n=!1){let o=w(r,"images","resizeBilinear");_(o.rank===3||o.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${o.rank}.`),_(e.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${e}.`),_(n===!1||t===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=o,a=!1;o.rank===3&&(a=!0,s=O(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let[]=e,u={images:s},c={alignCorners:t,halfPixelCenters:n,size:e},i=C.runKernel(us,u,c);return a?O(i,[i.shape[1],i.shape[2],i.shape[3]]):i}var OC=I({resizeBilinear_:iV});function uV(r,e,t=!1,n=!1){let o=w(r,"images","resizeNearestNeighbor");_(o.rank===3||o.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${o.rank}.`),_(e.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${e}.`),_(o.dtype==="float32"||o.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),_(n===!1||t===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=o,a=!1;o.rank===3&&(a=!0,s=O(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let[]=e,u={images:s},c={alignCorners:t,halfPixelCenters:n,size:e},i=C.runKernel(is,u,c);return a?O(i,[i.shape[1],i.shape[2],i.shape[3]]):i}var PC=I({resizeNearestNeighbor_:uV});function cV(r,e="binary",t=!1,n=.5){let o=w(r,"image","threshold"),s=.2989,a=.587,u=.114,c=o.shape[0]*o.shape[1],i=U(ft([n]),255),l,p,m,f;if(_(o.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${o.rank}.`),_(o.shape[2]===3||o.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${o.shape[2]}.`),_(o.dtype==="int32"||o.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${o.dtype}.`),_(e==="otsu"||e==="binary",()=>`Method must be binary or otsu, but was ${e}`),o.shape[2]===3){[l,p,m]=dn(o,[1,1,1],-1);let h=U(l,s),x=U(p,a),v=U(m,u);f=Y(Y(h,x),v)}else f=r;if(e==="otsu"){let h=el(ge(wl(f),"int32"),gt([]),256);i=lV(h,c)}let d=t?vi(f,i):Es(f,i);return ge(U(d,255),"int32")}function lV(r,e){let t=ft([-1]),n=ft([0]),o=ft([0]),s,a,u,c,i,l;for(let p=0;p<r.size-1;p++){s=be(r,0,p+1),a=be(r,p+1),i=ye(Ne(s),e),l=ye(Ne(a),e);let m=Ne(U(s,io(0,s.size)));u=ye(m,Ne(s));let f=Ur(a.shape,s.size),d=Y(io(0,a.size),f),g=U(a,d);c=ye(Ne(g),Ne(a));let h=te(u,c),x=te(u,c),v=U(i,l);o=U(U(v,h),x);let S=Es(o,n);n=or(S,o,n),t=or(S,ft([p]),t)}return t}var MC=I({threshold_:cV});function pV(r,e,t="nearest",n="constant",o=0,s){let a=w(r,"image","transform","float32"),u=w(e,"transforms","transform","float32");_(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),_(u.rank===2&&(u.shape[0]===a.shape[0]||u.shape[0]===1)&&u.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),_(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let c={image:a,transforms:u},i={interpolation:t,fillMode:n,fillValue:o,outputShape:s};return C.runKernel(ws,c,i)}var BC=I({transform_:pV});function mV(r,e,t){let n=w(r,"a","bandPart");_(n.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${n.rank}.`);let o=n.shape,[s,a]=n.shape.slice(-2),u,c;typeof e=="number"?(_(e%1===0,()=>`bandPart(): numLower must be an integer, got ${e}.`),_(e<=s,()=>`bandPart(): numLower (${e}) must not be greater than the number of rows (${s}).`),u=w(e<0?s:e,"numLower","bandPart")):(_(e.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),u=or(Eu(e,0),s,Rs(e,s))),typeof t=="number"?(_(t%1===0,()=>`bandPart(): numUpper must be an integer, got ${t}.`),_(t<=a,()=>`bandPart(): numUpper (${t}) must not be greater than the number of columns (${a}).`),c=w(t<0?a:t,"numUpper","bandPart")):(_(t.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),c=or(Eu(t,0),a,Rs(t,a)));let i=O(io(0,s,1,"int32"),[-1,1]),l=io(0,a,1,"int32"),p=te(i,l),m=$s(vi(p,u),al(p,xt(c))),f=yr([s,a],n.dtype);return O(Rt(ar(O(n,[-1,s,a])).map(d=>or(m,d,f))),o)}var LC=I({bandPart_:mV});function fV(r){let e;if(Array.isArray(r)){e=!1,_(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let o=r[0].shape[0];for(let s=1;s<r.length;++s)_(r[s].shape[0]===o,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${o})`)}else e=!0,r=dn(r,r.shape[0],0).map(o=>_i(o,[0]));_(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let t=[],n=r;for(let o=0;o<r.length;++o)t.push(C.tidy(()=>{let s=n[o];if(o>0)for(let a=0;a<o;++a){let u=U(Ne(U(t[a],s)),t[a]);s=te(s,u)}return ye(s,ks(s,"euclidean"))}));return e?Rt(t,0):t}var UC=I({gramSchmidt_:fV});function dV(r,e=!1){if(_(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return VC(r,e);{let t=r.shape.slice(0,r.shape.length-2).reduce((c,i)=>c*i),n=ar(O(r,[t,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),o=[],s=[];n.forEach(c=>{let[i,l]=VC(c,e);o.push(i),s.push(l)});let a=O(Rt(o,0),r.shape),u=O(Rt(s,0),r.shape);return[a,u]}}function VC(r,e=!1){return C.tidy(()=>{_(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let t=r.shape[0],n=r.shape[1],o=nl(t),s=Ht(r),a=co([[1]],[1,1]),u=Ht(a),c=t>=n?n:t;for(let i=0;i<c;++i){let l=s,p=u,m=o;[u,s,o]=C.tidy(()=>{let f=be(s,[i,i],[t-i,1]),d=ks(f),g=be(s,[i,i],[1,1]),h=or(Es(g,0),co([[-1]]),co([[1]])),x=te(g,U(h,d)),v=ye(f,x);v.shape[0]===1?u=Ht(a):u=Pe([a,be(v,[1,0],[v.shape[0]-1,v.shape[1]])],0);let S=xt(ye(Ie(h,x),d)),N=be(s,[i,0],[t-i,n]),k=U(S,u),A=ki(u);if(i===0)s=te(N,Ie(k,Ie(A,N)));else{let M=te(N,Ie(k,Ie(A,N)));s=Pe([be(s,[0,0],[i,n]),M],0)}let R=ki(k),D=be(o,[0,i],[t,o.shape[1]-i]);if(i===0)o=te(D,Ie(Ie(D,u),R));else{let M=te(D,Ie(Ie(D,u),R));o=Pe([be(o,[0,0],[t,i]),M],1)}return[u,s,o]}),je([l,p,m])}return!e&&t>n&&(o=be(o,[0,0],[t,n]),s=be(s,[0,0],[n,n])),[o,s]})}var WC=I({qr_:dV});var He;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(He||(He={}));function hV(r,e,t=He.SUM_BY_NONZERO_WEIGHTS){let n=w(r,"losses","computeWeightedLoss"),o=null;e!=null&&(o=w(e,"weights","computeWeightedLoss"));let s=o==null?n:U(n,o);if(t===He.NONE)return s;if(t===He.SUM)return Ne(s);if(t===He.MEAN){if(o==null)return As(s);{let a=n.size/o.size,u=ye(Ne(s),Ne(o));return a>1?ye(u,ee(a)):u}}if(t===He.SUM_BY_NONZERO_WEIGHTS){if(o==null)return ye(Ne(s),ee(n.size));{let a=U(o,Wr(n.shape)),u=ge(Ne(hl(a,ee(0))),"float32");return ye(Ne(s),u)}}throw Error(`Unknown reduction: ${t}`)}var Ct=I({computeWeightedLoss_:hV});function gV(r,e,t,n=He.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"labels","absoluteDifference"),s=w(e,"predictions","absoluteDifference"),a=null;t!=null&&(a=w(t,"weights","absoluteDifference")),Me(o.shape,s.shape,"Error in absoluteDifference: ");let u=pt(te(o,s));return Ct(u,a,n)}var GC=I({absoluteDifference_:gV});function xV(r,e,t,n,o=He.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","cosineDistance"),a=w(e,"predictions","cosineDistance"),u=null;n!=null&&(u=w(n,"weights","cosineDistance")),Me(s.shape,a.shape,"Error in cosineDistance: ");let c=ee(1),i=te(c,Ne(U(s,a),t,!0));return Ct(i,u,o)}var zC=I({cosineDistance_:xV});function yV(r,e,t,n=He.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"labels","hingeLoss"),s=w(e,"predictions","hingeLoss"),a=null;t!=null&&(a=w(t,"weights","hingeLoss")),Me(o.shape,s.shape,"Error in hingeLoss: ");let u=ee(1);o=te(U(ee(2),o),u);let c=uo(te(u,U(o,s)));return Ct(c,a,n)}var HC=I({hingeLoss_:yV});function bV(r,e,t,n=1,o=He.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","huberLoss"),a=w(e,"predictions","huberLoss"),u=null;t!=null&&(u=w(t,"weights","huberLoss")),Me(s.shape,a.shape,"Error in huberLoss: ");let c=ee(n),i=pt(te(a,s)),l=Rs(i,c),p=te(i,l),m=Y(U(ee(.5),mt(l)),U(c,p));return Ct(m,u,o)}var qC=I({huberLoss_:bV});function wV(r,e,t,n=1e-7,o=He.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","logLoss"),a=w(e,"predictions","logLoss"),u=null;t!=null&&(u=w(t,"weights","logLoss")),Me(s.shape,a.shape,"Error in logLoss: ");let c=ee(1),i=ee(n),l=xt(U(s,mn(Y(a,i)))),p=U(te(c,s),mn(Y(te(c,a),i))),m=te(l,p);return Ct(m,u,o)}var KC=I({logLoss_:wV});function vV(r,e,t,n=He.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"labels","meanSquaredError"),s=w(e,"predictions","meanSquaredError"),a=null;t!=null&&(a=w(t,"weights","meanSquaredError")),Me(o.shape,s.shape,"Error in meanSquaredError: ");let u=Il(o,s);return Ct(u,a,n)}var jC=I({meanSquaredError_:vV});function IV(r,e){let t=w(r,"labels","sigmoidCrossEntropyWithLogits"),n=w(e,"logits","sigmoidCrossEntropyWithLogits");Me(t.shape,n.shape,"Error in sigmoidCrossEntropyWithLogits: ");let o=uo(n),s=U(n,t),a=ul(xr(xt(pt(n))));return Y(te(o,s),a)}function SV(r,e,t,n=0,o=He.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"multiClassLabels","sigmoidCrossEntropy"),a=w(e,"logits","sigmoidCrossEntropy"),u=null;if(t!=null&&(u=w(t,"weights","sigmoidCrossEntropy")),Me(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),n>0){let i=ee(n),l=ee(1),p=ee(.5);s=Y(U(s,te(l,i)),U(p,i))}let c=IV(s,a);return Ct(c,u,o)}var XC=I({sigmoidCrossEntropy_:SV});function CV(r,e,t=-1){if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${e.rank} and dim was ${t}`);return At((o,s,a)=>{let c=ll(s,[t],!0),i=te(ge(s,"float32"),c);a([o,i]);let l=xt(U(i,o));return{value:Ne(l,[t]),gradFunc:(f,d)=>{let[g,h]=d,x=oo(f.shape,[t]);return[U(O(f,x),te(ge(g,"float32"),xr(h))),U(O(f,x),te(xr(h),ge(g,"float32")))]}}})(r,e)}function TV(r,e,t,n=0,o=He.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"onehotLabels","softmaxCrossEntropy"),a=w(e,"logits","softmaxCrossEntropy"),u=null;if(t!=null&&(u=w(t,"weights","softmaxCrossEntropy")),Me(s.shape,a.shape,"Error in softmaxCrossEntropy: "),n>0){let i=ee(n),l=ee(1),p=ee(s.shape[1]);s=Y(U(s,te(l,i)),ye(i,p))}let c=CV(s,a);return Ct(c,u,o)}var YC=I({softmaxCrossEntropy_:TV});function NV(r,e,t,n){let o=w(r,"indices","sparseFillEmptyRows","int32"),s=w(e,"values","sparseFillEmptyRows"),a=w(t,"denseShape","sparseFillEmptyRows","int32"),u=w(n,"defaultValue","sparseFillEmptyRows",s.dtype);if(o.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${o.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(u.rank!==0)throw new Error(`Default value should be a scalar but received shape ${u.shape}`);let c={indices:o,values:s,denseShape:a,defaultValue:u},i=C.runKernel(Za,c);return{outputIndices:i[0],outputValues:i[1],emptyRowIndicator:i[2],reverseIndexMap:i[3]}}var QC=I({sparseFillEmptyRows_:NV});function _V(r,e,t){let n=w(r,"inputIndices","sparseReshape","int32"),o=w(e,"inputShape","sparseReshape","int32"),s=w(t,"newShape","sparseReshape","int32");if(n.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${n.shape}`);if(o.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${o.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:n,inputShape:o,newShape:s},u=C.runKernel(gs,a);return{outputIndices:u[0],outputShape:u[1]}}var JC=I({sparseReshape_:_V});function kV(r,e,t){let n=w(r,"data","sparseSegmentMean"),o=w(e,"indices","sparseSegmentMean","int32"),s=w(t,"segmentIds","sparseSegmentMean","int32");if(n.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${o.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:n,indices:o,segmentIds:s};return C.runKernel(ei,a)}var ZC=I({sparseSegmentMean_:kV});function EV(r,e,t){let n=w(r,"data","sparseSegmentSum"),o=w(e,"indices","sparseSegmentSum","int32"),s=w(t,"segmentIds","sparseSegmentSum","int32");if(n.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${o.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:n,indices:o,segmentIds:s};return C.runKernel(ti,a)}var eT=I({sparseSegmentSum_:EV});function $V(r,e,t,n,o,s,a,u){let c=w(r,"data","stringNGrams","string");if(c.dtype!=="string")throw new Error("Data must be of datatype string");if(c.shape.length!==1)throw new Error(`Data must be a vector, saw: ${c.shape}`);let i=w(e,"dataSplits","stringNGrams");if(i.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let l={separator:t,nGramWidths:n,leftPad:o,rightPad:s,padWidth:a,preserveShortSequences:u},p={data:c,dataSplits:i},m=C.runKernel(ni,p,l);return{nGrams:m[0],nGramsSplits:m[1]}}var tT=I({stringNGrams_:$V});function AV(r,e,t=!0){let n=w(r,"input","stringSplit","string"),o=w(e,"delimiter","stringSplit","string");if(n.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${n.shape}`);if(o.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${o.shape}`);let s={skipEmpty:t},a={input:n,delimiter:o},u=C.runKernel(oi,a,s);return{indices:u[0],values:u[1],shape:u[2]}}var rT=I({stringSplit_:AV});function RV(r,e){let t=w(r,"input","stringToHashBucketFast","string"),n={numBuckets:e};if(e<=0)throw new Error("Number of buckets must be at least 1");let o={input:t};return C.runKernel(si,o,n)}var nT=I({stringToHashBucketFast_:RV});function DV(r,e,t,n=!0){let o=w(r,"input","staticRegexReplace","string"),s={pattern:e,rewrite:t,replaceGlobal:n};return C.runKernel(ri,{x:o},s)}var oT=I({staticRegexReplace_:DV});var sT={fft:Ti,ifft:Ds,rfft:Ni,irfft:vl},aT={hammingWindow:wC,hannWindow:km,frame:Em,stft:vC},iT={flipLeftRight:SC,grayscaleToRGB:CC,resizeNearestNeighbor:PC,resizeBilinear:OC,rgbToGrayscale:TC,rotateWithOffset:NC,cropAndResize:IC,nonMaxSuppression:_C,nonMaxSuppressionAsync:$C,nonMaxSuppressionWithScore:AC,nonMaxSuppressionWithScoreAsync:RC,nonMaxSuppressionPadded:DC,nonMaxSuppressionPaddedAsync:FC,threshold:MC,transform:BC},uT={bandPart:LC,gramSchmidt:UC,qr:WC},cT={absoluteDifference:GC,computeWeightedLoss:Ct,cosineDistance:zC,hingeLoss:HC,huberLoss:qC,logLoss:KC,meanSquaredError:jC,sigmoidCrossEntropy:XC,softmaxCrossEntropy:YC},lT={sparseFillEmptyRows:QC,sparseReshape:JC,sparseSegmentMean:ZC,sparseSegmentSum:eT},pT={stringNGrams:tT,stringSplit:rT,stringToHashBucketFast:nT,staticRegexReplace:oT};var Xw={};Se(Xw,{Serializable:()=>Nl,SerializationMap:()=>Dm,getRegisteredName:()=>OV,registerClass:()=>jw});var FV=new Map,Kw=new Map,Nl=class{getClassName(){return this.constructor.className}static fromConfig(e,t){return new e(t)}},Dm=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(e){r.getMap().classNameMap[e.className]=[e,e.fromConfig]}};function jw(r,e,t){_(r.className!=null,()=>"Class being registered does not have the static className property defined."),_(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),_(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof e>"u"&&(e="Custom"),typeof t>"u"&&(t=r.className);let n=t,o=e+">"+n;return Dm.register(r),FV.set(o,r),Kw.set(r,o),r}function OV(r){return Kw.has(r)?Kw.get(r):r.className}var Dt=class extends Nl{minimize(e,t=!1,n){let{value:o,grads:s}=this.computeGradients(e,n);if(n!=null){let a=n.map(u=>({name:u.name,tensor:s[u.name]}));this.applyGradients(a)}else this.applyGradients(s);return je(s),t?o:(o.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(e,t){return ym(e,t)}dispose(){this.iterations_!=null&&je(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:ee(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(e){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(e){return this.iterations_=(await e[0].tensor.data())[0],e.slice(1)}};Object.defineProperty(Dt,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var Fs=class extends Dt{static get className(){return"Adadelta"}constructor(e,t,n=null){super(),this.learningRate=e,this.rho=t,this.epsilon=n,this.accumulatedGrads=[],this.accumulatedUpdates=[],n==null&&(this.epsilon=C.backend.epsilon())}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=C.registeredVariables[n],a=!1;this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accum_grad`,variable:ie(()=>at(s).variable(a))}),this.accumulatedUpdates[o]==null&&(this.accumulatedUpdates[o]={originalName:`${n}/accum_var`,variable:ie(()=>at(s).variable(a))});let u=Array.isArray(e)?e[o].tensor:e[n];if(u==null)return;let c=this.accumulatedGrads[o].variable,i=this.accumulatedUpdates[o].variable;ie(()=>{let l=Y(U(c,this.rho),U(mt(u),1-this.rho)),p=U(ye(Vt(Y(i,this.epsilon)),Vt(Y(c,this.epsilon))),u),m=Y(U(i,this.rho),U(mt(p),1-this.rho));c.assign(l),i.assign(m);let f=Y(U(p,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(je(this.accumulatedGrads.map(e=>e.variable)),je(this.accumulatedUpdates.map(e=>e.variable)))}async getWeights(){let e=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=e.length/2,n=!1;this.accumulatedGrads=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedUpdates=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.rho,t.epsilon)}};var Os=class extends Dt{static get className(){return"Adagrad"}constructor(e,t=.1){super(),this.learningRate=e,this.initialAccumulatorValue=t,this.accumulatedGrads=[]}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=C.registeredVariables[n];this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accumulator`,variable:ie(()=>Ur(s.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(e)?e[o].tensor:e[n];if(a==null)return;let u=this.accumulatedGrads[o].variable;ie(()=>{let c=Y(u,mt(a));u.assign(c);let i=Y(U(ye(a,Vt(Y(c,C.backend.epsilon()))),-this.learningRate),s);s.assign(i)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&je(this.accumulatedGrads.map(e=>e.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulatedGrads=e.map(n=>({originalName:n.name,variable:n.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(e,t){return new e(t.learningRate,t.initialAccumulatorValue)}};var Ps=class extends Dt{static get className(){return"Adam"}constructor(e,t,n,o=null){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=o,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],ie(()=>{this.accBeta1=ee(t).variable(),this.accBeta2=ee(n).variable()}),o==null&&(this.epsilon=C.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(n=>n.name):Object.keys(e);ie(()=>{let n=te(1,this.accBeta1),o=te(1,this.accBeta2);t.forEach((s,a)=>{let u=C.registeredVariables[s],c=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:ie(()=>at(u).variable(c))}),this.accumulatedSecondMoment[a]==null&&(this.accumulatedSecondMoment[a]={originalName:`${s}/v`,variable:ie(()=>at(u).variable(c))});let i=Array.isArray(e)?e[a].tensor:e[s];if(i==null)return;let l=this.accumulatedFirstMoment[a].variable,p=this.accumulatedSecondMoment[a].variable,m=Y(U(l,this.beta1),U(i,1-this.beta1)),f=Y(U(p,this.beta2),U(mt(i),1-this.beta2)),d=ye(m,n),g=ye(f,o);l.assign(m),p.assign(f);let h=Y(U(ye(d,Y(Vt(g),this.epsilon)),-this.learningRate),u);u.assign(h)}),this.accBeta1.assign(U(this.accBeta1,this.beta1)),this.accBeta2.assign(U(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&je(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedSecondMoment!=null&&je(this.accumulatedSecondMoment.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e),ie(()=>{this.accBeta1.assign(pn(this.beta1,this.iterations_+1)),this.accBeta2.assign(pn(this.beta2,this.iterations_+1))});let t=e.length/2,n=!1;this.accumulatedFirstMoment=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedSecondMoment=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon)}};var Ms=class extends Dt{static get className(){return"Adamax"}constructor(e,t,n,o=null,s=0){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=o,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],ie(()=>{this.iteration=ee(0).variable(),this.accBeta1=ee(t).variable()}),o==null&&(this.epsilon=C.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(n=>n.name):Object.keys(e);ie(()=>{let n=te(1,this.accBeta1),o=ye(-this.learningRate,Y(U(this.iteration,this.decay),1));t.forEach((s,a)=>{let u=C.registeredVariables[s],c=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:at(u).variable(c)}),this.accumulatedWeightedInfNorm[a]==null&&(this.accumulatedWeightedInfNorm[a]={originalName:`${s}/v`,variable:at(u).variable(c)});let i=Array.isArray(e)?e[a].tensor:e[s];if(i==null)return;let l=this.accumulatedFirstMoment[a].variable,p=this.accumulatedWeightedInfNorm[a].variable,m=Y(U(l,this.beta1),U(i,1-this.beta1)),f=U(p,this.beta2),d=pt(i),g=dl(f,d);l.assign(m),p.assign(g);let h=Y(U(ye(o,n),ye(m,Y(g,this.epsilon))),u);u.assign(h)}),this.iteration.assign(Y(this.iteration,1)),this.accBeta1.assign(U(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&je(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedWeightedInfNorm!=null&&je(this.accumulatedWeightedInfNorm.map(e=>e.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(e){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon,t.decay)}};var hn=class extends Dt{static get className(){return"SGD"}constructor(e){super(),this.learningRate=e,this.setLearningRate(e)}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=Array.isArray(e)?e[o].tensor:e[n];if(s==null)return;let a=C.registeredVariables[n];ie(()=>{let u=Y(U(this.c,s),a);a.assign(u)})}),this.incrementIterations()}setLearningRate(e){this.learningRate=e,this.c!=null&&this.c.dispose(),this.c=Ut(ee(-e))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(e){if(e=await this.extractIterations(e),e.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(e,t){return new e(t.learningRate)}};var Bs=class extends hn{static get className(){return"Momentum"}constructor(e,t,n=!1){super(e),this.learningRate=e,this.momentum=t,this.useNesterov=n,this.accumulations=[],this.m=ee(this.momentum)}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=C.registeredVariables[n];this.accumulations[o]==null&&(this.accumulations[o]={originalName:`${n}/momentum`,variable:ie(()=>at(s).variable(!1))});let a=this.accumulations[o].variable,u=Array.isArray(e)?e[o].tensor:e[n];u!=null&&ie(()=>{let c,i=Y(U(this.m,a),u);this.useNesterov?c=Y(U(this.c,Y(u,U(i,this.m))),s):c=Y(U(this.c,i),s),a.assign(i),s.assign(c)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&je(this.accumulations.map(e=>e.variable))}setMomentum(e){this.momentum=e}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulations=e.map(n=>({originalName:n.name,variable:n.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(e,t){return new e(t.learningRate,t.momentum,t.useNesterov)}};var Ls=class extends Dt{static get className(){return"RMSProp"}constructor(e,t=.9,n=0,o=null,s=!1){if(super(),this.learningRate=e,this.decay=t,this.momentum=n,this.epsilon=o,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,o==null&&(this.epsilon=C.backend.epsilon()),e==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=C.registeredVariables[n],a=!1;this.accumulatedMeanSquares[o]==null&&(this.accumulatedMeanSquares[o]={originalName:`${n}/rms`,variable:ie(()=>at(s).variable(a))}),this.accumulatedMoments[o]==null&&(this.accumulatedMoments[o]={originalName:`${n}/momentum`,variable:ie(()=>at(s).variable(a))}),this.accumulatedMeanGrads[o]==null&&this.centered&&(this.accumulatedMeanGrads[o]={originalName:`${n}/mg`,variable:ie(()=>at(s).variable(a))});let u=Array.isArray(e)?e[o].tensor:e[n];if(u==null)return;let c=this.accumulatedMeanSquares[o].variable,i=this.accumulatedMoments[o].variable;ie(()=>{let l=Y(U(c,this.decay),U(mt(u),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[o].variable,m=Y(U(p,this.decay),U(u,1-this.decay)),f=ye(U(u,this.learningRate),Vt(te(l,Y(mt(m),this.epsilon)))),d=Y(U(i,this.momentum),f);c.assign(l),p.assign(m),i.assign(d);let g=te(s,d);s.assign(g)}else{let p=Y(U(c,this.decay),U(mt(u),1-this.decay)),m=Y(U(i,this.momentum),ye(U(u,this.learningRate),Vt(Y(p,this.epsilon))));c.assign(p),i.assign(m);let f=te(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&je(this.accumulatedMeanSquares.map(e=>e.variable)),this.accumulatedMeanGrads!=null&&this.centered&&je(this.accumulatedMeanGrads.map(e=>e.variable)),this.accumulatedMoments!=null&&je(this.accumulatedMoments.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&e.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=this.centered?e.length/3:e.length/2,n=!1;this.accumulatedMeanSquares=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedMoments=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.centered&&(this.accumulatedMeanGrads=e.slice(t*2,t*3).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(e,t){return new e(t.learningRate,t.decay,t.momentum,t.epsilon,t.centered)}};var PV=[Fs,Os,Ps,Ms,Bs,Ls,hn];function mT(){for(let r of PV)jw(r)}var Ou={};Se(Ou,{CompositeArrayBuffer:()=>St,browserFiles:()=>dT,browserHTTPRequest:()=>yT,concatenateArrayBuffers:()=>lS,copyModel:()=>CS,decodeWeights:()=>lm,decodeWeightsStream:()=>pm,encodeWeights:()=>aS,fromMemory:()=>bT,fromMemorySync:()=>t0,getLoadHandlers:()=>dS,getModelArtifactsForJSON:()=>Su,getModelArtifactsForJSONSync:()=>ky,getModelArtifactsInfoForJSON:()=>sn,getSaveHandlers:()=>fS,getWeightSpecs:()=>Kc,http:()=>Om,isHTTPScheme:()=>Fm,listModels:()=>IS,loadWeights:()=>gT,moveModel:()=>TS,registerLoadRouter:()=>mS,registerSaveRouter:()=>pS,removeModel:()=>SS,weightsLoaderFactory:()=>Zw,withSaveHandler:()=>wT,withSaveHandlerSync:()=>vT});var MV="model",BV=".json",LV=".weights.bin";function fT(r){return new Promise(e=>setTimeout(e)).then(r)}var Fu=class r{constructor(e){if(!$().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");e.startsWith(r.URL_SCHEME)&&(e=e.slice(r.URL_SCHEME.length)),(e==null||e.length===0)&&(e=MV),this.modelJsonFileName=e+BV,this.weightDataFileName=e+LV}async save(e){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let t=St.join(e.weightData),n=window.URL.createObjectURL(new Blob([t],{type:"application/octet-stream"}));if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:e.weightSpecs}],s=mm(e,o),a=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),u=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(u.download=this.modelJsonFileName,u.href=a,await fT(()=>u.dispatchEvent(new MouseEvent("click"))),e.weightData!=null){let c=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;c.download=this.weightDataFileName,c.href=n,await fT(()=>c.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:sn(e)}}}};Fu.URL_SCHEME="downloads://";var Yw=class{constructor(e){if(e==null||e.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${e}`);this.jsonFile=e[0],this.weightsFiles=e.slice(1)}async load(){return new Promise((e,t)=>{let n=new FileReader;n.onload=o=>{let s=JSON.parse(o.target.result),a=s.modelTopology;if(a==null){t(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){t(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){e({modelTopology:a});return}let c=Su(s,i=>this.loadWeights(i));e(c)},n.onerror=o=>t(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),n.readAsText(this.jsonFile)})}loadWeights(e){let t=[],n=[];for(let a of e)t.push(...a.weights),n.push(...a.paths);let o=this.checkManifestAndWeightFiles(e),s=n.map(a=>this.loadWeightsFile(a,o[a]));return Promise.all(s).then(a=>[t,a])}loadWeightsFile(e,t){return new Promise((n,o)=>{let s=new FileReader;s.onload=a=>{let u=a.target.result;n(u)},s.onerror=a=>o(`Failed to weights data from file of path '${e}'.`),s.readAsArrayBuffer(t)})}checkManifestAndWeightFiles(e){let t=[],n=this.weightsFiles.map(s=>_y(s.name)),o={};for(let s of e)s.paths.forEach(a=>{let u=_y(a);if(t.indexOf(u)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${u}'`);if(t.push(u),n.indexOf(u)===-1)throw new Error(`Weight file with basename '${u}' is not provided.`);o[a]=this.weightsFiles[n.indexOf(u)]});if(t.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${t.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return o}},UV=r=>$().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Fu.URL_SCHEME)?VV(r.slice(Fu.URL_SCHEME.length)):null;lt.registerSaveRouter(UV);function VV(r="model"){return new Fu(r)}function dT(r){return new Yw(r)}function Qw(r,e,t,n){a(r),t=t??0,n=n??1,u(t,n);let o=0,s=c=>(c.then(i=>{let l=t+ ++o/r.length*(n-t);return e(l),i}),c);function a(c){_(c!=null&&Array.isArray(c)&&c.length>0,()=>"promises must be a none empty array")}function u(c,i){_(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${c}`),_(i>=0&&i<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${i}`),_(i>=c,()=>`startFraction must be no more than endFraction, but got startFraction ${c} and endFraction ${i}`)}return Promise.all(r.map(s))}async function Jw(r,e){e==null&&(e={});let t=e.fetchFunc==null?$().platform.fetch:e.fetchFunc,n=r.map(p=>t(p,e.requestInit,{isBinary:!0})),u=(e.onProgress==null?await Promise.all(n):await Qw(n,e.onProgress,0,.5)).map(p=>p.arrayBuffer());return e.onProgress==null?await Promise.all(u):await Qw(u,e.onProgress,.5,1)}function hT(r,e){var t;let n=e.fetchFunc==null?$().platform.fetch:e.fetchFunc,o=0,s;return(t=e.onProgress)===null||t===void 0||t.call(e,0),new ReadableStream({pull:async a=>{for(var u;o<r.length;){s||(s=(await n(r[o],e.requestInit,{isBinary:!0})).body.getReader());let{done:c,value:i}=await s.read();if(c){o++,s=void 0,(u=e.onProgress)===null||u===void 0||u.call(e,o/r.length);continue}a.enqueue(i);return}a.close()}})}async function gT(r,e="",t,n){return Zw(a=>Jw(a,{requestInit:n}))(r,e,t)}function Zw(r){return async(e,t="",n)=>{let o=e.map(()=>!1),s={},a=n!=null?n.map(()=>!1):[],u=[];if(e.forEach((f,d)=>{let g=0;f.weights.forEach(h=>{let x="quantization"in h?h.quantization.dtype:h.dtype,v=Jn[x]*de(h.shape),S=()=>{o[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:h,groupOffset:g,sizeBytes:v})};n!=null?n.forEach((N,k)=>{N===h.name&&(S(),a[k]=!0)}):S(),u.push(h.name),g+=v})}),!a.every(f=>f)){let f=n.filter((d,g)=>!a[g]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${u.join(", ")}.`)}let c=o.reduce((f,d,g)=>(d&&f.push(g),f),[]),i=[];c.forEach(f=>{e[f].paths.forEach(d=>{let g=t+(t.endsWith("/")?"":"/")+d;i.push(g)})});let l=await r(i),p={},m=0;return c.forEach(f=>{let d=e[f].paths.length,g=new St(l.slice(m,m+d));s[f].forEach(x=>{let v=g.slice(x.groupOffset,x.groupOffset+x.sizeBytes),S=lm(v,[x.manifestEntry]);for(let N in S)p[N]=S[N]}),m+=d}),p}}var WV="application/octet-stream",GV="application/json",_l=class{constructor(e,t){if(this.DEFAULT_METHOD="POST",t==null&&(t={}),this.weightPathPrefix=t.weightPathPrefix,this.weightUrlConverter=t.weightUrlConverter,t.fetchFunc!=null?(_(typeof t.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=t.fetchFunc):this.fetch=$().platform.fetch,_(e!=null&&e.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(e)&&_(e.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${e.length}).`),this.path=e,t.requestInit!=null&&t.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=t.requestInit||{},this.loadOptions=t}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let t=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);t.body=new FormData;let n=[{paths:["./model.weights.bin"],weights:e.weightSpecs}],o=mm(e,n);if(t.body.append("model.json",new Blob([JSON.stringify(o)],{type:GV}),"model.json"),e.weightData!=null){let a=St.join(e.weightData);t.body.append("model.weights.bin",new Blob([a],{type:WV}),"model.weights.bin")}let s=await this.fetch(this.path,t);if(s.ok)return{modelArtifactsInfo:sn(e),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let e=await this.fetch(this.path,this.requestInit);if(!e.ok)throw new Error(`Request to ${this.path} failed with status code ${e.status}. Please verify this URL points to the model JSON of the model to load.`);let t;try{t=await e.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let n=t.modelTopology,o=t.weightsManifest;if(n==null&&o==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return t}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let e=await this.loadModelJSON();return Su(e,t=>this.loadWeights(t))}async loadStream(){let e=await this.loadModelJSON(),t=await this.getWeightUrls(e.weightsManifest),n=Kc(e.weightsManifest),o=()=>hT(t,this.loadOptions);return Object.assign(Object.assign({},e),{weightSpecs:n,getWeightStream:o})}async getWeightUrls(e){let t=Array.isArray(this.path)?this.path[1]:this.path,[n,o]=zV(t),s=this.weightPathPrefix||n,a=[],u=[];for(let c of e)for(let i of c.paths)this.weightUrlConverter!=null?u.push(this.weightUrlConverter(i)):a.push(s+i+o);return this.weightUrlConverter&&a.push(...await Promise.all(u)),a}async loadWeights(e){let t=await this.getWeightUrls(e),n=Kc(e),o=await Jw(t,this.loadOptions);return[n,o]}};_l.URL_SCHEME_REGEX=/^https?:\/\//;function zV(r){let e=r.lastIndexOf("/"),t=r.lastIndexOf("?"),n=r.substring(0,e),o=t>e?r.substring(t):"";return[n+"/",o]}function Fm(r){return r.match(_l.URL_SCHEME_REGEX)!=null}var xT=(r,e)=>{if(typeof fetch>"u"&&(e==null||e.fetchFunc==null))return null;{let t=!0;if(Array.isArray(r)?t=r.every(n=>Fm(n)):t=Fm(r),t)return Om(r,e)}return null};lt.registerSaveRouter(xT);lt.registerLoadRouter(xT);function Om(r,e){return new _l(r,e)}function yT(r,e){return Om(r,e)}var kl=class{constructor(e){this.modelArtifacts=e}load(){return this.modelArtifacts}},Pm=class{constructor(e){this.saveHandler=e}save(e){return this.saveHandler(e)}},e0=class{constructor(e){e.load&&(this.load=()=>Promise.resolve(e.load())),e.save&&(this.save=t=>Promise.resolve(e.save(t)))}};function bT(r,e,t,n){let o=arguments;return new e0(t0(...o))}function t0(r,e,t,n){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new kl(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new kl({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new kl({modelTopology:r,weightSpecs:e,weightData:t,trainingConfig:n}))}function wT(r){return new Pm(r)}function vT(r){return new Pm(r)}var r0={};Se(r0,{confusionMatrix:()=>IT});function HV(r,e,t){let n=w(r,"labels","confusionMatrix"),o=w(e,"predictions","confusionMatrix");_(t==null||t>0&&Number.isInteger(t),()=>`If provided, numClasses must be a positive integer, but got ${t}`),_(n.rank===1,()=>`Expected the rank of labels to be 1, but got ${n.rank}`),_(o.rank===1,()=>`Expected the rank of predictions to be 1, but got ${o.rank}`),_(n.shape[0]===o.shape[0],()=>`Mismatch in the number of examples: ${n.shape[0]} vs. ${o.shape[0]}. Labels and predictions should have the same number of elements.`),_(t>0&&Number.isInteger(t),()=>`numClasses is required to be a positive integer, but got ${t}`);let s=Au(ge(n,"int32"),t),a=Au(ge(o,"int32"),t),u=ki(s),c=Ie(u,a);return ge(c,"int32")}var IT=I({confusionMatrix_:HV});var n0={};Se(n0,{draw:()=>ZV,fromPixels:()=>eW,fromPixelsAsync:()=>YV,toPixels:()=>JV});var Di,ST=!1;function CT(r,e=3){if(e>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let t=!1,n=!1,o=!1,s=!1,a=!1,u=!1;if(r.data instanceof Uint8Array)t=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)n=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)o=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)a=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)u=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(pi(hu,C.backendName)!=null){let d={pixels:r},g={numChannels:e};return C.runKernel(hu,d,g)}let[i,l]=o?[r.videoWidth,r.videoHeight]:[r.width,r.height],p;if(a)p=r.getContext("2d").getImageData(0,0,i,l).data;else if(n||t)p=r.data;else if(s||o||u){if(Di==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")Di=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else Di=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});Di.canvas.width=i,Di.canvas.height=l,Di.drawImage(r,0,0,i,l),p=Di.getImageData(0,0,i,l).data}let m;if(e===4)m=new Int32Array(p);else{let d=i*l;m=new Int32Array(d*e);for(let g=0;g<d;g++)for(let h=0;h<e;++h)m[g*e+h]=p[g*4+h]}return Cl(m,[l,i,e],"int32")}function qV(r){return r!=null&&r.data instanceof Uint8Array}function KV(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function jV(r){return r!=null&&r.width!==0&&r.height!==0}function XV(r){return KV()&&!(r instanceof ImageBitmap)&&jV(r)&&!qV(r)}async function YV(r,e=3){let t=null;if($().getBool("WRAP_TO_IMAGEBITMAP")&&XV(r)){let n;try{n=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{n=null}n!=null&&n.width===r.width&&n.height===r.height?t=n:t=r}else t=r;return CT(t,e)}function TT(r){if(r.rank!==2&&r.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${r.rank}.`);let e=r.rank===2?1:r.shape[2];if(e>4||e===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${e}`);if(r.dtype!=="float32"&&r.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${r.dtype}. Please use float32 or int32 tensors.`)}function QV(r){let e=r?.alpha||1;if(e>1||e<0)throw new Error(`Alpha value ${e} is suppoed to be in range [0 - 1].`)}async function JV(r,e){let t=w(r,"img","toPixels");if(!(r instanceof Re)){let i=t;t=ge(i,"int32"),i.dispose()}TT(t);let[n,o]=t.shape.slice(0,2),s=t.rank===2?1:t.shape[2],a=await t.data(),u=t.dtype==="float32"?255:1,c=new Uint8ClampedArray(o*n*4);for(let i=0;i<n*o;++i){let l=[0,0,0,255];for(let m=0;m<s;m++){let f=a[i*s+m];if(t.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(t.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(l[0]=f*u,l[1]=f*u,l[2]=f*u):l[m]=f*u}let p=i*4;c[p+0]=Math.round(l[0]),c[p+1]=Math.round(l[1]),c[p+2]=Math.round(l[2]),c[p+3]=Math.round(l[3])}if(e!=null){ST||pi(Jp,C.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),ST=!0),e.width=o,e.height=n;let i=e.getContext("2d"),l=new ImageData(c,o,n);i.putImageData(l,0,0)}return t!==r&&t.dispose(),c}function ZV(r,e,t){let n=w(r,"img","draw");if(!(r instanceof Re)){let a=n;n=ge(a,"int32"),a.dispose()}TT(n),QV(t?.imageOptions);let o={image:n},s={canvas:e,options:t};C.runKernel(Jp,o,s)}var eW=I({fromPixels_:CT});var El={};Se(El,{prepareAndValidate:()=>NT});function NT(r,e){let t=r.shape.length,n=e.shape.length;if(t<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${t}.`);if(n<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${n}.`);if(e.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${e.dtype}.`);if(e.shape[n-1]>t)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${e.shape[n-1]} vs. ${t}`);if(de(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let o=e.shape,s=o[o.length-1],a=1;for(let p=0;p<o.length-1;++p)a*=o[p];let u=r.shape,c=o.slice();c.pop();let i=1;for(let p=s;p<t;++p)i*=u[p],c.push(u[p]);let l=[...Jr(r.shape).map(p=>p/i),1].slice(0,s);return[c,a,i,l]}var rt={};Se(rt,{assertParamsValid:()=>rW,computeFlatOffset:()=>iW,computeOutShape:()=>oW,getNormalizedAxes:()=>sW,isSliceContinous:()=>aW,maskToAxes:()=>nW,parseSliceParams:()=>uW,sliceInfo:()=>cW,startForAxis:()=>FT,startIndicesWithElidedDims:()=>AT,stopForAxis:()=>OT,stopIndicesWithElidedDims:()=>RT,stridesForAxis:()=>DT,stridesWithElidedDims:()=>kT});var o0=-2,tW=-1;function rW(r,e,t){let n=r.shape.length;_(n===e.length,()=>`Error in slice${n}D: Length of begin ${e} must match the rank of the array (${n}).`),_(n===t.length,()=>`Error in slice${n}D: Length of size ${t} must match the rank of the array (${n}).`);for(let o=0;o<n;++o)_(e[o]+t[o]<=r.shape[o],()=>`Error in slice${n}D: begin[${o}] + size[${o}] (${e[o]+t[o]}) would overflow input.shape[${o}] (${r.shape[o]})`)}function nW(r){let e=[],t=0;for(;r>0;)r&1&&e.push(t),r/=2,t++;return e}function oW(r,e,t){let n=[];for(let o=0;o<r.length;o++)n[o]=Math.ceil((e[o]-r[o])/t[o]);return n}function kT(r,e,t,n){let o=[...r];for(let s=o.length;s<n.length;s++)o.push(1);for(let s=0;s<t;s++)s===0?o[e]=1:(o.splice(e,0,1),o.pop());return o}function ET(r,e,t){return t<=r?t:t-(e-1)}function $T(r,e){let t=[];for(let n=0;n<r;n++)t.push(e+n);return t}function sW(r,e,t,n,o,s,a,u,c){let i=r.length,l=new Array(i),p=new Array(i),m=new Array(i);if(e.length&&t>0){let f=e[0],d=t+1;l=AT(a,f,d,n,r),p=RT(u,f,d,o,r),m=kT(s,f,d,r)}else for(let f=0;f<i;f++)l[f]=FT(a,n,s,r,f,c),p[f]=OT(u,o,s,r,f,c),m[f]=DT(s,f,c);return{begin:l,end:p,strides:m}}function AT(r,e,t,n,o){let s=[...o],a=$T(t,e);for(let u=0;u<s.length;u++)if(a.indexOf(u)>-1)s[u]=0;else{let c=ET(e,t,u),i=n[c];r&1<<c&&(i=0),s[u]=i}return s}function RT(r,e,t,n,o){let s=[...o],a=$T(t,e);for(let u=0;u<s.length;u++)if(a.indexOf(u)>-1)s[u]=Number.MAX_SAFE_INTEGER;else{let c=ET(e,t,u),i=n[c];r&1<<c&&(i=Number.MAX_SAFE_INTEGER),s[u]=i}for(let u=0;u<s.length;u++){let c=o[u];s[u]<0&&(s[u]+=c),s[u]=nu(0,s[u],o[u])}return s}function DT(r,e,t){let n=r[e];return(t&1<<e||n==null)&&(n=1),n}function FT(r,e,t,n,o,s){let a=e[o],u=t[o]||1;(r&1<<o||s&1<<o||a==null)&&(u>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let c=n[o];return a<0&&(a+=c),a=nu(0,a,c-1),a}function OT(r,e,t,n,o,s){let a=e[o],u=t[o]||1;(r&1<<o||s&1<<o||a==null)&&(u>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let c=n[o];return a<0&&(a+=c),u>0?a=nu(0,a,c):a=nu(-1,a,c-1),a}function aW(r,e,t){let n=t.length;for(let o=0;o<t.length;o++)if(t[o]>1){n=o;break}for(let o=n+1;o<t.length;o++)if(e[o]>0||t[o]!==r[o])return!1;return!0}function iW(r,e){let t=r.length>0?r[r.length-1]:1;for(let n=0;n<r.length-1;n++)t+=r[n]*e[n];return t}function uW(r,e,t){let n,o=r.shape.length;typeof e=="number"?n=[e,...new Array(o-1).fill(0)]:e.length<o?n=e.concat(new Array(o-e.length).fill(0)):n=e.slice(),n.forEach(a=>{_(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return t==null?s=new Array(o).fill(-1):typeof t=="number"?s=[t,...new Array(o-1).fill(-1)]:t.length<o?s=t.concat(new Array(o-t.length).fill(-1)):s=t,s=s.map((a,u)=>a>=0?a:(_(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${u}.`),r.shape[u]-n[u])),[n,s]}function cW(r,e,t,n,o,s,a,u,c){let i;if(n==null?(i=new Array(e.length),i.fill(1)):i=n,a!=null&&a&a-1)throw new Error("Multiple ellipses in slice is not allowed.");let l=!1,p={dims:i.length,numAddAxisAfterEllipsis:0,begin:e.slice(),end:t.slice(),strides:i.slice(),beginMask:o,endMask:s,ellipsisMask:a,newAxisMask:u,shrinkAxisMask:c};for(let S=0;S<p.dims;S++)l&&1<<S&u&&p.numAddAxisAfterEllipsis++,1<<S&a&&(l=!0);l||(p.ellipsisMask|=1<<p.dims,p.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};lW(p,m);let f=!0,d=!0,g=!0,h=[],x=[];for(let S=0;S<r.length;++S){if(m.strides[S]===0)throw Error(`strides[${S}] must be non-zero`);let N=!!(m.shrinkAxisMask&1<<S),k=r[S];if(k===-1){h.push(N?1:-1);continue}let A=[m.beginMask&1<<S,m.endMask&1<<S],R=[m.strides[S]>0?0:-1,m.strides[S]>0?k:k-1];if(N&&m.strides[S]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[S]===1;let D=!!(m.beginMask&1<<S&&m.endMask&1<<S);if(m.beginValid&&m.endValid){if(N){let G=m.begin[S]<0?k+m.begin[S]:m.begin[S];if(m.begin[S]=G,m.end[S]=m.begin[S]+1,G<0||G>=k)throw Error(`slice index ${m.begin[S]} of dimension ${S} out of bounds.`)}else m.begin[S]=_T(m.begin[S],0,m.strides[S],k,A,R),m.end[S]=_T(m.end[S],1,m.strides[S],k,A,R);let V=m.strides[S]===1&&m.begin[S]===0&&m.end[S]===k;f=f&&V,d=d&&(S===0&&m.strides[S]===1||V)}else f=f&&m.strides[S]===1&&D,d=d&&(S===0&&m.strides[S]===1||D);let M,B=!1;if(m.beginValid&&m.endValid?(M=m.end[S]-m.begin[S],B=!0):N?(M=1,B=!0):D&&k>=0&&(m.strides[S]<0?M=-k:M=k,B=!0),B){let V;M===0||M<0!=m.strides[S]<0?V=0:V=Math.trunc(M/m.strides[S])+(M%m.strides[S]!==0?1:0),h.push(V)}else h.push(-1)}for(let S=0;S<m.finalShapeGatherIndices.length;++S){let N=m.finalShapeGatherIndices[S];N>=0?x.push(h[N]):N===o0&&x.push(1)}return{finalShapeSparse:x.filter((S,N)=>m.finalShapeGatherIndices[N]!==o0),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function lW(r,e){e.beginMask=0,e.endMask=0,e.shrinkAxisMask=0;let t=0;e.beginValid=r.begin!=null,e.endValid=r.end!=null,e.begin=new Array(e.dims),e.end=new Array(e.dims),e.strides=new Array(e.dims),e.finalShapeGatherIndices=[],e.finalShapeGatherIndicesSparse=[],e.inputShapeGatherIndicesSparse=new Array(e.dims);for(let n=0;n<r.dims;n++)if(1<<n&r.ellipsisMask){let o=Math.min(e.dims-(r.dims-n)+1+r.numAddAxisAfterEllipsis,e.dims);for(;t<o;t++)e.begin[t]=0,e.end[t]=0,e.strides[t]=1,e.beginMask|=1<<t,e.endMask|=1<<t,e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(-1),e.inputShapeGatherIndicesSparse[t]=n}else if(1<<n&r.newAxisMask)e.finalShapeGatherIndices.push(o0),e.finalShapeGatherIndicesSparse.push(-1);else{if(t===e.begin.length)throw Error(`Index out of range using input dim ${t}; input has only ${e.dims} dims, ${e.begin.length}.`);r.begin!=null&&(e.begin[t]=r.begin[n]),r.end!=null&&(e.end[t]=r.end[n]),e.strides[t]=r.strides[n],r.beginMask&1<<n&&(e.beginMask|=1<<t),r.endMask&1<<n&&(e.endMask|=1<<t),r.shrinkAxisMask&1<<n?(e.finalShapeGatherIndices.push(tW),e.finalShapeGatherIndicesSparse.push(-1),e.shrinkAxisMask|=1<<t):(e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(n)),e.inputShapeGatherIndicesSparse[t]=n,t++}}function _T(r,e,t,n,o,s){if(o[e])return t>0?s[e]:s[e+1&1];{let a=r<0?n+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}var PT="4.22.0";var Pu=class{static sgd(e){return new hn(e)}static momentum(e,t,n=!1){return new Bs(e,t,n)}static rmsprop(e,t=.9,n=0,o=null,s=!1){return new Ls(e,t,n,o,s)}static adam(e=.001,t=.9,n=.999,o=null){return new Ps(e,t,n,o)}static adadelta(e=.001,t=.95,n=null){return new Fs(e,t,n)}static adamax(e=.002,t=.9,n=.999,o=null,s=0){return new Ms(e,t,n,o,s)}static adagrad(e,t=.1){return new Os(e,t)}};var pW=Pu;var mW=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function Mm(){return new Promise(r=>mW(()=>r()))}var T={};Se(T,{ERF_A1:()=>EW,ERF_A2:()=>$W,ERF_A3:()=>AW,ERF_A4:()=>RW,ERF_A5:()=>DW,ERF_P:()=>kW,PARALLELIZE_THRESHOLD:()=>Bm,RowPartitionType:()=>gn,SELU_SCALE:()=>_W,SELU_SCALEALPHA:()=>NW,applyActivation:()=>Ai,assertAndGetBroadcastShape:()=>Te,assertAxesAreInnerMostDims:()=>t3,assertParamsConsistent:()=>fW,assignToTypedArray:()=>LW,axesAreInnerMostDims:()=>Tb,calculateShapes:()=>oC,checkEinsumDimSizes:()=>HW,checkPadOnDimRoundingMode:()=>tt,combineLocations:()=>DS,combineRaggedTensorToTensorShapes:()=>hW,complexWithEvenIndex:()=>PW,complexWithOddIndex:()=>MW,computeConv2DInfo:()=>bi,computeConv3DInfo:()=>kS,computeDefaultPad:()=>Xy,computeDilation2DInfo:()=>ZM,computeOptimalWindowSize:()=>bW,computeOutAndReduceShapes:()=>e3,computeOutShape:()=>dW,computePool2DInfo:()=>jy,computePool3DInfo:()=>eB,convertConv2DDataFormat:()=>ES,decodeEinsumEquation:()=>GW,eitherStridesOrDilationsAreOne:()=>$t,expandShapeToKeepDim:()=>oo,exponent:()=>VW,exponents:()=>UW,fromStringArrayToUint8:()=>mG,fromUint8ToStringArray:()=>pG,getAxesPermutation:()=>r3,getBroadcastDims:()=>RS,getComplexWithIndex:()=>BW,getEinsumComputePath:()=>qW,getEinsumPermutation:()=>zW,getFusedBiasGradient:()=>$i,getFusedDyActivation:()=>Ei,getImageCenter:()=>wW,getInnerMostAxes:()=>o3,getPermuted:()=>IW,getRaggedRank:()=>xW,getReductionAxes:()=>xm,getReshaped:()=>vW,getReshapedPermuted:()=>SW,getRowPartitionTypesHelper:()=>gW,getSliceBeginCoords:()=>CW,getSliceSize:()=>TW,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>YW,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>QW,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>JW,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>tG,getSparseReshapeInputOutputMismatchErrorMessage:()=>nG,getSparseReshapeInputOutputMultipleErrorMessage:()=>rG,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>ZW,getSparseReshapeNegativeOutputDimErrorMessage:()=>eG,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>iG,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>oG,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>sG,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>aG,getUndoAxesPermutation:()=>n3,isIdentityPermutation:()=>KW,log:()=>$P,mergeRealAndImagArrays:()=>FW,prepareAndValidate:()=>NT,prepareSplitSize:()=>XW,segment_util:()=>a0,shouldFuse:()=>Ri,slice_util:()=>rt,splitRealAndImagArrays:()=>OW,stridesOrDilationsArePositive:()=>cn,tupleValuesAreOne:()=>yi,upcastType:()=>vt,validateDefaultValueShape:()=>yW,validateInput:()=>Ru,validateUpdateShape:()=>Bw,warn:()=>nn});function fW(r,e){let t=r[0].length;r.forEach((o,s)=>{_(o.length===t,()=>`Error in concat${t}D: rank of tensors[${s}] must be the same as the rank of the rest (${t})`)}),_(e>=0&&e<t,()=>`Error in concat${t}D: axis must be between 0 and ${t-1}.`);let n=r[0];r.forEach((o,s)=>{for(let a=0;a<t;a++)_(a===e||o[a]===n[a],()=>`Error in concat${t}D: Shape of tensors[${s}] (${o}) does not match the shape of the rest (${n}) along the non-concatenated axis ${s}.`)})}function dW(r,e){let t=r[0].slice();for(let n=1;n<r.length;n++)t[e]+=r[n][e];return t}var gn;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(gn||(gn={}));function hW(r,e,t){let n=new Array;if(t==null&&e==null)return n;if(e==null)for(;n.length<r+t.length;)n.push(-1);else n=e.slice();if(t==null)return n;if(r+t.length!==n.length)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.rank = ${r+t.length}, but shape.rank = ${n.length}`);for(let o=1;o<t.length;++o){let s=t[o],a=n[n.length-t.length+o],u=n[a];if(s>=0)if(u>=0){if(u!==s)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.shape[${o+r}] = ${s} but shape[${o+r}] = ${u}`)}else n[a]=s}return n}function gW(r){let e={FIRST_DIM_SIZE:gn.FIRST_DIM_SIZE,VALUE_ROWIDS:gn.VALUE_ROWIDS,ROW_LENGTHS:gn.ROW_LENGTHS,ROW_SPLITS:gn.ROW_SPLITS,ROW_LIMITS:gn.ROW_LIMITS,ROW_STARTS:gn.ROW_STARTS},t=[];for(let n of r)if(n in e)t.push(e[n]);else break;return t}function xW(r){return r.length===0?0:r[0]===gn.FIRST_DIM_SIZE?r.length-1:r.length}function yW(r,e){if(r==null||e==null)return;let t=r.length,n=e.length;if(t>=n)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${e}, are incompatible: defaultValue.rank = ${t} must be less than ragged tensor input flatValues.rank = ${n})`);for(let o=0;o<Math.min(t,n-1);++o){let s=r[o],a=e[o+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${e} are incompatible: defaultValue.shape[${o-r.length}] = ${s} but ragged tensor input.flatValues.shape[${o-r.length}] = ${a}`)}}var Bm=30;function bW(r){return r<=Bm?r:su(r,Math.floor(Math.sqrt(r)))}function wW(r,e,t){let n=t*(typeof r=="number"?r:r[0]),o=e*(typeof r=="number"?r:r[1]);return[n,o]}function vW(r,e,t,n=!0){let o=[];if(n)o=o.concat(e.slice(0)),o.push(r[0]/t),o=o.concat(r.slice(1));else{o=o.concat(r[0]);let s=e.length;for(let a=0;a<s;++a)o=o.concat([r[a+1]/e[a],e[a]]);o=o.concat(r.slice(s+1))}return o}function IW(r,e,t=!0){let n=[];if(t){n.push(e);for(let o=e+1;o<r;++o)o<=2*e?(n.push(o),n.push(o-(e+1))):n.push(o)}else{let o=[],s=[];for(let a=1;a<r;++a)a>=e*2+1||a%2===1?s.push(a):o.push(a);n.push(...o),n.push(0),n.push(...s)}return n}function SW(r,e,t,n=!0){let o=[];n?o.push(r[0]/t):o.push(r[0]*t);for(let s=1;s<r.length;++s)s<=e.length?n?o.push(e[s-1]*r[s]):o.push(r[s]/e[s-1]):o.push(r[s]);return o}function CW(r,e){let t=[0];for(let n=0;n<e;++n)t.push(r[n][0]);return t}function TW(r,e,t){let n=r.slice(0,1);for(let o=0;o<t;++o)n.push(r[o+1]-e[o][0]-e[o][1]);return n}var NW=1.7580993408473768,_W=1.0507009873554805;var kW=.3275911,EW=.254829592,$W=-.284496736,AW=1.421413741,RW=-1.453152027,DW=1.061405429;function FW(r,e){if(r.length!==e.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${e.length}.`);let t=new Float32Array(r.length*2);for(let n=0;n<t.length;n+=2)t[n]=r[n/2],t[n+1]=e[n/2];return t}function OW(r){let e=new Float32Array(r.length/2),t=new Float32Array(r.length/2);for(let n=0;n<r.length;n+=2)e[n/2]=r[n],t[n/2]=r[n+1];return{real:e,imag:t}}function PW(r){let e=Math.ceil(r.length/4),t=new Float32Array(e),n=new Float32Array(e);for(let o=0;o<r.length;o+=4)t[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:t,imag:n}}function MW(r){let e=Math.floor(r.length/4),t=new Float32Array(e),n=new Float32Array(e);for(let o=2;o<r.length;o+=4)t[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:t,imag:n}}function BW(r,e){let t=r[e*2],n=r[e*2+1];return{real:t,imag:n}}function LW(r,e,t,n){r[n*2]=e,r[n*2+1]=t}function UW(r,e){let t=new Float32Array(r/2),n=new Float32Array(r/2);for(let o=0;o<Math.ceil(r/2);o++){let s=(e?2:-2)*Math.PI*(o/r);t[o]=Math.cos(s),n[o]=Math.sin(s)}return{real:t,imag:n}}function VW(r,e,t){let n=(t?2:-2)*Math.PI*(r/e),o=Math.cos(n),s=Math.sin(n);return{real:o,imag:s}}var s0="->",WW=/->/g,MT=",",BT="...";function GW(r,e){r=r.replace(/\s/g,"");let t=(r.length-r.replace(WW,"").length)/s0.length;if(t<1)throw new Error("Equations without an arrow are not supported.");if(t>1)throw new Error(`Equation must contain exactly one arrow ("${s0}").`);let[n,o]=r.split(s0);_(n.indexOf(BT)===-1,()=>`The ellipsis notation ("${BT}") is not supported yet.`);let s=n.split(MT),a=s.length;if(e!==a)throw new Error(`Expected ${a} input tensors, received ${e}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let u=[];for(let m=0;m<o.length;++m){let f=o[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);u.indexOf(f)===-1&&u.push(f)}for(let m=0;m<n.length;++m){let f=n[m];u.indexOf(f)===-1&&f!==MT&&u.push(f)}let c=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);c[m]=[];for(let f=0;f<s[m].length;++f)c[m].push(u.indexOf(s[m][f]))}let i=u.length,l=o.length,p=[];for(let m=l;m<i;++m)p.push(m);return{allDims:u,summedDims:p,idDims:c}}function zW(r,e){let t=new Array(r);t.fill(-1);for(let o=0;o<e.length;++o)t[e[o]]=o;let n=[];for(let o=0;o<r;++o)t[o]===-1&&n.push(o);return t=t.filter(o=>o!==-1),{permutationIndices:t,expandDims:n}}function HW(r,e,t){let n=new Array(r);for(let o=0;o<t.length;++o){let s=t[o].shape;for(let a=0;a<e[o].length;++a)n[e[o][a]]===void 0?n[e[o][a]]=s[a]:_(n[e[o][a]]===s[a],()=>`Expected dimension ${n[e[o][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function qW(r,e){let t=r,n=[],o=0;r.length===0&&t.push(-1),o=r.length+1;for(let a=0;a<o;++a)n.push([]);let s=[];for(let a=0;a<t.length;++a){let u=t[a],c=jW(e,u);for(let i of c)s.indexOf(i)===-1&&(n[a].push(i),s.push(i))}return{path:t,steps:n}}function KW(r){return r.every((e,t)=>e===t)}function jW(r,e){let t=[];for(let n=0;n<r.length;++n)(r[n].length===0||r[n].indexOf(e)!==-1||e===-1)&&t.push(n);return t}function XW(r,e,t=0){let n=[];if(typeof e=="number")_(r.shape[t]%e===0,()=>"Number of splits must evenly divide the axis."),n=new Array(e).fill(r.shape[t]/e);else{let o=e.reduce((a,u)=>(u===-1&&(a+=1),a),0);_(o<=1,()=>"There should be only one negative value in split array.");let s=e.indexOf(-1);if(s!==-1){let a=e.reduce((u,c)=>c>0?u+c:u);e[s]=r.shape[t]-a}_(r.shape[t]===e.reduce((a,u)=>a+u),()=>"The sum of sizes must match the size of the axis dimension."),n=e}return n}function YW(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function QW(r,e){return`indices(${r}, 0) is invalid: ${e} < 0`}function JW(r,e,t){return`indices(${r}, 0) is invalid: ${e} >= ${t}`}function ZW(r,e){return`only one output dimension may be -1, not both ${r} and ${e}`}function eG(r,e){return`size ${r} must be non-negative, not ${e}`}function tG(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function rG(r,e){let t=de(r),n=de(e);return`Input to reshape is a SparseTensor with ${t}
  dense values, but the requested shape requires a multiple of ${n}. inputShape=${r} outputShape= ${e}`}function nG(r,e){let t=de(r),n=de(e);return`Input to reshape is a tensor with ${t} dense values, but the requested shape has ${n}. inputShape=${r} outputShape=${e}`}function oG(){return"segment ids must be >= 0"}function sG(){return"segment ids are not increasing"}function aG(r,e){return`Segment id ${r} out of range [0, ${e}), possibly because segmentIds input is not sorted.`}function iG(r,e,t){return`Bad: indices[${r}] == ${e} out of range [0, ${t})`}var a0={};Se(a0,{collectGatherOpShapeInfo:()=>lG,computeOutShape:()=>cG,segOpComputeOptimalWindowSize:()=>uG});function uG(r,e){let t=!1,n;for(r<=Bm?(n=r,t=!0):n=su(r,Math.floor(Math.sqrt(r)));!t;)n>e||n===r?t=!0:n=su(r,n+1);return n}function cG(r,e,t){let n=[],o=r.length;for(let s=0;s<o;s++)s!==e?n.push(r[s]):n.push(t);return n}function lG(r,e,t,n){let o=e.shape.length,s=r.shape.length;if(n!==0&&(n<-o||n>o))throw new Error(`Expect batchDims in the range of [-${o}, ${o}], but got ${n}`);if(n<0&&(n+=o),n>s)throw new Error(`batchDims (${n}) must be less than rank(x) (
    ${s}).`);if(t<n)throw new Error(`batchDims (${n}) must be less than or equal to axis (${t}).`);for(let p=0;p<n;++p)if(r.shape[p]!==e.shape[p])throw new Error(`x.shape[${p}]: ${r.shape[p]} should be equal to indices.shape[${p}]: ${e.shape[p]}.`);let a=r.shape[t],u=[],c=1,i=1,l=1;for(let p=0;p<n;++p)u.push(r.shape[p]),c*=r.shape[p];for(let p=n;p<t;p++)u.push(r.shape[p]),i*=r.shape[p];for(let p=n;p<o;p++)u.push(e.shape[p]);for(let p=t+1;p<s;p++)u.push(r.shape[p]),l*=r.shape[p];return{batchSize:c,sliceSize:l,outerSize:i,dimSize:a,outputShape:u}}function pG(r){try{return r.map(e=>vu(e))}catch(e){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${e}`)}}function mG(r){return r.map(e=>Cs(e))}var zr={};Se(zr,{nonMaxSuppressionV3Impl:()=>$m,nonMaxSuppressionV4Impl:()=>Am,nonMaxSuppressionV5Impl:()=>Rm,whereImpl:()=>Tm});mT();var fG=$();fG.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var qt;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(qt||(qt={}));var LT;(function(r){let e;(function(t){t[t.LEGACY=0]="LEGACY",t[t.V1=1]="V1",t[t.V2=2]="V2"})(e=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(LT||(LT={}));var hG={};function Lm(r){return hG[r]}function y(r,e,t,n,o){let s=e.inputParams[r];if(s&&s.inputIndexStart!==void 0){let u=s.inputIndexStart,c=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?u+1:s.inputIndexEnd,i=u<0?e.inputNames.length+u:u;if(s.type==="tensor")return nt(e.inputNames[i],t,n,o);if(s.type==="tensors"){let m=e.inputs.slice(u,c);return e.inputNames.slice(u,c).filter((d,g)=>{var h;return((h=m[g])===null||h===void 0?void 0:h.op)!=="NoOp"}).map(d=>nt(d,t,n,o))}let l=nt(e.inputNames[i],t,n,o),p=l.dataSync();return s.type==="number"?p[0]:b.toNestedArray(l.shape,p)}let a=e.attrParams[r];return a&&a.value}function nt(r,e,t,n){let[o,s]=Wt(r,t);if(n!=null){let u=n.getHashTableHandleByName(o);if(u!=null)return u}let a=t.currentContextIds.find(u=>!!e[Um(o,u)]);return a!==void 0?e[Um(o,a)][s]:void 0}function i0(r,e,t){return e[Um(r,t.currentContextId)]}function Hr(r,e){let[t,n,o]=Wt(r,e);return[Um(t,e&&e.currentContextId),n,o]}function Um(r,e){return e?`${r}-${e}`:r}function Wt(r,e){if(r==="")return["",0,void 0];let t=e!=null&&e.parseNodeNameCache!=null;if(t){let s=e.parseNodeNameCache.get(r);if(s!=null)return s}let n=r.split(":"),o;if(n.length===1)o=[r,0,void 0];else{let s=n[0],a=n.length===3?n[1]:void 0,u=Number(n[n.length-1]);o=[s,u,a]}return t&&e.parseNodeNameCache.set(r,o),o}function Al(r,e,t){let n=y("pad",r,e,t);if(n==="explicit"){n=y("explicitPaddings",r,e,t);let o=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)o[s][0]=n[s*2],o[s][1]=n[s*2+1];return o}return n}function qr(r){return r.kept?r:Ht(r)}var u0={};Se(u0,{json:()=>gG});var gG=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var c0={};Se(c0,{json:()=>xG});var xG=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsFinite",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsInf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var l0={};Se(l0,{json:()=>yG});var yG=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var p0={};Se(p0,{json:()=>bG});var bG=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var m0={};Se(m0,{json:()=>wG});var wG=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniformInt",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number"},{tfName:"maxval",name:"maxval",type:"number"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var f0={};Se(f0,{json:()=>vG});var vG=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var d0={};Se(d0,{json:()=>IG});var IG=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var h0={};Se(h0,{json:()=>SG});var SG=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var g0={};Se(g0,{json:()=>CG});var CG=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"InitializeTable",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]},{tfOpName:"InitializeTableV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var x0={};Se(x0,{json:()=>TG});var TG=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var y0={};Se(y0,{json:()=>NG});var NG=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BitwiseAnd",category:"logical",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}]}];var b0={};Se(b0,{json:()=>_G});var _G=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"MatrixBandPart",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"numLower",type:"tensor"},{start:1,name:"numUpper",type:"tensor"}]}];var w0={};Se(w0,{json:()=>kG});var kG=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]}];var v0={};Se(v0,{json:()=>EG});var EG=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var I0={};Se(I0,{json:()=>$G});var $G=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]},{tfOpName:"TensorScatterUpdate",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var S0={};Se(S0,{json:()=>AG});var AG=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var C0={};Se(C0,{json:()=>RG});var RG=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var T0={};Se(T0,{json:()=>DG});var DG=[{tfOpName:"StaticRegexReplace",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"pattern",name:"pattern",type:"string"},{tfName:"rewrite",name:"rewrite",type:"string"},{tfName:"replace_global",name:"replaceGlobal",type:"bool"}]},{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var N0={};Se(N0,{json:()=>FG});var FG=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"EnsureShape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var Rl=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let e=[u0,c0,l0,p0,m0,f0,d0,h0,g0,x0,y0,b0,w0,v0,I0,S0,C0,T0,N0],t=[].concat(...e.map(n=>n.json));this.opMappers=t.reduce((n,o)=>(n[o.tfOpName]=o,n),{})}transformGraph(e,t={}){let n=e.node,o=[],s=[],a=[],u=n.reduce((g,h)=>(g[h.name]=this.mapNode(h),h.op.startsWith("Placeholder")?o.push(g[h.name]):h.op==="Const"?s.push(g[h.name]):(h.input==null||h.input.length===0)&&a.push(g[h.name]),g),{}),c=[],i=[],l={},p={};t!=null&&(l=this.mapSignatureEntries(t.inputs),p=this.mapSignatureEntries(t.outputs));let m=Object.keys(u);m.forEach(g=>{let h=u[g];h.inputNames.forEach((x,v)=>{let[S,,N]=Hr(x),k=u[S];if(k.outputs!=null){let A=k.outputs.indexOf(N);if(A!==-1){let R=`${S}:${A}`;h.inputNames[v]=R}}h.inputs.push(k),k.children.push(h)})}),Object.keys(p).length===0?m.forEach(g=>{let h=u[g];h.children.length===0&&i.push(h)}):Object.keys(p).forEach(g=>{let[h]=Hr(g),x=u[h];x!=null&&(x.signatureKey=p[g],i.push(x))}),Object.keys(l).length>0?Object.keys(l).forEach(g=>{let[h]=Hr(g),x=u[h];x&&(x.signatureKey=l[g],c.push(x))}):c=o;let f={};e.library!=null&&e.library.function!=null&&(f=e.library.function.reduce((g,h)=>(g[h.signature.name]=this.mapFunction(h),g),{}));let d={nodes:u,inputs:c,outputs:i,weights:s,placeholders:o,signature:t,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(e){return Object.keys(e||{}).reduce((t,n)=>(t[e[n].name]=n,t),{})}mapNode(e){let t=Lm(e.op)||this.opMappers[e.op]||{};e.attr==null&&(e.attr={});let n={name:e.name,op:e.op,category:t.category,inputNames:(e.input||[]).map(o=>o.startsWith("^")?o.slice(1):o),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:e.attr,outputs:t.outputs};return t.inputs!=null&&(n.inputParams=t.inputs.reduce((o,s)=>(o[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},o),{})),t.attrs!=null&&(n.attrParams=t.attrs.reduce((o,s)=>{let a=s.type,u;switch(s.type){case"string":u=Vm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Vm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":u=jm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=jm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":u=Gm(e.attr,s.tfName,s.defaultValue||0),u===void 0&&s.tfDeprecatedName&&(u=Gm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":u=Km(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Km(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":u=Wm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Wm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":u=Ym(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Ym(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":u=qm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=qm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":u=Xm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Xm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":u=zm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=zm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":u=Hm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Hm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":u=UT(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=UT(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${e.op}`)}return o[s.name]={value:u,type:a},o},{})),n}mapFunction(e){let t=e.nodeDef,n=[],o=[],s={};t!=null&&(s=t.reduce((p,m)=>(p[m.name]=this.mapNode(m),m.op==="Const"&&o.push(p[m.name]),p),{}));let a=[],u=[];e.signature.inputArg.forEach(p=>{let[m]=Hr(p.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:_0(p.type),type:"dtype"}},children:[]};f.signatureKey=p.name,a.push(f),s[m]=f}),Object.keys(s).forEach(p=>{let m=s[p];m.inputNames.forEach((f,d)=>{let[g,,h]=Hr(f),x=s[g];if(x.outputs!=null){let v=x.outputs.indexOf(h);if(v!==-1){let S=`${g}:${v}`;m.inputNames[d]=S}}m.inputs.push(x),x.children.push(m)})});let i=e.ret;e.signature.outputArg.forEach(p=>{let[m,f]=Hr(i[p.name]),d=s[m];d!=null&&(d.defaultOutput=f,u.push(d))});let l=this.mapArgsToSignature(e);return{nodes:s,inputs:a,outputs:u,weights:o,placeholders:n,signature:l}}mapArgsToSignature(e){return{methodName:e.signature.name,inputs:e.signature.inputArg.reduce((t,n)=>(t[n.name]=this.mapArgToTensorInfo(n),t),{}),outputs:e.signature.outputArg.reduce((t,n)=>(t[n.name]=this.mapArgToTensorInfo(n,e.ret),t),{})}}mapArgToTensorInfo(e,t){let n=e.name;return t!=null&&(n=t[n]),{name:n,dtype:e.type}}};function OG(r){let e=$().global;if(typeof e.atob<"u")return e.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function VT(r,e){let t=Array.isArray(r)?String.fromCharCode.apply(null,r):OG(r);return e?t:t.toLowerCase()}function Vm(r,e,t,n=!1){let o=r[e];return o!=null?VT(o.s,n):t}function Wm(r,e,t){let n=r[e];return n?n.b:t}function Gm(r,e,t){let n=r[e]||{},o=n.i!=null?n.i:n.f!=null?n.f:t;return typeof o=="number"?o:parseInt(o,10)}function _0(r){switch(typeof r=="string"&&(r=qt[r]),r){case qt.DT_FLOAT:case qt.DT_HALF:return"float32";case qt.DT_INT32:case qt.DT_INT64:case qt.DT_INT8:case qt.DT_UINT8:return"int32";case qt.DT_BOOL:return"bool";case qt.DT_DOUBLE:return"float32";case qt.DT_STRING:return"string";case qt.DT_COMPLEX64:case qt.DT_COMPLEX128:return"complex64";default:return null}}function UT(r,e,t){let n=r[e];return n&&n.func?n.func.name:t}function zm(r,e,t){let n=r[e];return n&&n.type?_0(n.type):t}function Hm(r,e,t){let n=r[e];return n&&n.list&&n.list.type?n.list.type.map(o=>_0(o)):t}function WT(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(e=>typeof e.size=="number"?e.size:parseInt(e.size,10)):[]}function qm(r,e,t){let n=r[e];return n&&n.shape?WT(n.shape):t}function Km(r,e,t){let n=r[e];return n?((n.list.f&&n.list.f.length?n.list.f:n.list.i)||[]).map(o=>typeof o=="number"?o:parseInt(o,10)):t}function jm(r,e,t,n=!1){let o=r[e];return o&&o.list&&o.list.s?o.list.s.map(s=>VT(s,n)):t}function Xm(r,e,t){let n=r[e];return n&&n.list&&n.list.shape?n.list.shape.map(o=>WT(o)):t}function Ym(r,e,t){let n=r[e];return n&&n.list&&n.list.b?n.list.b:t}var Qm=class{constructor(e,t,n){this.node=e,this.tensorMap=t,this.context=n,this.inputs=[],this.attrs={},this.inputs=e.inputNames.map(o=>this.getInput(o)),e.rawAttrs!=null&&(this.attrs=Object.keys(e.rawAttrs).reduce((o,s)=>(o[s]=this.getAttr(s),o),{}))}getInput(e){return nt(e,this.tensorMap,this.context)}getAttr(e,t){let n=this.node.rawAttrs[e];if(n.tensor!=null)return nt(e,this.tensorMap,this.context);if(n.i!=null||n.f!=null)return Gm(this.node.rawAttrs,e,t);if(n.s!=null)return Vm(this.node.rawAttrs,e,t);if(n.b!=null)return Wm(this.node.rawAttrs,e,t);if(n.shape!=null)return qm(this.node.rawAttrs,e,t);if(n.type!=null)return zm(this.node.rawAttrs,e,t);if(n.list!=null){if(n.list.i!=null||n.list.f!=null)return Km(this.node.rawAttrs,e,t);if(n.list.s!=null)return jm(this.node.rawAttrs,e,t);if(n.list.shape!=null)return Xm(this.node.rawAttrs,e,t);if(n.list.b!=null)return Ym(this.node.rawAttrs,e,t);if(n.list.type!=null)return Hm(this.node.rawAttrs,e,t)}return t}};var Ce={};Se(Ce,{OP_SCOPE_SUFFIX:()=>cm,abs:()=>pt,acos:()=>Oy,acosh:()=>Py,add:()=>Y,addN:()=>My,all:()=>By,any:()=>Ly,argMax:()=>Uy,argMin:()=>Vy,asin:()=>Wy,asinh:()=>Gy,atan:()=>zy,atan2:()=>Hy,atanh:()=>qy,avgPool:()=>Jc,avgPool3d:()=>Yy,basicLSTMCell:()=>Qy,batchNorm:()=>eo,batchNorm2d:()=>Jy,batchNorm3d:()=>Zy,batchNorm4d:()=>eb,batchToSpaceND:()=>Zc,bincount:()=>el,bitwiseAnd:()=>tb,booleanMaskAsync:()=>sC,broadcastArgs:()=>rb,broadcastTo:()=>to,buffer:()=>he,cast:()=>ge,ceil:()=>nb,clipByValue:()=>ob,clone:()=>Ht,complex:()=>Bt,concat:()=>Pe,concat1d:()=>sb,concat2d:()=>ab,concat3d:()=>ib,concat4d:()=>ub,conv1d:()=>cb,conv2d:()=>ro,conv2dTranspose:()=>lb,conv3d:()=>pb,conv3dTranspose:()=>mb,cos:()=>fb,cosh:()=>db,cosineWindow:()=>Du,cumprod:()=>hb,cumsum:()=>gb,denseBincount:()=>xb,depthToSpace:()=>yb,depthwiseConv2d:()=>wi,diag:()=>bb,dilation2d:()=>wb,div:()=>ye,divNoNan:()=>vb,dot:()=>Ib,dropout:()=>mC,einsum:()=>no,elu:()=>rl,enclosingPowerOfTwo:()=>Nm,ensureShape:()=>Sb,equal:()=>tl,erf:()=>Cb,euclideanNorm:()=>Nb,exp:()=>xr,expandDims:()=>Nr,expm1:()=>_b,eye:()=>nl,fft:()=>Ti,fill:()=>Ur,floor:()=>ol,floorDiv:()=>Xc,fused:()=>_m,gather:()=>sl,gatherND:()=>lC,greater:()=>Es,greaterEqual:()=>al,ifft:()=>Ds,imag:()=>ao,image:()=>iT,inTopKAsync:()=>fC,irfft:()=>vl,isFinite:()=>kb,isInf:()=>Eb,isNaN:()=>$b,leakyRelu:()=>il,less:()=>Eu,lessEqual:()=>vi,linalg:()=>uT,linspace:()=>Ab,localResponseNormalization:()=>Rb,log:()=>mn,log1p:()=>ul,logSigmoid:()=>Db,logSoftmax:()=>Fb,logSumExp:()=>ll,logicalAnd:()=>$s,logicalNot:()=>pl,logicalOr:()=>ml,logicalXor:()=>Ob,losses:()=>cT,lowerBound:()=>Pb,matMul:()=>Ie,max:()=>Vr,maxPool:()=>fl,maxPool3d:()=>Mb,maxPoolWithArgmax:()=>Bb,maximum:()=>dl,mean:()=>As,meshgrid:()=>Lb,min:()=>ku,minimum:()=>Rs,mirrorPad:()=>Ub,mod:()=>Vb,moments:()=>Wb,movingAverage:()=>aC,mul:()=>U,multiRNNCell:()=>Gb,multinomial:()=>zb,neg:()=>xt,norm:()=>ks,notEqual:()=>hl,oneHot:()=>Au,ones:()=>Wr,onesLike:()=>Hb,op:()=>I,outerProduct:()=>qb,pad:()=>Gr,pad1d:()=>Kb,pad2d:()=>jb,pad3d:()=>Xb,pad4d:()=>Yb,pool:()=>Qb,pow:()=>pn,prelu:()=>xl,print:()=>jc,prod:()=>Jb,raggedGather:()=>Zb,raggedRange:()=>ew,raggedTensorToTensor:()=>tw,rand:()=>rw,randomGamma:()=>fw,randomNormal:()=>yl,randomStandardNormal:()=>dw,randomUniform:()=>Ci,randomUniformInt:()=>hw,range:()=>io,real:()=>fn,reciprocal:()=>gw,relu:()=>uo,relu6:()=>bl,reshape:()=>O,reverse:()=>sr,reverse1d:()=>xw,reverse2d:()=>yw,reverse3d:()=>bw,reverse4d:()=>ww,rfft:()=>Ni,round:()=>wl,rsqrt:()=>vw,scalar:()=>ee,scatterND:()=>iC,searchSorted:()=>$u,selu:()=>Iw,separableConv2d:()=>Sw,setdiff1dAsync:()=>Cw,sigmoid:()=>Lr,sign:()=>Tw,signal:()=>aT,sin:()=>Nw,sinh:()=>_w,slice:()=>be,slice1d:()=>kw,slice2d:()=>Ew,slice3d:()=>$w,slice4d:()=>Aw,softmax:()=>Rw,softplus:()=>cl,spaceToBatchND:()=>gl,sparse:()=>lT,sparseToDense:()=>cC,spectral:()=>sT,split:()=>dn,sqrt:()=>Vt,square:()=>mt,squaredDifference:()=>Il,squeeze:()=>_i,stack:()=>Rt,step:()=>Sl,stridedSlice:()=>Dw,string:()=>pT,sub:()=>te,sum:()=>Ne,tan:()=>Fw,tanh:()=>_u,tensor:()=>gt,tensor1d:()=>ft,tensor2d:()=>co,tensor3d:()=>Cl,tensor4d:()=>Ow,tensor5d:()=>Pw,tensor6d:()=>Mw,tensorScatterUpdate:()=>Lw,tile:()=>so,topk:()=>Uw,transpose:()=>ki,truncatedNormal:()=>Vw,unique:()=>Ww,unsortedSegmentSum:()=>Gw,unstack:()=>ar,upperBound:()=>zw,variable:()=>Hw,where:()=>or,whereAsync:()=>Tl,zeros:()=>yr,zerosLike:()=>at});var GT=(r,e,t,n=Ce)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[n.add(y("a",r,e,t),y("b",r,e,t))];case"AddN":return[n.addN(y("tensors",r,e,t))];case"FloorMod":case"Mod":return[n.mod(y("a",r,e,t),y("b",r,e,t))];case"Mul":return[n.mul(y("a",r,e,t),y("b",r,e,t))];case"RealDiv":case"Div":return[n.div(y("a",r,e,t),y("b",r,e,t))];case"DivNoNan":return[n.divNoNan(y("a",r,e,t),y("b",r,e,t))];case"FloorDiv":return[n.floorDiv(y("a",r,e,t),y("b",r,e,t))];case"Sub":return[n.sub(y("a",r,e,t),y("b",r,e,t))];case"Minimum":return[n.minimum(y("a",r,e,t),y("b",r,e,t))];case"Maximum":return[n.maximum(y("a",r,e,t),y("b",r,e,t))];case"Pow":return[n.pow(y("a",r,e,t),y("b",r,e,t))];case"SquaredDifference":return[n.squaredDifference(y("a",r,e,t),y("b",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var zT=(r,e,t,n=Ce)=>{switch(r.op){case"Abs":case"ComplexAbs":return[n.abs(y("x",r,e,t))];case"Acos":return[n.acos(y("x",r,e,t))];case"Acosh":return[n.acosh(y("x",r,e,t))];case"Asin":return[n.asin(y("x",r,e,t))];case"Asinh":return[n.asinh(y("x",r,e,t))];case"Atan":return[n.atan(y("x",r,e,t))];case"Atan2":return[n.atan2(y("x",r,e,t),y("y",r,e,t))];case"Atanh":return[n.atanh(y("x",r,e,t))];case"Ceil":return[n.ceil(y("x",r,e,t))];case"Complex":return[n.complex(y("real",r,e,t),y("imag",r,e,t))];case"Cos":return[n.cos(y("x",r,e,t))];case"Cosh":return[n.cosh(y("x",r,e,t))];case"Elu":return[n.elu(y("x",r,e,t))];case"Erf":return[n.erf(y("x",r,e,t))];case"Exp":return[n.exp(y("x",r,e,t))];case"Expm1":return[n.expm1(y("x",r,e,t))];case"Floor":return[n.floor(y("x",r,e,t))];case"Log":return[n.log(y("x",r,e,t))];case"Log1p":return[n.log1p(y("x",r,e,t))];case"Imag":return[n.imag(y("x",r,e,t))];case"Neg":return[n.neg(y("x",r,e,t))];case"Reciprocal":return[n.reciprocal(y("x",r,e,t))];case"Real":return[n.real(y("x",r,e,t))];case"Relu":return[n.relu(y("x",r,e,t))];case"Round":return[n.round(y("x",r,e,t))];case"Selu":return[n.selu(y("x",r,e,t))];case"Sigmoid":return[n.sigmoid(y("x",r,e,t))];case"Sin":return[n.sin(y("x",r,e,t))];case"Sign":return[n.sign(y("x",r,e,t))];case"Sinh":return[n.sinh(y("x",r,e,t))];case"Softplus":return[n.softplus(y("x",r,e,t))];case"Sqrt":return[n.sqrt(y("x",r,e,t))];case"Square":return[n.square(y("x",r,e,t))];case"Tanh":return[n.tanh(y("x",r,e,t))];case"Tan":return[n.tan(y("x",r,e,t))];case"ClipByValue":return[n.clipByValue(y("x",r,e,t),y("clipValueMin",r,e,t),y("clipValueMax",r,e,t))];case"Relu6":return[n.relu6(y("x",r,e,t))];case"Rsqrt":return[n.rsqrt(nt(r.inputNames[0],e,t))];case"LeakyRelu":return[n.leakyRelu(y("x",r,e,t),y("alpha",r,e,t))];case"Prelu":return[n.prelu(y("x",r,e,t),y("alpha",r,e,t))];case"IsNan":return[n.isNaN(nt(r.inputNames[0],e,t))];case"IsInf":return[n.isInf(nt(r.inputNames[0],e,t))];case"IsFinite":return[n.isFinite(nt(r.inputNames[0],e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function ir(r,e,t=""){if(!(typeof r=="number"||typeof e=="number")){b.assert(r.length===e.length,()=>t+` Shapes ${r} and ${e} must match`);for(let n=0;n<r.length;n++){let o=r[n],s=e[n];b.assert(o<0||s<0||o===s,()=>t+` Shapes ${r} and ${e} must match`)}}}function HT(r){return!(typeof r=="number"||r.some(e=>e<0))}function Mu(r,e,t){let n=Jm(r,t),o=!HT(n);if(o&&e.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${n}`);if(o&&e.forEach(s=>{n=Jm(s.shape,n)}),!HT(n))throw new Error(`Non-fully-defined elementShape: ${n}`);return n}function Jm(r,e){if(typeof r=="number")return e;if(typeof e=="number")return r;if(r.length!==e.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${e}`);let t=[];for(let n=0;n<r.length;++n){let o=r[n],s=e[n];if(o>=0&&s>=0&&o!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${e}`);t[n]=o>=0?o:s}return t}var Zm=class{constructor(e,t,n,o,s,a,u){this.name=e,this.dtype=t,this.maxSize=n,this.elementShape=o,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=u,this.tensors=[],this.closed_=!1,this.idTensor=ee(0),Ut(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(e){this.tensors.forEach(t=>{(e==null||!e.has(t.tensor.id))&&t.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(e<0||e>=this.size())throw new Error(`Tried to read from index ${e}, but array size is: ${this.size()}`);let t=this.tensors[e];if(t.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${e} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(t.cleared=!0),t.read=!0,t.tensor}readMany(e){return e.map(t=>this.read(t))}write(e,t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(e<0||!this.dynamicSize&&e>=this.maxSize)throw new Error(`Tried to write to index ${e}, but array is not resizeable and size is: ${this.maxSize}`);let n=this.tensors[e]||{};if(t.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e},
          because the value dtype is ${t.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=t.shape),ir(this.elementShape,t.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${e}.`),n.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e}, because it has already been read.`);if(n.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e}, because it has already been written.`);n.tensor=t,Ut(t),n.written=!0,this.tensors[e]=n}writeMany(e,t){if(e.length!==t.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${e.length} is not the same as tensors size: ${t.length}.`);e.forEach((n,o)=>this.write(n,t[o]))}gather(e,t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${t}`);if(e)e=e.slice(0,this.size());else{e=[];for(let o=0;o<this.size();o++)e.push(o)}if(e.length===0)return gt([],[0].concat(this.elementShape));let n=this.readMany(e);return ir(this.elementShape,n[0].shape,"TensorArray shape mismatch: "),Rt(n,0)}concat(e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${e}`);if(this.size()===0)return gt([],[0].concat(this.elementShape));let t=[];for(let o=0;o<this.size();o++)t.push(o);let n=this.readMany(t);return ir(this.elementShape,n[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${n[0].shape})`),Pe(n,0)}scatter(e,t){if(t.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${t.dtype}`);if(e.length!==t.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${e.length} vs. ${t.shape[0]}`);let n=Math.max(...e);if(!this.dynamicSize&&n>=this.maxSize)throw new Error(`Max index must be < array size (${n}  vs. ${this.maxSize})`);this.writeMany(e,ar(t,0))}split(e,t){if(t.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${t.dtype}`);let n=0,o=e.map(c=>(n+=c,n));if(n!==t.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${n}, and tensor's shape is: ${t.shape}`);if(!this.dynamicSize&&e.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${e.length}), and the TensorArray is not marked as dynamically resizeable`);let s=n===0?0:t.size/n,a=[];ie(()=>{t=O(t,[1,n,s]);for(let c=0;c<e.length;++c){let l=[0,c===0?0:o[c-1],0],p=[1,e[c],s];a[c]=O(be(t,l,p),this.elementShape)}return a});let u=[];for(let c=0;c<e.length;c++)u[c]=c;this.writeMany(u,a)}};var Bu=class r{get id(){return this.idTensor.id}constructor(e,t,n,o=-1){this.tensors=e,this.elementShape=t,this.elementDtype=n,e?.forEach(s=>{if(n!==s.dtype)throw new Error(`Invalid data types; op elements ${n}, but list elements ${s.dtype}`);ir(t,s.shape,"TensorList shape mismatch: "),Ut(s)}),this.idTensor=ee(0),this.maxNumElements=o,Ut(this.idTensor)}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(e){this.tensors.forEach(t=>{(e==null||!e.has(t.id))&&t.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(e,t,n=-1){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);if(n!==-1&&this.tensors.length!==n)throw new Error(`Operation expected a list with ${n} elements but got a list with ${this.tensors.length} elements.`);ir(e,this.elementShape,"TensorList shape mismatch: ");let o=Mu(this.elementShape,this.tensors,e);return ie(()=>{let s=this.tensors.map(a=>O(a,o));return Rt(s,0)})}popBack(e,t){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let n=Mu(this.elementShape,this.tensors,e),o=this.tensors.pop();return o.kept=!1,ir(o.shape,e,"TensorList shape mismatch: "),O(o,n)}pushBack(e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(ir(e.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");Ut(e),this.tensors.push(e)}resize(e){if(e<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${e}`);if(this.maxNumElements!==-1&&e>this.maxNumElements)throw new Error(`TensorListResize input size ${e} is greater maxNumElement ${this.maxNumElements}.`);let t=new r([],this.elementShape,this.elementDtype,this.maxNumElements);t.tensors.length=e;for(let n=0;n<Math.min(this.tensors.length,e);++n)t.tensors[n]=this.tensors[n];return t}getItem(e,t,n){if(n!==this.elementDtype)throw new Error(`Invalid data types; op elements ${n}, but list elements ${this.elementDtype}`);if(e<0||e>this.tensors.length)throw new Error(`Trying to access element ${e} in a list with ${this.tensors.length} elements.`);if(this.tensors[e]==null)throw new Error(`element at index ${e} is null.`);ir(this.tensors[e].shape,t,"TensorList shape mismatch: ");let o=Mu(this.elementShape,this.tensors,t);return O(this.tensors[e],o)}setItem(e,t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(e<0||this.maxNumElements!==-1&&e>=this.maxNumElements)throw new Error(`Trying to set element ${e} in a list with max ${this.maxNumElements} elements.`);ir(this.elementShape,t.shape,"TensorList shape mismatch: "),Ut(t),this.tensors[e]!=null&&(this.tensors[e].kept=!1),this.tensors[e]=t}gather(e,t,n){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);ir(this.elementShape,n,"TensorList shape mismatch: "),e=e.slice(0,this.size());let o=Mu(this.elementShape,this.tensors,n);return e.length===0?gt([],[0].concat(o)):ie(()=>{let s=e.map(a=>O(this.tensors[a],o));return Rt(s,0)})}concat(e,t){if(e&&e!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${e}`);ir(this.elementShape,t,"TensorList shape mismatch: ");let n=Mu(this.elementShape,this.tensors,t);return this.size()===0?gt([],[0].concat(n)):ie(()=>{let o=this.tensors.map(s=>O(s,n));return Pe(o,0)})}};function qT(r,e,t){let n=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==t)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${t}`);let o=r.shape.slice(1);ir(o,e,"TensorList shape mismatch: ");let s=ar(r);return new Bu(s,e,n)}function KT(r,e,t,n){return new Bu([],r,e,n)}function jT(r,e,t,n){if(e.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${e.length} vs. ${r.shape[0]}`);let o=Math.max(...e);if(n!=null&&n!==-1&&o>=n)throw new Error(`Max index must be < array size (${o}  vs. ${n})`);let s=new Bu([],t,r.dtype,n),a=ar(r,0);return e.forEach((u,c)=>{s.setItem(u,a[c])}),s}function XT(r,e,t){let n=0,o=e.map(l=>(n+=l,n));if(n!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${n}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=Jm(s,t),u=n===0?0:r.size/n,c=ie(()=>{let l=[];r=O(r,[1,n,u]);for(let p=0;p<e.length;++p){let f=[0,p===0?0:o[p-1],0],d=[1,e[p],u];l[p]=O(be(r,f,d),a)}return r.dispose(),l}),i=new Bu([],t,r.dtype,e.length);for(let l=0;l<c.length;l++)i.setItem(l,c[l]);return i}var YT=async(r,e,t)=>{switch(r.op){case"If":case"StatelessIf":{let n=y("thenBranch",r,e,t),o=y("elseBranch",r,e,t),s=y("cond",r,e,t),a=y("args",r,e,t);return(await s.data())[0]?t.functionMap[n].executeFunctionAsync(a,t.tensorArrayMap,t.tensorListMap):t.functionMap[o].executeFunctionAsync(a,t.tensorArrayMap,t.tensorListMap)}case"While":case"StatelessWhile":{let n=y("body",r,e,t),o=y("cond",r,e,t),s=y("args",r,e,t),a=await t.functionMap[o].executeFunctionAsync(s,t.tensorArrayMap,t.tensorListMap),u=s.map(l=>l.id),c=await a[0].data();a.forEach(l=>{!l.kept&&u.indexOf(l.id)===-1&&l.dispose()});let i=s;for(;c[0];){let l=i;i=await t.functionMap[n].executeFunctionAsync(i,t.tensorArrayMap,t.tensorListMap);let p=i.map(f=>f.id);l.forEach(f=>{!f.kept&&u.indexOf(f.id)===-1&&p.indexOf(f.id)===-1&&f.dispose()});let m=await t.functionMap[o].executeFunctionAsync(i,t.tensorArrayMap,t.tensorListMap);c=await m[0].data(),m.forEach(f=>{!f.kept&&u.indexOf(f.id)===-1&&p.indexOf(f.id)===-1&&f.dispose()})}return i}case"LoopCond":{let n=y("pred",r,e,t);return[qr(n)]}case"Switch":{let n=y("pred",r,e,t),o=y("data",r,e,t);return o.kept||(o=qr(o)),(await n.data())[0]?[void 0,o]:[o,void 0]}case"Merge":{let n=r.inputNames.find(o=>nt(o,e,t)!==void 0);if(n){let o=nt(n,e,t);return[qr(o)]}return}case"Enter":{let n=y("frameName",r,e,t),o=y("tensor",r,e,t);return t.enterFrame(n),[qr(o)]}case"Exit":{let n=y("tensor",r,e,t);return t.exitFrame(),[qr(n)]}case"NextIteration":{let n=y("tensor",r,e,t);return t.nextIteration(),[qr(n)]}case"TensorArrayV3":{let n=y("size",r,e,t),o=y("dtype",r,e,t),s=y("elementShape",r,e,t),a=y("dynamicSize",r,e,t),u=y("clearAfterRead",r,e,t),c=y("identicalElementShapes",r,e,t),i=y("name",r,e,t),l=new Zm(i,o,n,s,c,a,u);return t.addTensorArray(l),[l.idTensor,ee(1)]}case"TensorArrayWriteV3":{let n=y("tensorArrayId",r,e,t),o=y("index",r,e,t),s=y("tensor",r,e,t),a=t.getTensorArray(n.id);return a.write(o,s),[a.idTensor]}case"TensorArrayReadV3":{let n=y("tensorArrayId",r,e,t),o=y("index",r,e,t);return[t.getTensorArray(n.id).read(o)]}case"TensorArrayGatherV3":{let n=y("tensorArrayId",r,e,t),o=y("indices",r,e,t),s=y("dtype",r,e,t);return[t.getTensorArray(n.id).gather(o,s)]}case"TensorArrayScatterV3":{let n=y("tensorArrayId",r,e,t),o=y("indices",r,e,t),s=y("tensor",r,e,t),a=t.getTensorArray(n.id);return a.scatter(o,s),[a.idTensor]}case"TensorArrayConcatV3":{let n=y("tensorArrayId",r,e,t),o=t.getTensorArray(n.id),s=y("dtype",r,e,t);return[o.concat(s)]}case"TensorArraySplitV3":{let n=y("tensorArrayId",r,e,t),o=y("tensor",r,e,t),s=y("lengths",r,e,t),a=t.getTensorArray(n.id);return a.split(s,o),[a.idTensor]}case"TensorArraySizeV3":{let n=y("tensorArrayId",r,e,t),o=t.getTensorArray(n.id);return[ee(o.size(),"int32")]}case"TensorArrayCloseV3":{let n=y("tensorArrayId",r,e,t),o=t.getTensorArray(n.id);return o.clearAndClose(),[o.idTensor]}case"TensorListSetItem":{let n=y("tensorListId",r,e,t),o=y("index",r,e,t),s=y("tensor",r,e,t),a=t.getTensorList(n.id);return a.setItem(o,s),[a.idTensor]}case"TensorListGetItem":{let n=y("tensorListId",r,e,t),o=y("index",r,e,t),s=y("elementShape",r,e,t),a=y("elementDType",r,e,t);return[t.getTensorList(n.id).getItem(o,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let n=y("indices",r,e,t),o=y("tensor",r,e,t),s=y("elementShape",r,e,t),a=y("numElements",r,e,t),u=jT(o,n,s,a);return t.addTensorList(u),[u.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let n=y("elementShape",r,e,t),o=y("elementDType",r,e,t),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=y(s,r,e,t),u=r.op==="TensorListReserve"?-1:a,c=KT(n,o,a,u);return t.addTensorList(c),[c.idTensor]}case"TensorListGather":{let n=y("tensorListId",r,e,t),o=y("indices",r,e,t),s=y("elementShape",r,e,t),a=y("elementDType",r,e,t);return[t.getTensorList(n.id).gather(o,a,s)]}case"TensorListStack":{let n=y("tensorListId",r,e,t),o=y("elementShape",r,e,t),s=y("elementDType",r,e,t),a=y("numElements",r,e,t);return[t.getTensorList(n.id).stack(o,s,a)]}case"TensorListFromTensor":{let n=y("tensor",r,e,t),o=y("elementShape",r,e,t),s=y("elementDType",r,e,t),a=qT(n,o,s);return t.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let n=y("tensorListId",r,e,t),o=t.getTensorList(n.id),s=y("dtype",r,e,t),a=y("elementShape",r,e,t);return[o.concat(s,a)]}case"TensorListPushBack":{let n=y("tensorListId",r,e,t),o=y("tensor",r,e,t),s=t.getTensorList(n.id);return s.pushBack(o),[s.idTensor]}case"TensorListPopBack":{let n=y("tensorListId",r,e,t),o=y("elementShape",r,e,t),s=y("elementDType",r,e,t);return[t.getTensorList(n.id).popBack(o,s)]}case"TensorListSplit":{let n=y("tensor",r,e,t),o=y("elementShape",r,e,t),s=y("lengths",r,e,t),a=XT(n,s,o);return t.addTensorList(a),[a.idTensor]}case"TensorListLength":{let n=y("tensorListId",r,e,t),o=t.getTensorList(n.id);return[ee(o.size(),"int32")]}case"TensorListResize":{let n=y("tensorListId",r,e,t),o=y("size",r,e,t),a=t.getTensorList(n.id).resize(o);return t.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function QT(r,e,t){let[n,o]=y("fusedOps",r,e,t),s=n==="biasadd",a=!s,u=o==="prelu",c=n==="fusedbatchnorm",i=y("numArgs",r,e,t);if(s){if(u&&i!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&s&&i!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(c)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let l=y("strides",r,e,t),p=Al(r,e,t),m=y("dataFormat",r,e,t).toUpperCase(),f=y("dilations",r,e,t),[d,g]=y("args",r,e,t);a&&(g=d,d=void 0);let h=y("leakyreluAlpha",r,e,t);return{stride:l,pad:p,dataFormat:m,dilations:f,biasArg:d,preluArg:g,activationFunc:o,leakyreluAlpha:h}}var JT=(r,e,t,n=Ce)=>{switch(r.op){case"Conv1D":{let o=y("stride",r,e,t),s=y("pad",r,e,t),a=y("dataFormat",r,e,t).toUpperCase(),u=y("dilation",r,e,t);return[n.conv1d(y("x",r,e,t),y("filter",r,e,t),o,s,a,u)]}case"Conv2D":{let o=y("strides",r,e,t),s=Al(r,e,t),a=y("dataFormat",r,e,t).toUpperCase(),u=y("dilations",r,e,t);return[n.conv2d(y("x",r,e,t),y("filter",r,e,t),[o[1],o[2]],s,a,[u[1],u[2]])]}case"_FusedConv2D":{let{stride:o,pad:s,dataFormat:a,dilations:u,biasArg:c,preluArg:i,activationFunc:l,leakyreluAlpha:p}=QT(r,e,t);return[n.fused.conv2d({x:y("x",r,e,t),filter:y("filter",r,e,t),strides:[o[1],o[2]],pad:s,dataFormat:a,dilations:[u[1],u[2]],bias:c,activation:l,preluActivationWeights:i,leakyreluAlpha:p})]}case"FusedDepthwiseConv2dNative":{let{stride:o,pad:s,dataFormat:a,dilations:u,biasArg:c,preluArg:i,activationFunc:l,leakyreluAlpha:p}=QT(r,e,t);return[n.fused.depthwiseConv2d({x:y("x",r,e,t),filter:y("filter",r,e,t),strides:[o[1],o[2]],pad:s,dataFormat:a,dilations:[u[1],u[2]],bias:c,activation:l,preluActivationWeights:i,leakyreluAlpha:p})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let o=y("outputShape",r,e,t),s=y("strides",r,e,t),a=Al(r,e,t);return[n.conv2dTranspose(y("x",r,e,t),y("filter",r,e,t),o,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let o=y("strides",r,e,t),s=Al(r,e,t),a=y("dilations",r,e,t),u=y("dataFormat",r,e,t).toUpperCase();return[n.depthwiseConv2d(y("input",r,e,t),y("filter",r,e,t),[o[1],o[2]],s,u,[a[1],a[2]])]}case"Conv3D":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("dataFormat",r,e,t).toUpperCase(),u=y("dilations",r,e,t);return[n.conv3d(y("x",r,e,t),y("filter",r,e,t),[o[1],o[2],o[3]],s,a,[u[1],u[2],u[3]])]}case"AvgPool":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("kernelSize",r,e,t);return[n.avgPool(y("x",r,e,t),[a[1],a[2]],[o[1],o[2]],s)]}case"MaxPool":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("kernelSize",r,e,t);return[n.maxPool(y("x",r,e,t),[a[1],a[2]],[o[1],o[2]],s)]}case"MaxPoolWithArgmax":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("kernelSize",r,e,t),u=y("includeBatchInIndex",r,e,t),{result:c,indexes:i}=n.maxPoolWithArgmax(y("x",r,e,t),[a[1],a[2]],[o[1],o[2]],s,u);return[c,i]}case"AvgPool3D":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("kernelSize",r,e,t);return[n.avgPool3d(y("x",r,e,t),[a[1],a[2],a[3]],[o[1],o[2],o[3]],s)]}case"MaxPool3D":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("kernelSize",r,e,t);return[n.maxPool3d(y("x",r,e,t),[a[1],a[2],a[3]],[o[1],o[2],o[3]],s)]}case"Dilation2D":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("dilations",r,e,t),u=o[1],c=o[2],i=a[1],l=a[2];return[n.dilation2d(y("x",r,e,t),y("filter",r,e,t),[u,c],s,[i,l],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var ZT=(r,e,t,n=Ce)=>{switch(r.op){case"Fill":{let o=y("shape",r,e,t),s=y("dtype",r,e,t),a=y("value",r,e,t);return[n.fill(o,a,s)]}case"LinSpace":{let o=y("start",r,e,t),s=y("stop",r,e,t),a=y("num",r,e,t);return[n.linspace(o,s,a)]}case"Multinomial":{let o=y("logits",r,e,t),s=y("numSamples",r,e,t),a=y("seed",r,e,t);return[n.multinomial(o,s,a)]}case"OneHot":{let o=y("indices",r,e,t),s=y("depth",r,e,t),a=y("onValue",r,e,t),u=y("offValue",r,e,t),c=y("dtype",r,e,t);return[n.oneHot(o,s,a,u,c)]}case"Ones":return[n.ones(y("shape",r,e,t),y("dtype",r,e,t))];case"OnesLike":return[n.onesLike(y("x",r,e,t))];case"RandomStandardNormal":return[n.randomStandardNormal(y("shape",r,e,t),y("dtype",r,e,t),y("seed",r,e,t))];case"RandomUniform":return[n.randomUniform(y("shape",r,e,t),y("minval",r,e,t),y("maxval",r,e,t),y("dtype",r,e,t))];case"RandomUniformInt":return[n.randomUniformInt(y("shape",r,e,t),y("minval",r,e,t),y("maxval",r,e,t),y("seed",r,e,t))];case"Range":{let o=y("start",r,e,t),s=y("stop",r,e,t),a=y("step",r,e,t);return[n.range(o,s,a,y("dtype",r,e,t))]}case"TruncatedNormal":{let o=y("shape",r,e,t),s=y("mean",r,e,t),a=y("stdDev",r,e,t),u=y("seed",r,e,t);return[n.truncatedNormal(o,s,a,y("dtype",r,e,t),u)]}case"Zeros":return[n.zeros(y("shape",r,e,t),y("dtype",r,e,t))];case"ZerosLike":return[n.zerosLike(y("x",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function k0(r,e,t){let n=y("boxes",r,e,t),o=y("scores",r,e,t),s=y("maxOutputSize",r,e,t),a=y("iouThreshold",r,e,t),u=y("scoreThreshold",r,e,t),c=y("softNmsSigma",r,e,t);return{boxes:n,scores:o,maxOutputSize:s,iouThreshold:a,scoreThreshold:u,softNmsSigma:c}}var eN=async(r,e,t,n,o=Ce)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:c,scoreThreshold:i,softNmsSigma:l}=k0(r,e,t),p=await o.image.nonMaxSuppressionWithScoreAsync(s,a,u,c,i,l);return[p.selectedIndices,p.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:c,scoreThreshold:i}=k0(r,e,t),l=y("padToMaxOutputSize",r,e,t),p=await o.image.nonMaxSuppressionPaddedAsync(s,a,u,c,i,l);return[p.selectedIndices,p.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:c,scoreThreshold:i}=k0(r,e,t);return[await o.image.nonMaxSuppressionAsync(s,a,u,c,i)]}case"Where":{let s=o.cast(y("condition",r,e,t),"bool"),a=[await o.whereAsync(s)];return s.dispose(),a}case"ListDiff":return o.setdiff1dAsync(y("x",r,e,t),y("y",r,e,t));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var tN=(r,e,t,n=Ce)=>{switch(r.op){case"LowerBound":{let o=y("sortedSequence",r,e,t),s=y("values",r,e,t);return[n.lowerBound(o,s)]}case"TopKV2":{let o=y("x",r,e,t),s=y("k",r,e,t),a=y("sorted",r,e,t),u=n.topk(o,s,a);return[u.values,u.indices]}case"UpperBound":{let o=y("sortedSequence",r,e,t),s=y("values",r,e,t);return[n.upperBound(o,s)]}case"Unique":{let o=y("x",r,e,t),s=n.unique(o);return[s.values,s.indices]}case"UniqueV2":{let o=y("x",r,e,t),s=y("axis",r,e,t),a=n.unique(o,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var rN=(r,e,t,n=Ce)=>{switch(r.op){case"Const":return e[r.name];case"PlaceholderWithDefault":let o=y("default",r,e,t);return[nt(r.name,e,t)||o];case"Placeholder":return[nt(r.name,e,t)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let l=y("x",r,e,t);return[qr(l)]}case"IdentityN":return y("x",r,e,t).map(l=>qr(l));case"Snapshot":let s=y("x",r,e,t);return[qr(s)];case"Shape":return[n.tensor1d(y("x",r,e,t).shape,"int32")];case"ShapeN":return y("x",r,e,t).map(l=>n.tensor1d(l.shape));case"Size":return[n.scalar(y("x",r,e,t).size,"int32")];case"Rank":return[n.scalar(y("x",r,e,t).rank,"int32")];case"NoOp":return[n.scalar(1)];case"Print":let a=y("x",r,e,t),u=y("data",r,e,t),c=y("message",r,e,t),i=y("summarize",r,e,t);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(c);for(let l=0;l<u.length;l++)console.log(Array.prototype.slice.call(u[l].dataSync()).slice(0,i));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var ef=class{get id(){return this.handle.id}constructor(e,t){this.keyDType=e,this.valueDType=t,this.handle=ee(0),this.tensorMap=new Map,Ut(this.handle)}clearAndClose(){this.tensorMap.forEach(e=>e.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return ee(this.size(),"int32")}async import(e,t){this.checkKeyAndValueTensor(e,t);let n=await e.data();return this.tensorMap.forEach(o=>o.dispose()),this.tensorMap.clear(),ie(()=>{let o=ar(t),s=n.length,a=o.length;b.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let u=0;u<s;u++){let c=n[u],i=o[u];Ut(i),this.tensorMap.set(c,i)}return this.handle})}async find(e,t){this.checkKeyAndValueTensor(e,t);let n=await e.data();return ie(()=>{let o=[];for(let s=0;s<n.length;s++){let a=n[s],u=this.findWithDefault(a,t);o.push(u)}return Rt(o)})}findWithDefault(e,t){let n=this.tensorMap.get(e);return n??t}checkKeyAndValueTensor(e,t){if(e.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${e.dtype}`);if(t.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${t.dtype}`)}};var nN=async(r,e,t,n)=>{switch(r.op){case"HashTable":case"HashTableV2":{let o=n.getHashTableHandleByName(r.name);if(o!=null)return[o];{let s=y("keyDType",r,e,t),a=y("valueDType",r,e,t),u=new ef(s,a);return n.addHashTable(r.name,u),[u.handle]}}case"InitializeTable":case"InitializeTableV2":case"LookupTableImport":case"LookupTableImportV2":{let o=y("tableHandle",r,e,t,n),s=y("keys",r,e,t),a=y("values",r,e,t);return[await n.getHashTableById(o.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let o=y("tableHandle",r,e,t,n),s=y("keys",r,e,t),a=y("defaultValue",r,e,t);return[await n.getHashTableById(o.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let o=y("tableHandle",r,e,t,n);return[n.getHashTableById(o.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var oN=(r,e,t,n=Ce)=>{switch(r.op){case"ResizeBilinear":{let o=y("images",r,e,t),s=y("size",r,e,t),a=y("alignCorners",r,e,t),u=y("halfPixelCenters",r,e,t);return[n.image.resizeBilinear(o,[s[0],s[1]],a,u)]}case"ResizeNearestNeighbor":{let o=y("images",r,e,t),s=y("size",r,e,t),a=y("alignCorners",r,e,t),u=y("halfPixelCenters",r,e,t);return[n.image.resizeNearestNeighbor(o,[s[0],s[1]],a,u)]}case"CropAndResize":{let o=y("image",r,e,t),s=y("boxes",r,e,t),a=y("boxInd",r,e,t),u=y("cropSize",r,e,t),c=y("method",r,e,t),i=y("extrapolationValue",r,e,t);return[n.image.cropAndResize(o,s,a,u,c,i)]}case"ImageProjectiveTransformV3":{let o=y("images",r,e,t),s=y("transforms",r,e,t),a=y("outputShape",r,e,t),u=y("fillValue",r,e,t),c=y("interpolation",r,e,t),i=y("fillMode",r,e,t);return[n.image.transform(o,s,c.toLowerCase(),i.toLowerCase(),u,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var sN=(r,e,t,n=Ce)=>{switch(r.op){case"Equal":return[n.equal(y("a",r,e,t),y("b",r,e,t))];case"NotEqual":return[n.notEqual(y("a",r,e,t),y("b",r,e,t))];case"Greater":return[n.greater(y("a",r,e,t),y("b",r,e,t))];case"GreaterEqual":return[n.greaterEqual(y("a",r,e,t),y("b",r,e,t))];case"Less":return[n.less(y("a",r,e,t),y("b",r,e,t))];case"LessEqual":return[n.lessEqual(y("a",r,e,t),y("b",r,e,t))];case"LogicalAnd":return[n.logicalAnd(y("a",r,e,t),y("b",r,e,t))];case"LogicalNot":return[n.logicalNot(y("a",r,e,t))];case"LogicalOr":return[n.logicalOr(y("a",r,e,t),y("b",r,e,t))];case"Select":case"SelectV2":return[n.where(y("condition",r,e,t),y("a",r,e,t),y("b",r,e,t))];case"BitwiseAnd":return[n.bitwiseAnd(y("a",r,e,t),y("b",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var aN=(r,e,t,n=Ce)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[n.matMul(y("a",r,e,t),y("b",r,e,t),y("transposeA",r,e,t),y("transposeB",r,e,t))];case"Einsum":return[n.einsum(y("equation",r,e,t),...y("tensors",r,e,t))];case"Transpose":return[n.transpose(y("x",r,e,t),y("perm",r,e,t))];case"_FusedMatMul":let[o,s]=y("fusedOps",r,e,t),a=o==="biasadd",u=s==="prelu",c=y("numArgs",r,e,t),i=y("leakyreluAlpha",r,e,t);if(a){if(u&&c!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&c!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[l,p]=y("args",r,e,t);return[n.fused.matMul({a:y("a",r,e,t),b:y("b",r,e,t),transposeA:y("transposeA",r,e,t),transposeB:y("transposeB",r,e,t),bias:l,activation:s,preluActivationWeights:p,leakyreluAlpha:i})];case"MatrixBandPart":return[n.linalg.bandPart(y("a",r,e,t),y("numLower",r,e,t),y("numUpper",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var iN=(r,e,t,n=Ce)=>{switch(r.op){case"EuclideanNorm":return[n.euclideanNorm(y("x",r,e,t),y("axis",r,e,t),y("keepDims",r,e,t))];case"FusedBatchNorm":case"FusedBatchNormV2":return[n.batchNorm(y("x",r,e,t),y("mean",r,e,t),y("variance",r,e,t),y("offset",r,e,t),y("scale",r,e,t),y("epsilon",r,e,t))];case"FusedBatchNormV3":return[n.batchNorm(y("x",r,e,t),y("mean",r,e,t),y("variance",r,e,t),y("offset",r,e,t),y("scale",r,e,t),y("epsilon",r,e,t))];case"LRN":return[n.localResponseNormalization(y("x",r,e,t),y("radius",r,e,t),y("bias",r,e,t),y("alpha",r,e,t),y("beta",r,e,t))];case"Softmax":return[n.softmax(y("x",r,e,t))];case"LogSoftmax":return[n.logSoftmax(y("x",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var uN=(r,e,t,n=Ce)=>{switch(r.op){case"RaggedGather":{let{outputNestedSplits:o,outputDenseValues:s}=n.raggedGather(y("paramsNestedSplits",r,e,t),y("paramsDenseValues",r,e,t),y("indices",r,e,t),y("outputRaggedRank",r,e,t));return o.concat(s)}case"RaggedRange":{let{rtNestedSplits:o,rtDenseValues:s}=n.raggedRange(y("starts",r,e,t),y("limits",r,e,t),y("splits",r,e,t));return[o,s]}case"RaggedTensorToTensor":return[n.raggedTensorToTensor(y("shape",r,e,t),y("values",r,e,t),y("defaultValue",r,e,t),y("rowPartitionTensors",r,e,t),y("rowPartitionTypes",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var cN=(r,e,t,n=Ce)=>{switch(r.op){case"Max":{let u=y("axis",r,e,t),c=y("keepDims",r,e,t);return[n.max(y("x",r,e,t),u,c)]}case"Mean":{let u=y("axis",r,e,t),c=y("keepDims",r,e,t);return[n.mean(y("x",r,e,t),u,c)]}case"Min":{let u=y("axis",r,e,t),c=y("keepDims",r,e,t);return[n.min(y("x",r,e,t),u,c)]}case"Sum":{let u=y("axis",r,e,t),c=y("keepDims",r,e,t);return[n.sum(y("x",r,e,t),u,c)]}case"All":{let u=y("axis",r,e,t),c=y("keepDims",r,e,t);return[n.all(y("x",r,e,t),u,c)]}case"Any":{let u=y("axis",r,e,t),c=y("keepDims",r,e,t);return[n.any(y("x",r,e,t),u,c)]}case"ArgMax":{let u=y("axis",r,e,t);return[n.argMax(y("x",r,e,t),u)]}case"ArgMin":{let u=y("axis",r,e,t);return[n.argMin(y("x",r,e,t),u)]}case"Prod":{let u=y("axis",r,e,t),c=y("keepDims",r,e,t);return[n.prod(y("x",r,e,t),u,c)]}case"Cumprod":{let u=y("axis",r,e,t),c=y("exclusive",r,e,t),i=y("reverse",r,e,t);return[n.cumprod(y("x",r,e,t),u,c,i)]}case"Cumsum":{let u=y("axis",r,e,t),c=y("exclusive",r,e,t),i=y("reverse",r,e,t);return[n.cumsum(y("x",r,e,t),u,c,i)]}case"Bincount":let o=y("x",r,e,t),s=y("weights",r,e,t),a=y("size",r,e,t);return[n.bincount(o,s,a)];case"DenseBincount":{let u=y("x",r,e,t),c=y("weights",r,e,t),i=y("size",r,e,t),l=y("binaryOutput",r,e,t);return[n.denseBincount(u,c,i,l)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var lN=(r,e,t,n=Ce)=>{switch(r.op){case"ConcatV2":case"Concat":{let o=y("n",r,e,t),s=y("axis",r,e,t),a=y("tensors",r,e,t);return a=a.slice(0,o),[n.concat(a,s)]}case"Gather":{let o=y("x",r,e,t),s=y("indices",r,e,t);return[n.gather(o,n.cast(s,"int32"),0)]}case"GatherV2":{let o=y("axis",r,e,t),s=y("batchDims",r,e,t),a=y("x",r,e,t),u=y("indices",r,e,t);return[n.gather(a,n.cast(u,"int32"),o,s)]}case"Reverse":{let o=y("dims",r,e,t),s=[];for(let u=0;u<o.length;u++)o[u]&&s.push(u);let a=y("x",r,e,t);return[n.reverse(a,s)]}case"ReverseV2":{let o=y("axis",r,e,t),s=y("x",r,e,t);return[n.reverse(s,o)]}case"Slice":{let o=y("begin",r,e,t),s=y("size",r,e,t);return[n.slice(y("x",r,e,t),o,s)]}case"StridedSlice":{let o=y("begin",r,e,t),s=y("end",r,e,t),a=y("strides",r,e,t),u=y("beginMask",r,e,t),c=y("endMask",r,e,t),i=y("ellipsisMask",r,e,t),l=y("newAxisMask",r,e,t),p=y("shrinkAxisMask",r,e,t),m=y("x",r,e,t);return[n.stridedSlice(m,o,s,a,u,c,i,l,p)]}case"Pack":return ie(()=>{let o=y("axis",r,e,t),s=y("tensors",r,e,t),a=s[0].shape,u=n.squeeze(s[0]).shape,c=s.map(i=>{let l=b.arraysEqual(i.shape,a);if(!l&&!b.arraysEqual(n.squeeze(i).shape,u))throw new Error("the input tensors shape does not match");return l?i:n.reshape(i,a)});return[n.stack(c,o)]});case"Unpack":{let o=y("axis",r,e,t),s=y("tensor",r,e,t);return n.unstack(s,o)}case"Tile":{let o=y("reps",r,e,t);return[n.tile(y("x",r,e,t),o)]}case"Split":case"SplitV":{let o=y("axis",r,e,t),s=y("numOrSizeSplits",r,e,t),a=y("x",r,e,t);return n.split(a,s,o)}case"ScatterNd":{let o=y("indices",r,e,t),s=y("values",r,e,t),a=y("shape",r,e,t);return[n.scatterND(o,s,a)]}case"GatherNd":{let o=y("x",r,e,t),s=y("indices",r,e,t);return[n.gatherND(o,s)]}case"SparseToDense":{let o=y("sparseIndices",r,e,t),s=y("outputShape",r,e,t),a=y("sparseValues",r,e,t),u=y("defaultValue",r,e,t);return[n.sparseToDense(o,a,s,a.dtype===u.dtype?u:n.cast(u,a.dtype))]}case"TensorScatterUpdate":{let o=y("indices",r,e,t),s=y("values",r,e,t),a=y("tensor",r,e,t);return[n.tensorScatterUpdate(a,o,s)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var pN=(r,e,t,n=Ce)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:o,outputValues:s,emptyRowIndicator:a,reverseIndexMap:u}=n.sparse.sparseFillEmptyRows(y("indices",r,e,t),y("values",r,e,t),y("denseShape",r,e,t),y("defaultValue",r,e,t));return[o,s,a,u]}case"SparseReshape":{let{outputIndices:o,outputShape:s}=n.sparse.sparseReshape(y("inputIndices",r,e,t),y("inputShape",r,e,t),y("newShape",r,e,t));return[o,s]}case"SparseSegmentMean":return[n.sparse.sparseSegmentMean(y("data",r,e,t),y("indices",r,e,t),y("segmentIds",r,e,t))];case"SparseSegmentSum":return[n.sparse.sparseSegmentSum(y("data",r,e,t),y("indices",r,e,t),y("segmentIds",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var mN=(r,e,t,n=Ce)=>{switch(r.op){case"FFT":return[n.fft(y("x",r,e,t))];case"IFFT":return[n.ifft(y("x",r,e,t))];case"RFFT":return[n.rfft(y("x",r,e,t))];case"IRFFT":return[n.irfft(y("x",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var fN=(r,e,t,n=Ce)=>{switch(r.op){case"StaticRegexReplace":return[n.string.staticRegexReplace(y("input",r,e,t),y("pattern",r,e,t),y("rewrite",r,e,t),y("replaceGlobal",r,e,t))];case"StringNGrams":{let{nGrams:o,nGramsSplits:s}=n.string.stringNGrams(y("data",r,e,t),y("dataSplits",r,e,t),y("separator",r,e,t),y("nGramWidths",r,e,t),y("leftPad",r,e,t),y("rightPad",r,e,t),y("padWidth",r,e,t),y("preserveShortSequences",r,e,t));return[o,s]}case"StringSplit":{let{indices:o,values:s,shape:a}=n.string.stringSplit(y("input",r,e,t),y("delimiter",r,e,t),y("skipEmpty",r,e,t));return[o,s,a]}case"StringToHashBucketFast":return[n.string.stringToHashBucketFast(y("input",r,e,t),y("numBuckets",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var dN=(r,e,t,n=Ce)=>{switch(r.op){case"Cast":return[n.cast(y("x",r,e,t),y("dtype",r,e,t))];case"ExpandDims":{let o=y("axis",r,e,t);return[n.expandDims(y("x",r,e,t),o)]}case"Squeeze":{let o=y("axis",r,e,t);return[n.squeeze(y("x",r,e,t),o)]}case"Reshape":return[n.reshape(y("x",r,e,t),y("shape",r,e,t))];case"EnsureShape":return[n.ensureShape(y("x",r,e,t),y("shape",r,e,t))];case"MirrorPad":return[n.mirrorPad(y("x",r,e,t),y("padding",r,e,t),y("mode",r,e,t))];case"PadV2":case"Pad":return[n.pad(y("x",r,e,t),y("padding",r,e,t),y("constantValue",r,e,t))];case"SpaceToBatchND":{let o=y("blockShape",r,e,t),s=y("paddings",r,e,t);return[n.spaceToBatchND(y("x",r,e,t),o,s)]}case"BatchToSpaceND":{let o=y("blockShape",r,e,t),s=y("crops",r,e,t);return[n.batchToSpaceND(y("x",r,e,t),o,s)]}case"DepthToSpace":{let o=y("blockSize",r,e,t),s=y("dataFormat",r,e,t).toUpperCase();return[n.depthToSpace(y("x",r,e,t),o,s)]}case"BroadcastTo":return[n.broadcastTo(y("x",r,e,t),y("shape",r,e,t))];case"BroadcastArgs":return[n.broadcastArgs(y("s0",r,e,t),y("s1",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function E0(r,e,t,n,o=ie){let s=((a,u,c)=>{switch(a.category){case"arithmetic":return o(()=>GT(a,u,c));case"basic_math":return o(()=>zT(a,u,c));case"control":return YT(a,u,c);case"convolution":return o(()=>JT(a,u,c));case"creation":return o(()=>ZT(a,u,c));case"dynamic":return eN(a,u,c);case"evaluation":return o(()=>tN(a,u,c));case"image":return o(()=>oN(a,u,c));case"graph":return o(()=>rN(a,u,c));case"logical":return o(()=>sN(a,u,c));case"matrices":return o(()=>aN(a,u,c));case"normalization":return o(()=>iN(a,u,c));case"ragged":return o(()=>uN(a,u,c));case"reduction":return o(()=>cN(a,u,c));case"slice_join":return o(()=>lN(a,u,c));case"sparse":return o(()=>pN(a,u,c));case"spectral":return o(()=>mN(a,u,c));case"string":return o(()=>fN(a,u,c));case"transformation":return o(()=>dN(a,u,c));case"hash_table":return nN(a,u,c,n);case"custom":let i=Lm(a.op);if(i&&i.customExecutor)return i.customExecutor(new Qm(a,u,c));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,e,t);return b.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var Dl=class{constructor(e={},t={},n={},o={},s){this.weightMap=e,this.tensorArrayMap=t,this.tensorListMap=n,this.functionMap=o,this.parseNodeNameCache=s,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(e,t){return{id:e,frameName:t,iterationId:0}}set currentContext(e){this.contexts!==e&&(this.contexts=e,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let e=[];for(let t=0;t<this.contexts.length-1;t++){let n=this.contexts.slice(0,this.contexts.length-t);e.push(this.contextIdforContexts(n))}e.push(""),this._currentContextIds=e}contextIdforContexts(e){return e?e.map(t=>t.id===0&&t.iterationId===0?"":`${t.frameName}-${t.iterationId}`).join("/"):""}enterFrame(e){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,e)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let e=Object.assign({},this.contexts[this.contexts.length-1]);e.iterationId+=1,e.id=this.lastId,this.contexts.splice(-1,1,e),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(e){return this.weightMap[e]}addTensorArray(e){this.tensorArrayMap[e.id]=e}getTensorArray(e){return this.tensorArrayMap[e]}addTensorList(e){this.tensorListMap[e.id]=e}getTensorList(e){return this.tensorListMap[e]}dispose(e){for(let t in this.tensorArrayMap)this.tensorArrayMap[t].clearAndClose(e);for(let t in this.tensorListMap)this.tensorListMap[t].clearAndClose(e)}};function $0(r,e,t,n){let o=new Set,s=[],a=null,u=null,c=new Set,i=new Set(Object.keys(r).map(m=>Wt(m)[0]));n=n||[];let l=new Set(n.map(m=>Wt(m.name)[0])),p=[...e];for(;p.length>0;){let m=p.pop();if((Us(m)||iz(m)||uz(m))&&a==null&&(a=m,u=a.children.map(f=>f.name).filter(f=>o.has(f))),o.add(m.name),t[m.name]==null&&!i.has(m.name)&&!l.has(m.name)){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{c.has(f.name)||(c.add(f.name),p.push(f))})}}return{inputs:r,outputs:e,usedNodes:o,missingInputs:s,dynamicNode:a,syncInputs:u}}function hN(r,e){let{usedNodes:t,inputs:n}=e,o=Object.keys(n).map(h=>Wt(h)[0]).map(h=>r.nodes[h]),s=r.initNodes||[],a=h=>t.has(typeof h=="string"?h:h.name);function u(h){return[...new Map(h.map(x=>[x.name,x])).values()]}let c=u([...o,...r.weights,...s]).filter(a),i=u([...c,...Object.values(r.nodes)]).filter(a),l=new Map(i.map(h=>[h.name,h])),p={};for(let h of i){p[h.name]=p[h.name]||0;for(let x of h.children)a(x)||(p[x.name]=Number.POSITIVE_INFINITY),p[x.name]=(p[x.name]||0)+1}let m=Object.entries(p).filter(([,h])=>h===0).map(([h])=>h),f=[...m];for(;m.length>0;){let h=m.pop(),x=l.get(h);for(let v of x.children.filter(a))--p[v.name]===0&&(f.push(v.name),m.push(v.name))}let d=f.map(h=>l.get(h)),g=rz(d,c);return nz(g,c),g}function rz(r,e){let t=new Map(r.map(a=>[a.name,a])),n=e.map(a=>a.name),o=new Set(n);for(;n.length>0;){let a=n.pop(),u=t.get(a);for(let c of u.children)!t.has(c.name)||o.has(c.name)||(o.add(c.name),n.push(c.name))}return r.filter(a=>o.has(a.name))}var Lu=class extends Error{constructor(e){super(`NodesExecutionOrderError: ${e}`)}};function nz(r,e){let t=new Map(r.map((u,c)=>[u.name,c])),n=new Set(e.map(u=>u.name)),o=u=>n.has(typeof u=="string"?u:u.name),s=new Set(r.map(u=>u.name)),a=u=>s.has(typeof u=="string"?u:u.name);for(let u of r){for(let c of u.children.filter(a)){if(!t.has(c.name))throw new Lu(`Child ${c.name} of node ${u.name} is unreachable.`);if(t.get(u.name)>t.get(c.name))throw new Lu(`Node ${u.name} is scheduled to run after its child ${c.name}.`)}if(!o(u))for(let c of u.inputs){if(!t.has(c.name))throw new Lu(`Input ${c.name} of node ${u.name} is unreachable.`);if(t.get(c.name)>t.get(u.name))throw new Lu(`Node ${u.name} is scheduled to run before its input ${c.name}.`)}}}function gN(r){let e=new Map(r.map((u,c)=>[u.name,c])),t=Number.MAX_SAFE_INTEGER,n=r.map((u,c)=>Us(u)?t:c),o=u=>{let c=n[e.get(u.name)];return c??-1},s=r.map((u,c)=>u.children.map(o).reduce((i,l)=>Math.max(i,l),n[c])),a=new Map;for(let u=0;u<r.length;++u){let c=s[u];if(c===t)continue;let i=r[u],l=r[c];a.has(l.name)||a.set(l.name,[]),a.get(l.name).push(i)}return a}var oz=new Set(["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"]),sz=new Set(["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"]),az=new Set(["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"]);function Us(r){return oz.has(r.op)}function iz(r){return sz.has(r.op)}function uz(r){return az.has(r.op)}var Fl=class r{get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(e){let t=Object.keys(e).map(n=>e[n].map(o=>o.id));this._weightIds=[].concat(...t),this._weightMap=e}set resourceManager(e){this._resourceManager=e}get inputs(){return this._inputs.map(e=>({name:e.name,shape:e.attrParams.shape?e.attrParams.shape.value:void 0,dtype:e.attrParams.dtype?e.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(e=>({name:e.name,shape:e.attrParams.shape?e.attrParams.shape.value:void 0,dtype:e.attrParams.dtype?e.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(e=>e.signatureKey||e.name)}get outputNodes(){return this._outputs.map(e=>{let t=e.signatureKey||e.name;return e.defaultOutput?`${t}:${e.defaultOutput}`:t})}get functions(){return Object.keys(this._functions).reduce((e,t)=>(e[t]=this._functions[t].signature,e),{})}constructor(e,t){this.graph=e,this.parent=t,this.compiledMap=new Map,this.parseNodeNameCache=new Map,this._weightMap={},this.SEPARATOR=",",this._functions={},this._functionExecutorMap={},this.keepIntermediateTensors=!1,this._outputs=e.outputs,this._inputs=e.inputs,this._initNodes=e.initNodes,this._signature=e.signature,this._functions=e.functions,e.functions!=null&&Object.keys(e.functions).forEach(n=>{this._functionExecutorMap[n]=new r(e.functions[n],this)})}getCompilationKey(e,t){let n=e.map(s=>s.name).sort(),o=t.map(s=>s.name).sort();return n.join(this.SEPARATOR)+"--"+o.join(this.SEPARATOR)}compile(e,t){let n=$0(e,t,this.weightMap,this._initNodes),{missingInputs:o,dynamicNode:s,syncInputs:a}=n;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(o.length>0){let i=t.map(p=>p.name),l=Object.keys(e);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${l}]. Missing the following inputs: [${o}]`)}let u=hN(this.graph,n),c=gN(u);return{orderedNodes:u,nodeLiveUntilMap:c}}cloneAndKeepTensor(e){if(e==null)return null;let t=e.clone();return Ut(t),t}cloneTensorList(e){return e?e.map(n=>this.cloneAndKeepTensor(n)):null}cloneTensorMap(e){return Object.fromEntries(Object.entries(e).map(([t,n])=>[t,this.cloneTensorList(n)]))}execute(e,t){this.disposeIntermediateTensors(),e=this.mapInputs(e);let n=Object.keys(e).sort();this.checkInputs(e),this.checkInputShapeAndType(e),t=this.mapOutputs(t),this.checkOutputs(t);let o=n.map(m=>this.graph.nodes[Wt(m)[0]]),s=t.map(m=>Wt(m)[0]),a=new Set(s),u=s.map(m=>this.graph.nodes[m]);u.length===0&&(u=this._outputs);let c=this.getCompilationKey(o,u),i=this.compiledMap.get(c);i==null&&(i=this.compile(e,u),this.compiledMap.set(c,i));try{this.keepIntermediateTensors=$().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(m){this.keepIntermediateTensors=!1,console.warn(m.message)}let l={},p={};return ie(()=>{let m=new Dl(this.weightMap,l,p,this.functionExecutorMap,this.parseNodeNameCache),f=Object.assign({},this.weightMap);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap)),Object.keys(e).forEach(x=>{let[v,S]=Wt(x,m),N=[];N[S]=e[x],f[v]=N,this.keepIntermediateTensors&&(this.clonedTensorsMap[v]=this.cloneTensorList(N))});let d=this.getFrozenTensorIds(f),{orderedNodes:g,nodeLiveUntilMap:h}=i;for(let x of g){if(f[x.name])continue;let v=E0(x,f,m,this._resourceManager);if(b.isPromise(v))throw new Error(`The execution of the op '${x.op}' returned a promise. Please use model.executeAsync() instead.`);f[x.name]=v,this.keepIntermediateTensors&&(this.clonedTensorsMap[x.name]=this.cloneTensorList(v)),this.checkTensorForDisposalWithNodeLiveUntilInfo(x,f,m,d,a,h.get(x.name))}return this.parent==null&&m.dispose(d),t.map(x=>nt(x,f,m))})}getFrozenTensorIds(e){let t=[].concat.apply([],Object.keys(e).map(n=>e[n]).map(n=>n.map(o=>o.id)));return new Set(t)}checkTensorForDisposal(e,t,n,o,s,a,u){if(!(Us(t)||a.has(e))){for(let c of n[e])c!=null&&(u[c.id]=(u[c.id]||0)+t.children.length);for(let c of t.inputs){if(Us(c))continue;let i=i0(c.name,n,o);if(i!=null)for(let l of i){if(!l||l.kept||s.has(l.id))continue;let p=u[l.id];p===1?(l.dispose(),delete u[l.id]):p!=null&&u[l.id]--}}}}checkTensorForDisposalWithNodeLiveUntilInfo(e,t,n,o,s,a){function u(c){return Us(c)||s.has(c.name)}if(!(Us(e)||a==null))for(let c of a){if(u(c))continue;let i=i0(c.name,t,n);for(let l of i)!l||l.kept||o.has(l.id)||l.dispose()}}async executeAsync(e,t){return this._executeAsync(e,t)}disposeIntermediateTensors(){this.clonedTensorsMap&&(Object.values(this.clonedTensorsMap).forEach(e=>{for(let t of e)t&&!t.isDisposed&&t.dispose()}),this.clonedTensorsMap=null)}getIntermediateTensors(){return this.clonedTensorsMap}async _executeAsync(e,t,n=!1,o={},s={}){this.disposeIntermediateTensors(),n||(e=this.mapInputs(e),this.checkInputs(e),this.checkInputShapeAndType(e),t=this.mapOutputs(t),this.checkOutputs(t));try{this.keepIntermediateTensors=$().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(m){this.keepIntermediateTensors=!1,console.warn(m.message)}let a=new Dl(this.weightMap,o,s,this.functionExecutorMap,this.parseNodeNameCache);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap));let u=await this.executeWithControlFlow(e,a,t,n),c=t.map(m=>nt(m,u,a)),i=c.map(m=>m.id),l=Object.keys(e).map(m=>e[m].id),p=new Set([...i,...l,...this.weightIds]);return Object.values(u).forEach(m=>{m.forEach(f=>{f&&!f.isDisposed&&!p.has(f.id)&&f.dispose()})}),this.parent==null&&a.dispose(p),c}async executeFunctionAsync(e,t,n){let o=e.reduce((s,a,u)=>(s[this.inputs[u].name]=a,s),{});return this._executeAsync(o,this.outputNodes,!0,t,n)}async executeWithControlFlow(e,t,n,o){let s=Object.keys(e),a=s.map(N=>this.graph.nodes[Wt(N)[0]]),u=n.map(N=>Wt(N)[0]),c=new Set(u),i=u.map(N=>this.graph.nodes[N]);i.length===0&&(i=this._outputs);let{usedNodes:l,missingInputs:p,dynamicNode:m,syncInputs:f}=$0(e,i,this.weightMap,this._initNodes),d=[...a,...this.graph.weights,...this._initNodes||[]].map(N=>({node:N,contexts:t.currentContext})),g=Object.assign({},this.weightMap);Object.keys(e).forEach(N=>{let[k,A]=Wt(N),R=[];R[A]=e[N],g[k]=R});let h={},x=this.getFrozenTensorIds(g),v={};for(;d.length>0;){let N=this.processStack(a,d,t,g,v,x,c,h,l);await Promise.all(N)}m==null&&!o&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let S=i.filter(N=>!Us(N)&&!nt(N.name,g,t)).map(N=>N.name);if(S.length>0){let N="";throw m!=null&&(N=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${f}]`),new Error(`Cannot compute the outputs [${S}] from the provided inputs [${s}]. Consider providing the following inputs: [${p}]. ${N}`)}return g}processStack(e,t,n,o,s,a,u,c,i){let l=[];for(;t.length>0;){let p=t.pop();n.currentContext=p.contexts;let m="";if(p.node.op==="Enter"&&y("isConstant",p.node,o,n)&&([m]=Hr(p.node.name,n)),o[p.node.name]==null){let f=E0(p.node,o,n,this._resourceManager);m||([m]=Hr(p.node.name,n));let d=n.currentContext;b.isPromise(f)?l.push(f.then(g=>(o[m]=g,this.keepIntermediateTensors&&(this.clonedTensorsMap[m]=this.cloneTensorList(g)),n.currentContext=d,this.checkTensorForDisposal(m,p.node,o,n,a,u,c),this.processChildNodes(p.node,t,n,o,s,i),g))):(o[m]=f,this.keepIntermediateTensors&&(this.clonedTensorsMap[m]=this.cloneTensorList(f)),this.checkTensorForDisposal(m,p.node,o,n,a,u,c),this.processChildNodes(p.node,t,n,o,s,i))}else this.processChildNodes(p.node,t,n,o,s,i)}return l}processChildNodes(e,t,n,o,s,a){e.children.forEach(u=>{let[c]=Hr(u.name,n);s[c]||!a.has(u.name)||(u.op==="Merge"?u.inputNames.some(i=>!!nt(i,o,n))&&(s[c]=!0,t.push({contexts:n.currentContext,node:u})):u.inputNames.every(i=>!!nt(i,o,n))&&(s[c]=!0,t.push({contexts:n.currentContext,node:u})))})}dispose(){Object.keys(this.weightMap).forEach(e=>this.weightMap[e].forEach(t=>t.dispose()))}checkInputShapeAndType(e){Object.keys(e).forEach(t=>{let n=e[t],[o]=Wt(t),s=this.graph.nodes[o];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,u=a.length===n.shape.length&&n.shape.every((c,i)=>a[i]===-1||a[i]===c);b.assert(u,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${n.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&b.assert(n.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${n.dtype}`)})}mapInputs(e){var t,n;let o={};for(let s in e){let a=(n=(t=this._signature)===null||t===void 0?void 0:t.inputs)===null||n===void 0?void 0:n[s];a!=null?o[a.name]=e[s]:o[s]=e[s]}return o}checkInputs(e){let t=Object.keys(e).filter(n=>{let[o]=Wt(n);return this.graph.nodes[o]==null});if(t.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${t}] that are not part of graph`)}mapOutputs(e){return e.map(t=>{var n,o;let s=(o=(n=this._signature)===null||n===void 0?void 0:n.outputs)===null||o===void 0?void 0:o[t];return s!=null?s.name:t},{})}checkOutputs(e){e.forEach(t=>{let[n]=Wt(t);if(!this.graph.nodes[n])throw new Error(`The output '${t}' is not found in the graph`)})}};var tf=class{constructor(e={},t={}){this.hashTableNameToHandle=e,this.hashTableMap=t}addHashTable(e,t){this.hashTableNameToHandle[e]=t.handle,this.hashTableMap[t.id]=t}getHashTableHandleByName(e){return this.hashTableNameToHandle[e]}getHashTableById(e){return this.hashTableMap[e]}dispose(){for(let e in this.hashTableMap)this.hashTableMap[e].clearAndClose(),delete this.hashTableMap[e];for(let e in this.hashTableNameToHandle)this.hashTableNameToHandle[e].dispose(),delete this.hashTableNameToHandle[e]}};var cz="?tfjs-format=file",lz="model.json",rf=class{get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}constructor(e,t={},n=Ou){this.modelUrl=e,this.loadOptions=t,this.version="n/a",this.io=n,t==null&&(this.loadOptions={}),this.resourceManager=new tf}findIOHandler(){let e=this.modelUrl;if(e.load!=null)this.handler=e;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(e,this.loadOptions);else{let t=this.io.getLoadHandlers(e,this.loadOptions);if(t.length===0)t.push(this.io.browserHTTPRequest(e,this.loadOptions));else if(t.length>1)throw new Error(`Found more than one (${t.length}) load handlers for URL '${[e]}'`);this.handler=t[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let e=this.handler.load();return b.isPromise(e)?e.then(t=>t.getWeightStream==null?this.loadSync(t):this.loadStreaming(t)):this.loadSync(e)}loadSync(e){let t=this.io.decodeWeights(e.weightData,e.weightSpecs);return this.loadWithWeightMap(e,t)}async loadStreaming(e){if(e.getWeightStream==null)throw new Error("Model artifacts missing streamWeights function");let t=await pm(e.getWeightStream(),e.weightSpecs);return this.loadWithWeightMap(e,t)}loadWithWeightMap(e,t){this.artifacts=e;let n=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}if(this.signature=o,this.version=`${n.versions.producer}.${n.versions.minConsumer}`,this.executor=new Fl(Rl.Instance.transformGraph(n,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(t),this.executor.resourceManager=this.resourceManager,e.modelInitializer!=null&&e.modelInitializer.node!=null){let s=Rl.Instance.transformGraph(e.modelInitializer);this.initializer=new Fl(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializerSignature=e.initializerSignature}return!0}async save(e,t){if(typeof e=="string"){let n=this.io.getSaveHandlers(e);if(n.length===0)throw new Error(`Cannot find any save handlers for URL '${e}'`);if(n.length>1)throw new Error(`Found more than one (${n.length}) save handlers for URL '${e}'`);e=n[0]}if(e.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return e.save(this.artifacts)}addStructuredOutputNames(e){if(this.structuredOutputKeys){let t=e instanceof Re?[e]:e,n={};return t.forEach((o,s)=>n[this.structuredOutputKeys[s]]=o),n}return e}predict(e,t){let n=this.execute(e,this.outputNodes);return this.addStructuredOutputNames(n)}async predictAsync(e,t){let n=await this.executeAsync(e,this.outputNodes);return this.addStructuredOutputNames(n)}normalizeInputs(e){var t;if(!(e instanceof Re)&&!Array.isArray(e)){let s=(t=this.signature)===null||t===void 0?void 0:t.inputs;if(s!=null)for(let a in s){let u=s[a];u.resourceId!=null&&(e[a]=this.resourceIdToCapturedInput[u.resourceId])}return e}e=Array.isArray(e)?e:[e];let n=Object.keys(this.resourceIdToCapturedInput).length;if(e.length+n!==this.inputNodes.length)throw new Error(`Input tensor count mismatch, the graph model has ${this.inputNodes.length-n} non-resource placeholders, while there are ${e.length} input tensors provided.`);let o=0;return this.inputNodes.reduce((s,a)=>{var u,c,i;let l=(i=(c=(u=this.signature)===null||u===void 0?void 0:u.inputs)===null||c===void 0?void 0:c[a])===null||i===void 0?void 0:i.resourceId;return l!=null?s[a]=this.resourceIdToCapturedInput[l]:s[a]=e[o++],s},{})}normalizeOutputs(e){return e=e||this.outputNodes,Array.isArray(e)?e:[e]}executeInitializerGraph(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.execute({},[]):this.initializer.execute({},Object.keys(this.initializerSignature.outputs))}async executeInitializerGraphAsync(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.executeAsync({},[]):this.initializer.executeAsync({},Object.keys(this.initializerSignature.outputs))}setResourceIdToCapturedInput(e){if(this.resourceIdToCapturedInput={},this.initializerSignature){let t=this.initializerSignature.outputs,n=Object.keys(t);for(let o=0;o<n.length;o++){let s=n[o],a=t[s];this.resourceIdToCapturedInput[a.resourceId]=e[o]}}}execute(e,t){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(this.executeInitializerGraph()),e=this.normalizeInputs(e),t=this.normalizeOutputs(t);let n=this.executor.execute(e,t);return n.length>1?n:n[0]}async executeAsync(e,t){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(await this.executeInitializerGraphAsync()),e=this.normalizeInputs(e),t=this.normalizeOutputs(t);let n=await this.executor.executeAsync(e,t);return n.length>1?n:n[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(e){return Object.keys(e).reduce((t,n)=>(t[n]=[e[n]],t),{})}dispose(){this.executor.dispose(),this.initializer&&(this.initializer.dispose(),this.resourceIdToCapturedInput&&je(this.resourceIdToCapturedInput)),this.resourceManager.dispose()}};async function A0(r,e={},t=Ou){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");e==null&&(e={}),e.fromTFHub&&typeof r=="string"&&(r=pz(r));let n=new rf(r,e,t);return await n.load(),n}function pz(r){return r.endsWith("/")||(r=r+"/"),`${r}${lz}${cz}`}var Fi={},nf={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function xN(r,e){Fi[r]=e}function ur(r,e){if(!(r in Fi)||e!=null){let n=fz(r,e);if(n!==null)Fi[r]=n;else return console.log("Could not get context for WebGL version",r),null}let t=Fi[r];return t==null||t.isContextLost()?(delete Fi[r],ur(r)):(t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.BLEND),t.disable(t.DITHER),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SAMPLE_COVERAGE),t.enable(t.SCISSOR_TEST),t.enable(t.CULL_FACE),t.cullFace(t.BACK),Fi[r])}function mz(r){if(!$().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function fz(r,e){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let t=e??mz(r);return t.addEventListener("webglcontextlost",n=>{n.preventDefault(),delete Fi[r]},!1),$().getBool("SOFTWARE_WEBGL_ENABLED")&&(nf.failIfMajorPerformanceCaveat=!1),r===1?t.getContext("webgl",nf)||t.getContext("experimental-webgl",nf):t.getContext("webgl2",nf)}var Vs;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Vs||(Vs={}));var Tt;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(Tt||(Tt={}));var yt;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(yt||(yt={}));function Oi(r,e){return[e,r]}function yN(r,e){return r*e}function Ol(r){let e=b.sizeFromShape(r),t=Math.ceil(e/4);return b.sizeToSquarishShape(t)}function xn(r,e){return[Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(r/2))]}function bN(r,e){let[t,n]=xn(r,e);return t*n*4}function Pl(r,e){let t=r,n,o,s,a,u,c,i,l,p,m;return $().getNumber("WEBGL_VERSION")===2?(n=t.R32F,o=t.R16F,s=t.RGBA16F,a=t.RGBA32F,u=t.RED,i=4,l=1,p=t.HALF_FLOAT,m=t.FLOAT,c=t.RGBA8):(n=r.RGBA,o=r.RGBA,s=r.RGBA,a=t.RGBA,u=r.RGBA,i=4,l=4,p=e!=null?e.HALF_FLOAT_OES:null,m=r.FLOAT,c=r.RGBA),{internalFormatFloat:n,internalFormatHalfFloat:o,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:u,downloadTextureFormat:c,downloadUnpackNumChannels:i,defaultNumChannels:l,textureTypeHalfFloat:p,textureTypeFloat:m}}function q(r,e){let t=e();return $().getBool("DEBUG")&&dz(r),t}function dz(r){let e=r.getError();if(e!==r.NO_ERROR)throw new Error("WebGL Error: "+xz(r,e))}var hz=596e-10,gz=65504;function wN(r){return!!($().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||hz<Math.abs(r)&&Math.abs(r)<gz)}function xz(r,e){switch(e){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${e}`}}function Ml(r,e){return po(r,()=>r.getExtension(e),'Extension "'+e+'" not supported on this browser.')}function vN(r,e){let t=po(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(q(r,()=>r.shaderSource(t,e)),q(r,()=>r.compileShader(t)),r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(t)),new Error("Failed to compile vertex shader.");return t}function IN(r,e){let t=po(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(q(r,()=>r.shaderSource(t,e)),q(r,()=>r.compileShader(t)),$().get("ENGINE_COMPILE_ONLY"))return t;if(r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw P0(e,r.getShaderInfoLog(t)),new Error("Failed to compile fragment shader.");return t}var yz=/ERROR: [0-9]+:([0-9]+):/g;function P0(r,e){let t=yz.exec(e);if(t==null){console.log(`Couldn't parse line number in error: ${e}`),console.log(r);return}let n=+t[1],o=r.split(`
`),s=o.length.toString().length+2,a=o.map((p,m)=>b.rightPad((m+1).toString(),s)+p),u=0;for(let p=0;p<a.length;p++)u=Math.max(a[p].length,u);let c=a.slice(0,n-1),i=a.slice(n-1,n),l=a.slice(n);console.log(c.join(`
`)),console.log(e.split(`
`)[0]),console.log(`%c ${b.rightPad(i[0],u)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(l.join(`
`))}function SN(r){return po(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function CN(r,e){if(q(r,()=>r.linkProgram(e)),!$().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(e,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Failed to link vertex and fragment shaders.")}function sf(r,e){if(q(r,()=>r.validateProgram(e)),r.getProgramParameter(e,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Shader program validation failed.")}function TN(r,e){let t=po(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return q(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),q(r,()=>r.bufferData(r.ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function NN(r,e){let t=po(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return q(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t)),q(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function _N(r){return po(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function kN(r,e){let t=$().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||e<=0){let n=`[${r}x${e}]`;throw new Error("Requested texture size "+n+" is invalid.")}if(r>t||e>t){let n=`[${r}x${e}]`,o=`[${t}x${t}]`;throw new Error("Requested texture size "+n+" greater than WebGL maximum on this browser / GPU "+o+".")}}function EN(r){return po(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function M0(r,e,t,n,o,s,a){let u=r.getAttribLocation(e,t);return u===-1?!1:(q(r,()=>r.bindBuffer(r.ARRAY_BUFFER,n)),q(r,()=>r.vertexAttribPointer(u,o,r.FLOAT,!1,s,a)),q(r,()=>r.enableVertexAttribArray(u)),!0)}function bz(r,e,t){vz(r,t),q(r,()=>r.activeTexture(r.TEXTURE0+t)),q(r,()=>r.bindTexture(r.TEXTURE_2D,e))}function $N(r,e,t){return po(r,()=>r.getUniformLocation(e,t),'uniform "'+t+'" not present in program.')}function AN(r,e,t){return r.getUniformLocation(e,t)}function RN(r,e,t,n){q(r,()=>bz(r,e,n)),q(r,()=>r.uniform1i(t,n))}function af(r,e,t){q(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),q(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0))}function B0(r,e){q(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),q(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function Bl(r){let e=r.checkFramebufferStatus(r.FRAMEBUFFER);if(e!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+wz(r,e))}function wz(r,e){switch(e){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${e}`}}function po(r,e,t){let n=q(r,()=>e());if(n==null)throw new Error(t);return n}function vz(r,e){let t=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,n=e+r.TEXTURE0;if(n<r.TEXTURE0||n>t){let o=`[gl.TEXTURE0, gl.TEXTURE${t}]`;throw new Error(`textureUnit must be in ${o}.`)}}function Ws(r,e=2){return b.sizeFromShape(r.slice(0,r.length-e))}function Gs(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function Ll(r){let e=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(e=[Ws(r),...Gs(r)]),e}function DN(r,e=!1){let t=$().getNumber("WEBGL_MAX_TEXTURE_SIZE"),n=$().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");n===1/0&&$().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(n=t/2),e&&(t=t*2,n=n*2,r=r.map((u,c)=>c>=r.length-2?b.nearestLargerEven(r[c]):r[c]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=b.squeezeShape(r).newShape);let o=b.sizeFromShape(r),s=null;r.length<=1&&o<=t?s=[1,o]:r.length===2&&r[0]<=t&&r[1]<=t?s=r:r.length===3&&r[0]*r[1]<=t&&r[2]<=t?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=t&&r[1]*r[2]<=t?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=t&&r[3]<=t?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=t&&r[1]*r[2]*r[3]<=t&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>n&&Math.min(...s)<=(e?2:1)&&Math.min(...s)>0;if(s==null||a)if(e){let u=Ws(r),c=2,i=2;r.length&&([c,i]=Gs(r)),o=u*(c/2)*(i/2),s=b.sizeToSquarishShape(o).map(l=>l*2)}else s=b.sizeToSquarishShape(o);return s}function of(r){return r%2===0}function Pi(r,e){if(r=r.slice(-2),e=e.slice(-2),b.arraysEqual(r,e)||!r.length||!e.length||r[0]===0||r[1]===0||e[0]===0||e[1]===0)return!0;if(r.length!==e.length){let t=r[r.length-1],n=e[e.length-1];if(t===n||of(t)&&of(n)&&(r[0]===1||e[0]===1))return!0}return r[1]===e[1]&&of(r[0])&&of(e[0])}var D0,F0;function FN(r){if(D0==null){let e=ur(r);D0=e.getParameter(e.MAX_TEXTURE_SIZE)}return D0}function ON(r){if(F0==null){let e=ur(r);F0=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,F0)}function PN(r){if(r===0)return 0;let e,t=ur(r);return br(t,"EXT_disjoint_timer_query_webgl2")&&r===2?e=2:br(t,"EXT_disjoint_timer_query")?e=1:e=0,e}function br(r,e){return r.getExtension(e)!=null}function L0(r){try{if(ur(r)!=null)return!0}catch(e){return console.log("Error when getting WebGL context: ",e),!1}return!1}function MN(r){if(r===0)return!1;let e=ur(r);if(r===1){if(!br(e,"OES_texture_float"))return!1}else if(!br(e,"EXT_color_buffer_float"))return!1;return O0(e)}function BN(r){if(r===0)return!1;let e=ur(r);if(r===1){if(!br(e,"OES_texture_float")||!br(e,"WEBGL_color_buffer_float"))return!1}else{if(br(e,"EXT_color_buffer_float"))return O0(e);let n="EXT_color_buffer_half_float";if(br(e,n)){let o=e.getExtension(n);return Iz(e,o)}return!1}return O0(e)}function O0(r){let e=Pl(r),t=r.createTexture();r.bindTexture(r.TEXTURE_2D,t),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatFloat,1,1,0,e.textureFormatFloat,e.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(t),r.deleteFramebuffer(s),a}function Iz(r,e){let t=Pl(r,e),n=r.createTexture();r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatHalfFloat,1,1,0,t.textureFormatFloat,t.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,n,0);let u=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(n),r.deleteFramebuffer(a),u}function LN(r){return r!==2?!1:ur(r).fenceSync!=null}function yn(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&b.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the WebGL backend.`)})}var J=$();J.registerFlag("HAS_WEBGL",()=>J.getNumber("WEBGL_VERSION")>0);J.registerFlag("WEBGL_VERSION",()=>L0(2)?2:L0(1)?1:0);J.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);J.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>J.get("WEBGL_VERSION")===2);J.registerFlag("WEBGL_CPU_FORWARD",()=>!0);J.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);J.registerFlag("WEBGL_PACK",()=>J.getBool("HAS_WEBGL"));J.registerFlag("WEBGL_PACK_NORMALIZATION",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_CLIP",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_REDUCE",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_LAZILY_UNPACK",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_CONV_IM2COL",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>FN(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>ON(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=J.getNumber("WEBGL_VERSION");return r===0?0:PN(r)});J.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>J.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Yn.isMobile());J.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>MN(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>J.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:J.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));J.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>BN(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_FENCE_API_ENABLED",()=>LN(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>J.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);J.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});J.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Yn.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});J.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);J.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);J.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);J.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);J.registerFlag("WEBGL_EXP_CONV",()=>!1);J.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>J.getBool("IS_TEST"));J.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);J.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);J.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);J.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function We(){let r,e,t,n,o,s,a,u,c,i;return $().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",e="in",t="out",n="in",o="texture",s="outputColor",a="out vec4 outputColor;",u=$().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",c="",i=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",e="attribute",t="varying",n="varying",o="texture2D",s="gl_FragColor",a="",u=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,c=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,i=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:e,varyingVs:t,varyingFs:n,texture2D:o,output:s,defineOutput:a,defineSpecialNaN:u,defineSpecialInf:c,defineRound:i}}function Kr(r,e,t="index"){let n=b.computeStrides(e);return n.map((o,s)=>{let a=`int ${r[s]} = ${t} / ${o}`,u=s===n.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * ${o}`:`index -= ${r[s]} * ${o}`;return`${a}; ${u};`}).join("")}function Mi(r,e,t="index"){let n=b.computeStrides(e);return n.map((o,s)=>{let a=`int ${r[s]} = ${t} / outShapeStrides[${s}]`,u=s===n.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${u};`}).join("")}function Sz(r,e){let t=r.length,n=r.map(s=>`${e}[${s}]`),o=new Array(t-1);o[t-2]=n[t-1];for(let s=t-3;s>=0;--s)o[s]=`(${o[s+1]} * ${n[s+1]})`;return o}function UN(r,e,t="index"){let n=r.map((s,a)=>a),o=Sz(n,e);return o.map((s,a)=>{let u=`int ${r[a]} = ${t} / ${o[a]}`,c=a===o.length-1?`int ${r[a+1]} = ${t} - ${r[a]} * ${o[a]}`:`index -= ${r[a]} * ${o[a]}`;return`${u}; ${c};`}).join("")}function Uu(r){let e=b.computeStrides(r).map(t=>t.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${e[0]} + coords.y * ${e[1]} + coords.z;
  }
`}function Vu(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var cf=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:VN}=T;function WN(r,e,t){let n=[];if(r.forEach(f=>{let d=b.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?n.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(n.push(`uniform sampler2D ${f.name};`),n.push(`uniform int offset${f.name};`)),t.enableShapeUniforms){let{uniformShape:g}=lf(t.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:n.push(`uniform int ${f.name}Shape;`);break;case 2:n.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:n.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:n.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}n.push(`uniform ivec2 ${f.name}TexShape;`)}}),t.enableShapeUniforms){switch(e.logicalShape.length){case 1:n.push("uniform int outShape;");break;case 2:n.push("uniform ivec2 outShape;"),n.push("uniform int outShapeStrides;");break;case 3:n.push("uniform ivec3 outShape;"),n.push("uniform ivec2 outShapeStrides;");break;case 4:n.push("uniform ivec4 outShape;"),n.push("uniform ivec3 outShapeStrides;");break;default:break}n.push("uniform ivec2 outTexShape;")}t.customUniforms&&t.customUniforms.forEach(f=>{n.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let o=n.join(`
`),s=r.map(f=>Cz(f,e,t.packedInputs,t.enableShapeUniforms)).join(`
`),a=e.texShape,u=We(),c=_z(u),i,l,p=$z(u);return e.isPacked?(i=Tz(e.logicalShape,a,t.enableShapeUniforms),l=Ez(u)):(i=Nz(e.logicalShape,a,t.enableShapeUniforms),l=kz(u)),t.packedInputs&&(p+=Fz),[p,c,l,o,i,s,t.userCode].join(`
`)}function Gu(r,e=!1){let t=r.shapeInfo.logicalShape;switch(t.length){case 0:return qz(r,e);case 1:return jz(r,e);case 2:return Yz(r,e);case 3:return Jz(r,e);case 4:return e4(r,e);case 5:return t4(r);case 6:return r4(r);default:throw new Error(`${t.length}-D input sampling is not yet supported`)}}function GN(r,e){switch(r.shapeInfo.logicalShape.length){case 0:return Hz(r);case 1:return Kz(r,e);case 2:return Xz(r,e);case 3:return Qz(r,e);default:return Zz(r,e)}}function Cz(r,e,t=!1,n){let o="";t?o+=GN(r,n):o+=Gu(r,n);let s=r.shapeInfo.logicalShape,a=e.logicalShape;return s.length<=a.length&&(t?o+=n4(r,e):o+=o4(r,e)),o}function Tz(r,e,t){switch(r.length){case 0:return zN();case 1:return Oz(r,e,t);case 2:return Gz(r,e,t);case 3:return Mz(r,e,t);default:return Lz(r,e,t)}}function Nz(r,e,t){switch(r.length){case 0:return zN();case 1:return Pz(r,e,t);case 2:return zz(r,e,t);case 3:return Bz(r,e,t);case 4:return Uz(r,e,t);case 5:return Vz(r,e);case 6:return Wz(r,e);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function _z(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function kz(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function Ez(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function $z(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${Az}
    ${Rz}
    ${Dz}
  `}var Az=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,Rz=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,Dz=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,Fz=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function zN(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function Oz(r,e,t){let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];return n[0]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${n[1]}.0);
      }
    `:n[1]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${n[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      return 2 * (resTexRC.x * ${n[1]} + resTexRC.y);
    }
  `}function Pz(r,e,t){return e[0]===1?t?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${e[1]}.0);
      }
    `:e[1]===1?t?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${e[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      return resTexRC.x * ${e[1]} + resTexRC.y;
    }
  `}function Mz(r,e,t){if(t)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],o=Math.ceil(r[2]/2),s=o*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      int index = resTexRC.x * ${n[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec3(b, r, c);
    }
  `}function Bz(r,e,t){if(t)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${Mi(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let n=Kr(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${n}
      return ivec3(r, c, d);
    }
  `}function Lz(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],o=Math.ceil(r[r.length-1]/2),s=o*Math.ceil(r[r.length-2]/2),a=s,u="",c="b, r, c";for(let i=2;i<r.length-1;i++)a*=r[r.length-i-1],u=`
      int b${i} = index / ${a};
      index -= b${i} * ${a};
    `+u,c=`b${i}, `+c;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      int index = resTexRC.x * ${n[1]} + resTexRC.y;

      ${u}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec${r.length}(${c});
    }
  `}function Uz(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${Mi(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let n=Kr(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${n}
      return ivec4(r, c, d, d2);
    }
  `}function Vz(r,e){let t=Kr(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${e[0]},
                             ${e[1]}));

      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function Wz(r,e){let t=Kr(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function Gz(r,e,t){let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];if(b.arraysEqual(r,e))return t?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${n[0]}, ${n[1]}));
      }
    `;let o=Math.ceil(r[1]/2);return t?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));

      int index = resTexRC.x * ${n[1]} + resTexRC.y;
      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec2(r, c);
    }
  `}function zz(r,e,t){return b.arraysEqual(r,e)?t?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${e[0]}, ${e[1]}));
      }
    `:r[1]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:t?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function Bi(r){return`offset${r}`}function Hz(r){let e=r.name,t="get"+e.charAt(0).toUpperCase()+e.slice(1),n=We();return`
    vec4 ${t}() {
      return ${n.texture2D}(${e}, halfCR);
    }
  `}function qz(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`float ${n}() {return ${t};}`;let[o,s]=r.shapeInfo.texShape;if(o===1&&s===1)return`
      float ${n}() {
        return sampleTexture(${t}, halfCR);
      }
    `;let a=Bi(t);if(e)return`
    float ${n}() {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], ${a});
      return sampleTexture(${t}, uv);
    }
  `;let[u,c]=r.shapeInfo.texShape;return`
    float ${n}() {
      vec2 uv = uvFromFlat(${u}, ${c}, ${a});
      return sampleTexture(${t}, uv);
    }
  `}function Kz(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=r.shapeInfo.texShape,s=We();if(e)return`
    vec4 ${n}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${t}, uv);
    }
  `;let a=[Math.ceil(o[0]/2),Math.ceil(o[1]/2)];return`
    vec4 ${n}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${t}, uv);
    }
  `}function jz(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`
      float ${n}(int index) {
        ${zu(r)}
      }
    `;let o=r.shapeInfo.texShape,s=o[0],a=o[1];if(a===1&&s===1)return`
      float ${n}(int index) {
        return sampleTexture(${t}, halfCR);
      }
    `;let u=Bi(t);return a===1?e?`
      float ${n}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${u}) + 0.5) / float(${t}TexShape[0]));
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${n}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${u}) + 0.5) / ${s}.0);
        return sampleTexture(${t}, uv);
      }
    `:s===1?e?`
      float ${n}(int index) {
        vec2 uv = vec2((float(index + ${u}) + 0.5) / float(${t}TexShape[1]), 0.5);
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${n}(int index) {
        vec2 uv = vec2((float(index + ${u}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${t}, uv);
      }
    `:e?`
    float ${n}(int index) {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], index + ${u});
      return sampleTexture(${t}, uv);
    }
  `:`
    float ${n}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${u});
      return sampleTexture(${t}, uv);
    }
  `}function Xz(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,a=s[0],u=s[1],c=We();if(s!=null&&b.arraysEqual(t,s))return e?`
      vec4 ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);

        return ${c.texture2D}(${n}, uv);
      }
    `:`
      vec4 ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${u}.0, ${a}.0);

        return ${c.texture2D}(${n}, uv);
      }
    `;if(e)return`
    vec4 ${o}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${c.texture2D}(${n}, uv);
    }
  `;let i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],l=Math.ceil(t[1]/2);return`
    vec4 ${o}(int row, int col) {
      vec2 uv = packedUVfrom2D(${l}, ${i[0]}, ${i[1]}, row, col);
      return ${c.texture2D}(${n}, uv);
    }
  `}function Yz(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape;if(s!=null&&b.arraysEqual(t,s)){if(e)return`
      float ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${o}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${n}, uv);
    }
  `}let{newShape:a,keptDims:u}=b.squeezeShape(t),c=a;if(c.length<t.length){let m=Hu(r,c),f=["row","col"];return`
      ${Gu(m,e)}
      float ${o}(int row, int col) {
        return ${o}(${qu(f,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${t[1]}, 1)));
        ${zu(r)}
      }
    `;let i=s[0],l=s[1],p=Bi(n);return l===1?e?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${n}TexShape[0]));
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${i}.0);
      return sampleTexture(${n}, uv);
    }
  `:i===1?e?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${n}TexShape[1]), 0.5);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${l}.0, 0.5);
      return sampleTexture(${n}, uv);
    }
  `:e?`
      float ${o}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${n}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
        return sampleTexture(${n}, uv);
      }
    `:`
  float ${o}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${t[1]} + col + ${p};
    vec2 uv = uvFromFlat(${i}, ${l}, index);
    return sampleTexture(${n}, uv);
  }
`}function Qz(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(t[0]===1){let m=t.slice(1),f=[1,2],d=Hu(r,m),g=["b","row","col"];return`
        ${GN(d,e)}
        vec4 ${o}(int b, int row, int col) {
          return ${o}(${qu(g,f)});
        }
      `}let u=We();if(e)return`
    vec4 ${o}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `;let c=a[0],i=a[1],l=Math.ceil(t[2]/2),p=l*Math.ceil(t[1]/2);return`
    vec4 ${o}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${c}, ${i}, ${p}, ${l}, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `}function Jz(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=t[1]*t[2],a=t[2],{newShape:u,keptDims:c}=b.squeezeShape(t),i=u;if(i.length<t.length){let g=Hu(r,i),h=["row","col","depth"];return`
        ${Gu(g,e)}
        float ${o}(int row, int col, int depth) {
          return ${o}(${qu(h,c)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${zu(r)}
      }
    `;let l=r.shapeInfo.texShape,p=l[0],m=l[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return e?`
      float ${o}(int row, int col, int depth) {
        int stride1 = ${n}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
        float ${o}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${p}.0);
          return sampleTexture(${n}, uv);
        }
      `;if(m===a&&f==null)return e?`
      float ${o}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${n}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${t[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${p}.0);
      return sampleTexture(${n}, uv);
    }
  `;let d=Bi(n);return e?`
    float ${o}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${n}Shape[1] * ${n}Shape[2];
      int stride1 = ${n}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
      return sampleTexture(${n}, uv);
    }
    `:`
      float ${o}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${p}, ${m}, index);
        return sampleTexture(${n}, uv);
      }
  `}function Zz(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=We();if(e)return`
    vec4 ${n}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${t}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${t}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${t}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${o.texture2D}(${t}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,u=r.shapeInfo.texShape,c=[Math.ceil(u[0]/2),Math.ceil(u[1]/2)],i=c[0],l=c[1],p=Math.ceil(s[a-1]/2),m=p*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${p} + (col / 2)`;for(let g=2;g<a-1;g++)f=`int b${g}, `+f,m*=s[a-g-1],d=`b${g} * ${m} + `+d;return`
    vec4 ${n}(${f}) {
      int index = ${d};
      int texR = index / ${l};
      int texC = index - texR * ${l};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${l}, ${i});
      return ${o.texture2D}(${t}, uv);
    }
  `}function e4(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=t[3],a=t[2]*s,u=t[1]*a,{newShape:c,keptDims:i}=b.squeezeShape(t);if(c.length<t.length){let v=Hu(r,c),S=["row","col","depth","depth2"];return`
      ${Gu(v,e)}
      float ${o}(int row, int col, int depth, int depth2) {
        return ${o}(${qu(S,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${u}, ${a}, ${s}, 1)));
        ${zu(r)}
      }
    `;let l=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],f=p[1],d=`int stride2 = ${n}Shape[3];`,g=`int stride1 = ${n}Shape[2] * stride2;`,h=`int stride0 = ${n}Shape[1] * stride1;`;if(f===u&&l==null)return e?`
      float ${o}(int row, int col, int depth, int depth2) {
        ${d}
        ${g}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${n}, uv);
      }
    `;if(f===s&&l==null)return e?`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${n}Shape[1] * ${n}Shape[2], ${n}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${t[1]*t[2]}, ${t[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${n}, uv);
      }
    `;let x=Bi(n);return e?`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${g}
      ${h}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index + ${x});
      return sampleTexture(${n}, uv);
    }
  `:`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${n}, uv);
    }
  `}function t4(r){let e=r.shapeInfo.logicalShape,t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=e[4],s=e[3]*o,a=e[2]*s,u=e[1]*a,{newShape:c,keptDims:i}=b.squeezeShape(e);if(c.length<e.length){let g=Hu(r,c),h=["row","col","depth","depth2","depth3"];return`
      ${Gu(g)}
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        return ${n}(${qu(h,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${a}, ${s}, ${o})) +
          depth3;
        ${zu(r)}
      }
    `;let l=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],f=p[1];if(f===u&&l==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${o}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(f===o&&l==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]},
               ${e[2]*e[3]}, ${e[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${t}, uv);
      }
    `;let d=Bi(t);return`
    float ${n}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${a} + depth * ${s} +
          depth2 * ${o} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${t}, uv);
    }
  `}function r4(r){let e=r.shapeInfo.logicalShape,t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),{newShape:o,keptDims:s}=b.squeezeShape(e);if(o.length<e.length){let h=Hu(r,o),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Gu(h)}
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${n}(${qu(x,s)});
      }
    `}let a=e[5],u=e[4]*a,c=e[3]*u,i=e[2]*c,l=e[1]*i;if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${l}, ${i}, ${c}, ${u})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${zu(r)}
      }
    `;let p=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===l&&p==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${i}, ${c}, ${u}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(d===a&&p==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]*e[4]},
               ${e[2]*e[3]*e[4]},
               ${e[3]*e[4]},
               ${e[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${t}, uv);
      }
    `;let g=Bi(t);return`
    float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${l} + col * ${i} + depth * ${c} +
          depth2 * ${u} + depth3 * ${a} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${t}, uv);
    }
  `}function zu(r){let e=r.name,t=b.sizeFromShape(r.shapeInfo.logicalShape);return t<2?`return ${e};`:`
    for (int i = 0; i < ${t}; i++) {
      if (i == index) {
        return ${e}[i];
      }
    }
  `}function n4(r,e){let t=r.name,n=t.charAt(0).toUpperCase()+t.slice(1),o="get"+n+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=e.logicalShape.length,u=VN(r.shapeInfo.logicalShape,e.logicalShape),c=se(a),i=a-s,l,p=["x","y","z","w","u","v"];s===0?l="":a<2&&u.length>=1?l="coords = 0;":l=u.map(v=>`coords.${p[v+i]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((v,S)=>`coords.${p[S+i]}`).join(", ");let f="return outputValue;",g=b.sizeFromShape(r.shapeInfo.logicalShape)===1,x=b.sizeFromShape(e.logicalShape)===1;if(s===1&&!g&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(u.length){let v=s-2,S=s-1;u.indexOf(v)>-1&&u.indexOf(S)>-1?f="return vec4(outputValue.x);":u.indexOf(v)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":u.indexOf(S)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${o}() {
      ${c} coords = getOutputCoords();
      ${l}
      vec4 outputValue = get${n}(${m});
      ${f}
    }
  `}function o4(r,e){let t=r.name,n=t.charAt(0).toUpperCase()+t.slice(1),o="get"+n+"AtOutCoords",s=e.texShape,a=r.shapeInfo.texShape,u=r.shapeInfo.logicalShape.length,c=e.logicalShape.length;if(!r.shapeInfo.isUniform&&u===c&&r.shapeInfo.flatOffset==null&&b.arraysEqual(a,s))return`
      float ${o}() {
        return sampleTexture(${t}, resultUV);
      }
    `;let i=se(c),l=VN(r.shapeInfo.logicalShape,e.logicalShape),p=c-u,m,f=["x","y","z","w","u","v"];u===0?m="":c<2&&l.length>=1?m="coords = 0;":m=l.map(g=>`coords.${f[g+p]} = 0;`).join(`
`);let d="";return c<2&&u>0?d="coords":d=r.shapeInfo.logicalShape.map((g,h)=>`coords.${f[h+p]}`).join(", "),`
    float ${o}() {
      ${i} coords = getOutputCoords();
      ${m}
      return get${n}(${d});
    }
  `}function se(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function lf(r,e,t){let{newShape:n,keptDims:o}=b.squeezeShape(e),s=e.length,a=r&&s===3&&e[0]===1,u=a?e.slice(1):n,c=!r&&s>1&&!b.arraysEqual(e,t)&&n.length<s||a;return{useSqueezeShape:c,uniformShape:c?u:e,keptDims:o}}function Hu(r,e){let t=JSON.parse(JSON.stringify(r));return t.shapeInfo.logicalShape=e,t}function qu(r,e){return e.map(t=>r[t]).join(", ")}function qN(r,e,t,n){let o=t.map((l,p)=>{let m={logicalShape:l.shape,texShape:l.isUniform?null:l.texData.texShape,isUniform:l.isUniform,isPacked:l.isUniform?!1:l.texData.isPacked,flatOffset:null};return l.texData!=null&&l.texData.slice!=null&&l.texData.slice.flatOffset>0&&(m.flatOffset=l.texData.slice.flatOffset),{name:e.variableNames[p],shapeInfo:m}}),s=o.map(l=>l.shapeInfo),a={logicalShape:n.shape,texShape:n.texData.texShape,isUniform:!1,isPacked:n.texData.isPacked,flatOffset:null},u=WN(o,a,e),c=IN(r.gl,u),i=r.createProgram(c);return $().get("ENGINE_COMPILE_ONLY")?{program:e,fragmentShader:c,source:u,webGLProgram:i,inShapeInfos:s,outShapeInfo:a,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(i),Object.assign({program:e,fragmentShader:c,source:u,webGLProgram:i,inShapeInfos:s,outShapeInfo:a},U0(r,e,i)))}function U0(r,e,t){let n=[],o=[],s,a,u,c=null,i=null;i=r.getUniformLocation(t,"NAN",!1),$().getNumber("WEBGL_VERSION")===1&&(c=r.getUniformLocation(t,"INFINITY",!1));let l=!1;for(let p of e.variableNames){let m={name:p,uniform:r.getUniformLocation(t,p,l),offset:r.getUniformLocation(t,`offset${p}`,l)};e.enableShapeUniforms&&(m.shape=r.getUniformLocation(t,`${p}Shape`,l),m.texShape=r.getUniformLocation(t,`${p}TexShape`,l)),n.push(m)}if(e.enableShapeUniforms&&(s=r.getUniformLocation(t,"outShape",l),u=r.getUniformLocation(t,"outShapeStrides",l),a=r.getUniformLocation(t,"outTexShape",l)),e.customUniforms)for(let p of e.customUniforms)o.push(r.getUniformLocation(t,p.name,l));return{variablesLocations:n,customUniformLocations:o,infLoc:c,nanLoc:i,outShapeLocation:s,outShapeStridesLocation:u,outTexShapeLocation:a}}function HN(r,e){if(r.length!==e.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${e.length} inputs`);r.forEach((t,n)=>{let o=t.logicalShape,s=e[n],a=s.shape;if(!b.arraysEqual(o,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${o} and ${a} must match`);if(t.isUniform&&s.isUniform)return;let u=t.texShape,c=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(u,c))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${u} and ${c} must match`)})}function KN(r,e,t,n,o){e.program.enableShapeUniforms||(HN(e.inShapeInfos,t),HN([e.outShapeInfo],[n]));let s=n.texData.texture,a=n.texData.texShape;n.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(e.webGLProgram),r.bindVertexArray(e.webGLProgram.vao),$().getNumber("WEBGL_VERSION")===1&&e.infLoc!==null&&r.gl.uniform1f(e.infLoc,1/0),e.nanLoc!==null&&r.gl.uniform1f(e.nanLoc,NaN);for(let c=0;c<t.length;++c){let i=t[c],{uniform:l,offset:p,shape:m,texShape:f}=e.variablesLocations[c];if(m){let{uniformShape:d}=lf(e.program.packedInputs,i.shape,i.texData.texShape);switch(d.length){case 1:r.gl.uniform1iv(m,new Int32Array(d));break;case 2:r.gl.uniform2iv(m,new Int32Array(d));break;case 3:r.gl.uniform3iv(m,new Int32Array(d));break;case 4:r.gl.uniform4iv(m,new Int32Array(d));break;default:break}}if(f&&r.gl.uniform2i(f,i.texData.texShape[0],i.texData.texShape[1]),l!=null){if(i.isUniform){if(b.sizeFromShape(i.shape)<2)r.gl.uniform1f(l,i.uniformValues[0]);else{let d=i.uniformValues;d instanceof Float32Array||(d=new Float32Array(d)),r.gl.uniform1fv(l,d)}continue}i.texData.slice!=null&&p!=null&&r.gl.uniform1i(p,i.texData.slice.flatOffset),r.setInputMatrixTexture(i.texData.texture.texture,l,c)}}let u=e.outShapeLocation;if(u)switch(n.shape.length){case 1:r.gl.uniform1iv(u,new Int32Array(n.shape));break;case 2:r.gl.uniform2iv(u,new Int32Array(n.shape));break;case 3:r.gl.uniform3iv(u,new Int32Array(n.shape));break;case 4:r.gl.uniform4iv(u,new Int32Array(n.shape));break;default:break}if(e.outShapeStridesLocation){let c=b.computeStrides(n.shape);switch(n.shape.length){case 2:r.gl.uniform1iv(e.outShapeStridesLocation,new Int32Array(c));break;case 3:r.gl.uniform2iv(e.outShapeStridesLocation,new Int32Array(c));break;case 4:r.gl.uniform3iv(e.outShapeStridesLocation,new Int32Array(c));break;default:break}}if(e.outTexShapeLocation&&r.gl.uniform2i(e.outTexShapeLocation,n.texData.texShape[0],n.texData.texShape[1]),e.program.customUniforms&&o)for(let c=0;c<e.program.customUniforms.length;++c){let i=e.program.customUniforms[c],l=e.customUniformLocations[c],p=o[c];if(i.type==="float")r.gl.uniform1fv(l,p);else if(i.type==="vec2")r.gl.uniform2fv(l,p);else if(i.type==="vec3")r.gl.uniform3fv(l,p);else if(i.type==="vec4")r.gl.uniform4fv(l,p);else if(i.type==="int")r.gl.uniform1iv(l,p);else if(i.type==="ivec2")r.gl.uniform2iv(l,p);else if(i.type==="ivec3")r.gl.uniform3iv(l,p);else if(i.type==="ivec4")r.gl.uniform4iv(l,p);else throw Error(`uniform type ${i.type} is not supported yet.`)}r.executeProgram()}function jN(r,e,t){let n="";e.concat(t).forEach(a=>{let u=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let c=a.texData.texShape,{useSqueezeShape:i,uniformShape:l,keptDims:p}=lf(r.packedInputs,a.shape,c),m="",f="",d="";if(l.length===1&&r.packedInputs){let k=[Math.ceil(c[0]/2),Math.ceil(c[1]/2)];m=`${k[0]>1}_${k[1]>1}`}else if(l.length===2&&!r.packedInputs)f=`${l[0]>1}_${l[1]>1}`;else if(l.length>2&&!r.packedInputs){let k=b.computeStrides(l);d=`${k[0]===c[1]}_${k[k.length-1]===c[1]}`}let g=a.shape.length,h=l.length===2&&b.arraysEqual(a.shape,c),x=b.sizeFromShape(a.shape)===1,v=T.getBroadcastDims(a.shape,t.shape),S=!r.packedInputs&&g===t.shape.length&&b.arraysEqual(c,t.texData.texShape),N=r.packedInputs||l.length>2?"":`${c[0]>1}_${c[1]>1}`;n+=`${g}_${S}_${i?p:""}_${l.length}_${x}_${v}_${h}_${m}_${f}_${d}_${N}_${u}`}else{let c=a.isUniform?"uniform":a.texData.texShape;n+=`${a.shape}_${c}_${u}`}});let o=r.userCode,s=r.constructor.name;return s+="_"+n+"_"+o+`${$().getNumber("WEBGL_VERSION")}`,s}function $e(r){return $().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var pf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Vs.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=We();this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Mi(["r","c","d"],e):Kr(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${t.output} = result;
      }
    `}};var mf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Vs.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=We();this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Mi(["r","c","d"],e):Kr(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${t.output} = result;
      }
    `}};var ff=class{constructor(e){this.variableNames=["A"],this.outTexUsage=Tt.DOWNLOAD;let t=We();this.outputShape=e,this.userCode=`
      ${cf}

      void main() {
        float x = getAAtOutCoords();
        ${t.output} = encode_float(x);
      }
    `}};var df=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=Tt.DOWNLOAD;let t=We();this.outputShape=e,this.userCode=`
      ${cf}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${t.output} = encode_float(x);
      }
    `}};var i4={R:0,G:1,B:2,A:3},Ul=class{constructor(e,t=!1,n="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=We();this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length);let s="result";t&&(s="floor(result * 255. + 0.5)");let a="";for(let u=0;u<n.length;u++){let c=n[u];a+=`
          if(offset == ${u}) {
            result = values[${i4[c]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?Vu():Uu(e)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${n.length});

        flatIndex = idiv(flatIndex, ${n.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${o.texture2D}(A, uv);
          ${a}
        }
        ${o.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var hf=class{constructor(e,t=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=We();this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length);let o="",s="result";t&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let u=0;u<=1;u++){let c=a*2+u;o+=`
          localCoords = coords;
          if(localCoords[2] + ${u} < ${this.enableShapeUniforms?"outShape[2]":`${e[2]}`}) {
          localCoords[2] += ${u};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${e[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${n.texture2D}(A, uv);

            if (offset == 0) {
              result[${c}] = values[0];
            } else if (offset == 1) {
              result[${c}] = values[1];
            } else if (offset == 2) {
              result[${c}] = values[2];
            } else {
              result[${c}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?Vu():Uu(e)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${o}

          ${n.output} = ${s};
        }
    `}};function XN(r){let e=We(),t=`${e.version}
    precision highp float;
    ${e.attribute} vec3 clipSpacePos;
    ${e.attribute} vec2 uv;
    ${e.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return vN(r,t)}function YN(r){let e=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return TN(r,e)}function QN(r){let e=new Uint16Array([0,1,2,2,1,3]);return NN(r,e)}function Vl(r,e,t,n,o,s){kN(e,t);let a=_N(r),u=r.TEXTURE_2D;return q(r,()=>r.bindTexture(u,a)),q(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),q(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),q(r,()=>r.texParameteri(u,r.TEXTURE_MIN_FILTER,r.NEAREST)),q(r,()=>r.texParameteri(u,r.TEXTURE_MAG_FILTER,r.NEAREST)),$().getNumber("WEBGL_VERSION")===1?q(r,()=>r.texImage2D(u,0,n,e,t,0,o,s,null)):q(r,()=>r.texStorage2D(u,1,n,e,t)),q(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[t,e]}}function V0(r){return r.internalFormatFloat}function JN(r,e,t,n){let[o,s]=Oi(e,t);return Vl(r,o,s,V0(n),n.textureFormatFloat,r.FLOAT)}function W0(r){return r.internalFormatHalfFloat}function ZN(r,e,t,n){let[o,s]=Oi(e,t);return Vl(r,o,s,W0(n),n.textureFormatFloat,n.textureTypeHalfFloat)}function G0(r){return r.downloadTextureFormat}function e_(r,e,t,n){let[o,s]=Oi(e,t);return Vl(r,o,s,G0(n),r.RGBA,r.UNSIGNED_BYTE)}function z0(r){return r.internalFormatPackedFloat}function t_(r,e,t,n){let[o,s]=xn(e,t);return Vl(r,o,s,z0(n),r.RGBA,r.FLOAT)}function H0(r){return r.internalFormatPackedHalfFloat}function r_(r,e,t,n){let[o,s]=xn(e,t);return Vl(r,o,s,H0(n),r.RGBA,n.textureTypeHalfFloat)}function n_(r,e,t){return q(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),M0(r,e,"clipSpacePos",t,3,20,0)&&M0(r,e,"uv",t,2,20,12)}function o_(r,e,t,n,o,s){q(r,()=>r.bindTexture(r.TEXTURE_2D,e));let a,u,c;o instanceof Uint8Array?(a=new Uint8Array(t*n*4),u=r.UNSIGNED_BYTE,c=r.RGBA):(a=new Float32Array(t*n*4),u=r.FLOAT,c=s.internalFormatPackedFloat),a.set(o),$().getNumber("WEBGL_VERSION")===2?q(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t,n,r.RGBA,u,a)):q(r,()=>r.texImage2D(r.TEXTURE_2D,0,c,t,n,0,r.RGBA,u,a)),q(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function s_(r,e,t){q(r,()=>r.bindTexture(r.TEXTURE_2D,e)),t.data instanceof Uint8Array?$().getNumber("WEBGL_VERSION")===2?q(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t.width,t.height,r.RGBA,r.UNSIGNED_BYTE,t.data)):q(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,t.width,t.height,0,r.RGBA,r.UNSIGNED_BYTE,t.data)):$().getNumber("WEBGL_VERSION")===2?q(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,t)):q(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t)),q(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function a_(r,e,t,n){let o=r.createBuffer();q(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,o));let u=4*4*e*t;return q(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,u,r.STREAM_READ)),q(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,0)),q(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),o}function i_(r,e,t){let n=r,o=new Float32Array(t);return n.bindBuffer(n.PIXEL_PACK_BUFFER,e),n.getBufferSubData(n.PIXEL_PACK_BUFFER,0,o),n.bindBuffer(n.PIXEL_PACK_BUFFER,null),o}function u_(r,e,t,n){let[o,s]=Oi(e,t),a=4,u=new Uint8Array(yN(e*t,a));return q(r,()=>r.readPixels(0,0,o,s,n.downloadTextureFormat,r.UNSIGNED_BYTE,u)),new Float32Array(u.buffer)}function c_(r,e,t,n,o,s,a,u){let c=r,i=new Float32Array(bN(s,a));return c.bindBuffer(c.PIXEL_PACK_BUFFER,e),c.getBufferSubData(c.PIXEL_PACK_BUFFER,0,i),c.bindBuffer(c.PIXEL_PACK_BUFFER,null),i}function l_(r,e,t){let n=new Float32Array(e*t*4);return q(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,n)),n}var Ku=class{constructor(e){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let t=$().getNumber("WEBGL_VERSION");if(e!=null?(this.gl=e,xN(t,e)):this.gl=ur(t),e=this.gl,$().getNumber("WEBGL_VERSION")===2){let s=e;this.createVertexArray=()=>q(s,()=>s.createVertexArray()),this.bindVertexArray=a=>q(s,()=>s.bindVertexArray(a)),this.deleteVertexArray=a=>q(s,()=>s.deleteVertexArray(a)),this.getVertexArray=()=>q(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(e!=null){let s=e.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>q(e,()=>s.createVertexArrayOES()),this.bindVertexArray=a=>q(e,()=>s.bindVertexArrayOES(a)),this.deleteVertexArray=a=>q(e,()=>s.deleteVertexArrayOES(a)),this.getVertexArray=()=>q(e,()=>e.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let n="WEBGL_color_buffer_float",o="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),$().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=Ml(this.gl,s),br(this.gl,a))this.textureHalfFloatExtension=Ml(this.gl,a);else if($().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(n),br(this.gl,o))this.colorBufferHalfFloatExtension=Ml(this.gl,o);else if($().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(n="EXT_color_buffer_float",br(this.gl,n))this.colorBufferFloatExtension=this.gl.getExtension(n);else if(br(this.gl,o))this.colorBufferHalfFloatExtension=this.gl.getExtension(o);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=YN(this.gl),this.indexBuffer=QN(this.gl),this.framebuffer=EN(this.gl),this.textureConfig=Pl(this.gl,this.textureHalfFloatExtension)}get debug(){return $().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let e=this.gl;q(e,()=>e.finish()),q(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),q(e,()=>e.deleteFramebuffer(this.framebuffer)),q(e,()=>e.bindBuffer(e.ARRAY_BUFFER,null)),q(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)),q(e,()=>e.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(e,t){return this.throwIfDisposed(),JN(this.gl,e,t,this.textureConfig)}createFloat16MatrixTexture(e,t){return this.throwIfDisposed(),ZN(this.gl,e,t,this.textureConfig)}createUnsignedBytesMatrixTexture(e,t){return this.throwIfDisposed(),e_(this.gl,e,t,this.textureConfig)}uploadPixelDataToTexture(e,t){this.throwIfDisposed(),s_(this.gl,e,t)}uploadDenseMatrixToTexture(e,t,n,o){this.throwIfDisposed(),o_(this.gl,e,t,n,o,this.textureConfig)}createFloat16PackedMatrixTexture(e,t){return this.throwIfDisposed(),r_(this.gl,e,t,this.textureConfig)}createPackedMatrixTexture(e,t){return this.throwIfDisposed(),t_(this.gl,e,t,this.textureConfig)}deleteMatrixTexture(e){this.throwIfDisposed(),this.outputTexture===e&&(B0(this.gl,this.framebuffer),this.outputTexture=null),q(this.gl,()=>this.gl.deleteTexture(e))}downloadByteEncodedFloatMatrixFromOutputTexture(e,t,n){return this.downloadMatrixDriver(e,()=>u_(this.gl,t,n,this.textureConfig))}downloadPackedMatrixFromBuffer(e,t,n,o,s,a){return c_(this.gl,e,t,n,o,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(e,t){return i_(this.gl,e,t)}createBufferFromTexture(e,t,n){this.bindTextureToFrameBuffer(e);let o=a_(this.gl,t,n,this.textureConfig);return this.unbindTextureToFrameBuffer(),o}createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n;if($().getBool("WEBGL_FENCE_API_ENABLED")){let o=e,s=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),n=()=>{let a=o.clientWaitSync(s,0,0);return a===o.ALREADY_SIGNALED||a===o.CONDITION_SATISFIED},t=s}else $().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(t=this.beginQuery(),this.endQuery(),n=()=>this.isQueryAvailable(t,$().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):n=()=>!0;return{query:t,isFencePassed:n}}downloadMatrixFromPackedTexture(e,t,n){return this.downloadMatrixDriver(e,()=>l_(this.gl,t,n))}createProgram(e){this.throwIfDisposed();let t=this.gl;this.vertexShader==null&&(this.vertexShader=XN(t));let n=SN(t);q(t,()=>t.attachShader(n,this.vertexShader)),q(t,()=>t.attachShader(n,e)),CN(t,n);let o=Object.assign(n,{vao:this.createVertexArray()});return this.debug&&sf(t,o),o}buildVao(e){this.setProgram(e),this.bindVertexArray(e.vao);let t=this.gl;q(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),n_(t,e,this.vertexBuffer)}deleteProgram(e){this.throwIfDisposed(),e===this.program&&(this.program=null),e!=null&&(q(this.gl,()=>this.gl.deleteProgram(e)),this.deleteVertexArray(e.vao))}setProgram(e){this.throwIfDisposed(),this.program=e,this.program!=null&&this.debug&&sf(this.gl,this.program),q(this.gl,()=>this.gl.useProgram(e))}getUniformLocation(e,t,n=!0){return this.throwIfDisposed(),n?$N(this.gl,e,t):AN(this.gl,e,t)}getAttributeLocation(e,t){return this.throwIfDisposed(),q(this.gl,()=>this.gl.getAttribLocation(e,t))}getUniformLocationNoThrow(e,t){return this.throwIfDisposed(),this.gl.getUniformLocation(e,t)}setInputMatrixTexture(e,t,n){this.throwIfDisposed(),this.throwIfNoProgram(),RN(this.gl,e,t,n)}setOutputMatrixTexture(e,t,n){this.setOutputMatrixTextureDriver(e,n,t)}setOutputPackedMatrixTexture(e,t,n){this.throwIfDisposed();let[o,s]=xn(t,n);this.setOutputMatrixTextureDriver(e,o,s)}setOutputMatrixWriteRegion(e,t,n,o){this.setOutputMatrixWriteRegionDriver(n,e,o,t)}setOutputPackedMatrixWriteRegion(e,t,n,o){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&sf(this.gl,this.program),Bl(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let e=this.gl;if(this.debug){let t=this.getVertexArray();console.assert(t===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}q(e,()=>e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),q(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Ml(this.gl,$().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if($().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.createQuery();return n.beginQuery(o.TIME_ELAPSED_EXT,s),s}let e=this.getQueryTimerExtensionWebGL1(),t=e.createQueryEXT();return e.beginQueryEXT(e.TIME_ELAPSED_EXT,t),t}endQuery(){if($().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let t=this.gl,n=this.getQueryTimerExtensionWebGL2();t.endQuery(n.TIME_ELAPSED_EXT);return}let e=this.getQueryTimerExtensionWebGL1();e.endQueryEXT(e.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(e){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(e,$().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(e,$().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(e,t){if(t===0)return null;if(t===2){let n=this.gl;return n.getQueryParameter(e,n.QUERY_RESULT)/1e6}else{let n=this.getQueryTimerExtensionWebGL1();return n.getQueryObjectEXT(e,n.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(e,t){if(t===0)return!0;if(t===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.getQueryParameter(e,n.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let n=this.getQueryTimerExtensionWebGL1(),o=n.getQueryObjectEXT(e,n.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),o&&!this.disjoint}}pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=c4(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}addItemToPoll(e,t){if(this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),this.itemsToPoll.length>1)return;let n;"setTimeoutCustom"in $().platform&&(n=$().platform.setTimeoutCustom.bind($().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,n)}bindTextureToFrameBuffer(e){this.throwIfDisposed(),af(this.gl,e,this.framebuffer),this.debug&&Bl(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(af(this.gl,this.outputTexture,this.framebuffer),this.debug&&Bl(this.gl)):B0(this.gl,this.framebuffer)}downloadMatrixDriver(e,t){this.bindTextureToFrameBuffer(e);let n=t();return this.unbindTextureToFrameBuffer(),n}setOutputMatrixTextureDriver(e,t,n){this.throwIfDisposed();let o=this.gl;af(o,e,this.framebuffer),this.debug&&Bl(o),this.outputTexture=e,q(o,()=>o.viewport(0,0,t,n)),q(o,()=>o.scissor(0,0,t,n))}setOutputMatrixWriteRegionDriver(e,t,n,o){this.throwIfDisposed(),q(this.gl,()=>this.gl.scissor(e,t,n,o))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function c4(r){let e=0;for(;e<r.length&&r[e]();++e);return e-1}var gv={};Se(gv,{addImpl:()=>j0,bincountImpl:()=>f_,bincountReduceImpl:()=>d_,bitwiseAndImpl:()=>X0,castImpl:()=>K0,ceilImpl:()=>Y0,concatImpl:()=>Gl,equalImpl:()=>Q0,expImpl:()=>J0,expm1Impl:()=>Z0,floorDivImpl:()=>tv,floorImpl:()=>ev,gatherNdImpl:()=>h_,gatherV2Impl:()=>g_,greaterEqualImpl:()=>nv,greaterImpl:()=>rv,lessEqualImpl:()=>sv,lessImpl:()=>ov,linSpaceImpl:()=>x_,logImpl:()=>av,maxImpl:()=>y_,maximumImpl:()=>iv,minimumImpl:()=>uv,multiplyImpl:()=>zl,negImpl:()=>b_,notEqualImpl:()=>cv,prodImpl:()=>v_,raggedGatherImpl:()=>S_,raggedRangeImpl:()=>T_,raggedTensorToTensorImpl:()=>k_,rangeImpl:()=>Hl,rsqrtImpl:()=>pv,scatterImpl:()=>E_,sigmoidImpl:()=>$_,simpleAbsImpl:()=>p_,sliceImpl:()=>Yu,sparseFillEmptyRowsImpl:()=>A_,sparseReshapeImpl:()=>R_,sparseSegmentReductionImpl:()=>D_,sqrtImpl:()=>F_,squaredDifferenceImpl:()=>mv,staticRegexReplaceImpl:()=>fv,stridedSliceImpl:()=>O_,stringNGramsImpl:()=>ql,stringSplitImpl:()=>Kl,stringToHashBucketFastImpl:()=>jl,subImpl:()=>hv,tileImpl:()=>P_,topKImpl:()=>B_,transposeImpl:()=>w_,uniqueImpl:()=>Yl});function gf(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&b.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the CPU backend.`)})}function p_(r){let e=new Float32Array(r.length);for(let t=0;t<r.length;++t)e[t]=Math.abs(r[t]);return e}function Oe(r){return(e,t,n,o,s)=>{let a=T.assertAndGetBroadcastShape(e,t),u=a.length,c=b.computeStrides(a),i=b.sizeFromShape(a),l=b.getTypedArrayFromDType(s,i),p=e.length,m=t.length,f=b.computeStrides(e),d=b.computeStrides(t),g=T.getBroadcastDims(e,a),h=T.getBroadcastDims(t,a);if(g.length+h.length===0)for(let x=0;x<l.length;++x)l[x]=r(n[x%n.length],o[x%o.length]);else for(let x=0;x<l.length;++x){let v=b.indexToLoc(x,u,c),S=v.slice(-p);g.forEach(R=>S[R]=0);let N=b.locToIndex(S,p,f),k=v.slice(-m);h.forEach(R=>k[R]=0);let A=b.locToIndex(k,m,d);l[x]=r(n[N],o[A])}return[l,a]}}function ju(r){let{inputs:e,backend:t}=r,{real:n,imag:o}=e,s=t.data.get(n.dataId).values,a=t.data.get(o.dataId).values,u=t.makeTensorInfo(n.shape,"complex64"),c=t.data.get(u.dataId);return c.complexTensorInfos={real:t.makeTensorInfo(n.shape,"float32",s),imag:t.makeTensorInfo(o.shape,"float32",a)},u}function xf(r,e,t="float32"){if(t==="complex64"){let o=xf(r,e,"float32"),s=xf(r,e,"float32");return ju({inputs:{real:o,imag:s},backend:r})}let n=b.makeZerosTypedArray(b.sizeFromShape(e),t);return r.makeTensorInfo(e,t,n)}function q0(r){let{inputs:e,backend:t}=r,{x:n}=e;return t.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function m_(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.data.get(n.dataId).complexTensorInfos.real,s=t.data.get(o.dataId).values;return t.makeTensorInfo(o.shape,o.dtype,s)}function K0(r,e,t,n){if(n==="int32"){let o=Int32Array.from(r);return[e,"int32",o]}if(n==="bool"){let o=b.toTypedArray([0],t),[s,a]=Oe((u,c)=>u!==c?1:0)(e,[],r,o,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${t} to ${n}`)}function Wl(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return q0({inputs:{x:o},backend:t});let l=xf(t,o.shape,o.dtype),p=Wl({inputs:{x:o},backend:t,attrs:{dtype:"float32"}}),m=ju({inputs:{real:p,imag:l},backend:t});return t.disposeIntermediateTensorInfo(l),t.disposeIntermediateTensorInfo(p),m}if(o.dtype==="complex64"){let l=m_({inputs:{input:o},backend:t}),p=Wl({inputs:{x:l},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(l),p}if(!b.hasEncodingLoss(o.dtype,s)){let l=q0({inputs:{x:o},backend:t});return{dataId:l.dataId,shape:l.shape,dtype:s}}let a=t.data.get(o.dataId).values,[u,c,i]=K0(a,o.shape,o.dtype,s);return t.makeTensorInfo(u,c,i)}function Be(r,e,t,n){return t==null?({inputs:o,backend:s})=>{let{a,b:u}=o,c=s;gf([a,u],r);let i=c.data.get(a.dataId).values,l=c.data.get(u.dataId).values,p=a.dtype==="string"?T.fromUint8ToStringArray(i):i,m=a.dtype==="string"?T.fromUint8ToStringArray(l):l,f=n||a.dtype,[d,g]=e(a.shape,u.shape,p,m,f);return c.makeTensorInfo(g,f,d)}:({inputs:o,backend:s})=>{let{a,b:u}=o,c=s;if(a.dtype==="complex64"||u.dtype==="complex64"){let i=Wl({inputs:{x:a},backend:c,attrs:{dtype:"complex64"}}),l=c.data.get(i.dataId),p=l.complexTensorInfos.real,m=l.complexTensorInfos.imag,f=c.data.get(p.dataId).values,d=c.data.get(m.dataId).values,g=Wl({inputs:{x:u},backend:c,attrs:{dtype:"complex64"}}),h=c.data.get(g.dataId),x=h.complexTensorInfos.real,v=h.complexTensorInfos.imag,S=c.data.get(x.dataId).values,N=c.data.get(v.dataId).values,[k,A,R]=t(a.shape,u.shape,f,d,S,N),D=c.makeTensorInfo(R,"float32",k),M=c.makeTensorInfo(R,"float32",A),B=ju({inputs:{real:D,imag:M},backend:c});return c.disposeIntermediateTensorInfo(i),c.disposeIntermediateTensorInfo(g),c.disposeIntermediateTensorInfo(D),c.disposeIntermediateTensorInfo(M),B}else{let i=c.data.get(a.dataId).values,l=c.data.get(u.dataId).values,p=n||a.dtype,[m,f]=e(a.shape,u.shape,i,l,p);return c.makeTensorInfo(f,p,m)}}}function Xu(r){return(e,t,n,o,s,a)=>{let u=T.assertAndGetBroadcastShape(e,t),c=b.sizeFromShape(u),i=u.length,l=b.computeStrides(u),p=b.getTypedArrayFromDType("float32",c),m=b.getTypedArrayFromDType("float32",c),f=T.getBroadcastDims(e,u),d=T.getBroadcastDims(t,u),g=T.mergeRealAndImagArrays(n,o),h=T.mergeRealAndImagArrays(s,a),x=e.length,v=b.computeStrides(e),S=t.length,N=b.computeStrides(t);if(f.length+d.length===0)for(let k=0;k<p.length;k++){let A=k%g.length,R=k%h.length,D=r(g[A*2],g[A*2+1],h[R*2],h[R*2+1]);p[k]=D.real,m[k]=D.imag}else for(let k=0;k<p.length;k++){let A=b.indexToLoc(k,i,l),R=A.slice(-x);f.forEach(G=>R[G]=0);let D=b.locToIndex(R,x,v),M=A.slice(-S);d.forEach(G=>M[G]=0);let B=b.locToIndex(M,S,N),V=r(g[D*2],g[D*2+1],h[B*2],h[B*2+1]);p[k]=V.real,m[k]=V.imag}return[p,m,u]}}var j0=Oe((r,e)=>r+e),l4=Xu((r,e,t,n)=>({real:r+t,imag:e+n})),cDe=Be(Fr,j0,l4);function f_(r,e,t,n,o){let s=b.sizeFromShape(n),a=b.makeZerosTypedArray(o,t);for(let u=0;u<r.length;u++){let c=r[u];if(c<0)throw new Error("Input x must be non-negative!");c>=o||(s>0?a[c]+=e[u]:a[c]+=1)}return a}function d_(r,e,t,n=!1){let o=r.shape[0],s=r.shape[1],a=he([o,t],e.dtype);for(let u=0;u<o;u++)for(let c=0;c<s;c++){let i=r.get(u,c);if(i<0)throw new Error("Input x must be non-negative!");i>=t||(n?a.set(1,u,i):e.size>0?a.set(a.get(u,i)+e.get(u,c),u,i):a.set(a.get(u,i)+1,u,i))}return a}var X0=Oe((r,e)=>r&e),gDe=Be(Tn,X0);function dt(r){return(e,t,n)=>{let o=b.getArrayFromDType(t,e.length);for(let s=0;s<e.length;++s)o[s]=r(e[s],n);return o}}function yf(r,e,t){let n=dt(e);return Kt(r,n,t)}function Kt(r,e,t){return({inputs:n,attrs:o,backend:s})=>{let{x:a}=n;gf(a,r);let u=s,c=u.data.get(a.dataId).values,i;if(a.dtype==="string"){if(!Array.isArray(c))throw new Error("String tensor's value was not an instance of Array");i=T.fromUint8ToStringArray(c)}else i=c;let l=t||a.dtype,p=e(i,l,o);return u.makeTensorInfo(a.shape,l,p)}}var Y0=dt(r=>Math.ceil(r)),_De=Kt(Nn,Y0);function Gl(r,e,t,n){let o=b.getArrayFromDType(t,b.sizeFromShape(e));if(n&&t!=="string"){let s=0;r.forEach(a=>{let u=b.sizeFromShape(a.shape);o.set(a.vals,s),s+=u})}else{let s=0;r.forEach(a=>{let u=t==="string"?T.fromUint8ToStringArray(a.vals):a.vals,c=0;for(let i=0;i<a.shape[0];++i){let l=i*e[1]+s;for(let p=0;p<a.shape[1];++p)o[l+p]=u[c++]}s+=a.shape[1]})}return o}var Q0=Oe((r,e)=>r===e?1:0),FDe=Be(_n,Q0,null,"bool");var J0=dt(r=>Math.exp(r)),LDe=Kt(kn,J0,"float32");var Z0=dt(r=>Math.expm1(r)),zDe=Kt(En,Z0);var ev=dt(r=>Math.floor(r)),XDe=Kt($n,ev);var tv=Oe((r,e)=>Math.floor(r/e)),eFe=Be(An,tv,null,"int32");function h_(r,e,t,n,o,s,a,u,c){let i=he([n,s],t);for(let l=0;l<n;l++){let p=[],m=0;for(let f=0;f<o;f++){let d=r[l*o+f];m+=d*a[f],p.push(d)}if(m<0||m>=c/s)throw new Error(`Invalid indices: ${p} does not index into ${u}`);for(let f=0;f<s;f++)i.values[l*s+f]=e.get(...e.indexToLoc(m*s+f))}return i}function g_(r,e,t){let n=he(t,r.dtype);for(let o=0;o<n.size;++o){let a=n.indexToLoc(o).slice(),u=a[0],c=a[2],i=e.locToIndex([u,c]);a[2]=e.values[i];let l=r.locToIndex(a);0<=l&&l<r.values.length&&(n.values[o]=r.values[l])}return n}var rv=Oe((r,e)=>r>e?1:0),cFe=Be(Rn,rv,null,"bool");var nv=Oe((r,e)=>r>=e?1:0),dFe=Be(Dn,nv,null,"bool");var ov=Oe((r,e)=>r<e?1:0),bFe=Be(Fn,ov,null,"bool");var sv=Oe((r,e)=>r<=e?1:0),CFe=Be(On,sv,null,"bool");function x_(r,e,t){let n=(e-r)/(t-1),o=b.makeZerosTypedArray(t,"float32");o[0]=r;for(let s=1;s<o.length;s++)o[s]=o[s-1]+n;return o}var av=dt(r=>Math.log(r)),AFe=Kt(Pn,av);function y_(r,e,t,n){let o=b.getTypedArrayFromDType(n,b.sizeFromShape(t));for(let s=0;s<o.length;++s){let a=s*e,u=r[a];for(let c=0;c<e;++c){let i=r[a+c];(Number.isNaN(i)||i>u)&&(u=i)}o[s]=u}return o}var iv=Oe((r,e)=>Math.max(r,e)),BFe=Be(Mn,iv);var uv=Oe((r,e)=>Math.min(r,e)),GFe=Be(Bn,uv);var zl=Oe((r,e)=>r*e),p4=Xu((r,e,t,n)=>({real:r*t-e*n,imag:r*n+e*t})),jFe=Be(Ln,zl,p4);function b_(r,e,t){let n=b.createScalarValue(-1,t);return zl([],e,n,r,t)}var cv=Oe((r,e)=>r!==e?1:0),rOe=Be(Un,cv,null,"bool");function w_(r,e,t,n,o){let s=e.length,a=b.sizeFromShape(e),u=b.computeStrides(e),c=b.computeStrides(o),i=b.getTypedArrayFromDType(t,b.sizeFromShape(o));for(let l=0;l<a;++l){let p=b.indexToLoc(l,s,u),m=new Array(p.length);for(let d=0;d<m.length;d++)m[d]=p[n[d]];let f=b.locToIndex(m,s,c);i[f]=r[l]}return i}function v_(r,e,t,n){let[o,s]=T.computeOutAndReduceShapes(r,n),a=vt(e,"int32"),u=b.makeZerosTypedArray(b.sizeFromShape(o),a),c=b.sizeFromShape(s);for(let i=0;i<u.length;++i){let l=i*c,p=1;for(let m=0;m<c;++m)p*=t[l+m];u[i]=p}return{outVals:u,outShape:o,outDtype:a}}function m4(r,e,t){r.forEach((n,o)=>{if(n<0||n>=t){let s=b.indexToLoc(o,e.length,b.computeStrides(e)).join(",");throw new Error(`indices[${s}] = ${n} is not in [0, ${t})`)}})}function f4(r,e){for(let t=0;t<r.length;++t){let n=r[t],o=t===r.length-1?e:r[t+1].length;if(n.length===0)throw new Error("Ragged splits may not be empty");if(n[0]<0)throw new Error("Ragged splits must be non-negative");if(n[n.length-1]>o)throw new Error("Ragged splits must not point past values");for(let s=1;s<n.length;++s)if(n[s-1]>n[s])throw new Error("Ragged splits must be sorted in ascending order")}}function d4(r,e,t,n){let o=[],s=0,a=e.length-1+t.length,u=new Array(a).fill(null).map(()=>[0]);f4(t,n);let c=1;for(let i=0;i<e.length-1;++i){c*=e[i];let l=e[i+1];for(let p=1;p<c+1;++p)u[i].push(p*l)}for(let i=0;i<r.length;++i){let l=r[i],p=r[i]+1;for(let m=0;m<t.length;++m){let f=t[m],d=m+e.length-1;if(d>=0){let g=u[d],h=g[g.length-1]-f[l];for(let x=l;x<p;++x)u[d].push(f[x+1]+h)}l=f[l],p=f[p]}p!==l&&(o.push([l,p]),s+=p-l)}return{outSplits:u,valueSlices:o,numValues:s}}function h4(r){let e=[];for(let t=0;t<r.length;++t){let n=r[t].length,o=b.getArrayFromDType("int32",n);e.push(o),r[t].forEach((s,a)=>o[a]=s)}return e}function I_(r,e){let t=r.slice(0,e);for(;t.length<e;)t.push(1);for(let n=e;n<r.length;n++)t[e-1]*=r[n];return t}function g4(r,e,t,n,o,s){let a=I_(e,2)[1],u=I_(s,2)[1],c=0;for(let i of t)for(let l=i[0];l<i[1];++l){for(let p=0;p<n;++p)o[c*u+p]=r[l*a+p];++c}}function x4(r,e,t,n,o){let s=e.slice();s[0]=o;let a=b.getArrayFromDType(t,b.sizeFromShape(s)),u=r.length,c=u===0?0:u/e[0];return g4(r,e,n,c,a,s),[a,s]}function S_(r,e,t,n,o,s,a,u){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(e[0].length===0)throw new Error("Split tensors must not be scalars");let c=e[0][0]-1;if(m4(s,a,c),n.length===0)throw new Error("params.rank must be nonzero");let i=n[0],{outSplits:l,valueSlices:p,numValues:m}=d4(s,a,r,i),f=h4(l),d=x4(t,n,o,p,m);return[f,d[0],d[1]]}var C_=2147483647;function T_(r,e,t,n,o,s,a){if(e.length>1)throw new Error("starts must be a scalar or vector");if(o.length>1)throw new Error("limits must be a scalar or vector");if(a.length>1)throw new Error("deltas must be a scalar or vector");let u=e.length===0,c=o.length===0,i=a.length===0,l=[];u||l.push(e[0]),c||l.push(o[0]),i||l.push(a[0]);for(let h=1;h<l.length;++h)if(l[h]!==l[h-1])throw new Error("starts, limits, and deltas must have the same shape");let p=l.length===0?1:l[0],m=b.getArrayFromDType("int32",p+1);m[0]=0;for(let h=0;h<p;++h){let x=u?r[0]:r[h],v=c?n[0]:n[h],S=i?s[0]:s[h];if(S===0)throw new Error("Requires delta != 0");let N;if(S>0&&v<x||S<0&&v>x)N=0;else if(N=Math.ceil(Math.abs((v-x)/S)),N>C_)throw new Error(`Requires ((limit - start) / delta) <= ${C_}`);m[h+1]=m[h]+N}let f=m[p],d=b.getArrayFromDType(t,f),g=0;for(let h=0;h<p;++h){let x=m[h+1]-m[h],v=u?r[0]:r[h],S=i?s[0]:s[h];for(let N=0;N<x;++N)d[g++]=v,v+=S}return[m,d]}var kr=T.RowPartitionType,lv=class r{constructor(e,t,n,o,s,a,u,c,i,l){this.shape=e,this.shapeShape=t,this.values=n,this.valuesShape=o,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=u,this.rowPartitionValues=c,this.rowPartitionValuesShapes=i,this.rowPartitionTypes=T.getRowPartitionTypesHelper(l),this.raggedRank=T.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(e){return this.rowPartitionTypes[0]===kr.FIRST_DIM_SIZE?this.rowPartitionTypes[e+1]:this.rowPartitionTypes[e]}getRowPartitionTensor(e){return this.rowPartitionTypes[0]===kr.FIRST_DIM_SIZE?this.rowPartitionValues[e+1]:this.rowPartitionValues[e]}getMaxWidth(e){let t=this.getRowPartitionTensor(e-1);switch(this.getRowPartitionTypeByDimension(e-1)){case kr.VALUE_ROWIDS:return r.getMaxWidthValueRowID(t);case kr.ROW_SPLITS:return r.getMaxWidthRowSplit(t);default:throw new Error(`Cannot handle partition type ${kr[this.getRowPartitionTypeByDimension(e-1)]}`)}}static getMaxWidthRowSplit(e){let t=e.length;if(t===0||t===1)return 0;let n=0;for(let o=0;o<t-1;++o){let s=e[o+1]-e[o];s>n&&(n=s)}return n}static getMaxWidthValueRowID(e){let t=e.length;if(t===0)return 0;let n=0,o=e[0],s=0;for(let a=1;a<t;++a){let u=e[a];u!==o&&(o=u,s=Math.max(a-n,s),n=a)}return Math.max(t-n,s)}tensorShapeFromTensor(e,t,n=!0){if(t.length===0){if(e[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return __(e,n)}calculateOutputSize(e){let t=this.valuesShape,n=this.defaultValueShape;T.validateDefaultValueShape(n,t);let o=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=T.combineRaggedTensorToTensorShapes(this.raggedRank,o,t);a[0]<0&&(a[0]=e);for(let u=1;u<=this.raggedRank;++u)a[u]<0&&(a[u]=this.getMaxWidth(u));return a}calculateFirstParentOutputIndex(e,t,n){let o=Math.min(e,n),s=[],a=0;for(let u=0;u<o;++u,a+=t)s.push(a);for(let u=o;u<e;++u)s.push(-1);return b.assert(s.length===e,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(e,t,n,o){let s=e.length,a=[];for(let u=0;u<s-1;++u){let c=e[u+1]-e[u],i=Math.min(o,c),l=t[u];l===-1&&(i=0);for(let p=0;p<i;++p)a.push(l),l+=n;for(let p=0;p<c-i;++p)a.push(-1)}if(s>0&&a.length!==e[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(e,t,n,o){let s=e.length,a=[];if(s===0)return[];let u=0,c=e[0];if(c>=t.length)throw new Error(`Got currentValueRowId=${c}, which is not less than ${t.length}`);let i=t[c];a.push(i);for(let l=1;l<s;++l){let p=e[l];if(p===c)i>=0&&(++u,u<o?i+=n:i=-1);else{if(u=0,c=p,p>=t.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${t.length}`);i=t[p]}a.push(i)}if(a.length!==e.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(e,t,n,o){let s=this.getRowPartitionTensor(e),a=this.getRowPartitionTypeByDimension(e);switch(a){case kr.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,t,n,o);case kr.ROW_SPLITS:if(s.length-1>t.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${t.length}`);return this.calculateOutputIndexRowSplit(s,t,n,o);default:throw new Error(`Unsupported partition type: ${kr[a]}`)}}getFirstDimensionSize(){let e=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let t=this.rowPartitionTypes[0];switch(t){case kr.FIRST_DIM_SIZE:return e[0];case kr.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case kr.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${kr[t]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let t=this.getFirstDimensionSize(),n=this.calculateOutputSize(t),o=new Array(this.raggedRank+1);o[o.length-1]=1;for(let c=o.length-2;c>=0;--c)o[c]=o[c+1]*n[c+1];let s=__(n,!1),a=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(o[0]*n[0]>0){let c=this.calculateFirstParentOutputIndex(t,o[0],n[0]);for(let i=1;i<=this.raggedRank;++i)c=this.calculateOutputIndex(i-1,c,o[i],n[i]);this.setOutput(this.raggedRank,c,a,s)}return[s,a]}setOutput(e,t,n,o){if(n.length===0)return;let s=this.values,a=n,u=o.slice();u=u.slice(e+1);let c=b.sizeFromShape(u),i=t.length,l=this.defaultValue;if(l.length!==c&&l.length!==1){let d=this.defaultValueShape;ie(()=>{let g=O(l,d);l=to(g,u).dataSync()})}let p=0,m=0,f=0;for(let d=0;d<=i;++d){let g=d<i?t[d]:-1;if(g===f){++f;continue}if(m<f){let h=s.subarray(p*c),x=a.subarray(m*c),v=(f-m)*c;N_(x,h,v)}if(d>=i){let h=n.length;g=Math.floor(h/c)}if(g>f)if(this.defaultValue.length===1)a.subarray(f*c,g*c).fill(this.defaultValue[0]),f=g;else for(;g>f;){let h=a.slice(f*c);N_(h,l,c),++f}g<0?(p=d+1,m=f):(p=d,m=f,f=m+1)}}};function N_(r,e,t){for(let n=0;n<t;n++)r[n]=e[n]}function __(r,e){let t=[];for(let n of r){if(n<0){if(!e)throw new Error(`Dimension ${n} must be >= 0`);if(n<-1)throw new Error(`Dimension ${n} must be >= -1`);n=-1}t.push(n)}return t}function k_(r,e,t,n,o,s,a,u,c,i){return new lv(r,e,t,n,o,s,a,u,c,i).compute()}function Hl(r,e,t,n){let o=r===e,s=r<e&&t<0,a=e<r&&t>1;if(o||s||a)return b.makeZerosTypedArray(0,n);let u=Math.abs(Math.ceil((e-r)/t)),c=b.makeZerosTypedArray(u,n);e<r&&t===1&&(t=-1),c[0]=r;for(let i=1;i<c.length;i++)c[i]=c[i-1]+t;return c}var pv=dt(r=>1/Math.sqrt(r)),bOe=Kt(Wn,pv);function E_(r,e,t,n,o,s,a,u,c,i){let l=[n/o,o],p=r.values,m=e.values;if(n===0)return he(t,e.dtype);let f=c instanceof nr?c:he(l,e.dtype);typeof c=="string"||typeof c=="number"?f.values.fill(c):typeof c=="boolean"&&f.values.fill(+c);for(let d=0;d<s;d++){let g=[],h=0;for(let x=0;x<a;x++){let v=p[d*a+x];g.push(v),h+=v*u[x]}if(h<0||h>=n/o)throw new Error(`Invalid indices: ${g} does not index into ${t}`);for(let x=0;x<o;x++)i?f.values[h*o+x]+=m[d*o+x]:f.values[h*o+x]=e.rank===0?m[0]:m[d*o+x]}return f}var $_=dt(r=>1/(1+Math.exp(-r))),NOe=yf(Gn,r=>1/(1+Math.exp(-r)));function Yu(r,e,t,n,o){let s=rt.isSliceContinous(n,e,t),a=b.sizeFromShape(t),u=b.computeStrides(n);if(s){let p=rt.computeFlatOffset(e,u);return o==="string"?r.slice(p,p+a):r.subarray(p,p+a)}let c=o==="string"?T.fromUint8ToStringArray(r):r,i=he(n,o,c),l=he(t,o);for(let p=0;p<l.size;++p){let m=l.indexToLoc(p),f=m.map((d,g)=>d+e[g]);l.set(i.get(...f),...m)}return o==="string"?T.fromStringArrayToUint8(l.values):l.values}function A_(r,e,t,n,o,s,a){let u=e[0],c=s[0],i=new Array(c),l=new Array(u),p=e[1];if(c===0){if(u!==0)throw new Error(T.getSparseFillEmptyRowsIndicesDenseShapeMismatch(u));let h=b.getArrayFromDType(t,0),x=b.getArrayFromDType(o,0);return[h,[0,p],x,i,l]}let m=!0,f=0,d=new Array(c).fill(0);for(let h=0;h<u;++h){let x=r[h*p];if(x<0)throw new Error(T.getSparseFillEmptyRowsNegativeIndexErrorMessage(h,x));if(x>=c)throw new Error(T.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(h,x,c));++d[x],m=m&&x>=f,f=x}let g=!0;for(let h=0;h<c;++h){let x=d[h]===0;i[h]=x,g=g&&!x,d[h]=Math.max(d[h],1),h>0&&(d[h]+=d[h-1])}if(g&&m){let h=r,x=n;for(let v=0;v<u;++v)l[v]=v;return[h,[u,p],x,i,l]}else{let h=d[c-1],x=b.getArrayFromDType(t,h*p),v=b.getArrayFromDType(o,h),S=new Array(c).fill(0);for(let N=0;N<u;++N){let k=r[N*p],A=S[k],R=(k===0?0:d[k-1])+A;S[k]++;for(let D=0;D<p;++D)x[R*p+D]=r[N*p+D];v[R]=n[N],l[N]=R}for(let N=0;N<c;++N)if(S[N]===0){let A=N===0?0:d[N-1];x[A*p+0]=N;for(let R=1;R<p;++R)x[A*p+R]=0;v[A]=a}return[x,[h,p],v,i,l]}}function R_(r,e,t,n,o){let s=b.sizeFromShape(n),a=e[0],u=o.length,c=[],i=1,l=-1;for(let h=0;h<u;++h){let x=o[h];if(x===-1){if(l!==-1)throw new Error(T.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(l,h));l=h,c.push(1)}else{if(x<0)throw new Error(T.getSparseReshapeNegativeOutputDimErrorMessage(h,x));i*=x,c.push(x)}}if(l!==-1){if(i<=0)throw new Error(T.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let h=Math.trunc(s/i);if(i*h!==s)throw new Error(T.getSparseReshapeInputOutputMultipleErrorMessage(n,c));c[l]=h}if(b.sizeFromShape(c)!==s)throw new Error(T.getSparseReshapeInputOutputMismatchErrorMessage(n,c));let m=n.length,f=[];if(m>0){f[m-1]=1;for(let h=m-2;h>=0;--h)f[h]=f[h+1]*n[h+1]}let d=[];if(u>0){d[u-1]=1;for(let h=u-2;h>=0;--h)d[h]=d[h+1]*c[h+1]}let g=b.getArrayFromDType(t,a*u);for(let h=0;h<a;++h){let x=0;for(let v=0;v<m;++v)x+=r[h*m+v]*f[v];for(let v=0;v<u;++v)g[h*u+v]=Math.trunc(x/d[v]),x%=d[v]}return[g,[a,u],c]}function D_(r,e,t,n,o,s=!1,a=0){let u=n.length,c=[e[0],r.length/e[0]],i=c[1],p=u>0?o[u-1]+1:0;if(p<0)throw new Error(T.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=e.slice();m[0]=p;let f=m.reduce((S,N)=>S*N,1),d=b.getArrayFromDType(t,f);if(u===0)return p>0&&d.fill(a),[d,m];if(p<=0)throw new Error(T.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,h=1,x=0,v=o[g];for(;;){let S=0;if(h<u){if(S=o[h],v===S){++h;continue}if(v>=S)throw new Error(T.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(v<0||v>=p)throw new Error(T.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(v,p));v>x&&d.fill(a,x*i,v*i);for(let N=g;N<h;++N){let k=n[N];if(k<0||k>=c[0])throw new Error(T.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(N,n[N],c[0]));for(let A=0;A<i;A++)d[v*i+A]+=r[k*i+A]}if(s)for(let N=0;N<i;N++)d[v*i+N]/=h-g;if(g=h,++h,x=v+1,v=S,h>u)break}return x<p&&d.fill(a,x*i,p*i),[d,m]}var F_=dt(r=>Math.sqrt(r)),LOe=yf(zn,r=>Math.sqrt(r));var mv=Oe((r,e)=>{let t=r-e;return t*t}),zOe=Be(Hn,mv);var fv=dt((r,e)=>{let{pattern:t,replaceGlobal:n,rewrite:o}=e;return r.replace(new RegExp(t,n?"g":""),o)}),XOe=Kt(ri,fv);function O_(r,e,t,n){let o=he(r,e.dtype);for(let s=0;s<o.size;s++){let a=o.indexToLoc(s),u=new Array(a.length);for(let c=0;c<u.length;c++)u[c]=a[c]*t[c]+n[c];o.set(e.get(...u),...a)}return o}var dv=class{constructor(e,t,n,o,s,a){this.separator=b.encodeString(e),this.nGramWidths=t,this.leftPad=b.encodeString(n),this.rightPad=b.encodeString(o),this.padWidth=s,this.preserveShort=a}getPadWidth(e){return Math.min(this.padWidth<0?e-1:this.padWidth,e-1)}getNumNGrams(e,t){let n=this.getPadWidth(t);return Math.max(0,e+2*n-t+1)}createNGrams(e,t,n,o,s,a){for(let u=0;u<s;++u){let c=this.getPadWidth(a),i=Math.max(0,c-u),l=Math.max(0,c-(s-(u+1))),p=a-(i+l),m=t+(i>0?0:u-c),f=0;f+=i*this.leftPad.length;for(let v=0;v<p;++v)f+=e[m+v].length;f+=l*this.rightPad.length;let d=i+l+p-1;f+=d*this.separator.length,n[o+u]=new Uint8Array(f);let g=n[o+u],h=0,x=v=>v.forEach(S=>g[h++]=S);for(let v=0;v<i;++v)x(this.leftPad),x(this.separator);for(let v=0;v<p-1;++v)x(e[m+v]),x(this.separator);if(p>0){x(e[m+p-1]);for(let v=0;v<l;++v)x(this.separator),x(this.rightPad)}else{for(let v=0;v<l-1;++v)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(e,t){let n=e.length,o=t.length;if(o>0){let c=t[0];if(c!==0)throw new Error(`First split value must be 0, got ${c}`);for(let i=1;i<o;++i){let l=t[i]>=c;if(l=l&&t[i]<=n,!l)throw new Error(`Invalid split value ${t[i]}, must be in [${c}, ${n}]`);c=t[i]}if(c!==n)throw new Error(`Last split value must be data size. Expected ${n}, got ${c}`)}let s=o-1,a=b.getArrayFromDType("int32",o);if(n===0||o===0){let c=new Array(n);for(let i=0;i<=s;++i)a[i]=0;return[c,a]}a[0]=0;for(let c=1;c<=s;++c){let i=t[c]-t[c-1],l=0;this.nGramWidths.forEach(p=>{l+=this.getNumNGrams(i,p)}),this.preserveShort&&i>0&&l===0&&(l=1),a[c]=a[c-1]+l}let u=new Array(a[s]);for(let c=0;c<s;++c){let i=t[c],l=a[c];if(this.nGramWidths.forEach(p=>{let m=t[c+1]-t[c],f=this.getNumNGrams(m,p);this.createNGrams(e,i,u,l,f,p),l+=f}),this.preserveShort&&l===a[c]){let p=t[c+1]-t[c];if(p===0)continue;let m=p+2*this.padWidth;this.createNGrams(e,i,u,l,1,m)}}return[u,a]}};function ql(r,e,t,n,o,s,a,u){return new dv(t,n,o,s,a,u).compute(r,e)}function y4(r,e,t,n){if(!r.length)return;if(e.length===0){for(let s=0;s<r.length;++s)n.push(r.subarray(s,s+1));return}if(e.length===1){let s=e[0],a=r.indexOf(s);for(;a!==-1;){let u=r.subarray(0,a);(!t||u.length!==0)&&n.push(u),r=r.subarray(a+1),a=r.indexOf(s)}(!t||r.length!==0)&&n.push(r);return}let o=0;for(let s=0;s<r.length+1;s++)if(s===r.length||e.indexOf(r[s])!==-1){let a=r.subarray(o,s);(!t||a.length!==0)&&n.push(a),o=s+1}}function Kl(r,e,t){let n=r.length,o=[],s=0,a=0,u=new Array(n);for(let m=0;m<n;++m){let f=o.length;y4(r[m],e,t,o);let d=o.length-f;u[m]=d,s+=d,a=Math.max(a,d)}let c=b.getArrayFromDType("int32",s*2),i=new Array(s),l=[n,a],p=0;for(let m=0;m<n;++m)for(let f=0;f<u[m];++f)c[p*2]=m,c[p*2+1]=f,i[p]=o[p],++p;return[c,i,l]}function jl(r,e){let t=b.getArrayFromDType("int32",r.length);for(let n=0;n<r.length;++n)t[n]=b.fingerPrint64(r[n]).modulo(e).getLowBitsUnsigned();return t}var hv=Oe((r,e)=>r-e),b4=Xu((r,e,t,n)=>({real:r-t,imag:e-n})),uPe=Be(qn,hv,b4);function P_(r,e){let t=new Array(r.rank);for(let o=0;o<t.length;o++)t[o]=r.shape[o]*e[o];let n=he(t,r.dtype);for(let o=0;o<n.values.length;++o){let s=n.indexToLoc(o),a=new Array(r.rank);for(let c=0;c<a.length;c++)a[c]=s[c]%r.shape[c];let u=r.locToIndex(a);n.values[o]=r.values[u]}return n}var Xl=(r,e)=>{let t=e.value-r.value;return t===0?r.index-e.index:t};function M_(r,e,t=0,n=r.length-1){for(;n>t;){if(n-t>600){let u=n-t+1,c=e-t+1,i=Math.log(u),l=.5*Math.exp(2*i/3),p=.5*Math.sqrt(i*l*(u-l)/u)*Math.sign(c-u/2),m=Math.max(t,Math.floor(e-c*l/u+p)),f=Math.min(n,Math.floor(e+(u-c)*l/u+p));M_(r,e,m,f)}let o=r[e],s=t,a=n;for(b.swap(r,t,e),Xl(r[n],o)>0&&b.swap(r,t,n);s<a;){for(b.swap(r,s,a),s++,a--;Xl(r[s],o)<0;)s=s+1;for(;Xl(r[a],o)>0;)a=a-1}Xl(r[t],o)===0?b.swap(r,t,a):(a=a+1,b.swap(r,a,n)),a<=e&&(t=a+1),e<=a&&(n=a-1)}}function B_(r,e,t,n,o){let s=e[e.length-1],[a,u]=[r.length/s,s],c=b.getTypedArrayFromDType(t,a*n),i=b.getTypedArrayFromDType("int32",a*n);for(let p=0;p<a;p++){let m=p*u,f=r.subarray(m,m+u),d=new Array(f.length);f.forEach((v,S)=>d[S]={value:v,index:S}),n<d.length&&(M_(d,n),d=d.slice(0,n)),o&&d.sort(Xl);let g=p*n,h=c.subarray(g,g+n),x=i.subarray(g,g+n);for(let v=0;v<n;v++)h[v]=d[v].value,x[v]=d[v].index}let l=e.slice();return l[l.length-1]=n,[he(l,t,c),he(l,"int32",i)]}function Yl(r,e,t,n){let o=b.parseAxisParam(e,t)[0],s=[1,t[0],1];for(let d=0;d<o;d++)s[0]*=t[d];s[1]=t[o];for(let d=o+1;d<t.length;d++)s[2]*=t[d];let a=new Map,u=new Int32Array(t[o]),c=new nr(s,n,r),i=[],l=s[0]===1&&s[2]===1;for(let d=0;d<t[o];d++){let g;if(l)g=r[d].toString();else{let x=[];for(let v=0;v<s[0];v++)for(let S=0;S<s[2];S++)x.push(c.get(v,d,S));g=x.join(",")}let h=a.get(g);if(h!=null)u[d]=h;else{let x=a.size;a.set(g,x),u[d]=x,i.push(d)}}let p=s.slice();p[1]=a.size;let m=new nr(p,n);i.forEach((d,g)=>{for(let h=0;h<s[0];h++)for(let x=0;x<s[2];x++)m.set(c.get(h,d,x),h,g,x)});let f=t.slice();return f[o]=p[1],{outputValues:m.values,outputShape:f,indices:u}}var{addImpl:L_,bincountImpl:bf,bincountReduceImpl:U_,bitwiseAndImpl:V_,castImpl:W_,ceilImpl:G_,concatImpl:z_,equalImpl:H_,expImpl:q_,expm1Impl:K_,floorImpl:j_,gatherNdImpl:X_,gatherV2Impl:Y_,greaterImpl:Q_,greaterEqualImpl:J_,lessImpl:Z_,lessEqualImpl:e1,linSpaceImpl:t1,logImpl:r1,maxImpl:n1,maximumImpl:o1,minimumImpl:s1,multiplyImpl:a1,negImpl:i1,notEqualImpl:u1,prodImpl:c1,raggedGatherImpl:l1,raggedRangeImpl:p1,raggedTensorToTensorImpl:m1,rangeImpl:f1,rsqrtImpl:d1,scatterImpl:h1,sigmoidImpl:g1,simpleAbsImpl:wf,sliceImpl:x1,sparseFillEmptyRowsImpl:y1,sparseReshapeImpl:b1,sparseSegmentReductionImpl:vf,sqrtImpl:w1,staticRegexReplaceImpl:v1,stridedSliceImpl:I1,stringNGramsImpl:S1,stringSplitImpl:C1,stringToHashBucketFastImpl:T1,subImpl:N1,tileImpl:_1,topKImpl:k1,transposeImpl:Li,uniqueImpl:E1}=gv;function xv(r,e){return["x","y","z","w","u","v"].slice(0,e).map(t=>`${r}.${t}`)}function Xe(r,e){return e===1?[r]:xv(r,e)}function $1(r,e){if(r===1)return"rc";let t="";for(let n=0;n<r;n++)t+=e[n],n<r-1&&(t+=",");return t}var If=class{constructor(e){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.enableShapeUniforms=$e(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let t=Xe("rc",this.rank),n=se(this.rank),o=this.getOutOfBoundsCondition(t),s=this.getSetup(t),a=this.getOutput(t);this.userCode=`
        void main() {
          ${n} rc = getOutputCoords();

          if(${o}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(e){let t=[];for(let n=0;n<=1;n++)for(let o=0;o<=1;o++){let s=`${n===0?"r":"rp1"}, ${o===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${e[e.length-1-a]},`+s;t.push(s)}return t}getOutOfBoundsCondition(e){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let t="";for(let n=this.rank-2;n<this.rank;n++)t+=`${e[n]} >= ${this.enableShapeUniforms?`outShape[${n}]`:this.outputShape[n]}`,n<this.rank-1&&(t+="||");return t}getSetup(e){if(this.rank===1)return"";let t=e.slice(-2),n=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],o=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${t[0]};
      int c = ${t[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${n};
      bool rEdge = rp1 >= ${o};
    `}getOutput(e){let t=this.getSourceCoordsArr(e);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${t[0]}),
            cEdge ? 0. : getA(${t[1]}),
            rEdge ? 0. : getA(${t[2]}),
            rEdge || cEdge ? 0. : getA(${t[3]})`}};var Qu=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length);let n="";for(let o=0;o<4;o++){let s="thisRC = rc;";o%2===1&&(s+="thisRC.z += 1;"),o>1&&(s+="thisRC.y += 1;"),n+=`
        ${s}
        ${o>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${o}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${o>0?"}":""}
      `}this.userCode=`
      ${w4(t,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?Vu():Uu(e)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":e[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":e[2]};

        ${n}

        setOutput(result);
      }
    `}};function w4(r,e){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${e?UN(["r","c","d"],"inputShape"):Kr(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var Sf=class{constructor(e){this.gpgpu=e,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(e,t,n){let o=R1(t,n),s=D1(e,o,n);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=A1(e,o,this.gpgpu.gl,this.gpgpu.textureConfig,n);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let c=this.freeTextures[s].pop();return this.usedTextures[s].push(c),c}let u;return o===yt.PACKED_2X2_FLOAT32?u=this.gpgpu.createPackedMatrixTexture(e[0],e[1]):o===yt.PACKED_2X2_FLOAT16?u=this.gpgpu.createFloat16PackedMatrixTexture(e[0],e[1]):o===yt.UNPACKED_FLOAT32?u=this.gpgpu.createFloat32MatrixTexture(e[0],e[1]):o===yt.UNPACKED_FLOAT16?u=this.gpgpu.createFloat16MatrixTexture(e[0],e[1]):o===yt.PACKED_4X1_UNSIGNED_BYTE&&(u=this.gpgpu.createUnsignedBytesMatrixTexture(e[0],e[1])),this.usedTextures[s].push(u),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),u}releaseTexture(e,t,n,o){if(this.freeTextures==null)return;let s=R1(n,o),a=D1(t,s,o);a in this.freeTextures||(this.freeTextures[a]=[]);let u=A1(t,s,this.gpgpu.gl,this.gpgpu.textureConfig,o),c=$().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");c!==-1&&this._numBytesAllocated>c?(this.gpgpu.deleteMatrixTexture(e.texture),this._numBytesAllocated-=u):(this.freeTextures[a].push(e),this.numFreeTextures++,this._numBytesFree+=u),this.numUsedTextures--;let i=this.usedTextures[a],l=i&&i.indexOf(e);if(l==null||l<0)throw new Error("Cannot release a texture that was never provided by this texture manager");i[l]=i[i.length-1],i.pop(),this.log()}log(){if(!this.logEnabled)return;let e=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${e})`);let t=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*t)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let e in this.freeTextures)this.freeTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});for(let e in this.usedTextures)this.usedTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function v4(r,e){let t=r;if(e===t.R32F)return 4;if(e===t.R16F)return 2;if(e===t.RGBA32F)return 16;if(e===r.RGBA)return 16;if(e===t.RGBA16F)return 8;if(e===t.RGBA8)return 4;throw new Error(`Unknown internal format ${e}`)}function A1(r,e,t,n,o){let s=I4(e,n),a;if(o){let[c,i]=xn(r[0],r[1]);a=c*i}else{let[c,i]=Oi(r[0],r[1]);a=c*i}let u=v4(t,s);return a*u}function I4(r,e){switch(r){case yt.PACKED_2X2_FLOAT32:return z0(e);case yt.PACKED_2X2_FLOAT16:return H0(e);case yt.UNPACKED_FLOAT32:return V0(e);case yt.UNPACKED_FLOAT16:return W0(e);case yt.PACKED_4X1_UNSIGNED_BYTE:return G0(e);default:throw new Error(`Unknown physical texture type ${r}`)}}function S4(r){return $().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?yt.PACKED_2X2_FLOAT32:yt.UNPACKED_FLOAT32:r?yt.PACKED_2X2_FLOAT16:yt.UNPACKED_FLOAT16}function R1(r,e){if(r===Tt.UPLOAD)return yt.PACKED_2X2_FLOAT32;if(r===Tt.RENDER||r==null)return S4(e);if(r===Tt.DOWNLOAD||r===Tt.PIXELS)return yt.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function D1(r,e,t){return`${r[0]}_${r[1]}_${e}_${t}`}var bt=class{constructor(e,t){this.variableNames=["A"],this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${t}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},it="if (isnan(x)) return x;",F1="return x;",yv="return abs(x);";var O1="return (x >= 0.0) ? x : (exp(x) - 1.0);",P1=it+`
  return (x < 0.0) ? 0.0 : x;
`,M1=it+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,bn="return x;",B1="return 1.0 / (1.0 + exp(-1.0 * x));";var U1="return x;",V1=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,W1=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,G1=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,z1="return 1.0 / (1.0 + exp(-1.0 * x));",jt=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${t}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var Cf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length);let t=e.length,n=Xe("rc",t),o=se(t),s=$1(t,n),a=n.slice(-2),u=t<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${o} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${u}));
      }
    `}};var T4=zr.whereImpl,N4=1e-7,_4=1e-4,Tf={};function k4(r){return r in Tf||(Tf[r]={}),Tf[r]}var E4=$().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),$4=600;function A4(){return $().global.screen==null?1024:$().global.screen.height*$().global.screen.width*window.devicePixelRatio*$4/1024/1024}var Ql=class r extends Yr{nextDataId(){return r.nextDataId++}constructor(e){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!$().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let t;if(e!=null){if(e instanceof Ku)t=e;else{let n=ur($().getNumber("WEBGL_VERSION"),e);t=new Ku(n)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let n=ur($().getNumber("WEBGL_VERSION"));t=new Ku(n),this.binaryCache=k4($().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=t,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Sf(this.gpgpu),this.numMBBeforeWarning=A4(),this.texData=new vo(this,Tr())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(e,t,n,o,s,a){let u=this.makeTensorInfo(t,n),c=this.texData.get(u.dataId);c.isPacked=!1,c.texture={texture:e,texShape:[o,s]},c.texShape=[o,s];let i=Ll(t),l=new Ul(i,!1,a),p=this.runWebGLProgram(l,[u],n,[[o,s]]);return p.shape=t,c.texture=null,this.disposeIntermediateTensorInfo(u),p.dataId}write(e,t,n){if(($().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||$().getBool("DEBUG"))&&this.checkNumericalProblems(e),n==="complex64"&&e!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let o={id:this.nextDataId()};return this.texData.set(o,{shape:t,dtype:n,values:e,usage:Tt.UPLOAD,refCount:1}),o}refCount(e){return this.texData.has(e)?this.texData.get(e).refCount:0}incRef(e){let t=this.texData.get(e);t.refCount++}decRef(e){if(this.texData.has(e)){let t=this.texData.get(e);t.refCount--}}move(e,t,n,o,s){if($().getBool("DEBUG")&&this.checkNumericalProblems(t),o==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(e,{shape:n,dtype:o,values:t,usage:Tt.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}readSync(e){let t=this.texData.get(e),{values:n,dtype:o,complexTensorInfos:s,slice:a,shape:u,isPacked:c}=t;if(a!=null){let m;c?m=new jt(u,bn):m=new bt(u,bn);let f=this.runWebGLProgram(m,[{dataId:e,shape:u,dtype:o}],o),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(n!=null)return this.convertAndCacheOnCPU(e);if(o==="string")return n;let i=this.activeTimers!=null,l;i&&(l=b.now());let p;if(o==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);p=T.mergeRealAndImagArrays(m,f)}else p=this.getValuesFromTexture(e);return i&&(this.downloadWaitMs+=b.now()-l),this.convertAndCacheOnCPU(e,p)}async read(e){if(this.pendingRead.has(e)){let d=this.pendingRead.get(e);return new Promise(g=>d.push(g))}let t=this.texData.get(e),{values:n,shape:o,slice:s,dtype:a,complexTensorInfos:u,isPacked:c}=t;if(s!=null){let d;c?d=new jt(o,bn):d=new bt(o,bn);let g=this.runWebGLProgram(d,[{dataId:e,shape:o,dtype:a}],a),h=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),h}if(n!=null)return this.convertAndCacheOnCPU(e);if($().getBool("DEBUG")&&!$().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&$().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let i=null,l;if(a!=="complex64"&&$().get("WEBGL_BUFFER_SUPPORTED")){l=this.decode(e);let d=this.texData.get(l.dataId);i=this.gpgpu.createBufferFromTexture(d.texture.texture,...Ol(o))}this.pendingRead.set(e,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(a==="complex64"){let d=await Promise.all([this.read(u.real.dataId),this.read(u.imag.dataId)]),g=d[0],h=d[1];p=T.mergeRealAndImagArrays(g,h)}else if(i==null)p=this.getValuesFromTexture(e);else{let d=b.sizeFromShape(o);p=this.gpgpu.downloadFloat32MatrixFromBuffer(i,d)}if(l!=null&&this.disposeIntermediateTensorInfo(l),i!=null){let d=this.gpgpu.gl;q(d,()=>d.deleteBuffer(i))}let m=this.convertAndCacheOnCPU(e,p),f=this.pendingRead.get(e);return this.pendingRead.delete(e),f.forEach(d=>d(m)),this.pendingDisposal.has(e)&&(this.pendingDisposal.delete(e),this.disposeData(e)&&Tr().removeDataId(e,this),this.pendingDeletes--),m}readToGPU(e,t={}){let n=this.texData.get(e),{values:o,shape:s,slice:a,dtype:u,isPacked:c,texture:i}=n;if(u==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;c?f=new jt(s,bn):f=new bt(s,bn);let d=this.runWebGLProgram(f,[{dataId:e,shape:s,dtype:u}],u),g=this.readToGPU(d,t);return this.disposeIntermediateTensorInfo(d),g}if(i==null)throw o!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let l=this.decode(e,t.customTexShape),p=Tr().makeTensorFromTensorInfo(l),m=this.texData.get(l.dataId);return Object.assign({tensorRef:p},m.texture)}bufferSync(e){let t=this.readSync(e.dataId);if(e.dtype==="string")try{let n=t.map(o=>b.decodeString(o));return he(e.shape,e.dtype,n)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return he(e.shape,e.dtype,t)}checkNumericalProblems(e){if(e!=null)for(let t=0;t<e.length;t++){let n=e[t];if(!wN(n))throw $().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${n} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${n} cannot be represented on this device.`)}}getValuesFromTexture(e){let{shape:t,dtype:n,isPacked:o}=this.texData.get(e),s=b.sizeFromShape(t);if($().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(e),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...Ol(t)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=$().getBool("WEBGL_PACK")&&o===!0,u=a?Ll(t):t,c=a?new df(u):new ff(u),i=this.runWebGLProgram(c,[{shape:u,dtype:n,dataId:e}],"float32"),l=this.texData.get(i.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(l.texture.texture,l.texShape[0],l.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(i),p}timerAvailable(){return $().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(e){let t=this.activeTimers,n=[],o=!1;this.programTimersStack==null?(this.programTimersStack=n,o=!0):this.activeTimers.push(n),this.activeTimers=n,e();let s=b.flatten(this.activeTimers.map(c=>c.query)).filter(c=>c!=null),a=b.flatten(this.activeTimers.map(c=>c.name)).filter(c=>c!=null);this.activeTimers=t,o&&(this.programTimersStack=null);let u={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if($().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let c=await Promise.all(s);u.kernelMs=b.sum(c),u.getExtraProfileInfo=()=>c.map((i,l)=>({name:a[l],ms:i})).map(i=>`${i.name}: ${i.ms}`).join(", ")}else u.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,u})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return $().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(e){return $().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),e):(e.endMs=b.now(),e)}async getQueryTime(e){if($().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(e);let t=e;return t.endMs-t.startMs}disposeData(e,t=!1){if(this.pendingDisposal.has(e))return!1;if(!this.texData.has(e))return!0;if(t?this.texData.get(e).refCount=0:this.texData.get(e).refCount--,!t&&this.texData.get(e).refCount>0)return!1;if(this.pendingRead.has(e))return this.pendingDisposal.add(e),this.pendingDeletes++,!1;this.releaseGPUData(e);let{complexTensorInfos:n}=this.texData.get(e);return n!=null&&(this.disposeData(n.real.dataId,t),this.disposeData(n.imag.dataId,t)),this.texData.delete(e),!0}releaseGPUData(e){let{texture:t,dtype:n,texShape:o,usage:s,isPacked:a,slice:u}=this.texData.get(e),c=u&&u.origDataId||e,i=this.dataRefCount.get(c);i>1?this.dataRefCount.set(c,i-1):(this.dataRefCount.delete(c),t!=null&&(this.numBytesInGPU-=this.computeBytes(o,n),this.textureManager.releaseTexture(t,o,s,a)));let l=this.texData.get(e);l.texture=null,l.texShape=null,l.isPacked=!1,l.slice=null}getTexture(e){return this.uploadToGPU(e),this.texData.get(e).texture.texture}getDataInfo(e){return this.texData.get(e)}shouldExecuteOnCPU(e,t=E4){return $().getBool("WEBGL_CPU_FORWARD")&&e.every(n=>this.texData.get(n.dataId).texture==null&&b.sizeFromShape(n.shape)<t)}getGPGPUContext(){return this.gpgpu}where(e){T.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let t=e.dataSync();return T4(e.shape,t)}packedUnaryOp(e,t,n){let o=new jt(e.shape,t),s=this.compileAndRun(o,[e],n);return Tr().makeTensorFromTensorInfo(s)}abs(e){if(this.shouldExecuteOnCPU([e])&&e.dtype!=="complex64"){let o=wf(this.texData.get(e.dataId).values);return this.makeOutput(e.shape,e.dtype,o)}if($().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(e,yv,e.dtype);let t=new bt(e.shape,yv),n=this.compileAndRun(t,[e]);return Tr().makeTensorFromTensorInfo(n)}makeTensorInfo(e,t,n){let o;if(t==="string"&&n!=null&&n.length>0&&b.isString(n[0])){let s=n.map(a=>b.encodeString(a));o=this.write(s,e,t)}else o=this.write(n,e,t);return this.texData.get(o).usage=null,{dataId:o,shape:e,dtype:t}}makeOutput(e,t,n){return Tr().makeTensorFromTensorInfo(this.makeTensorInfo(e,t,n),this)}unpackTensor(e){let t=new Cf(e.shape);return this.runWebGLProgram(t,[e],e.dtype)}packTensor(e){let t=new If(e.shape);return this.runWebGLProgram(t,[e],e.dtype,null,!0)}packedReshape(e,t){let n=[Ws(e.shape),...Gs(e.shape)],o={dtype:e.dtype,shape:n,dataId:e.dataId},s=[Ws(t),...Gs(t)],a=new Qu(s,n),u=!0,c=[n],i=this.runWebGLProgram(a,[o],e.dtype,c,u);return{dataId:i.dataId,shape:t,dtype:i.dtype}}decode(e,t){let n=this.texData.get(e),{isPacked:o,shape:s,dtype:a}=n;if(t!=null){let m=b.sizeFromShape(s),f=t[0]*t[1]*4;b.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let u=Ll(s),c;o?c=new mf(u):c=new pf(u);let i=!0,l=[t??Ol(u)],p=this.runWebGLProgram(c,[{shape:u,dtype:a,dataId:e}],a,l,i,t);return{dtype:a,shape:s,dataId:p.dataId}}runWebGLProgram(e,t,n,o,s=!1,a){let u=this.makeTensorInfo(e.outputShape,n),c=this.texData.get(u.dataId);if(e.packedOutput&&(c.isPacked=!0),e.outPackingScheme===Vs.DENSE){let x=a??Ol(e.outputShape);c.texShape=x.map(v=>v*2)}if(e.outTexUsage!=null&&(c.usage=e.outTexUsage),b.sizeFromShape(u.shape)===0)return c.values=b.getTypedArrayFromDType(u.dtype,0),u;let i=[],l=t.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let v=this.texData.get(x.dataId);if(v.texture==null){if(!e.packedInputs&&b.sizeFromShape(x.shape)<=$().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:v.values};e.packedInputs&&(v.isPacked=!0,v.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!v.isPacked!=!!e.packedInputs)x=v.isPacked?this.unpackTensor(x):this.packTensor(x),i.push(x),v=this.texData.get(x.dataId);else if(v.isPacked&&!Pi(v.shape,x.shape)){let S=x,N=x.shape;x.shape=v.shape,x=this.packedReshape(x,N),i.push(x),v=this.texData.get(x.dataId),S.shape=N}return{shape:x.shape,texData:v,isUniform:!1}});this.uploadToGPU(u.dataId);let p={shape:u.shape,texData:c,isUniform:!1},m=jN(e,l,p),f=this.getAndSaveBinary(m,()=>qN(this.gpgpu,e,l,p)),d=this.activeTimers!=null,g;d&&(g=this.startTimer()),$().get("ENGINE_COMPILE_ONLY")||KN(this.gpgpu,f,l,p,o),i.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(g=this.endTimer(g),this.activeTimers.push({name:e.constructor.name,query:this.getQueryTime(g)}));let h=$().getNumber("WEBGL_FLUSH_THRESHOLD");if(h>0){let x=b.now();x-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!$().getBool("WEBGL_LAZILY_UNPACK")&&c.isPacked&&s===!1){let x=this.unpackTensor(u);return this.disposeIntermediateTensorInfo(u),x}return u}compileAndRun(e,t,n,o,s=!1){return n=n||t[0].dtype,this.runWebGLProgram(e,t,n,o,s)}getAndSaveBinary(e,t){return e in this.binaryCache||(this.binaryCache[e]=t()),this.binaryCache[e]}getTextureManager(){return this.textureManager}dispose(){this.disposed||($().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(t=>{this.gpgpu.deleteProgram(this.binaryCache[t].webGLProgram),delete this.binaryCache[t]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=ie(()=>{if(!$().get("WEBGL_RENDER_FLOAT32_ENABLED")){let e=$().getBool("DEBUG");$().set("DEBUG",!1);let t=this.abs(ee(1e-8)).dataSync()[0];if($().set("DEBUG",e),t>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?N4:_4}uploadToGPU(e){let t=this.texData.get(e),{shape:n,dtype:o,values:s,texture:a,usage:u,isPacked:c}=t;if(a!=null)return;let i=this.activeTimers!=null,l;i&&(l=b.now());let p=t.texShape;if(p==null&&(p=DN(n,c),t.texShape=p),s!=null){let m=Ll(n),f,d=p[1],g=p[0],h=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(c||!h)&&([d,g]=xn(p[0],p[1])),c?f=new hf(m,h):f=new Ul(m,h);let x=h?[g,d]:p,v=this.makeTensorInfo(x,o),S=this.texData.get(v.dataId);h?S.usage=Tt.PIXELS:S.usage=Tt.UPLOAD,S.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(v.dataId),d,g,s);let N=[[g,d]],A=this.runWebGLProgram(f,[v],o,N,!0),R=this.texData.get(A.dataId);t.texShape=R.texShape,t.isPacked=R.isPacked,t.usage=R.usage,$().get("ENGINE_COMPILE_ONLY")?this.disposeData(A.dataId):(t.texture=R.texture,t.values=null,this.texData.delete(A.dataId)),this.disposeIntermediateTensorInfo(v),i&&(this.uploadWaitMs+=b.now()-l)}else{let m=this.acquireTexture(p,u,o,c);t.texture=m}}convertAndCacheOnCPU(e,t){let n=this.texData.get(e),{dtype:o}=n;return t!=null&&(n.values=R4(t,o)),n.values}acquireTexture(e,t,n,o){if(this.numBytesInGPU+=this.computeBytes(e,n),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(e,t,o)}computeBytes(e,t){return e[0]*e[1]*b.bytesPerElement(t)}checkCompileCompletion(){for(let[,e]of Object.entries(this.binaryCache))this.checkCompletion_(e)}async checkCompileCompletionAsync(){let e=[];if(this.gpgpu.parallelCompilationExtension){for(let[,t]of Object.entries(this.binaryCache))e.push(this.checkCompletionAsync_(t));return Promise.all(e)}else{for(let[,t]of Object.entries(this.binaryCache)){let n=new Promise(o=>{try{this.checkCompletion_(t),o(!0)}catch(s){throw s}});e.push(n)}return Promise.all(e)}}async checkCompletionAsync_(e){return this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(e):(await Mm(),this.checkCompletionAsync_(e))}checkCompletion_(e){if(this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(e.webGLProgram)),this.gpgpu.gl.getShaderParameter(e.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(P0(e.source,this.gpgpu.gl.getShaderInfoLog(e.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let e of Object.values(this.binaryCache)){this.gpgpu.buildVao(e.webGLProgram);let{variablesLocations:t,customUniformLocations:n,infLoc:o,nanLoc:s,outShapeLocation:a,outShapeStridesLocation:u,outTexShapeLocation:c}=U0(this.gpgpu,e.program,e.webGLProgram);e.variablesLocations=t,e.customUniformLocations=n,e.infLoc=o,e.nanLoc=s,e.outShapeLocation=a,e.outShapeStridesLocation=u,e.outTexShapeLocation=c}}createTensorFromGPUData(e,t,n){e.channels=e.channels||"RGBA";let{texture:o,height:s,width:a,channels:u}=e,c=Tr().backend;if(!c.gpgpu.gl.isTexture(o))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let i=c.writeTexture(o,t,n,s,a,u);return Tr().makeTensorFromDataId(i,t,n,c)}};Ql.nextDataId=0;function R4(r,e){if(e==="float32"||e==="complex64")return r;if(e==="int32"||e==="bool"){let t=e==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let n=0;n<t.length;++n)t[n]=Math.round(r[n]);return t}else throw new Error(`Unknown dtype ${e}`)}Yn.isBrowser()&&qc("webgl",()=>new Ql,2);var Ju=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var Xt=class{constructor(e,t,n){this.variableNames=["A","B"],this.outputShape=T.assertAndGetBroadcastShape(t,n),this.enableShapeUniforms=$e(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${e}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var lr=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var cr=class{constructor(e,t,n,o=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=T.assertAndGetBroadcastShape(t,n);let s=this.outputShape.length;this.enableShapeUniforms=$e(s);let a="";if(o)if(s===0||b.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${se(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let c=Xe("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${c[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${c[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${c[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${c[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${e}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};function Ye(r){let{inputs:e,backend:t}=r,{x:n}=e;return t.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}var H1={kernelName:en,backendName:"webgl",kernelFunc:Ye};function Yt(r){let{inputs:e,backend:t}=r,{real:n,imag:o}=e,s=t.makeTensorInfo(n.shape,"complex64"),a=t.texData.get(s.dataId),u=Ye({inputs:{x:n},backend:t}),c=Ye({inputs:{x:o},backend:t});return a.complexTensorInfos={real:u,imag:c},s}var q1={kernelName:uu,backendName:"webgl",kernelFunc:Yt};var bv="return (a < 0.) ? b * a : a;",wv=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function D4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{alpha:s}=n,a=t.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),u=$().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new cr(wv,o.shape,a.shape):new Xt(bv,o.shape,a.shape),c=t.runWebGLProgram(u,[o,a],"float32");return t.disposeIntermediateTensorInfo(a),c}var K1={kernelName:Ho,backendName:"webgl",kernelFunc:D4};var vv="return (a < 0.) ? b * a : a;",Iv=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function F4(r){let{inputs:e,backend:t}=r,{x:n,alpha:o}=e,s=$().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new cr(Iv,n.shape,o.shape):new Xt(vv,n.shape,o.shape);return t.runWebGLProgram(s,[n,o],"float32")}var j1={kernelName:as,backendName:"webgl",kernelFunc:F4};var Er="if (isnan(x)) return x;";function X({opSnippet:r,packedOpSnippet:e,cpuKernelImpl:t,dtype:n}){return({inputs:o,backend:s})=>{let{x:a}=o,u=s,c=n||a.dtype;if(u.shouldExecuteOnCPU([a])&&t!=null){let p=u.texData.get(a.dataId),m=t(p.values,c);return u.makeTensorInfo(a.shape,c,m)}let i=$().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&e!=null,l;return i?l=new jt(a.shape,e):l=new bt(a.shape,r),u.runWebGLProgram(l,[a],c)}}function _e({opSnippet:r,packedOpSnippet:e,checkOutOfBounds:t=!1,supportsComplex:n=!1,cpuKernelImpl:o,dtype:s}){return({inputs:a,backend:u})=>{let{a:c,b:i}=a,l=u;if(n&&c.dtype==="complex64"){let d=l.texData.get(c.dataId),g=l.texData.get(i.dataId),[h,x]=[[d.complexTensorInfos.real,g.complexTensorInfos.real],[d.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(S=>{let[N,k]=S,A={dataId:N.dataId,dtype:N.dtype,shape:c.shape},R={dataId:k.dataId,dtype:k.dtype,shape:i.shape},D=new Xt(r,c.shape,i.shape);return l.runWebGLProgram(D,[A,R],vt(N.dtype,k.dtype))}),v=Yt({inputs:{real:h,imag:x},backend:l});return l.disposeIntermediateTensorInfo(h),l.disposeIntermediateTensorInfo(x),v}let p=s||vt(c.dtype,i.dtype);if((c.dtype==="string"||i.dtype==="string"||l.shouldExecuteOnCPU([c,i]))&&o!=null){let d=l.texData.get(c.dataId).values,g=l.texData.get(i.dataId).values,h=c.dtype==="string"?T.fromUint8ToStringArray(d):d,x=c.dtype==="string"?T.fromUint8ToStringArray(g):g,[v,S]=o(c.shape,i.shape,h,x,p),N=l.makeTensorInfo(S,p),k=l.texData.get(N.dataId);return k.values=v,N}let m=$().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&e!=null,f;return m?f=new cr(e,c.shape,i.shape,t):f=new Xt(r,c.shape,i.shape),l.runWebGLProgram(f,[c,i],p)}}function mo(r,e=!1){if(r==="linear")return e?U1:F1;if(r==="relu")return e?W1:P1;if(r==="elu")return e?V1:O1;if(r==="relu6")return e?G1:M1;if(r==="prelu")return e?Iv:vv;if(r==="leakyrelu")return e?wv:bv;if(r==="sigmoid")return e?z1:B1;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var Zu=class{constructor(e,t,n,o=!1,s=!1,a=!1,u=null,c=!1,i=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=n,this.enableShapeUniforms=$e(this.outputShape.length);let l=o?e[1]:e[2],p=Math.ceil(l/2),m=o?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=o?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],h="",x="";u&&(c?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${u}
        }`:i?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${u}
        }`:h=`vec4 activation(vec4 x) {
          ${u}
        }`,x="result = activation(result);");let v=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),c&&this.variableNames.push("preluActivationWeights"),i&&this.variableNames.push("leakyreluAlpha");let S="rc.x",N="rc.x";e[0]<t[0]?S=`imod(rc.x, ${e[0]})`:t[0]<e[0]&&(N=`imod(rc.x, ${t[0]})`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${S};
        int batchB = ${N};
        for (int i = 0; i < ${p}; i++) {
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${g[0]});
          result += (${d[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${v}

        ${x}

        setOutput(result);
      }
    `}};var Sv={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},Jl=class{constructor(e,t,n){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=T.assertAndGetBroadcastShape(t,n),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${e}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var X1="return a * b;";function Zl(r){let{inputs:e,backend:t}=r,{a:n,b:o}=e,s=T.upcastType(n.dtype,o.dtype);if(n.dtype==="complex64"){let u=t.texData.get(n.dataId),c=t.texData.get(o.dataId),i=new Jl(Sv.REAL,n.shape,o.shape),l=new Jl(Sv.IMAG,n.shape,o.shape),p=[{dataId:u.complexTensorInfos.real.dataId,dtype:u.complexTensorInfos.real.dtype,shape:n.shape},{dataId:u.complexTensorInfos.imag.dataId,dtype:u.complexTensorInfos.imag.dtype,shape:n.shape},{dataId:c.complexTensorInfos.real.dataId,dtype:c.complexTensorInfos.real.dtype,shape:o.shape},{dataId:c.complexTensorInfos.imag.dataId,dtype:c.complexTensorInfos.imag.dtype,shape:o.shape}],m=t.runWebGLProgram(i,p,"float32"),f=t.runWebGLProgram(l,p,"float32"),d=Yt({inputs:{real:m,imag:f},backend:t});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(f),d}if(t.shouldExecuteOnCPU([n,o])){let u=t.texData.get(n.dataId),c=t.texData.get(o.dataId),[i,l]=a1(n.shape,o.shape,u.values,c.values,s),p=t.makeTensorInfo(l,s),m=t.texData.get(p.dataId);return m.values=i,p}let a;return $().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new cr(X1,n.shape,o.shape):a=new Xt(X1,n.shape,o.shape),t.runWebGLProgram(a,[n,o],s)}var Y1={kernelName:Ln,backendName:"webgl",kernelFunc:Zl};function Q1(r,e,t){let n=[Ws(r.shape),...Gs(r.shape)],o={dtype:r.dtype,shape:n,dataId:r.dataId},s=[Ws(e),...Gs(e)],a=new Qu(s,n),u=!0,c=[n],i=t.runWebGLProgram(a,[o],r.dtype,c,u);return{dataId:i.dataId,shape:e,dtype:i.dtype}}function L(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{shape:s}=n,a=t,u=b.sizeFromShape(o.shape),c=b.inferFromImplicitShape(s,u),i=b.sizeFromShape(c);b.assert(u===i,()=>`The new shape (${c}) has ${i} elements and the old shape (${o.shape}) has ${u} elements. The new shape and old shape must have the same number of elements.`);let l=a.texData.get(o.dataId);return l.isPacked&&!Pi(o.shape,c)&&!(l.texture!==null&&Pi(l.shape,c))?Q1(o,c,a):(a.incRef(o.dataId),{dataId:o.dataId,shape:c,dtype:o.dtype})}var J1={kernelName:Wa,backendName:"webgl",kernelFunc:L};var ep=class{constructor(e,t){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:a}=e;this.outputShape=[o,a];let u=Math.floor(n/4)*4,c=n%4,i="sumValue += dot(values, ones);";if(t!=null){let p=1/t;i=`sumValue += dot(values * ${b.isInt(p)?p.toPrecision(2):p}, ones);`}let l="";s%n>0&&(l=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${l}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${i}
        }

        int inIdx = inOffset + ${u};
        if (${c===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${i}
        } else if (${c===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${i}
        } else if (${c===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${i}
        }
        setOutput(sumValue);
      }
    `}};var Nf=class{constructor(e,t){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:a}=e;this.outputShape=[o,a];let u="0.0",c="";t==="prod"?u="1.0":t==="min"?(u="1.0 / 1e-20",c="min"):t==="max"&&(u="-1.0 / 1e-20",c="max");let i=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="sum"?i="sumValue":t==="prod"?i="prodValue":t==="all"?i="allValue":t==="any"&&(i="anyValue");let l=Math.floor(n/4)*4,p=n%4,m=`
      if (${t==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${t==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${c}(values, minMaxValue);
        if (${t==="min"} || ${t==="max"}) {
          minMaxValue = ${c}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";t==="all"?(u="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):t==="any"&&(u="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%n>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${u};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        vec4 minMaxValue = vec4(${u});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${l}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${l};
        if (${p===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${i});
      }
    `}};function P4(r){let e=[];for(;e.length===0||e[e.length-1].outSize!==1;){let t=e.length?e[e.length-1].outSize:r[1],n=T.computeOptimalWindowSize(t);e.push({inSize:t,windowSize:n,outSize:Math.ceil(t/n)})}return e}function pr(r,e,t,n){let o=P4(r.shape),s=r;for(let a=0;a<o.length;a++){let{inSize:u,windowSize:c,outSize:i}=o[a],l,p;t==="mean"?l=a===0?new ep({windowSize:c,inSize:u,batchSize:r.shape[0],outSize:i},u):new ep({windowSize:c,inSize:u,batchSize:r.shape[0],outSize:i}):l=new Nf({windowSize:c,inSize:u,batchSize:r.shape[0],outSize:i},t),p=s,s=n.runWebGLProgram(l,[s],e),p.dataId!==r.dataId&&n.disposeIntermediateTensorInfo(p)}return s}var _f=class{constructor(e,t){this.variableNames=["A"];let n=new Array(e.length);for(let a=0;a<n.length;a++)n[a]=e[t[a]];this.outputShape=n,this.rank=n.length;let o=se(this.rank),s=M4(t);this.userCode=`
    void main() {
      ${o} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function M4(r){let e=r.length;if(e>6)throw Error(`Transpose for rank ${e} is not yet supported`);let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],n=new Array(e);for(let o=0;o<r.length;o++)n[r[o]]=t[o];return n.join()}var kf=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let n=new Array(e.length);for(let l=0;l<n.length;l++)n[l]=e[t[l]];if(this.outputShape=n,this.rank=n.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let o=se(this.rank),s=xv("rc",this.rank),a=new Array(this.rank);for(let l=0;l<t.length;l++)a[t[l]]=s[l];let u=`vec2(${a.slice(-2).join()})`,c=`++${s[this.rank-1]} < ${n[this.rank-1]}`,i=`getChannel(getA(${a.join()}), ${u})`;this.userCode=`
    void main() {
      ${o} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${i};
      if(${c}) {
        result[1] = ${i};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${n[this.rank-2]}) {
        result[2] = ${i};
        if(${c}) {
          result[3] = ${i};
        }
      }
      setOutput(result);
    }
    `}};function zs(r,e,t){let n=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new kf(r.shape,e):new _f(r.shape,e);return t.runWebGLProgram(n,[r],r.dtype)}function Z1(r,e,t,n){let o=e,s=r.shape.length,a=b.parseAxisParam(o,r.shape),u=a,c=T.getAxesPermutation(u,s),i=c!=null,l=r;i&&(l=zs(r,c,n),u=T.getInnerMostAxes(u.length,s)),T.assertAxesAreInnerMostDims("sum",u,s);let[p,m]=T.computeOutAndReduceShapes(l.shape,u),f=p;t&&(f=T.expandShapeToKeepDim(p,a));let d=b.sizeFromShape(m),h=b.sizeFromShape(r.shape)/d,x=L({inputs:{x:l},attrs:{shape:[h,d]},backend:n}),v=Ts(r.dtype),S=pr(x,v,"sum",n),N=L({inputs:{x:S},attrs:{shape:f},backend:n});return n.disposeIntermediateTensorInfo(x),n.disposeIntermediateTensorInfo(S),i&&n.disposeIntermediateTensorInfo(l),N}function Ui(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n;return Z1(o,s,a,t)}var ek={kernelName:ds,backendName:"webgl",kernelFunc:Ui};function Le(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{perm:s}=n,a=t,u=o.shape.length,c=new Array(u);for(let l=0;l<c.length;l++)c[l]=o.shape[s[l]];let i;if(a.shouldExecuteOnCPU([o])){let p=a.texData.get(o.dataId).values,m=Li(p,o.shape,o.dtype,s,c);i=a.makeTensorInfo(c,o.dtype);let f=a.texData.get(i.dataId);f.values=m}else i=zs(o,s,a);return i}var tk={kernelName:rn,backendName:"webgl",kernelFunc:Le};var Cv=1e3;function Vi({a:r,b:e,transposeA:t,transposeB:n,backend:o,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:u=0,activation:c=null}){let i=r.shape.length,l=e.shape.length,p=t?r.shape[i-2]:r.shape[i-1],m=n?e.shape[l-1]:e.shape[l-2],f=t?r.shape[i-1]:r.shape[i-2],d=n?e.shape[l-2]:e.shape[l-1],g=r.shape.slice(0,-2),h=e.shape.slice(0,-2),x=b.sizeFromShape(g),v=b.sizeFromShape(h),N=gr.assertAndGetBroadcastShape(r.shape.slice(0,-2),e.shape.slice(0,-2)).concat([f,d]);b.assert(p===m,()=>`Error in matMul: inner shapes (${p}) and (${m}) of Tensors with shapes ${r.shape} and ${e.shape} and transposeA=${t} and transposeB=${n} must match.`);let k=t?[x,p,f]:[x,f,p],A=n?[v,d,m]:[v,m,d],R=L({inputs:{x:r},backend:o,attrs:{shape:k}}),D=L({inputs:{x:e},backend:o,attrs:{shape:A}}),M=[R,D],B=Math.max(x,v),V=t?R.shape[1]:R.shape[2],G=s!=null,Z=a!=null,ae=c==="leakyrelu",ue=c!=null?mo(c,!0):null,Ae=G||Z||ae||ue!=null,ce;if((f===1||d===1)&&V>Cv&&Ae===!1){let Qe=R,ct=D;t&&(Qe=Le({inputs:{x:R},backend:o,attrs:{perm:[0,2,1]}}),M.push(Qe)),n&&(ct=Le({inputs:{x:D},backend:o,attrs:{perm:[0,2,1]}}),M.push(ct));let Ft=d!==1,et=d===1,st=Qe;Ft&&(st=L({inputs:{x:Qe},backend:o,attrs:{shape:[B,V,1]}}),M.push(st));let Fe=d===1?2:1,vr=ct;et&&(vr=L({inputs:{x:ct},backend:o,attrs:{shape:[B,1,V]}}),M.push(vr));let mr=Zl({inputs:{a:st,b:vr},backend:o});ce=Ui({inputs:{x:mr},backend:o,attrs:{axis:Fe,keepDims:!0}}),M.push(mr)}else{let Qe=vt(r.dtype,e.dtype),ct=new Zu(k,A,[B,f,d],t,n,G,ue,Z,ae),Ft=[R,D];if(s!=null&&Ft.push(s),Z&&Ft.push(a),ae){let et=o.makeTensorInfo([],"float32",b.createScalarValue(u,"float32"));Ft.push(et),M.push(et)}ce=o.runWebGLProgram(ct,Ft,Qe)}let De=L({inputs:{x:ce},backend:o,attrs:{shape:N}});M.push(ce);for(let Qe of M)o.disposeIntermediateTensorInfo(Qe);return De}function B4(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s,bias:a,preluActivationWeights:u}=e,{transposeA:c,transposeB:i,activation:l,leakyreluAlpha:p}=n;return Vi({a:o,b:s,transposeA:c,transposeB:i,backend:t,bias:a,preluActivationWeights:u,leakyreluAlpha:p,activation:l})}var rk={kernelName:Kn,backendName:"webgl",kernelFunc:B4};var nk="return abs(x);";function L4(r){let{inputs:e,backend:t}=r,{x:n}=e;if(t.shouldExecuteOnCPU([n])&&n.dtype!=="complex64"){let s=t.texData.get(n.dataId),a=wf(s.values);return t.makeTensorInfo(n.shape,n.dtype,a)}let o;return $().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new jt(n.shape,nk):o=new bt(n.shape,nk),t.runWebGLProgram(o,[n],n.dtype)}var ok={kernelName:Co,backendName:"webgl",kernelFunc:L4};var U4=it+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,V4=X({opSnippet:U4}),sk={kernelName:na,backendName:"webgl",kernelFunc:V4};var W4=it+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,G4=X({opSnippet:W4}),ak={kernelName:oa,backendName:"webgl",kernelFunc:G4};var ik="return a + b;",z4=_e({opSnippet:ik,packedOpSnippet:ik,supportsComplex:!0,cpuKernelImpl:L_}),uk={kernelName:Fr,backendName:"webgl",kernelFunc:z4};var Ef=class{constructor(e,t){this.outputShape=[],this.outputShape=e,this.variableNames=t.map((s,a)=>`T${a}`);let n=[];this.variableNames.forEach(s=>{n.push(`float v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        float result = ${o};
        setOutput(result);
      }
    `}};var $f=class{constructor(e,t){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.variableNames=t.map((s,a)=>`T${a}`);let n=[];this.variableNames.forEach(s=>{n.push(`vec4 v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        vec4 result = ${o};
        setOutput(result);
      }
    `}};function Af(r){let{inputs:e,backend:t}=r,n=e;if(n.length===1)return Ye({inputs:{x:n[0]},backend:t});if(n.length>$().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let c=Math.floor(n.length/2),i=Af({inputs:n.slice(0,c),backend:t}),l=Af({inputs:n.slice(c),backend:t});return Af({inputs:[i,l],backend:t})}let o=n.map(c=>c.dtype).reduce((c,i)=>vt(c,i)),s=n.map(c=>c.shape),u=$().getBool("WEBGL_PACK")?new $f(n[0].shape,s):new Ef(n[0].shape,s);return t.runWebGLProgram(u,n,o)}var ck={kernelName:To,backendName:"webgl",kernelFunc:Af};function H4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,c=b.parseAxisParam(s,o.shape),i=c,l=T.getAxesPermutation(i,u),p=o;l!=null&&(p=Le({inputs:{x:o},backend:t,attrs:{perm:l}}),i=T.getInnerMostAxes(i.length,u)),T.assertAxesAreInnerMostDims("all",i,u);let[m,f]=T.computeOutAndReduceShapes(p.shape,i),d=b.sizeFromShape(f),g=L({inputs:{x:p},backend:t,attrs:{shape:[-1,d]}}),h=pr(g,g.dtype,"all",t),x;if(a){let v=T.expandShapeToKeepDim(m,c);x=L({inputs:{x:h},backend:t,attrs:{shape:v}})}else x=L({inputs:{x:h},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(h),l!=null&&t.disposeIntermediateTensorInfo(p),x}var lk={kernelName:No,backendName:"webgl",kernelFunc:H4};function q4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,c=b.parseAxisParam(s,o.shape),i=c,l=T.getAxesPermutation(i,u),p=o;l!=null&&(p=Le({inputs:{x:o},backend:t,attrs:{perm:l}}),i=T.getInnerMostAxes(i.length,u)),T.assertAxesAreInnerMostDims("any",i,u);let[m,f]=T.computeOutAndReduceShapes(p.shape,i),d=b.sizeFromShape(f),g=L({inputs:{x:p},backend:t,attrs:{shape:[-1,d]}}),h=pr(g,g.dtype,"any",t),x;if(a){let v=T.expandShapeToKeepDim(m,c);x=L({inputs:{x:h},backend:t,attrs:{shape:v}})}else x=L({inputs:{x:h},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(h),l!=null&&t.disposeIntermediateTensorInfo(p),x}var pk={kernelName:_o,backendName:"webgl",kernelFunc:q4};var Rf=class{constructor(e,t,n){this.variableNames=["A"];let{windowSize:o,batchSize:s,outSize:a}=e;n||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let u=t==="max"?">":"<",c=n?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${o}; i++) {
          int inIdx = ${c};
          float candidate = getA(batch, inIdx);
          if (candidate ${u} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var Df=class{constructor(e,t,n,o){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(e.length>2,()=>`Packed arg${n.charAt(0).toUpperCase()+n.slice(1)} supports only inputs with rank above 2.`);let s=e[e.length-1],a=Math.ceil(s/t);this.outputShape=e.slice(0,-1),a>1&&this.outputShape.push(a),o||this.variableNames.push("bestIndicesA");let u=this.outputShape,c=u.length,i=se(c),l=Xe("coords",c),p,m;if(a===1){m=c+1;let D=se(m);p=`
        ${D} sourceLocR = ${D}(${l.join()}, 0);
        ++${l[c-1]};
        ${D} sourceLocG = ${D}(${l.join()}, 0);
        ++${l[c-2]};
        ${D} sourceLocA = ${D}(${l.join()}, 0);
        --${l[c-1]};
        ${D} sourceLocB = ${D}(${l.join()}, 0);
        --${l[c-2]};`}else m=c,p=`
        ${i} sourceLocR = coords;
        ++${l[c-1]};
        ${i} sourceLocG = coords;
        ++${l[c-2]};
        ${i} sourceLocA = coords;
        --${l[c-1]};
        ${i} sourceLocB = coords;
        --${l[c-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],g=f.map(D=>"int "+D),h=Xe("sourceLocR",m-1).concat("inIdx.r"),x=Xe("sourceLocG",m-1).concat("inIdx.g"),v=Xe("sourceLocB",m-1).concat("inIdx.b"),S=Xe("sourceLocA",m-1).concat("inIdx.a"),N=n==="max"?"greaterThan":"lessThan",k=o?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${v.join()}),
                             getBestIndicesAChannel(${S.join()})));`,A=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${v.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${S.join()}) : 0.)`,R=o?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${R}
      void main() {
        ${i} coords = getOutputCoords();
        bool hasNextCol = ${l[c-1]} < ${u[c-1]-1};
        bool hasNextRow = ${l[c-2]} < ${u[c-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${t};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${A};

        for (int i = 0; i < ${t}; i++) {
          inIdx = srcIdx;
          ${k}
          vec4 candidate = ${A};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${N}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function mk(r,e,t,n=null){let o=e.shape[0],s=e.shape[1];n!=null&&(o=n.shape[0],s=n.shape[1]);let a=T.computeOptimalWindowSize(s),u={windowSize:a,inSize:s,batchSize:o,outSize:Math.ceil(s/a)},c=new Rf(u,t,n==null),i=[e];n!=null&&i.push(n);let l=r.runWebGLProgram(c,i,"int32");if(l.shape[1]===1)return l;let p=mk(r,e,t,l);return r.disposeIntermediateTensorInfo(l),p}function fk(r,e,t,n=null){let o=n!=null?n.shape:e.shape,s=o[o.length-1],a=T.computeOptimalWindowSize(s),u=new Df(o,a,t,n==null),c=n==null?[e]:[e,n],i=r.runWebGLProgram(u,c,"int32");if(i.shape.length===e.shape.length){let l=fk(r,e,t,i);return r.disposeIntermediateTensorInfo(i),l}return i}function Ff(r,e,t,n){let o=[t];if(T.assertAxesAreInnerMostDims("arg"+n.charAt(0).toUpperCase()+n.slice(1),o,e.shape.length),!$().getBool("WEBGL_PACK_REDUCE")||e.shape.length<=2){let s=[],a=r.texData.get(e.dataId),u=a!==null&&a.isPacked,c=e;u&&(c=r.unpackTensor(e),s.push(c));let[i,l]=T.computeOutAndReduceShapes(c.shape,o),p=b.sizeFromShape(l),m=L({inputs:{x:c},backend:r,attrs:{shape:[-1,p]}});s.push(m);let f=mk(r,m,n);s.push(f);let d=L({inputs:{x:f},backend:r,attrs:{shape:i}});return s.forEach(g=>r.disposeIntermediateTensorInfo(g)),d}return fk(r,e,n)}function K4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s}=n,a=b.parseAxisParam(s,o.shape),u=T.getAxesPermutation(a,o.shape.length),c=o,i=[];u!=null&&(c=Le({inputs:{x:o},backend:t,attrs:{perm:u}}),i.push(c),a=T.getInnerMostAxes(a.length,c.shape.length)),T.assertAxesAreInnerMostDims("argMax",[a[0]],c.shape.length);let l=Ff(t,c,a[0],"max");return i.forEach(p=>t.disposeIntermediateTensorInfo(p)),l}var dk={kernelName:sa,backendName:"webgl",kernelFunc:K4};function j4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s}=n,a=b.parseAxisParam(s,o.shape),u=T.getAxesPermutation(a,o.shape.length),c=o,i=[];u!=null&&(c=Le({inputs:{x:o},backend:t,attrs:{perm:u}}),i.push(c),a=T.getInnerMostAxes(a.length,c.shape.length)),T.assertAxesAreInnerMostDims("argMin",[a[0]],c.shape.length);let l=Ff(t,c,a[0],"min");return i.forEach(p=>t.disposeIntermediateTensorInfo(p)),l}var hk={kernelName:aa,backendName:"webgl",kernelFunc:j4};var X4=it+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,Y4=X({opSnippet:X4}),gk={kernelName:ia,backendName:"webgl",kernelFunc:Y4};var Q4=it+"return log(x + sqrt(x * x + 1.0));",J4=X({opSnippet:Q4}),xk={kernelName:ua,backendName:"webgl",kernelFunc:J4};var Z4=it+`
  return atan(x);
`,eH=X({opSnippet:Z4}),yk={kernelName:ca,backendName:"webgl",kernelFunc:eH};var tH=Ju+`
  return atan(a, b);
`,rH=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+lr+`
  return result;
`,nH=_e({opSnippet:tH,packedOpSnippet:rH}),bk={kernelName:pa,backendName:"webgl",kernelFunc:nH};var oH=it+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,sH=X({opSnippet:oH}),wk={kernelName:la,backendName:"webgl",kernelFunc:sH};var jr=class{constructor(e,t,n,o=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let a=e.filterWidth,u=e.strideHeight,c=e.strideWidth,i=e.dilationHeight,l=e.dilationWidth,p=e.effectiveFilterHeight,m=e.effectiveFilterWidth,f=e.padInfo.top,d=e.padInfo.left;this.outputShape=e.outShape;let g=t==="avg",h=`((batch  * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + d`,x=`(xR * ${e.inWidth} + xC) * ${e.inChannels} + d`,v="0.0";if(g||(v="-1.0 / 1e-20"),n){let D=">=";this.userCode=`
        const ivec2 strides = ivec2(${u}, ${c});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${i}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${l}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value ${D} currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${o?s?h:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let S="max",N=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(N="avgValue / max(count, 1.0)");let k=Math.floor(a/4)*4,A=a%4,R=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${S}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${u}, ${c});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${v};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${v});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${i}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${k}; wC += 4) {
            int xC = xCCorner + wC * ${l};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              getValue(batch, xR, xC + 2 * ${l}, d),
              getValue(batch, xR, xC + 3 * ${l}, d)
            );

            ${R}
          }

          int xC = xCCorner + ${k};
          if (${A===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${R}
          } else if (${A===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              initializationValue,
              initializationValue
            );

            ${R}
          } else if (${A===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              getValue(batch, xR, xC + 2 * ${l}, d),
              initializationValue
            );

            ${R}
          }
        }
        setOutput(${N});
      }
    `}},Hs=class{constructor(e,t,n,o=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let a=e.filterWidth,u=e.strideDepth,c=e.strideHeight,i=e.strideWidth,l=e.dilationDepth,p=e.dilationHeight,m=e.dilationWidth,f=e.effectiveFilterDepth,d=e.effectiveFilterHeight,g=e.effectiveFilterWidth,h=e.padInfo.front,x=e.padInfo.top,v=e.padInfo.left;this.outputShape=e.outShape;let S=t==="avg",N="0.0";if(S||(N="-1.0 / 1e-20"),n){let B=">=";this.userCode=`
        const ivec3 strides =
            ivec3(${u}, ${c}, ${i});
        const ivec3 pads = ivec3(${h}, ${x}, ${v});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${l}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${e.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value ${B} currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${o?s?`(((batch * ${e.inDepth} + xD) * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`((xD * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`wD * ${d} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let k="max",A=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(A="avgValue / max(count, 1.0)");let R=Math.floor(a/4)*4,D=a%4,M=`
      if (${S}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${k}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${u}, ${c}, ${i});
      const ivec3 pads = ivec3(${h}, ${x}, ${v});
      const float initializationValue = ${N};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${N});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${l}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${R}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${M}
            }

            int xC = xCCorner + ${R};
            if (${D===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${M}
            } else if (${D===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${M}
            } else if (${D===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${M}
            }
          }
        }
        setOutput(${A});
      }
    `}};function aH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;yn(o,"avgPool");let{filterSize:s,strides:a,pad:u,dimRoundingMode:c}=n,i=1;b.assert(T.eitherStridesOrDilationsAreOne(a,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let l=T.computePool2DInfo(o.shape,s,a,i,u,c);if(l.filterWidth===1&&l.filterHeight===1&&b.arraysEqual(l.inShape,l.outShape))return Ye({inputs:{x:o},backend:t});let p=new jr(l,"avg",!1);return t.runWebGLProgram(p,[o],"float32")}var vk={kernelName:ko,backendName:"webgl",kernelFunc:aH};function iH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dimRoundingMode:c,dataFormat:i}=n,l=[1,1,1],p=T.computePool3DInfo(o.shape,s,a,l,u,c,i),m=new Hs(p,"avg",!1);return t.runWebGLProgram(m,[o],"float32")}var Ik={kernelName:ma,backendName:"webgl",kernelFunc:iH};var Of=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,a=e.dilationHeight,u=e.dilationWidth,c=e.effectiveFilterHeight,i=e.effectiveFilterWidth,l=c-1-e.padInfo.top,p=i-1-e.padInfo.left,m=1/(t*n);this.userCode=`
      const ivec2 pads = ivec2(${l}, ${p});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${c};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i};
            wC+= ${u}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},Pf=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,o=e.filterWidth,s=e.strideDepth,a=e.strideHeight,u=e.strideWidth,c=e.dilationDepth,i=e.dilationHeight,l=e.dilationWidth,p=e.effectiveFilterDepth,m=e.effectiveFilterHeight,f=e.effectiveFilterWidth,d=p-1-e.padInfo.front,g=m-1-e.padInfo.top,h=f-1-e.padInfo.left,x=1/(t*n*o);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${g}, ${h});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${c}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${l}) {
              float dyC = float(dyCCorner + wC) / ${u}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function uH(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,a=s,{filterSize:u,strides:c,pad:i,dimRoundingMode:l}=n,p=[1,1,1],m=T.computePool3DInfo(a.shape,u,c,p,i,l),f=new Pf(m);return t.runWebGLProgram(f,[o],a.dtype)}var Sk={kernelName:Ic,backendName:"webgl",kernelFunc:uH};function cH(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,a=s;yn([o,s],"avgPoolGrad");let{filterSize:u,strides:c,pad:i}=n,l=T.computePool2DInfo(a.shape,u,c,1,i),p=new Of(l);return t.runWebGLProgram(p,[o],a.dtype)}var Ck={kernelName:vc,backendName:"webgl",kernelFunc:cH};function lH(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s}=e,{transposeA:a,transposeB:u}=n;return Vi({a:o,b:s,transposeA:a,transposeB:u,backend:t})}var Tk={kernelName:Eo,backendName:"webgl",kernelFunc:lH};var Mf=class{constructor(e,t,n,o,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],T.assertAndGetBroadcastShape(e,t),T.assertAndGetBroadcastShape(e,n);let u="0.0";o!=null&&(T.assertAndGetBroadcastShape(e,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let c="1.0";s!=null&&(T.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),c="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${u};
        float scale = ${c};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var Bf=class{constructor(e,t,n,o,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],T.assertAndGetBroadcastShape(e,t),T.assertAndGetBroadcastShape(e,n);let u="vec4(0.0)";o!=null&&(T.assertAndGetBroadcastShape(e,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let c="vec4(1.0)";s!=null&&(T.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),c="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        vec4 offset = ${u};
        vec4 scale = ${c};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var pH=({inputs:r,backend:e,attrs:t})=>{let{x:n,mean:o,variance:s,offset:a,scale:u}=r;b.assert(o.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(a==null||o.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(u==null||o.shape.length===u.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:c}=t;c==null&&(c=.001);let i=[n,o,s],l=null;a!=null&&(l=a.shape,i.push(a));let p=null;u!=null&&(p=u.shape,i.push(u));let m=$().getBool("WEBGL_PACK_NORMALIZATION")?new Bf(n.shape,o.shape,s.shape,l,p,c):new Mf(n.shape,o.shape,s.shape,l,p,c);return e.runWebGLProgram(m,i,i[0].dtype)},Nk={kernelName:Go,backendName:"webgl",kernelFunc:pH};var Lf=class{constructor(e){this.variableNames=["source"],this.outputShape=e,this.rank=e.length;let t=se(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let n=mH(this.rank),o,s=e.map((a,u)=>`sourceLoc.${Tv[u]} = start[${u}] + coords.${Tv[u]};`);o=`
        ${t} sourceLoc;
        ${t} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${o}
        setOutput(getSource(${n}));
      }
    `}},Tv=["x","y","z","w","u","v"];function mH(r){if(r===1)return"sourceLoc";if(r<=6)return Tv.slice(0,r).map(e=>"sourceLoc."+e).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Uf=class{constructor(e){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let t=se(this.rank),n=Xe("coords",this.rank),o=Xe("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${o.slice(-2).join()})`,a=`getChannel(getSource(${o.join()}), ${s})`,u=`
      result.x = ${a};
      if (++${n[this.rank-1]} < ${e[this.rank-1]}) {
        ++${o[this.rank-1]};
        result.y = ${a};
        --${o[this.rank-1]};
      }
    `,c=this.rank===1?"":`
      --${n[this.rank-1]};
      if (++${n[this.rank-2]} < ${e[this.rank-2]}) {
        ++${o[this.rank-2]};
        result.z = ${a};
        if (++${n[this.rank-1]} < ${e[this.rank-1]}) {
          ++${o[this.rank-1]};
          result.w = ${a};
        }
      }
    `,i=this.rank<=4?`sourceLoc = coords +
            ${t}(${e.map((l,p)=>`start[${p}]`).join()});`:e.map((l,p)=>`${o[p]} = ${n[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${t} coords = getOutputCoords();
        ${t} sourceLoc;
        ${i}
        vec4 result = vec4(0.);
        ${u}
        ${c}
        setOutput(result);
      }
    `}};function fH(r,e,t,n){let o=n.texData.get(r.dataId),s=n.makeTensorInfo(t,r.dtype),a=n.texData.get(s.dataId);Object.assign(a,o),a.refCount=1,a.shape=t,a.dtype=r.dtype;let u=rt.computeFlatOffset(e,b.computeStrides(r.shape));o.slice&&(u+=o.slice.flatOffset),a.slice={flatOffset:u,origDataId:o.slice&&o.slice.origDataId||r.dataId};let c=n.dataRefCount.get(a.slice.origDataId)||1;return n.dataRefCount.set(a.slice.origDataId,c+1),s}function Xr(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{begin:s,size:a}=n,[u,c]=rt.parseSliceParams(o,s,a);if(rt.assertParamsValid(o,u,c),b.sizeFromShape(c)===0)return t.makeTensorInfo(c,o.dtype,[]);if(t.shouldExecuteOnCPU([o])||o.dtype==="string"){let p=t.texData.get(o.dataId),m=x1(p.values,u,c,o.shape,o.dtype);return t.makeTensorInfo(c,o.dtype,m)}let{isPacked:i}=t.texData.get(o.dataId),l=rt.isSliceContinous(o.shape,u,c);if(i||!l){let p=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Uf(c):new Lf(c),m=[u];return t.runWebGLProgram(p,[o],o.dtype,m)}return t.uploadToGPU(o.dataId),fH(o,u,c,t)}var _k={kernelName:fs,backendName:"webgl",kernelFunc:Xr};var dH=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,crops:a}=n;b.assert(o.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((v,S)=>v*S),c=T.getReshaped(o.shape,s,u),i=T.getPermuted(c.length,s.length),l=T.getReshapedPermuted(o.shape,s,u),p=T.getSliceBeginCoords(a,s.length),m=T.getSliceSize(l,a,s.length),f=[],d=L({inputs:{x:o},backend:t,attrs:{shape:c}}),g=Le({inputs:{x:d},backend:t,attrs:{perm:i}}),h=L({inputs:{x:g},backend:t,attrs:{shape:l}}),x=Xr({inputs:{x:h},backend:t,attrs:{begin:p,size:m}});return f.push(d),f.push(g),f.push(h),f.forEach(v=>t.disposeIntermediateTensorInfo(v)),x},kk={kernelName:fa,backendName:"webgl",kernelFunc:dH};function hH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,weights:s}=e,{size:a}=n,u=t.readSync(o.dataId),c=t.readSync(s.dataId),i=bf(u,c,s.dtype,s.shape,a);return t.makeTensorInfo([a],s.dtype,i)}var Ek={kernelName:$o,backendName:"webgl",kernelFunc:hH};var gH=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,xH=`
  return float(int(a.r) & int(b.r));
`;function yH(r){let{inputs:e,backend:t}=r,{a:n,b:o}=e,s=$().getBool("WEBGL_PACK_BINARY_OPERATIONS"),a=$().getNumber("WEBGL_VERSION");if(t.shouldExecuteOnCPU([n,o])||a===1){let c=t.texData.get(n.dataId).values,i=t.texData.get(o.dataId).values,[l,p]=V_(n.shape,o.shape,c,i,n.dtype),m=t.makeTensorInfo(p,n.dtype),f=t.texData.get(m.dataId);return f.values=l,m}let u;return s?u=new cr(gH,n.shape,o.shape,!1):u=new Xt(xH,n.shape,o.shape),t.runWebGLProgram(u,[n,o],n.dtype)}var $k={kernelName:Tn,backendName:"webgl",kernelFunc:yH};function bH(r){let{inputs:e,backend:t}=r,{s0:n,s1:o}=e,s=t.readSync(n.dataId),a=t.readSync(o.dataId),u=T.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return t.makeTensorInfo([u.length],"int32",Int32Array.from(u))}var Ak={kernelName:da,backendName:"webgl",kernelFunc:bH};var wH="return float(a != b);",Nv=_e({opSnippet:wH,cpuKernelImpl:u1,dtype:"bool"}),Rk={kernelName:Un,backendName:"webgl",kernelFunc:Nv};function fo(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.texData.get(n.dataId);return Ye({inputs:{x:o.complexTensorInfos.real},backend:t})}var Dk={kernelName:mu,backendName:"webgl",kernelFunc:fo};var vH="return float(int(x));";function Fk(r,e){let t=new bt(r.shape,vH),n=e.runWebGLProgram(t,[r],"int32");return{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function _v(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return Ye({inputs:{x:o},backend:t});let a=yr(o.shape),u=_v({inputs:{x:o},backend:t,attrs:{dtype:"float32"}}),c=Yt({inputs:{real:u,imag:a},backend:t});return a.dispose(),t.disposeIntermediateTensorInfo(u),c}if(o.dtype==="complex64"){let a=fo({inputs:{input:o},backend:t}),u=_v({inputs:{x:a},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(a),u}if(!b.hasEncodingLoss(o.dtype,s)){let a=Ye({inputs:{x:o},backend:t});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(t.shouldExecuteOnCPU([o])){let a=t.texData.get(o.dataId).values,[u,c,i]=W_(a,o.shape,o.dtype,s);return t.makeTensorInfo(u,c,i)}if(s==="int32")return Fk(o,t);if(s==="bool"){let a=t.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),c=Nv({inputs:{a:o,b:a},backend:t});return t.disposeIntermediateTensorInfo(a),c}throw new Error(`Error in Cast: failed to cast ${o.dtype} to ${s}`)}var Ok={kernelName:Zr,backendName:"webgl",kernelFunc:_v};var Pk="return ceil(x);",IH=X({opSnippet:Pk,packedOpSnippet:Pk,cpuKernelImpl:G_}),Mk={kernelName:Nn,backendName:"webgl",kernelFunc:IH};var Vf=class{constructor(e){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var Wf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function SH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{clipValueMin:s,clipValueMax:a}=n,u;$().getBool("WEBGL_PACK_CLIP")?u=new Wf(o.shape):u=new Vf(o.shape);let c=[[s],[a]];return t.runWebGLProgram(u,[o],o.dtype,c)}var Bk={kernelName:Ao,backendName:"webgl",kernelFunc:SH};var Gf=class{constructor(e){this.variableNames=["real","imag"],this.outputShape=e,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function Lk(r,e){return{dataId:e.dataId,dtype:e.dtype,shape:r.shape}}function CH(r){let{inputs:e,backend:t}=r,{x:n}=e,o=t.texData.get(n.dataId),s=new Gf(n.shape),a=[Lk(n,o.complexTensorInfos.real),Lk(n,o.complexTensorInfos.imag)];return t.runWebGLProgram(s,a,a[0].dtype)}var Uk={kernelName:Sc,backendName:"webgl",kernelFunc:CH};var zf=class{constructor(e){this.outputShape=[],this.outputShape=T.computeOutShape(e,1),this.variableNames=e.map((a,u)=>`T${u}`);let t=new Array(e.length-1);t[0]=e[0][1];for(let a=1;a<t.length;a++)t[a]=t[a-1]+e[a][1];let n=[`if (yC < ${t[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<t.length;a++){let u=t[a-1];n.push(`else if (yC < ${t[a]}) setOutput(getT${a}(yR, yC-${u}));`)}let o=t.length,s=t[t.length-1];n.push(`else setOutput(getT${o}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${n.join(`
        `)}
      }
    `}};var qf=class{constructor(e,t){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=T.computeOutShape(e,t);let n=this.outputShape,o=n.length,s=se(o),a=Xe("coords",o),u=["x","y","z","w","u","v"].slice(0,o);this.variableNames=e.map((g,h)=>`T${h}`);let c=new Array(e.length-1);c[0]=e[0][t];for(let g=1;g<c.length;g++)c[g]=c[g-1]+e[g][t];let i=u[t],l=u.slice(-2),p=u.join(),m=`if (${i} < ${c[0]}) {
        return getChannel(
            getT0(${p}), vec2(${l.join()}));
        }`;for(let g=1;g<c.length;g++){let h=c[g-1];m+=`
        if (${i} < ${c[g]}  && ${i} >= ${c[g-1]}) {
          return getChannel(
            getT${g}(${Hf(u,i,h)}),
            vec2(${Hf(l,i,h)}));
        }`}let f=c.length,d=c[c.length-1];m+=`
        return getChannel(
          getT${f}(${Hf(u,i,d)}),
          vec2(${Hf(l,i,d)}));`,this.userCode=`
      float getValue(${u.map(g=>"int "+g)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[o-1]} = ${a[o-1]} + 1;
        if (${a[o-1]} < ${n[o-1]}) {
          result.g = getValue(${a});
        }

        ${a[o-2]} = ${a[o-2]} + 1;
        if (${a[o-2]} < ${n[o-2]}) {
          result.a = getValue(${a});
        }

        ${a[o-1]} = ${a[o-1]} - 1;
        if (${a[o-2]} < ${n[o-2]} &&
            ${a[o-1]} < ${n[o-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function Hf(r,e,t){let n=r.indexOf(e);return r.map((s,a)=>a===n?`${s} - ${t}`:s).join()}function Wi(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.texData.get(n.dataId);return Ye({inputs:{x:o.complexTensorInfos.imag},backend:t})}var Vk={kernelName:$c,backendName:"webgl",kernelFunc:Wi};function ec(r,e,t){let n=r[0].dtype;if(n==="complex64"){let f=r.map(v=>fo({inputs:{input:v},backend:t})),d=r.map(v=>Wi({inputs:{input:v},backend:t})),g=ec(f,e,t),h=ec(d,e,t),x=Yt({inputs:{real:g,imag:h},backend:t});return f.forEach(v=>t.disposeIntermediateTensorInfo(v)),d.forEach(v=>t.disposeIntermediateTensorInfo(v)),t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(h),x}let o=t.shouldExecuteOnCPU(r);if(n==="string"&&(o=!0),o){let f=r.map(N=>{let A=[-1,b.sizeFromShape(N.shape.slice(e))];return L({inputs:{x:N},backend:t,attrs:{shape:A}})}),d=f.map(N=>({vals:t.readSync(N.dataId),shape:N.shape})),g=T.computeOutShape(f.map(N=>N.shape),1),h=f[0].shape[0]===1,x=z_(d,g,n,h),v=T.computeOutShape(r.map(N=>N.shape),e),S=t.makeTensorInfo(v,n,x);return f.forEach(N=>t.disposeIntermediateTensorInfo(N)),S}let s=r.filter(f=>b.sizeFromShape(f.shape)>0),a=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let f=a?new bt(r[0].shape,bn):new jt(r[0].shape,bn);return t.runWebGLProgram(f,r,n)}let u=$().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>u){let f=[];for(let g=0;g<s.length;g+=u){let h=s.slice(g,g+u);f.push(ec(h,e,t))}let d=ec(f,e,t);for(let g of f)t.disposeIntermediateTensorInfo(g);return d}if(a){let f=new qf(s.map(d=>d.shape),e);return t.runWebGLProgram(f,s,n)}let{tensors2D:c,outShape:i}=TH(s,e,t),l=new zf(c.map(f=>f.shape)),p=t.runWebGLProgram(l,c,n);c.forEach(f=>t.disposeIntermediateTensorInfo(f));let m=L({inputs:{x:p},attrs:{shape:i},backend:t});return t.disposeIntermediateTensorInfo(p),m}function TH(r,e,t){let n=T.computeOutShape(r.map(s=>s.shape),e);return{tensors2D:r.map(s=>L({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(e))]},backend:t})),outShape:n}}function kv(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n,s=b.parseAxisParam(o,e[0].shape)[0],a=e.map(i=>i.shape);T.assertParamsConsistent(a,s);let u=T.computeOutShape(e.map(i=>i.shape),s);if(b.sizeFromShape(u)===0)return t.makeTensorInfo(u,e[0].dtype,[]);let c=e.filter(i=>b.sizeFromShape(i.shape)>0);return c.length===1?Ye({inputs:{x:c[0]},backend:t}):ec(c,s,t)}var Wk={kernelName:ha,backendName:"webgl",kernelFunc:kv};var tc=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.outputShape=e.outShape;let a=e.padInfo.top,u=e.padInfo.left,c=e.strideHeight,i=e.strideWidth,l=e.dilationHeight,p=e.dilationWidth,m=e.filterHeight,f=e.filterWidth,d=Math.floor(e.inChannels/4)*4,g=e.inChannels%4,h=e.dataFormat==="channelsLast",x=h?1:2,v=h?2:3,S=h?3:1,N="",k="";n&&(o?N=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?N=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:N=`
          float activation(float x) {
            ${n}
          }
        `,k="result = activation(result);");let A=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${N}

      const ivec2 strides = ivec2(${c}, ${i});
      const ivec2 pads = ivec2(${a}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${S}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${v}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${l};

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${e.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${g===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${A}
        ${k}
        setOutput(result);
      }
    `}},Kf=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let t=e.padInfo.front,n=e.padInfo.top,o=e.padInfo.left,s=e.strideDepth,a=e.strideHeight,u=e.strideWidth,c=e.dilationDepth,i=e.dilationHeight,l=e.dilationWidth,p=e.filterDepth,m=e.filterHeight,f=e.filterWidth,d=Math.floor(e.inChannels/4)*4,g=e.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${u});
      const ivec3 pads = ivec3(${t}, ${n}, ${o});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${c};

          if (xF < 0 || xF >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${i};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${l};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var rc=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=$e(this.outputShape.length);let a=e.padInfo.left,u=e.strideWidth,c=e.dilationWidth,i=e.filterHeight,l=e.filterWidth,p=l,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let h=0;h<l;h++)m+=`
           vec4 xTexelC${h*2};
           int xTexelC${h*2}Ready;
           vec4 xTexelC${h*2+1};
           int xTexelC${h*2+1}Ready;
           vec4 xC${h};`;m+=`
     for (int r = 0; r < ${i}; r++) {
      for (int d1 = 0; d1 < ${e.inChannels}; d1 += 2) {
       `;for(let h=0;h<l;h++)m+=`
           xTexelC${h*2} = vec4(0.0);
           xTexelC${h*2}Ready = 0;
           xTexelC${h*2+1} = vec4(0.0);
           xTexelC${h*2+1}Ready = 0;
           xC${h} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let h=0;h<(p+1)/2;h++){let x=h*2;if(m+=`
           xC = xCCorner + ${x*c};
           `,u===1){if(x<l&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,c===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<l)){let v=a%2===0?b.nearestLargerEven(c):c;c%2===0&&a%2===1||c%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${v};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,c>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):v===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${v};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<l&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<l&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<l&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<l&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${e.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<l&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${e.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";n&&(o?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${n}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${n}
         }`:f=`vec4 activation(vec4 x) {
           ${n}
         }`,d="result = activation(result);");let g=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${d}
         setOutput(result);
       }
     `}};var jf=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length);let{dataFormat:n}=t,o=We(),s=n==="channelsLast",a=s?1:2,u=s?2:3,c=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${e[2]} && pos < ${e[1]}) {`,i="";for(let l=0;l<=1;l++)for(let p=0;p<=1;p++)i+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${l};

          ${c}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${u}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${l*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${l*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${i}

        ${o.output} = result;
      }
    `}};function Xf(r,e){let t=r.length;return t>=3?e?[...r.slice(0,-3),r[t-3]*r[t-2],r[t-1]]:[...r.slice(0,-3),r[t-3],r[t-2]*r[t-1]]:!e&&t===1&&r[0]>1?[r[0],1]:null}function Yf({x:r,filter:e,convInfo:t,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:u=null}){let c=r.shape,i=n.texData.get(r.dataId),l=t.inChannels,p=c[0]*c[1]*c[2],m=t.outChannels,f=t.dataFormat==="channelsLast",d=!1,g=!1,h,x=[];if(s!=null){let N=Xf(s.shape,f);N!=null&&(s=L({inputs:{x:s},backend:n,attrs:{shape:N}}),x.push(s))}if(o!=null){let N=Xf(o.shape,f);N!=null&&(o=L({inputs:{x:o},backend:n,attrs:{shape:N}}),x.push(o))}if(!((p===1||m===1)&&l>Cv)&&i.isPacked&&f&&i.texture!=null&&c[2]%2!==0&&b.arraysEqual(i.shape.slice(-3),c.slice(-3))){let N=c[0]*c[1]*(c[2]+1),k={dataId:r.dataId,shape:[1,N,t.inChannels],dtype:r.dtype},A=i.shape;i.shape=i.shape.slice(),i.shape[i.shape.length-2]++,b.assert(Pi(i.shape,k.shape),()=>`packed reshape ${i.shape} to ${k.shape} isn't free`);let R=L({inputs:{x:e},backend:n,attrs:{shape:[1,t.inChannels,t.outChannels]}});x.push(R);let D=Vi({a:k,b:R,backend:n,transposeA:d,transposeB:g,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:a}),M=n.texData.get(D.dataId);b.assert(M.isPacked,()=>"batchMatMul result is expected to be packed"),i.shape=A,M.shape=t.outShape,h=Ye({inputs:{x:D},backend:n}),h.shape=t.outShape,x.push(D)}else{let N=t.outHeight*t.outWidth,k=L({inputs:{x:r},backend:n,attrs:{shape:f?[t.batchSize,N,t.inChannels]:[t.batchSize,t.inChannels,N]}}),A=L({inputs:{x:e},backend:n,attrs:{shape:[1,t.inChannels,t.outChannels]}}),R=Vi({a:f?k:A,b:f?A:k,transposeA:!f,transposeB:g,backend:n,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:a});h=L({inputs:{x:R},backend:n,attrs:{shape:t.outShape}}),x.push(k),x.push(A),x.push(R)}for(let N of x)n.disposeIntermediateTensorInfo(N);return h}function Qf({x:r,filter:e,convInfo:t,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:u=null}){let{filterWidth:c,filterHeight:i,inChannels:l,outWidth:p,outHeight:m,dataFormat:f}=t,d=f==="channelsLast",g=c*i*l,h=m*p,x=[t.batchSize,g,h],v=!0,S=!1,N=[];if(s!=null){let De=Xf(s.shape,d);De!=null&&(s=L({inputs:{x:s},backend:n,attrs:{shape:De}}),N.push(s))}if(o!=null){let De=Xf(o.shape,d);De!=null&&(o=L({inputs:{x:o},backend:n,attrs:{shape:De}}),N.push(o))}let k=L({inputs:{x:e},backend:n,attrs:{shape:[1,g,b.sizeFromShape(e.shape)/g]}});N.push(k);let A=new jf(x,t),R=[r.shape,[t.padInfo.top,t.padInfo.left],[t.strideHeight,t.strideWidth],[t.dilationHeight,t.dilationWidth],[t.inChannels],[t.filterWidth*t.inChannels],[t.outWidth]],D=n.runWebGLProgram(A,[r],"float32",R),M=L({inputs:{x:D},backend:n,attrs:{shape:x}});N.push(D),N.push(M);let B=o!=null,V=s!=null,G=u==="leakyrelu",Z=u?mo(u,!0):null,ae=new Zu(d?M.shape:k.shape,d?k.shape:M.shape,d?[t.batchSize,h,t.outChannels]:[t.batchSize,t.outChannels,h],v,S,B,Z,V,G),ue=d?[M,k]:[k,M];if(o&&ue.push(o),V&&ue.push(s),G){let De=n.makeTensorInfo([],"float32",b.createScalarValue(a,"float32"));ue.push(De),N.push(De)}let Ae=n.runWebGLProgram(ae,ue,"float32"),ce=L({inputs:{x:Ae},backend:n,attrs:{shape:t.outShape}});N.push(Ae);for(let De of N)n.disposeIntermediateTensorInfo(De);return ce}function NH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dataFormat:c,dilations:i,dimRoundingMode:l}=n,p=T.convertConv2DDataFormat(c),m=T.computeConv2DInfo(o.shape,s.shape,a,i,u,l,!1,p),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=Yf({x:o,filter:s,convInfo:m,backend:t});else if(m.strideWidth<=2&&p==="channelsLast"&&$().getBool("WEBGL_EXP_CONV")){let g=new rc(m),h=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=t.runWebGLProgram(g,[o,s],"float32",h)}else if($().getBool("WEBGL_CONV_IM2COL"))f=Qf({x:o,filter:s,convInfo:m,backend:t});else{let g=new tc(m);f=t.runWebGLProgram(g,[o,s],"float32")}let d=L({inputs:{x:f},backend:t,attrs:{shape:m.outShape}});return t.disposeIntermediateTensorInfo(f),d}var Gk={kernelName:Ro,backendName:"webgl",kernelFunc:NH};var Jf=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,o=e.padInfo.top,s=e.padInfo.left,a=e.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${o};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${s};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              ${a?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Zf=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,a=e.dataFormat==="channelsLast",u=t-1-e.padInfo.top,c=n-1-e.padInfo.left,i=a?1:2,l=a?2:3,p=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${c});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${i}], coords[${l}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            for (int d2 = 0; d2 < ${e.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},ed=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideDepth,n=e.strideHeight,o=e.strideWidth,s=e.padInfo.front,a=e.padInfo.top,u=e.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yF = 0; yF < ${e.outDepth}; yF++) {
            int xF = wF + yF * ${t} - ${s};

            if (xF < 0 || xF >= ${e.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${e.outHeight}; yR++) {
              int xR = wR + yR * ${n} - ${a};

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${e.outWidth}; yC++) {
                int xC = wC + yC * ${o} - ${u};

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},td=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,o=e.filterWidth,s=e.strideDepth,a=e.strideHeight,u=e.strideWidth,c=t-1-e.padInfo.front,i=n-1-e.padInfo.top,l=o-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${c}, ${i}, ${l});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${t}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${e.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${t} - 1 - wF;

          for (int wR = 0; wR < ${n}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${n} - 1 - wR;

            for (int wC = 0; wC < ${o}; wC++) {
              float dyC = float(dyCCorner + wC) / ${u}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${o} - 1 - wC;

              for (int d2 = 0; d2 < ${e.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function _H(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,pad:u,dataFormat:c,dimRoundingMode:i,filterShape:l}=n,p=T.convertConv2DDataFormat(c),m=T.computeConv2DInfo(o.shape,l,a,1,u,i,!1,p),f=new Jf(m);return t.runWebGLProgram(f,[o,s],"float32")}var zk={kernelName:Cc,backendName:"webgl",kernelFunc:_H};var rd=class{constructor(e){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=e.inShape,this.enableShapeUniforms=$e(this.outputShape.length);let t=e.filterHeight,n=e.filterWidth,o=t-1-e.padInfo.top,s=n-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${o}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            int wCPerm = ${n} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${e.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${e.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function kH(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{inputShape:a,strides:u,pad:c,dataFormat:i,dimRoundingMode:l}=n,p=T.convertConv2DDataFormat(i),m=T.computeConv2DInfo(a,s.shape,u,1,c,l,!1,p);if($().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&p==="channelsLast"){let f=[[m.strideHeight,m.strideWidth]],d=new rd(m);return t.runWebGLProgram(d,[o,s],"float32",f)}else{let f=new Zf(m);return t.runWebGLProgram(f,[o,s],"float32")}}var Hk={kernelName:Do,backendName:"webgl",kernelFunc:kH};function EH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:c}=n,i=T.computeConv3DInfo(o.shape,s.shape,a,c,u),l=new Kf(i);return t.runWebGLProgram(l,[o,s],"float32")}var qk={kernelName:Fo,backendName:"webgl",kernelFunc:EH};function $H(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,pad:u,filterShape:c}=n,i=T.computeConv3DInfo(o.shape,c,a,1,u),l=new ed(i);return t.runWebGLProgram(l,[o,s],"float32")}var Kk={kernelName:cu,backendName:"webgl",kernelFunc:$H};function AH(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{pad:a,strides:u,inputShape:c}=n,i=T.computeConv3DInfo(c,s.shape,u,1,a),l=new td(i);return t.runWebGLProgram(l,[o,s],"float32")}var jk={kernelName:Oo,backendName:"webgl",kernelFunc:AH};var RH=Er+`
  return cos(x);
`,DH=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${lr}
  return result;
`,FH=X({opSnippet:RH,packedOpSnippet:DH}),Xk={kernelName:ga,backendName:"webgl",kernelFunc:FH};var OH=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,PH=X({opSnippet:OH}),Yk={kernelName:xa,backendName:"webgl",kernelFunc:PH};var nd=class{constructor(e,t,n,o,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,u,c,i]=e,[l]=t,[p,m]=n;this.outputShape=[l,p,m,i];let f=o==="bilinear"?1:0,[d,g]=[`${u-1}.0`,`${c-1}.0`],[h,x,v]=p>1?[`${(u-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[S,N,k]=m>1?[`${(c-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${S});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${N};

        float in_y = ${v};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${k};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var MH=r=>{let{inputs:e,backend:t,attrs:n}=r,{image:o,boxes:s,boxInd:a}=e,{cropSize:u,method:c,extrapolationValue:i}=n,l=new nd(o.shape,s.shape,u,c,i);return t.runWebGLProgram(l,[o,s,a],"float32")},Qk={kernelName:Bo,backendName:"webgl",kernelFunc:MH};var Gi;(function(r){r.Prod="*",r.Sum="+"})(Gi||(Gi={}));var tp=class{constructor(e,t,n,o){this.op=e,this.outputShape=t,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===Gi.Prod?"1.0":"0.0",u=n?a:`getX(${Jk(s,"coords",this.op)})`,c=this.outputShape[this.outputShape.length-1],i="",l="";n?(i=o?`end != ${c-1}`:"end != 0",l=o?"end + 1":"end - 1"):(i=o?`end + pow2 < ${c}`:"end >= pow2",l=o?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${se(s)} coords = getOutputCoords();
        int end = ${Zk(s,"coords",this.op)};
        float val = ${u};
        int pow2 = int(pow(2.0, index));
        if (${i}) {
          int idx = ${l};
          ${Zk(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${Jk(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function Jk(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.x, ${e}.y`;if(r===3)return`${e}.x, ${e}.y, ${e}.z`;if(r===4)return`${e}.x, ${e}.y, ${e}.z, ${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function Zk(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.y`;if(r===3)return`${e}.z`;if(r===4)return`${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function od(r,e,t,n,o,s){let a=e.shape.length,u=T.getAxesPermutation([n],a),c=e;u!=null&&(c=Le({inputs:{x:e},backend:t,attrs:{perm:u}}));let i=T.getInnerMostAxes(1,a)[0];if(i!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${e.shape.length-1} but got axis=${n}`);let l=c.shape[i],p=Ye({inputs:{x:c},backend:t});for(let m=0;m<=Math.ceil(Math.log2(l))-1;m++){let f=new tp(r,c.shape,!1,s),d=[[m]],g=p;p=t.runWebGLProgram(f,[p],p.dtype,d),t.disposeIntermediateTensorInfo(g)}if(o){let m=new tp(r,c.shape,o,s),f=p;p=t.runWebGLProgram(m,[p],p.dtype),t.disposeIntermediateTensorInfo(f)}if(u!=null){let m=T.getUndoAxesPermutation(u),f=Le({inputs:{x:p},backend:t,attrs:{perm:m}});return t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(c),f}return p}function BH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n;return od(Gi.Prod,o,t,s,a,u)}var eE={kernelName:Po,backendName:"webgl",kernelFunc:BH};function LH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n;return od(Gi.Sum,o,t,s,a,u)}var tE={kernelName:Mo,backendName:"webgl",kernelFunc:LH};function UH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,weights:s}=e,{size:a,binaryOutput:u}=n;if(o.shape.length===1){let c=t.readSync(o.dataId),i=t.readSync(s.dataId),l=bf(c,i,s.dtype,s.shape,a);return t.makeTensorInfo([a],s.dtype,l)}else if(o.shape.length===2){let c=t.bufferSync(o),i=t.bufferSync(s),l=U_(c,i,a,u);return t.makeTensorInfo(l.shape,s.dtype,l.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${o.shape.length}.`)}var rE={kernelName:ya,backendName:"webgl",kernelFunc:UH};var sd=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=[],this.outputShape=e,this.blockSize=t,this.dataFormat=n,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${t};
      int offset_h = imod(h, ${t});
      int in_w = w / ${t};
      int offset_w = imod(w, ${t});
      int offset_d = (offset_h * ${t} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function VH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockSize:s,dataFormat:a}=n,u=o.shape[0],c=a==="NHWC"?o.shape[1]:o.shape[2],i=a==="NHWC"?o.shape[2]:o.shape[3],l=a==="NHWC"?o.shape[3]:o.shape[1],p=c*s,m=i*s,f=l/(s*s),d=a==="NHWC"?[u,p,m,f]:[u,f,p,m],g=new sd(d,s,a);return t.runWebGLProgram(g,[o],o.dtype)}var nE={kernelName:Lo,backendName:"webgl",kernelFunc:VH};var nc=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=$e(this.outputShape.length);let a=e.filterHeight,u=e.filterWidth,c=e.outChannels/e.inChannels,i="",l="";n&&(o?i=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?i=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:i=`
          float activation(float x) {
            ${n}
          }
        `,l="result = activation(result);");let p=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${i}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${c};
        int q = d2 - d1 * ${c};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${u}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${l}
        setOutput(result);
      }
    `}};var oc=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=$e(this.outputShape.length);let a=e.outChannels/e.inChannels,u=e.padInfo.left,c=e.strideWidth,i=e.dilationWidth,l=e.filterHeight,p=e.filterWidth,m=p,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${l}; r++) {
      `;for(let x=0;x<p;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let v=x*2;if(f+=`
          xC = xCCorner + ${v*i};
          `,c===1){if(v<p&&(u%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }
              `,i===1&&v>0?f+=`
                xC${v} = vec4(xTexelC${v-2}.zw, xTexelC${v}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${v} = vec4(previous.zw, xTexelC${v}.xy);
                  } else {
                    xC${v} = vec4(0.0, 0.0, xTexelC${v}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }

                xC${v} = xTexelC${v};
                `,v+1<p)){let S=u%2===0?b.nearestLargerEven(i):i;i%2===0&&u%2===1||i%2!==0&&u%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${S};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v+1}Ready == 0) {
                    xTexelC${v+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${v+1}.zw = vec2(0.0);
                    }
                    xTexelC${v+1}Ready = 1;
                  }
                  `,i>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${v+1} = vec4(previous.zw, xTexelC${v+1}.xy);
                    } else {
                     xC${v+1} = vec4(0.0, 0.0, xTexelC${v+1}.xy);
                    }
                    `:f+=`
                    xC${v+1} = vec4(xTexelC${v}.zw, xTexelC${v+1}.xy);
                    `):S===1?f+=`
                    xC${v+1} = xTexelC${v};
                    `:f+=`
                    xCOffset = xC + ${S};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v+1}Ready == 0) {
                      xTexelC${v+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${v+1}.zw = vec2(0.0);
                      }
                      xTexelC${v+1}Ready = 1;
                    }

                    xC${v+1} = xTexelC${v+1};
                    `}}else v<p&&(u%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${v+1}Ready == 0) {
                  xTexelC${v+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${v+1}.zw = vec2(0.0);
                  }
                  xTexelC${v+1}Ready = 1;
                }

                xC${v} = vec4(xTexelC${v}.zw, xTexelC${v+1}.zw);
              `,v+1<p&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${v+1} = vec4(xTexelC${v+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v+1}Ready == 0) {
                  xTexelC${v+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${v+1}.zw = vec2(0.);
                  }
                  xTexelC${v+1}Ready = 1;
                }

                xC${v} = vec4(
                  xTexelC${v}.xy, xTexelC${v+1}.xy);
              `,v+1<p&&(f+=`
                  xC${v+1} = vec4(xTexelC${v}.zw, xTexelC${v+1}.zw);
                `)));v<p&&(f+=`
            wTexel = getW(r, ${v}, d1, q);
            dotProd += xC${v} * vec4(wTexel.xz, wTexel.xz);
          `,v+1<p&&(f+=`
              wTexel = getW(r, ${v+1}, d1, q);
              dotProd += xC${v+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",g="";n&&(o?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:d=`vec4 activation(vec4 x) {
          ${n}
        }`,g="result = activation(result);");let h=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${h}
        ${g}
        setOutput(result);
      }
    `}};function WH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:c,dimRoundingMode:i}=n,l=c;l==null&&(l=[1,1]),b.assert(T.eitherStridesOrDilationsAreOne(a,l),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let p=T.computeConv2DInfo(o.shape,s.shape,a,l,u,i,!0),m;$().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?m=new oc(p):m=new nc(p);let f=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return t.runWebGLProgram(m,[o,s],"float32",f)}var oE={kernelName:Uo,backendName:"webgl",kernelFunc:WH};var ad=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,o=e.padInfo.top,s=e.padInfo.left,a=e.outChannels/e.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${o};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${s};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},id=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,a=t-1-e.padInfo.top,u=n-1-e.padInfo.left,c=e.outChannels/e.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${c}; dm++) {
              int d2 = d1 * ${c} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function GH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,dilations:u,pad:c,dimRoundingMode:i,filterShape:l}=n,p=T.computeConv2DInfo(o.shape,l,a,u,c,i,!0),m=new ad(p);return t.runWebGLProgram(m,[o,s],"float32")}var sE={kernelName:Tc,backendName:"webgl",kernelFunc:GH};function zH(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{strides:a,dilations:u,pad:c,dimRoundingMode:i,inputShape:l}=n,p=T.computeConv2DInfo(l,s.shape,a,u,c,i,!0),m=new id(p);return t.runWebGLProgram(m,[o,s],"float32")}var aE={kernelName:Nc,backendName:"webgl",kernelFunc:zH};var ud=class{constructor(e){this.variableNames=["X"],this.outputShape=[e,e],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function HH(r){let{inputs:e,backend:t}=r,{x:n}=e,o=[...n.shape,...n.shape],s=b.sizeFromShape(n.shape),a=L({inputs:{x:n},backend:t,attrs:{shape:[s]}}),u=new ud(s),c=t.runWebGLProgram(u,[a],a.dtype),i=L({inputs:{x:c},backend:t,attrs:{shape:o}});return t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(c),i}var iE={kernelName:ba,backendName:"webgl",kernelFunc:HH};var cd=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let{inHeight:t,inWidth:n,padInfo:o,strideHeight:s,strideWidth:a,filterHeight:u,filterWidth:c,dilationHeight:i,dilationWidth:l}=e,{top:p,left:m}=o;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${p}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${u}; h++) {
          int hIn = hBeg + h * ${i};

          if (hIn >= 0 && hIn < ${t}) {
            for (int w = 0; w < ${c}; w++) {
              int wIn = wBeg + w * ${l};

              if (wIn >= 0 && wIn < ${n}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function qH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:c}=n,i=T.computeDilation2DInfo(o.shape,s.shape,a,u,"NHWC",c),l,p=new cd(i);l=t.runWebGLProgram(p,[o,s],"float32");let m=L({inputs:{x:l},backend:t,attrs:{shape:i.outShape}});return t.disposeIntermediateTensorInfo(l),m}var uE={kernelName:Vo,backendName:"webgl",kernelFunc:qH};function KH(r){let{inputs:e,backend:t,attrs:n}=r,{equation:o}=n,s=e,{allDims:a,summedDims:u,idDims:c}=T.decodeEinsumEquation(o,s.length);T.checkEinsumDimSizes(a.length,c,s);let{path:i,steps:l}=T.getEinsumComputePath(u,c),p=l.length,m=null,f=a.length,d=[];for(let g=0;g<p;++g){for(let h of l[g]){let{permutationIndices:x,expandDims:v}=T.getEinsumPermutation(f,c[h]),S;T.isIdentityPermutation(x)?S=s[h]:(S=Le({inputs:{x:s[h]},backend:t,attrs:{perm:x}}),d.push(S));let N=S.shape.slice();for(let k=0;k<v.length;++k)N.splice(v[k],0,1);b.arraysEqual(S.shape,N)||(S=L({inputs:{x:S},backend:t,attrs:{shape:N}}),d.push(S)),m===null?m=S:(m=Zl({inputs:{a:S,b:m},backend:t}),d.push(m))}g<p-1&&(i[g]>=0&&(m=Ui({inputs:{x:m},backend:t,attrs:{axis:i[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&t.disposeIntermediateTensorInfo(g);return m}var cE={kernelName:_c,backendName:"webgl",kernelFunc:KH};var jH="return (x >= 0.0) ? x : (exp(x) - 1.0);",XH=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,YH=X({opSnippet:jH,packedOpSnippet:XH}),lE={kernelName:va,backendName:"webgl",kernelFunc:YH};var QH="return (b >= 0.0) ? a : a * (b + 1.0);",JH=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,ZH=r=>{let{inputs:e,backend:t}=r,{dy:n,y:o}=e,s=$().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new cr(JH,n.shape,o.shape):new Xt(QH,n.shape,o.shape);return t.runWebGLProgram(s,[n,o],n.dtype)},pE={kernelName:lu,backendName:"webgl",kernelFunc:ZH};var eq=`
  return vec4(equal(a, b));
`,tq="return float(a == b);",rq=_e({opSnippet:tq,packedOpSnippet:eq,dtype:"bool",cpuKernelImpl:H_}),mE={kernelName:_n,backendName:"webgl",kernelFunc:rq};var nq=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${T.ERF_P};
  float a1 = ${T.ERF_A1};
  float a2 = ${T.ERF_A2};
  float a3 = ${T.ERF_A3};
  float a4 = ${T.ERF_A4};
  float a5 = ${T.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,oq=X({opSnippet:nq}),fE={kernelName:Ia,backendName:"webgl",kernelFunc:oq};var sq=Er+`
  return exp(x);
`,aq=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Ev=X({opSnippet:sq,packedOpSnippet:aq,cpuKernelImpl:q_,dtype:"float32"}),dE={kernelName:kn,backendName:"webgl",kernelFunc:Ev};function ld(r){let{inputs:e,attrs:t,backend:n}=r,{dim:o}=t,{input:s}=e,a=s.shape.length,u=s.shape.slice(),c=o;return o<0&&(b.assert(-(a+1)<=o,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),c=a+o+1),u.splice(c,0,1),L({inputs:{x:s},backend:n,attrs:{shape:u}})}var hE={kernelName:Sa,backendName:"webgl",kernelFunc:ld};var gE="return exp(x) - 1.0;",iq=X({opSnippet:gE,packedOpSnippet:gE,cpuKernelImpl:K_}),xE={kernelName:En,backendName:"webgl",kernelFunc:iq};var rp=class{constructor(e,t,n){this.variableNames=["real","imag"];let o=t[1];this.outputShape=t;let s=n?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=n?`${o}.0`:"1.0",u;if(e==="real")u="return real * expR - imag * expI;";else if(e==="imag")u="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${e}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${u}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${o});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${o}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function pd(r,e,t){let n=t.texData.get(r.dataId),o=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=o/s,u=L({inputs:{x:r},backend:t,attrs:{shape:[a,s]}}),c=u.shape,i=new rp("real",c,e),l=new rp("imag",c,e),p=[{dataId:n.complexTensorInfos.real.dataId,dtype:n.complexTensorInfos.real.dtype,shape:c},{dataId:n.complexTensorInfos.imag.dataId,dtype:n.complexTensorInfos.imag.dtype,shape:c}],m=t.runWebGLProgram(i,p,"float32"),f=t.runWebGLProgram(l,p,"float32"),d=Yt({inputs:{real:m,imag:f},backend:t});t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(f);let g=L({inputs:{x:d},backend:t,attrs:{shape:r.shape}});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(d),g}function uq(r){let{inputs:e,backend:t}=r,{input:n}=e;return pd(n,!1,t)}var yE={kernelName:kc,backendName:"webgl",kernelFunc:uq};var md=class{constructor(e,t){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=e,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function ho(r){let{backend:e,attrs:t}=r,{shape:n,value:o}=t,{dtype:s}=t;if(s=s||b.inferDtype(o),s==="string"){let a=b.getArrayFromDType(s,b.sizeFromShape(n));return a.fill(o),e.makeTensorInfo(n,s,a)}else{let a=new md(n,o),u=[[o]];return e.runWebGLProgram(a,[],s,u)}}var bE={kernelName:Ca,backendName:"webgl",kernelFunc:ho};var fd=class{constructor(e){this.variableNames=["Image"],this.outputShape=[];let t=e[2];this.outputShape=e,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${t} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${t}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var wE={kernelName:Wo,backendName:"webgl",kernelFunc:({inputs:r,backend:e})=>{let{image:t}=r,n=e,o=new fd(t.shape);return n.runWebGLProgram(o,[t],t.dtype)}};var vE="return floor(x);",cq=X({opSnippet:vE,packedOpSnippet:vE,cpuKernelImpl:j_}),IE={kernelName:$n,backendName:"webgl",kernelFunc:cq};var lq=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,pq=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,mq=_e({opSnippet:lq,packedOpSnippet:pq,dtype:"int32"}),SE={kernelName:An,backendName:"webgl",kernelFunc:mq};var dd=class{constructor(e){this.variableNames=["A"];let t=We(),[n,o]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}.0, ${n}.0);

        vec4 values = ${t.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var hd=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let t=We(),[n,o]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${o}.0, ${n}.0);
            vec4 values = ${t.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${t.output} = result;
      }
    `}};var CE={kernelName:hu,backendName:"webgl",kernelFunc:fq},sc,$v=$().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function fq(r){let{inputs:e,backend:t,attrs:n}=r,{pixels:o}=e,{numChannels:s}=n,a=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement,u=typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement,[c,i]=a?[o.videoWidth,o.videoHeight]:[o.width,o.height],l=[i,c],p=[i,c,s];if(u||a){let g=$().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(sc==null||g!==$v)&&($v=g,sc=document.createElement("canvas").getContext("2d",{willReadFrequently:$v})),sc.canvas.width=c,sc.canvas.height=i,sc.drawImage(o,0,0,c,i),o=sc.canvas}let m=t.makeTensorInfo(l,"int32");t.texData.get(m.dataId).usage=Tt.PIXELS,t.gpgpu.uploadPixelDataToTexture(t.getTexture(m.dataId),o);let f=$().getBool("WEBGL_PACK")?new hd(p):new dd(p),d=t.runWebGLProgram(f,[m],"int32");return t.disposeData(m.dataId),d}function dq(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:c,pad:i,dataFormat:l,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=n,g=T.convertConv2DDataFormat(l),h=T.computeConv2DInfo(o.shape,s.shape,c,p,i,m,!1,g),x,v=[],S=a!=null,N=u!=null,k=f==="leakyrelu",A=()=>{let D=[o,s],M=(B,V)=>{if(V==="NCHW"&&B.shape.length===1&&B.shape[0]!==1){let G=L({inputs:{x:B},backend:t,attrs:{shape:[B.shape[0],1,1]}});return v.push(G),G}return B};if(S&&D.push(M(a,l)),N&&D.push(M(u,l)),k){let B=t.makeTensorInfo([],"float32",b.createScalarValue(d,"float32"));D.push(B),v.push(B)}return D};if(h.filterHeight===1&&h.filterWidth===1&&h.dilationHeight===1&&h.dilationWidth===1&&h.strideHeight===1&&h.strideWidth===1&&(h.padInfo.type==="SAME"||h.padInfo.type==="VALID"))x=Yf({x:o,filter:s,convInfo:h,backend:t,bias:a,activation:f,preluActivationWeights:u,leakyreluAlpha:d});else if(h.strideWidth<=2&&g==="channelsLast"&&$().getBool("WEBGL_EXP_CONV")){let D=f?mo(f,!0):null,M=new rc(h,S,D,N,k),B=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],V=A();x=t.runWebGLProgram(M,V,"float32",B)}else if($().getBool("WEBGL_CONV_IM2COL"))x=Qf({x:o,filter:s,convInfo:h,backend:t,bias:a,activation:f,preluActivationWeights:u,leakyreluAlpha:d});else{let D=f?mo(f,!1):null,M=new tc(h,S,D,N,k),B=A();x=t.runWebGLProgram(M,B,"float32")}let R=L({inputs:{x},backend:t,attrs:{shape:h.outShape}});return v.push(x),v.forEach(D=>t.disposeIntermediateTensorInfo(D)),R}var TE={kernelName:jn,backendName:"webgl",kernelFunc:dq};function hq(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:c,pad:i,dilations:l,dimRoundingMode:p,activation:m,leakyreluAlpha:f}=n,d=[],g=l;g==null&&(g=[1,1]),b.assert(T.eitherStridesOrDilationsAreOne(c,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${c} and dilations '${g}'`);let h=T.computeConv2DInfo(o.shape,s.shape,c,g,i,p,!0),x=$().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1,v=m?mo(m,x):null,S=[o,s],N=a!=null,k=u!=null,A=m==="leakyrelu";if(N&&S.push(a),k&&S.push(u),A){let B=t.makeTensorInfo([],"float32",b.createScalarValue(f,"float32"));S.push(B),d.push(B)}let R;x?R=new oc(h,N,v,k,A):R=new nc(h,N,v,k,A);let D=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],M=t.runWebGLProgram(R,S,"float32",D);return d.forEach(B=>t.disposeIntermediateTensorInfo(B)),M}var NE={kernelName:Xn,backendName:"webgl",kernelFunc:hq};var gd=class{constructor(e,t,n,o){this.sliceDim=e,this.strides=t,this.paramsShape=o,this.variableNames=["x","indices"],this.outputShape=n;let s=se(n.length),a=`
    int index;`;for(let u=0;u<this.sliceDim;u++)a+=`
          index = round(getIndices(coords[0], ${u}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[u]};
          flattenIndex += index * ${this.strides[u]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function gq(r){let{inputs:e,backend:t}=r,{params:n,indices:o}=e,s=o.shape,a=s[s.length-1],u=b.sizeFromShape(n.shape),[c,i,l,p]=T.prepareAndValidate(n,o),m=L({inputs:{x:o},backend:t,attrs:{shape:[i,a]}}),f=L({inputs:{x:n},backend:t,attrs:{shape:[b.sizeFromShape(n.shape)/l,l]}});if(t.shouldExecuteOnCPU([n,o])||n.dtype==="string"){let x=t.readSync(o.dataId),v=t.bufferSync(n),S=X_(x,v,n.dtype,i,a,l,p,n.shape,u);return t.makeTensorInfo(c,n.dtype,S.values)}let d=new gd(a,p,[i,l],n.shape),g=t.runWebGLProgram(d,[f,m],f.dtype),h=L({inputs:{x:g},backend:t,attrs:{shape:c}});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(g),h}var _E={kernelName:zo,backendName:"webgl",kernelFunc:gq};var xd=class{constructor(e,t){this.variableNames=["A","indices"],this.outputShape=t,this.rank=t.length;let n=se(this.rank),o=xq(e,2);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${e[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${o}));
      }
    `}};function xq(r,e){let t=["resRC.x","resRC.y","resRC.z","resRC.w"],n=[];for(let o=0;o<r.length;o++)o===2?n.push("index"):n.push(`${t[o]}`);return n.join()}function Av(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,indices:s}=e,{axis:a,batchDims:u}=n,c=b.parseAxisParam(a,o.shape)[0];if($().get("DEBUG")){let v=t.readSync(s.dataId),S=o.shape[c];for(let N=0;N<v.length;++N){let k=v[N];b.assert(k<=S-1&&k>=0,()=>`GatherV2: the index value ${k} is not in [0, ${S-1}]`)}}let i=T.segment_util.collectGatherOpShapeInfo(o,s,c,u),l=b.sizeFromShape(s.shape),p=[],m=L({inputs:{x:o},backend:t,attrs:{shape:[i.batchSize,i.outerSize,i.dimSize,i.sliceSize]}}),f=L({inputs:{x:s},backend:t,attrs:{shape:[i.batchSize,l/i.batchSize]}});p.push(m),p.push(f);let d=[i.batchSize,i.outerSize,l/i.batchSize,i.sliceSize];if(t.shouldExecuteOnCPU([o,s])||o.dtype==="string"){let v=t.bufferSync(f),S=t.bufferSync(m),N=Y_(S,v,d);return p.forEach(k=>t.disposeIntermediateTensorInfo(k)),t.makeTensorInfo(i.outputShape,N.dtype,N.values)}let g=new xd(m.shape,d),h=t.runWebGLProgram(g,[m,f],m.dtype);p.push(h);let x=L({inputs:{x:h},backend:t,attrs:{shape:i.outputShape}});return p.forEach(v=>t.disposeIntermediateTensorInfo(v)),x}var kE={kernelName:Ta,backendName:"webgl",kernelFunc:Av};var yq="return float(a > b);",bq=`
  return vec4(greaterThan(a, b));
`,wq=_e({opSnippet:yq,packedOpSnippet:bq,cpuKernelImpl:Q_,dtype:"bool"}),EE={kernelName:Rn,backendName:"webgl",kernelFunc:wq};var vq="return float(a >= b);",Iq=`
  return vec4(greaterThanEqual(a, b));
`,Sq=_e({opSnippet:vq,packedOpSnippet:Iq,dtype:"bool",cpuKernelImpl:J_}),$E={kernelName:Dn,backendName:"webgl",kernelFunc:Sq};function Cq(r){let{inputs:e,backend:t}=r,{input:n}=e;return pd(n,!0,t)}var AE={kernelName:Ec,backendName:"webgl",kernelFunc:Cq};var Tq="return float(!isnan(x) && !isinf(x));",Nq=X({opSnippet:Tq,dtype:"bool"}),RE={kernelName:Na,backendName:"webgl",kernelFunc:Nq};var _q="return float(isinf(x));",kq=X({opSnippet:_q,dtype:"bool"}),DE={kernelName:_a,backendName:"webgl",kernelFunc:kq};var Eq="return float(isnan(x));",$q=X({opSnippet:Eq,dtype:"bool"}),FE={kernelName:ka,backendName:"webgl",kernelFunc:$q};var Aq="return float(a < b);",Rq=`
  return vec4(lessThan(a, b));
`,Dq=_e({opSnippet:Aq,packedOpSnippet:Rq,cpuKernelImpl:Z_,dtype:"bool"}),OE={kernelName:Fn,backendName:"webgl",kernelFunc:Dq};var Fq="return float(a <= b);",Oq=`
  return vec4(lessThanEqual(a, b));
`,Pq=_e({opSnippet:Fq,packedOpSnippet:Oq,cpuKernelImpl:e1,dtype:"bool"}),PE={kernelName:On,backendName:"webgl",kernelFunc:Pq};function Mq(r){let{backend:e,attrs:t}=r,{start:n,stop:o,num:s}=t,a=t1(n,o,s);return e.makeTensorInfo([a.length],"float32",a)}var ME={kernelName:qo,backendName:"webgl",kernelFunc:Mq};var Bq=Er+`
  return x < 0.0 ? 0./0. : log(x);
`,Lq=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,Uq=X({opSnippet:Bq,packedOpSnippet:Lq,cpuKernelImpl:r1}),BE={kernelName:Pn,backendName:"webgl",kernelFunc:Uq};var Vq=Er+`
  return log(1.0 + x);
`,Wq=X({opSnippet:Vq}),LE={kernelName:Ea,backendName:"webgl",kernelFunc:Wq};var Gq="return float(a >= 1.0 && b >= 1.0);",zq=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,Hq=_e({opSnippet:Gq,packedOpSnippet:zq,dtype:"bool"}),UE={kernelName:$a,backendName:"webgl",kernelFunc:Hq};var qq="return float(!(x >= 1.0));",Kq=X({opSnippet:qq}),VE={kernelName:Aa,backendName:"webgl",kernelFunc:Kq};var jq="return float(a >= 1.0 || b >= 1.0);",Xq=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,Yq=_e({opSnippet:jq,packedOpSnippet:Xq,dtype:"bool"}),WE={kernelName:Ra,backendName:"webgl",kernelFunc:Yq};var yd=class{constructor(e,t,n,o,s){this.variableNames=["x"],this.outputShape=[];let a=t,u=e[3]-1;this.outputShape=e;let c,i=`float(${n}) + float(${o}) * sum`;s===.5?c=`inversesqrt(${i})`:s===1?c=`1.0/(${i})`:c=`exp(log(${i}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${u}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${c};
        setOutput(val);
      }
    `}};var bd=class{constructor(e,t,n,o,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=t,u=e[3]-1;this.outputShape=e;let c,i=`float(${n}) + float(${o}) * sum`;s===.5?c=`inversesqrt(${i})`:s===1?c=`1.0/(${i})`:c=`exp(log(${i}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${u}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${c};
        setOutput(result);
      }
    `}};var Qq=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{depthRadius:s,bias:a,alpha:u,beta:c}=n,i=$().getBool("WEBGL_PACK_NORMALIZATION")?new bd(o.shape,s,a,u,c):new yd(o.shape,s,a,u,c);return t.runWebGLProgram(i,[o],o.dtype)},GE={kernelName:Ko,backendName:"webgl",kernelFunc:Qq};var wd=class{constructor(e,t,n,o,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=e,this.depth=e[3],this.depthRadius=t,this.bias=n,this.alpha=o,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${t})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${t} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${o}) * norm + float(${n});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${o})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var Jq=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o,y:s,dy:a}=e,{depthRadius:u,bias:c,alpha:i,beta:l}=n,p=new wd(o.shape,u,c,i,l);return t.runWebGLProgram(p,[o,s,a],o.dtype)},zE={kernelName:pu,backendName:"webgl",kernelFunc:Jq};function HE(r,e,t,n){let o=b.sizeFromShape(e),a=b.sizeFromShape(r.shape)/o,u=L({inputs:{x:r},attrs:{shape:[a,o]},backend:n}),c=pr(u,r.dtype,"max",n),i=L({inputs:{x:c},attrs:{shape:t},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(c),i}function Rv(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{reductionIndices:s,keepDims:a}=n,u=o.shape.length,c=b.parseAxisParam(s,o.shape),i=c,l=T.getAxesPermutation(i,u),p=l!=null,m=t.shouldExecuteOnCPU([o]),f=o;if(p){if(m){let S=t.texData.get(f.dataId).values,N=new Array(u);for(let R=0;R<N.length;R++)N[R]=o.shape[l[R]];let k=Li(S,o.shape,o.dtype,l,N);f=t.makeTensorInfo(N,o.dtype);let A=t.texData.get(f.dataId);A.values=k}else f=zs(o,l,t);i=T.getInnerMostAxes(i.length,u)}T.assertAxesAreInnerMostDims("max",i,u);let[d,g]=T.computeOutAndReduceShapes(f.shape,i),h=d;a&&(h=T.expandShapeToKeepDim(d,c));let x;if(m){let S=t.texData.get(f.dataId).values,N=n1(S,b.sizeFromShape(g),h,o.dtype);x=t.makeTensorInfo(h,o.dtype);let k=t.texData.get(x.dataId);k.values=N}else x=HE(f,g,h,t);return p&&t.disposeIntermediateTensorInfo(f),x}var qE={kernelName:jo,backendName:"webgl",kernelFunc:Rv};var Zq=Ju+`
  return max(a, b);
`,eK=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+lr+`
  return result;
`,tK=_e({opSnippet:Zq,packedOpSnippet:eK,cpuKernelImpl:o1}),KE={kernelName:Mn,backendName:"webgl",kernelFunc:tK};function rK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;yn(o,"maxPool");let{filterSize:s,strides:a,pad:u,dimRoundingMode:c}=n,i=1;b.assert(T.eitherStridesOrDilationsAreOne(a,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let l=T.computePool2DInfo(o.shape,s,a,i,u,c);if(l.filterWidth===1&&l.filterHeight===1&&b.arraysEqual(l.inShape,l.outShape))return Ye({inputs:{x:o},backend:t});let p=new jr(l,"max",!1);return t.runWebGLProgram(p,[o],o.dtype)}var jE={kernelName:Xo,backendName:"webgl",kernelFunc:rK};function nK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dataFormat:c,dimRoundingMode:i}=n,l=[1,1,1],p=T.computePool3DInfo(o.shape,s,a,l,u,i,c),m=new Hs(p,"max",!1);return t.runWebGLProgram(m,[o],o.dtype)}var XE={kernelName:Da,backendName:"webgl",kernelFunc:nK};var vd=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideHeight,n=e.strideWidth,o=e.dilationHeight,s=e.effectiveFilterHeight,a=e.effectiveFilterWidth,u=s-1-e.padInfo.top,c=a-1-e.padInfo.left,i=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${c});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${o}) {
          float dyR = float(dyRCorner + wR) / ${t}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${n}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${i} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Id=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideDepth,n=e.strideHeight,o=e.strideWidth,s=e.dilationDepth,a=e.dilationHeight,u=e.dilationWidth,c=e.effectiveFilterDepth,i=e.effectiveFilterHeight,l=e.effectiveFilterWidth,p=c-1-e.padInfo.front,m=i-1-e.padInfo.top,f=l-1-e.padInfo.left,d=c*i*l-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${c};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${t}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${i};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${n}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${l};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${o}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${i} * ${l} +
                  wR * ${l} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function oK(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,a=s,{filterSize:u,strides:c,pad:i,dimRoundingMode:l}=n,p=[1,1,1],m=T.computePool3DInfo(a.shape,u,c,p,i,l),f=new Hs(m,"max",!0),d=t.runWebGLProgram(f,[a],a.dtype),g=new Id(m),h=t.runWebGLProgram(g,[o,d],a.dtype);return t.disposeIntermediateTensorInfo(d),h}var YE={kernelName:Rc,backendName:"webgl",kernelFunc:oK};function sK(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s,output:a}=e,u=s;yn([s,a],"maxPoolGrad");let{filterSize:c,strides:i,pad:l,dimRoundingMode:p}=n,m=T.computePool2DInfo(u.shape,c,i,1,l,p),f=!0,d=new jr(m,"max",f),g=t.runWebGLProgram(d,[u],u.dtype),h=new vd(m),x=t.runWebGLProgram(h,[o,g],u.dtype);return t.disposeIntermediateTensorInfo(g),x}var QE={kernelName:Ac,backendName:"webgl",kernelFunc:sK};function JE(r,e,t,n){let o=new jr(t,"max",!1),s=n.runWebGLProgram(o,[r],"float32");o=new jr(t,"max",!0,!0,e);let a=n.runWebGLProgram(o,[r],"float32");return[s,a]}var ZE={kernelName:Fa,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:n}=r,{filterSize:o,strides:s,pad:a,includeBatchInIndex:u}=e,c=t;b.assert(n.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${n.shape.length}.`);let i=[1,1];b.assert(T.eitherStridesOrDilationsAreOne(s,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${i}'`);let l=T.computePool2DInfo(n.shape,o,s,i,a),[p,m]=JE(n,u,l,c);return[p,m]}};function e2(r,e,t,n){let o=b.sizeFromShape(e),a=b.sizeFromShape(r.shape)/o,u=L({inputs:{x:r},attrs:{shape:[a,o]},backend:n}),c=pr(u,"float32","mean",n),i=L({inputs:{x:c},attrs:{shape:t},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(c),i}var t2={kernelName:Yo,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:n}=r,{keepDims:o,axis:s}=e,a=t,u=n.shape.length,c=b.parseAxisParam(s,n.shape),i=c,l=T.getAxesPermutation(i,u),p=l!=null,m=a.shouldExecuteOnCPU([n]),f=[],d=n;if(p){if(m){let N=a.texData.get(d.dataId).values,k=new Array(u);for(let D=0;D<k.length;D++)k[D]=n.shape[l[D]];let A=Li(N,n.shape,n.dtype,l,k);d=a.makeTensorInfo(k,n.dtype);let R=a.texData.get(d.dataId);R.values=A}else d=zs(n,l,a);f.push(d),i=T.getInnerMostAxes(i.length,u)}T.assertAxesAreInnerMostDims("sum",i,u);let[g,h]=T.computeOutAndReduceShapes(d.shape,i),x=g;o&&(x=T.expandShapeToKeepDim(g,c));let v=e2(d,h,x,a);for(let S of f)a.disposeIntermediateTensorInfo(S);return v}};function aK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,c=b.parseAxisParam(s,o.shape),i=c,l=T.getAxesPermutation(i,u),p=o;l!=null&&(p=Le({inputs:{x:o},backend:t,attrs:{perm:l}}),i=T.getInnerMostAxes(i.length,o.shape.length)),T.assertAxesAreInnerMostDims("min",i,u);let[m,f]=T.computeOutAndReduceShapes(p.shape,i),d=b.sizeFromShape(f),g=L({inputs:{x:p},backend:t,attrs:{shape:[-1,d]}}),h=pr(g,g.dtype,"min",t),x;if(a){let v=T.expandShapeToKeepDim(m,c);x=L({inputs:{x:h},backend:t,attrs:{shape:v}})}else x=L({inputs:{x:h},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(h),l!=null&&t.disposeIntermediateTensorInfo(p),x}var r2={kernelName:Qo,backendName:"webgl",kernelFunc:aK};var iK=Ju+`
  return min(a, b);
`,uK=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+lr+`
  return result;
`,cK=_e({opSnippet:iK,packedOpSnippet:uK,cpuKernelImpl:s1}),n2={kernelName:Bn,backendName:"webgl",kernelFunc:cK};var Sd=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=t.map((l,p)=>l[0]+e[p]+l[1]);let o=e.length,s=se(o),a=t.map(l=>l[0]).join(","),u=t.map((l,p)=>l[0]+e[p]).join(","),c=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o),i=n==="reflect"?0:1;if(o===1){this.userCode=`
        int start = ${a};
        int end = ${u};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${i};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${i};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${u});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${o}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${i};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${i};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${c}));
      }
    `}};var Cd=class{constructor(e,t,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map((d,g)=>d[0]+e[g]+d[1]);let o=e.length,s=se(o),a=t.map(d=>d[0]).join(","),u=t.map((d,g)=>d[0]+e[g]).join(","),c=Xe("rc",o),i=Xe("source",o),l=`${c[o-1]} < ${this.outputShape[o-1]}`,p=o===1?"source":`vec2(${i.slice(-2).join()})`,m=n==="reflect"?0:1,f="";if(o===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${i.join()}), ${p});
        ${c[o-1]} += 1;
        if(${l}) {
          ${d}
          result[1] = getChannel(getX(${i.join()}), ${p});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${i.join()}), ${p});
        ${c[o-1]} += 1;
        if(${l}) {
          ${d}
          result[1] = getChannel(getX(${i.join()}), ${p});
        }
        rc = outputLoc;
        ${c[o-2]} += 1;
        if(${c[o-2]} < ${this.outputShape[o-2]}) {
          ${d}
          result[2] = getChannel(getX(${i.join()}), ${p});
          ${c[o-1]} += 1;
          if(${l}) {
            ${d}
            result[3] = getChannel(getX(${i.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var lK=({inputs:r,backend:e,attrs:t})=>{let{x:n}=r,{paddings:o,mode:s}=t,a=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Cd(n.shape,o,s):new Sd(n.shape,o,s);return e.runWebGLProgram(a,[n],n.dtype)},o2={kernelName:Jo,backendName:"webgl",kernelFunc:lK};var pK=`if (b == 0.0) return NAN;
  return mod(a, b);`,mK=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+lr+`
  return result;
`,fK=_e({opSnippet:pK,packedOpSnippet:mK}),s2={kernelName:Oa,backendName:"webgl",kernelFunc:fK};var Td=class{constructor(e,t,n){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[e,n],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${t-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${t-1}));
      }
    `}};var dK=`
if (a == b) {
  return 1.0;
};
return a / b;`,hK=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,Dv=_e({opSnippet:dK,packedOpSnippet:hK,checkOutOfBounds:!0}),a2={kernelName:wa,backendName:"webgl",kernelFunc:Dv};var i2="return a - b;",Fv=_e({opSnippet:i2,packedOpSnippet:i2,supportsComplex:!0,cpuKernelImpl:N1}),u2={kernelName:qn,backendName:"webgl",kernelFunc:Fv};function Ov(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{dim:s}=n,a=b.parseAxisParam([s],o.shape),u=Rv({inputs:{x:o},backend:t,attrs:{reductionIndices:a,keepDims:!1}}),c=T.expandShapeToKeepDim(u.shape,a),i=L({inputs:{x:u},backend:t,attrs:{shape:c}}),l=Fv({inputs:{a:o,b:i},backend:t}),p=Ev({inputs:{x:l},backend:t}),m=Ui({inputs:{x:p},backend:t,attrs:{axis:a,keepDims:!1}}),f=L({inputs:{x:m},backend:t,attrs:{shape:c}}),d=Dv({inputs:{a:p,b:f},backend:t});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(l),t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(f),d}var c2={kernelName:hs,backendName:"webgl",kernelFunc:Ov};function gK(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{numSamples:s,seed:a,normalized:u}=n,c=u?o:Ov({inputs:{logits:o},backend:t,attrs:{dim:o.shape.length-1}}),i=c.shape[0],l=c.shape[1],p=new Td(i,l,s),m=[[a]],f=t.runWebGLProgram(p,[c],"int32",m);return u||t.disposeIntermediateTensorInfo(c),f}var l2={kernelName:Zo,backendName:"webgl",kernelFunc:gK};var xK=it+`
  return -x;
`,yK=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function bK(r){let{inputs:e,backend:t}=r,{x:n}=e;if(t.shouldExecuteOnCPU([n])){let s=t.texData.get(n.dataId),[a,u]=i1(s.values,n.shape,n.dtype);return t.makeTensorInfo(u,n.dtype,a)}let o;return $().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new jt(n.shape,yK):o=new bt(n.shape,xK),t.runWebGLProgram(o,[n],n.dtype)}var p2={kernelName:es,backendName:"webgl",kernelFunc:bK};var wK=zr.nonMaxSuppressionV3Impl;function vK(r){T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:a,iouThreshold:u,scoreThreshold:c}=n,i=t.readSync(o.dataId),l=t.readSync(s.dataId),{selectedIndices:p}=wK(i,l,a,u,c);return t.makeTensorInfo([p.length],"int32",new Int32Array(p))}var m2={kernelName:ts,backendName:"webgl",kernelFunc:vK};var IK=zr.nonMaxSuppressionV4Impl;function SK(r){T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:a,iouThreshold:u,scoreThreshold:c,padToMaxOutputSize:i}=n,l=t.readSync(o.dataId),p=t.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=IK(l,p,a,u,c,i);return[t.makeTensorInfo([m.length],"int32",new Int32Array(m)),t.makeTensorInfo([],"int32",new Int32Array([f]))]}var f2={kernelName:rs,backendName:"webgl",kernelFunc:SK};var CK=zr.nonMaxSuppressionV5Impl;function TK(r){T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:a,iouThreshold:u,scoreThreshold:c,softNmsSigma:i}=n,l=t.readSync(o.dataId),p=t.readSync(s.dataId),m=a,f=u,d=c,g=i,{selectedIndices:h,selectedScores:x}=CK(l,p,m,f,d,g);return[t.makeTensorInfo([h.length],"int32",new Int32Array(h)),t.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var d2={kernelName:ns,backendName:"webgl",kernelFunc:TK};var Nd=class{constructor(e,t,n,o){this.variableNames=["indices"],this.outputShape=[e,t],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${o}), float(${n}),
                      float(index == coords.y)));
      }
    `}};var NK=r=>{let{inputs:e,backend:t,attrs:n}=r,{indices:o}=e,{dtype:s,depth:a,onValue:u,offValue:c}=n,i=b.sizeFromShape(o.shape),l=new Nd(i,a,u,c),p=L({inputs:{x:o},backend:t,attrs:{shape:[i]}}),m=t.runWebGLProgram(l,[p],s);t.disposeIntermediateTensorInfo(p);let f=[...o.shape,a],d=L({inputs:{x:m},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(m),d},h2={kernelName:os,backendName:"webgl",kernelFunc:NK};function np(r){let{inputs:e,backend:t}=r,{x:n}=e;if(n.dtype==="complex64"){let o=fo({inputs:{input:n},backend:t}),s=np({inputs:{x:o},backend:t}),a=Wi({inputs:{input:n},backend:t}),u=np({inputs:{x:a},backend:t}),c=Yt({inputs:{real:s,imag:u},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(u),c}else return ho({attrs:{shape:n.shape,dtype:n.dtype,value:n.dtype==="string"?"":0},backend:t})}var g2={kernelName:li,backendName:"webgl",kernelFunc:np};function x2(r){let{inputs:e,backend:t}=r,{x:n}=e;if(n.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(n.dtype==="complex64"){let o=fo({inputs:{input:n},backend:t}),s=x2({inputs:{x:o},backend:t}),a=Wi({inputs:{input:n},backend:t}),u=np({inputs:{x:a},backend:t}),c=Yt({inputs:{real:s,imag:u},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(u),c}else return ho({attrs:{shape:n.shape,dtype:n.dtype,value:1},backend:t})}var y2={kernelName:Pa,backendName:"webgl",kernelFunc:x2};function _K(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n;if(e.length===1)return ld({inputs:{input:e[0]},backend:t,attrs:{dim:o}});let s=e[0].shape,a=e[0].dtype;e.forEach(l=>{b.assertShapesMatch(s,l.shape,"All tensors passed to stack must have matching shapes"),b.assert(a===l.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],c=e.map(l=>{let p=ld({inputs:{input:l},backend:t,attrs:{dim:o}});return u.push(p),p}),i=kv({inputs:c,backend:t,attrs:{axis:o}});return u.forEach(l=>t.disposeIntermediateTensorInfo(l)),i}var b2={kernelName:Ma,backendName:"webgl",kernelFunc:_K};var _d=class{constructor(e,t,n){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((i,l)=>i[0]+e[l]+i[1]);let o=e.length,s=se(o),a=t.map(i=>i[0]).join(","),u=t.map((i,l)=>i[0]+e[l]).join(","),c=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o);if(o===1){this.userCode=`
        int start = ${a};
        int end = ${u};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${u});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${c}));
        }
      }
    `}};var kd=class{constructor(e,t,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((g,h)=>g[0]+e[h]+g[1]);let o=e.length,s=se(o),a=t.map(g=>g[0]).join(","),u=t.map((g,h)=>g[0]+e[h]).join(","),c=Xe("rc",o),i=Xe("source",o),l=`${c[o-1]} < ${this.outputShape[o-1]}`,p=o===1?"source":`vec2(${i.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${c[o-1]} += 1;
       if(${l}) {
      `,o===1?"":`}
       rc = outputLoc;
       ${c[o-2]} += 1;
       if(${c[o-2]} < ${this.outputShape[o-2]}) {`,o===1?"":`  ${c[o-1]} += 1;
         if(${l}) {`],f=o===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let g=0,h=o===1?2:4;g<h;g++)d+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${i.join()}), ${p});
        }
      `;d+=o===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var Pv=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{paddings:s,constantValue:a}=n;if(b.sizeFromShape(o.shape)===0){let i=s.map((l,p)=>l[0]+o.shape[p]+l[1]);return ho({backend:t,attrs:{shape:i,value:a,dtype:o.dtype}})}let u=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new kd(o.shape,s,a):new _d(o.shape,s,a),c=[[a]];return t.runWebGLProgram(u,[o],o.dtype,c)},w2={kernelName:ss,backendName:"webgl",kernelFunc:Pv};var kK=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,EK=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+lr+`
  return result;
`,$K=_e({opSnippet:kK,packedOpSnippet:EK}),v2={kernelName:Ba,backendName:"webgl",kernelFunc:$K};function AK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,c=[],i=b.parseAxisParam(s,o.shape),l=i,p=T.getAxesPermutation(l,u),m=o;p!=null&&(m=Le({inputs:{x:o},backend:t,attrs:{perm:p}}),l=T.getInnerMostAxes(l.length,u),c.push(m)),T.assertAxesAreInnerMostDims("prod",l,u);let f;if(t.shouldExecuteOnCPU([m])){let d=t.texData.get(m.dataId).values,{outVals:g,outShape:h,outDtype:x}=c1(m.shape,m.dtype,d,l);f=t.makeTensorInfo(h,x,g)}else{let[d,g]=T.computeOutAndReduceShapes(m.shape,l),h=b.sizeFromShape(g),x=L({inputs:{x:m},backend:t,attrs:{shape:[-1,h]}}),v=Ts(o.dtype),S=pr(x,v,"prod",t);f=L({inputs:{x:S},backend:t,attrs:{shape:d}}),c.push(x),c.push(S)}if(a){c.push(f);let d=T.expandShapeToKeepDim(f.shape,i);f=L({inputs:{x:f},backend:t,attrs:{shape:d}})}return c.forEach(d=>t.disposeIntermediateTensorInfo(d)),f}var I2={kernelName:Vn,backendName:"webgl",kernelFunc:AK};function RK(r){let{inputs:e,backend:t,attrs:n}=r,{paramsNestedSplits:o,paramsDenseValues:s,indices:a}=e,{outputRaggedRank:u}=n,c=o.map(x=>t.readSync(x.dataId)),i=o.map(x=>x.shape),l=t.readSync(s.dataId),p=t.readSync(a.dataId),[m,f,d]=l1(c,i,l,s.shape,s.dtype,p,a.shape,u),g=m.map(x=>t.makeTensorInfo([x.length],"int32",x)),h=t.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var S2={kernelName:Dc,backendName:"webgl",kernelFunc:RK};function DK(r){let{inputs:e,backend:t}=r,{starts:n,limits:o,deltas:s}=e,a=t.readSync(n.dataId),u=t.readSync(o.dataId),c=t.readSync(s.dataId),[i,l]=p1(a,n.shape,n.dtype,u,o.shape,c,s.shape),p=t.makeTensorInfo([i.length],"int32",i),m=t.makeTensorInfo([l.length],n.dtype,l);return[p,m]}var C2={kernelName:Fc,backendName:"webgl",kernelFunc:DK};function FK(r){let{inputs:e,backend:t,attrs:n}=r,{shape:o,values:s,defaultValue:a,rowPartitionTensors:u}=e,{rowPartitionTypes:c}=n,i=t.readSync(o.dataId),l=t.readSync(s.dataId),p=t.readSync(a.dataId),m=u.map(h=>t.readSync(h.dataId)),f=u.map(h=>h.shape),[d,g]=m1(i,o.shape,l,s.shape,s.dtype,p,a.shape,m,f,c);return t.makeTensorInfo(d,s.dtype,g)}var T2={kernelName:Oc,backendName:"webgl",kernelFunc:FK};var Mv=r=>{let{backend:e,attrs:t}=r,{start:n,stop:o,step:s,dtype:a}=t,u=f1(n,o,s,a);return e.makeTensorInfo([u.length],a,u)},N2={kernelName:La,backendName:"webgl",kernelFunc:Mv};var OK="return 1.0 / x;",PK=X({opSnippet:OK}),_2={kernelName:Ua,backendName:"webgl",kernelFunc:PK};var MK=it+`
  return (x < 0.0) ? 0.0 : x;
`,BK=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,LK=X({opSnippet:MK,packedOpSnippet:BK}),k2={kernelName:Va,backendName:"webgl",kernelFunc:LK};var UK=it+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,VK=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,WK=X({opSnippet:UK,packedOpSnippet:VK}),E2={kernelName:Ga,backendName:"webgl",kernelFunc:WK};var Ed=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.outputShape=[];let[a,u,c,i]=e;this.outputShape=[a,t,n,i];let l=[o&&t>1?u-1:u,o&&n>1?c-1:c],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${l[0]/p[0]},
          ${l[1]/p[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${c}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var $d=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,u,c,i]=e;this.outputShape=[a,t,n,i];let l=[o&&t>1?u-1:u,o&&n>1?c-1:c],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${l[0]/p[0]},
          ${l[1]/p[1]},
          ${l[1]/p[1]});
      const vec3 inputShapeRC = vec3(${u}.0, ${c}.0,
                                     ${c}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${i-1};
        bool hasNextRow = coords.z < ${n-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function GK(r){let{inputs:e,backend:t,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:a,size:u}=n,[c,i]=u,l=$().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new $d(o.shape,c,i,s,a):new Ed(o.shape,c,i,s,a);return t.runWebGLProgram(l,[o],"float32")}var $2={kernelName:us,backendName:"webgl",kernelFunc:GK};var Ad=class{constructor(e,t,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,o,s]=t,[,a,u]=e,c=[n&&a>1?o-1:o,n&&u>1?s-1:s],i=[n&&a>1?a-1:a,n&&u>1?u-1:u],l=c[0]/i[0],p=c[1]/i[1],m=1/l,f=1/p,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${l});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${u}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${o-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function zK(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=new Ad(s.shape,o.shape,a);return t.runWebGLProgram(u,[s],s.dtype)}var A2={kernelName:du,backendName:"webgl",kernelFunc:zK};var Rd=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.outputShape=[];let[a,u,c,i]=e;this.outputShape=[a,t,n,i];let l=[o&&t>1?u-1:u,o&&n>1?c-1:c],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m=o?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${l[0]/p[0]},
          ${l[1]/p[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${c}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var Dd=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,u,c,i]=e;this.outputShape=[a,t,n,i];let l=[o&&t>1?u-1:u,o&&n>1?c-1:c],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m=o?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${l[0]/p[0]},
          ${l[1]/p[1]},
          ${l[1]/p[1]});
      const vec3 inputShapeRC = vec3(${u}.0, ${c}.0,
                                     ${c}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${i-1};
        bool hasNextRow = coords.z < ${n-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function HK(r){let{inputs:e,backend:t,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:a,size:u}=n,[c,i]=u,l=$().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Dd(o.shape,c,i,s,a):new Rd(o.shape,c,i,s,a);return t.runWebGLProgram(l,[o],o.dtype)}var R2={kernelName:is,backendName:"webgl",kernelFunc:HK};var Fd=class{constructor(e,t,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,o,s]=t,[,a,u]=e,c=[n&&a>1?o-1:o,n&&u>1?s-1:s],i=[n&&a>1?a-1:a,n&&u>1?u-1:u],l=c[0]/i[0],p=c[1]/i[1],m=1/l,f=1/p,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${l});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${u}) {
              continue;
            }

            float sourceFracRow =
              float(${c[0]}) *
                (float(dyR) / float(${i[0]}));

            float sourceFracCol =
                float(${c[1]}) *
                  (float(dyC) / float(${i[1]}));

            int sourceNearestRow = int(min(
                float(int(${o}) - 1),
                ${n} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${n} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function qK(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=new Fd(s.shape,o.shape,a);return t.runWebGLProgram(u,[s],s.dtype)}var D2={kernelName:fu,backendName:"webgl",kernelFunc:qK};var Od=class{constructor(e,t){this.variableNames=["x"];let n=e.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);if(this.outputShape=e,n===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${e[0]} - coord - 1));
        }
      `;return}let o=u=>t.indexOf(u)!==-1&&e[u]!==1?`${e[u]} - coords[${u}] - 1`:`coords[${u}]`,s=e.map((u,c)=>o(c)).join(","),a=se(n);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var Pd=class{constructor(e,t){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let n=e.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);this.outputShape=e;let o=Xe("rc",n),s=`${o[n-1]} + 1 < ${this.outputShape[n-1]}`,a=`${o[n-2]} + 1 < ${this.outputShape[n-2]}`,u=se(n);n===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${e[0]} - rc - 1),
            ${e[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${e[0]} - (rc  + 1) - 1),
                ${e[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${u} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${c(o.slice())};
          if(${s}){
            result.g = ${i(o.slice())};
          }
          if(${a}) {
            result.b = ${l(o.slice())};
            if(${s}) {
              result.a = ${p(o.slice())};
            }
          }
          setOutput(result);
        }
    `;function c(d){return m(d)}function i(d){return d[n-1]="("+d[n-1]+" + 1)",m(d)}function l(d){return d[n-2]="("+d[n-2]+" + 1)",m(d)}function p(d){return d[n-1]="("+d[n-1]+" + 1)",d[n-2]="("+d[n-2]+" + 1)",m(d)}function m(d){let g=e.map((v,S)=>f(S,d)),h=g.join(","),x=g.slice(-2).join(",");return`getChannel(getX(${h}), vec2(${x}))`}function f(d,g){return t.indexOf(d)!==-1&&e[d]!==1?`${e[d]} - ${g[d]} - 1`:`${g[d]}`}}};function KK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dims:s}=n,a=o.shape.length,u=b.parseAxisParam(s,o.shape);if(a===0)return Ye({inputs:{x:o},backend:t});let c=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Pd(o.shape,u):new Od(o.shape,u);return t.runWebGLProgram(c,[o],o.dtype)}var F2={kernelName:cs,backendName:"webgl",kernelFunc:KK};var Md=class{constructor(e,t){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let n=e[1],o=e[2];this.outputShape=e;let s="";typeof t=="number"?s=`float outputValue = ${t.toFixed(2)};`:s=`
        vec3 fill = vec3(${t.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${o} && coordY >= 0 && coordY < ${n}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var O2={kernelName:Is,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{image:n}=r,{radians:o,fillValue:s,center:a}=e,u=t,c=new Md(n.shape,s),[i,l]=T.getImageCenter(a,n.shape[1],n.shape[2]),p=[[i,l,Math.sin(o),Math.cos(o)]];return u.runWebGLProgram(c,[n],n.dtype,p)}};var jK=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,XK=X({opSnippet:jK}),P2={kernelName:za,backendName:"webgl",kernelFunc:XK};var YK="return inversesqrt(x);",QK=X({opSnippet:YK,cpuKernelImpl:d1}),M2={kernelName:Wn,backendName:"webgl",kernelFunc:QK};var qs=class{constructor(e,t,n,o,s,a,u=!0,c=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let i=se(s.length),l=se(a.length),p="";n===1?p="i":n===2&&(p="i, j");let m=`getIndices(${p})`,f="";o===1?f="i":o===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";c&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=t>1?"strides[j]":"strides";this.userCode=`
        ${i} strides = ${i}(${s});

        void main() {
          ${l} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${e}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${t}; j++) {
              int index = round(${m});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${d};
              found = true;
            }
          }
          setOutput(mix(${h}, sum, float(found)));
        }
      `}};var Bd=class{constructor(e,t,n,o,s,a,u=!0,c=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=a;let i=se(s.length),l=se(a.length),p="";n===1?p="i":n===2&&(p="i, j");let m=`getIndices(${p})`,f="";o===1?f="i":o===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";c&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=t>1?"strides[j]":"strides",v=t>1?"strides[j + 1]":"strides";this.userCode=`
        ${i} strides = ${i}(${s});

        void main() {
          ${l} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${e}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${t}; j+=2) {
              ivec4 index = round(${m});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${t}) {
                flattenedIndex += index.yw * ${v};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${d};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${h}, sum, found));
        }
      `}};function JK(r){let{inputs:e,backend:t,attrs:n}=r,{indices:o,updates:s}=e,{shape:a}=n,{sliceRank:u,numUpdates:c,sliceSize:i,strides:l,outputSize:p}=T.calculateShapes(s,o,a),m=[p/i,i];if(p===0)return t.makeTensorInfo(a,o.dtype);let f=L({inputs:{x:o},backend:t,attrs:{shape:[c,u]}}),d=L({inputs:{x:s},backend:t,attrs:{shape:[c,i]}}),g=t.makeTensorInfo([],"float32",new Float32Array([0])),h;$().getBool("WEBGL_PACK")?h=new Bd(c,u,f.shape.length,d.shape.length,l,m):h=new qs(c,u,f.shape.length,d.shape.length,l,m);let x=t.runWebGLProgram(h,[d,f,g],d.dtype),v=L({inputs:{x},backend:t,attrs:{shape:a}});return t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(x),t.disposeIntermediateTensorInfo(g),v}var B2={kernelName:ls,backendName:"webgl",kernelFunc:JK};var Ld=class{constructor(e,t,n,o){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[e,n];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(t+1))}; ++i) { if (left >= right) break;`,u=$().getNumber("WEBGL_VERSION")===2?s:a,c=o==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${u}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${c} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function ZK(r){let{inputs:e,backend:t,attrs:n}=r,{sortedSequence:o,values:s}=e,{side:a}=n,u=new Ld(o.shape[0],o.shape[1],s.shape[1],a),c=[[o.shape[1]]];return t.runWebGLProgram(u,[o,s],"int32",c)}var L2={kernelName:ms,backendName:"webgl",kernelFunc:ZK};var Ud=class{constructor(e,t,n){this.variableNames=["c","a","b"],this.outputShape=t;let o,s;if(n>4)throw Error(`Where for rank ${n} is not yet supported`);if(n===1)s="resRC",o="resRC";else{let u=["resRC.x","resRC.y","resRC.z","resRC.w"],c=[],i=[];for(let l=0;l<t.length;l++)i.push(`${u[l]}`),l<e&&c.push(`${u[l]}`);o=c.join(),s=i.join()}let a=se(n);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${o});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function e6(r){let{inputs:e,backend:t}=r,{condition:n,t:o,e:s}=e,a=new Ud(n.shape.length,o.shape,o.shape.length);return t.runWebGLProgram(a,[n,o,s],vt(o.dtype,s.dtype))}var U2={kernelName:Ha,backendName:"webgl",kernelFunc:e6};var t6=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${T.SELU_SCALEALPHA};
  float scale = ${T.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,r6=X({opSnippet:t6}),V2={kernelName:qa,backendName:"webgl",kernelFunc:r6};var n6=Er+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,o6=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,s6=X({opSnippet:n6,packedOpSnippet:o6,cpuKernelImpl:g1}),W2={kernelName:Gn,backendName:"webgl",kernelFunc:s6};var a6=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,i6=X({opSnippet:a6}),G2={kernelName:Xa,backendName:"webgl",kernelFunc:i6};var u6=Er+`
  return sin(x);
`,c6=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${lr}
  return result;
`,l6=X({opSnippet:u6,packedOpSnippet:c6}),z2={kernelName:Ka,backendName:"webgl",kernelFunc:l6};var p6=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,m6=X({opSnippet:p6}),H2={kernelName:ja,backendName:"webgl",kernelFunc:m6};var f6=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,d6=X({opSnippet:f6}),q2={kernelName:Ya,backendName:"webgl",kernelFunc:d6};var h6=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,paddings:a}=n;b.assert(o.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((x,v)=>x*v),c=[[0,0]];c.push(...a);for(let x=1+s.length;x<o.shape.length;++x)c.push([0,0]);let i=[],l=Pv({inputs:{x:o},backend:t,attrs:{paddings:c,constantValue:0}}),p=T.getReshaped(l.shape,s,u,!1),m=T.getPermuted(p.length,s.length,!1),f=T.getReshapedPermuted(l.shape,s,u,!1),d=L({inputs:{x:l},backend:t,attrs:{shape:p}}),g=Le({inputs:{x:d},backend:t,attrs:{perm:m}}),h=L({inputs:{x:g},backend:t,attrs:{shape:f}});return i.push(l),i.push(d),i.push(g),i.forEach(x=>t.disposeIntermediateTensorInfo(x)),h},K2={kernelName:Qa,backendName:"webgl",kernelFunc:h6};function g6(r){let{inputs:e,backend:t}=r,{indices:n,values:o,denseShape:s,defaultValue:a}=e;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(n.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${n.shape}`);if(o.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${o.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let u=t.readSync(n.dataId),c=t.readSync(o.dataId),i=t.readSync(s.dataId),l=t.readSync(a.dataId)[0],[p,m,f,d,g]=y1(u,n.shape,n.dtype,c,o.dtype,i,l);return[t.makeTensorInfo(m,n.dtype,p),t.makeTensorInfo([m[0]],o.dtype,f),t.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),t.makeTensorInfo([g.length],n.dtype,new Int32Array(g))]}var j2={kernelName:Za,backendName:"webgl",kernelFunc:g6};function x6(r){let{inputs:e,backend:t}=r,{inputIndices:n,inputShape:o,newShape:s}=e;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(t.readSync(o.dataId)),u=t.readSync(n.dataId),c=Array.from(t.readSync(s.dataId)),[i,l,p]=b1(u,n.shape,n.dtype,a,c);return[t.makeTensorInfo(l,n.dtype,i),t.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var X2={kernelName:gs,backendName:"webgl",kernelFunc:x6};function y6(r){let{inputs:e,backend:t}=r,{data:n,indices:o,segmentIds:s}=e;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=t.readSync(n.dataId),u=t.readSync(o.dataId),c=t.readSync(s.dataId),[i,l]=vf(a,n.shape,n.dtype,u,c,!0);return t.makeTensorInfo(l,n.dtype,i)}var Y2={kernelName:ei,backendName:"webgl",kernelFunc:y6};function b6(r){let{inputs:e,backend:t}=r,{data:n,indices:o,segmentIds:s}=e;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=t.readSync(n.dataId),u=t.readSync(o.dataId),c=t.readSync(s.dataId),[i,l]=vf(a,n.shape,n.dtype,u,c);return t.makeTensorInfo(l,n.dtype,i)}var Q2={kernelName:ti,backendName:"webgl",kernelFunc:b6};function w6(r){let{inputs:e,backend:t,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:a}=e,{outputShape:u}=n,{sliceRank:c,numUpdates:i,sliceSize:l,strides:p,outputSize:m}=T.calculateShapes(s,o,u),f=!1;if(s.dtype==="string"){let x=t.bufferSync(o),v=t.bufferSync(s),S=b.decodeString(t.readSync(a.dataId)[0]),N=h1(x,v,u,m,l,i,c,p,S,f);return t.makeTensorInfo(u,N.dtype,N.values)}let d=new qs(i,c,o.shape.length,s.shape.length,p,[m,1],f),g=t.runWebGLProgram(d,[s,o,a],s.dtype),h=L({inputs:{x:g},backend:t,attrs:{shape:u}});return t.disposeIntermediateTensorInfo(g),h}var J2={kernelName:xs,backendName:"webgl",kernelFunc:w6};function v6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{numOrSizeSplits:s,axis:a}=n,u=b.parseAxisParam(a,o.shape)[0],c=T.prepareSplitSize(o,s,u),i=o.shape.length,l=new Array(i).fill(0),p=o.shape.slice();return c.map(m=>{let f=[...p];f[u]=m;let d=Xr({inputs:{x:o},backend:t,attrs:{begin:l,size:f}});return l[u]+=m,d})}var Z2={kernelName:Ja,backendName:"webgl",kernelFunc:v6};var e$="return sqrt(x);",I6=X({opSnippet:e$,packedOpSnippet:e$,cpuKernelImpl:w1}),t$={kernelName:zn,backendName:"webgl",kernelFunc:I6};var S6="return x * x;",C6=X({opSnippet:S6}),r$={kernelName:Pc,backendName:"webgl",kernelFunc:C6};var n$="return (a - b) * (a - b);",T6=_e({opSnippet:n$,packedOpSnippet:n$}),o$={kernelName:Hn,backendName:"webgl",kernelFunc:T6};function N6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;if(o.dtype!=="string")throw new Error("Input must be of datatype string");let s=t.readSync(o.dataId),a=T.fromUint8ToStringArray(s),u=v1(a,"string",n);return t.makeTensorInfo(o.shape,"string",u)}var s$={kernelName:ri,backendName:"webgl",kernelFunc:N6};function _6({inputs:r,attrs:e,backend:t}){let{x:n}=r,o=it+`
    return x > 0.0 ? 1.0 : float(${e.alpha});
  `,s=new bt(n.shape,o);return t.runWebGLProgram(s,[n],n.dtype)}var a$={kernelName:vs,backendName:"webgl",kernelFunc:_6};var Vd=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=n;let o=n.length,s=se(n.length),a=se(n.length),u="";if(o===1)u="coords * strides + begin";else{let c=0;u=n.map((i,l)=>(c++,n.length===1?`coords * strides[${l}] + begin[${l}]`:`coords[${c-1}] * strides[${l}] + begin[${l}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${e});
      ${s} strides = ${s}(${t});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${u}));
      }
    `}};function k6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{begin:s,end:a,strides:u,beginMask:c,endMask:i,ellipsisMask:l,newAxisMask:p,shrinkAxisMask:m}=n,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:v,end:S,strides:N}=rt.sliceInfo(o.shape,s,a,u,c,i,l,p,m),k;if(g)k=L({inputs:{x:o},backend:t,attrs:{shape:d}});else if(h||x){b.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let R=rt.computeOutShape(v,S,N),D=Xr({inputs:{x:o},backend:t,attrs:{begin:v,size:R}});k=L({inputs:{x:D},backend:t,attrs:{shape:d}}),t.disposeIntermediateTensorInfo(D)}else if(t.shouldExecuteOnCPU([o])){let D=t.readSync(o.dataId),M=he(o.shape,o.dtype,D),B=I1(f,M,N,v);k=t.makeTensorInfo(d,o.dtype,B.values)}else{let D=new Vd(v,N,f);k=t.runWebGLProgram(D,[o],o.dtype)}let A=L({inputs:{x:k},backend:t,attrs:{shape:d}});return t.disposeIntermediateTensorInfo(k),A}var i$={kernelName:ys,backendName:"webgl",kernelFunc:k6};function E6(r){let{inputs:e,backend:t,attrs:n}=r,{separator:o,nGramWidths:s,leftPad:a,rightPad:u,padWidth:c,preserveShortSequences:i}=n,{data:l,dataSplits:p}=e,m=t.readSync(l.dataId),f=t.readSync(p.dataId),[d,g]=S1(m,f,o,s,a,u,c,i);return[t.makeTensorInfo([d.length],"string",d),t.makeTensorInfo(p.shape,"int32",g)]}var u$={kernelName:ni,backendName:"webgl",kernelFunc:E6};function $6(r){let{inputs:e,backend:t,attrs:n}=r,{skipEmpty:o}=n,{input:s,delimiter:a}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let u=t.readSync(s.dataId),c=t.readSync(a.dataId)[0],[i,l,p]=C1(u,c,o),m=l.length;return[t.makeTensorInfo([m,2],"int32",i),t.makeTensorInfo([m],"string",l),t.makeTensorInfo([2],"int32",new Int32Array(p))]}var c$={kernelName:oi,backendName:"webgl",kernelFunc:$6};function A6(r){let{inputs:e,backend:t,attrs:n}=r,{numBuckets:o}=n,{input:s}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(o<=0)throw new Error("Number of buckets must be at least 1");let a=t.readSync(s.dataId),u=T1(a,o);return t.makeTensorInfo(s.shape,"int32",u)}var l$={kernelName:si,backendName:"webgl",kernelFunc:A6};var R6="return tan(x);",D6=X({opSnippet:R6}),p$={kernelName:ai,backendName:"webgl",kernelFunc:D6};var F6=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,O6=X({opSnippet:F6}),m$={kernelName:ii,backendName:"webgl",kernelFunc:O6};function P6(r){let{inputs:e,backend:t,attrs:n}=r,{tensor:o,indices:s,updates:a}=e,{}=n,{sliceRank:u,numUpdates:c,sliceSize:i,strides:l,outputSize:p}=T.calculateShapes(a,s,o.shape),m=[p/i,i];if(p===0)return t.makeTensorInfo(o.shape,s.dtype);let f=L({inputs:{x:s},backend:t,attrs:{shape:[c,u]}}),d=L({inputs:{x:a},backend:t,attrs:{shape:[c,i]}}),g=L({inputs:{x:o},backend:t,attrs:{shape:m}}),h=new qs(c,u,f.shape.length,d.shape.length,l,m,!1,!0),x=t.runWebGLProgram(h,[d,f,g],g.dtype),v=L({inputs:{x},backend:t,attrs:{shape:o.shape}});return t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(x),v}var f$={kernelName:ps,backendName:"webgl",kernelFunc:P6};var Wd=class{constructor(e,t){this.variableNames=["A"];let n=new Array(e.length);for(let a=0;a<n.length;a++)n[a]=e[a]*t[a];this.outputShape=n,this.rank=n.length;let o=se(this.rank),s=M6(e);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function M6(r){let e=r.length;if(e>5)throw Error(`Tile for rank ${e} is not yet supported`);if(e===1)return`imod(resRC, ${r[0]})`;let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],n=[];for(let o=0;o<r.length;o++)n.push(`imod(${t[o]}, ${r[o]})`);return n.join()}function Bv(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{reps:s}=n;if(o.dtype==="string"||o.shape.length>5){let c=t.readSync(o.dataId),i=o.dtype==="string"?c.map(m=>b.decodeString(m)):c,l=he(o.shape,o.dtype,i),p=_1(l,s);return t.makeTensorInfo(p.shape,p.dtype,p.values)}let a=new Wd(o.shape,s);return t.runWebGLProgram(a,[o],o.dtype)}var d$={kernelName:tn,backendName:"webgl",kernelFunc:Bv};var Gd=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=e,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},zd=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=e,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function zi(r,e){e!==null&&r.disposeIntermediateTensorInfo(e)}function h$(r){let e=1;for(;e<r;)e*=2;return e}function B6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{k:s,sorted:a}=n,u=$().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),c=$().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),i=o.shape,l=i[i.length-1];if(t.shouldExecuteOnCPU([o])||l<u||s>c){let B=t.readSync(o.dataId),[V,G]=k1(B,i,o.dtype,s,a);return[t.makeTensorInfo(V.shape,V.dtype,V.values),t.makeTensorInfo(G.shape,G.dtype,G.values)]}if(s===0)return i[i.length-1]=0,[t.makeTensorInfo(i,o.dtype,[]),t.makeTensorInfo(i,"int32",[])];if(l===1)return[o,ho({attrs:{shape:i,dtype:"int32",value:0},backend:t})];let p=t.texData.get(o.dataId),m=p!==null&&p.isPacked,f=m?t.unpackTensor(o):o,g=b.sizeFromShape(i)/l,h=L({inputs:{x:f},attrs:{shape:[g,l]},backend:t});m&&zi(t,f);let x=h$(s),v=h$(l),S=null,N=()=>S===null?[h,h]:[h,S],k=(B,V,G)=>{let Z=N(),ae=new Gd(G),Ae=[[l],[S===null?1:0],[Number.NEGATIVE_INFINITY],[B],[V]],ce=S;S=t.runWebGLProgram(ae,Z,"int32",Ae),zi(t,ce)};for(let B=1;B<x;B*=2){let V=B*2;for(let G=B;G>=1;G/=2)k(V,G,[g,v])}for(let B=v;B>x;B/=2){let V=N(),G=new zd([g,B/2]),ae=[[l],[S===null?1:0],[x]],ue=S;S=t.runWebGLProgram(G,V,"int32",ae),zi(t,ue);let Ae=x/2,ce=Ae*2;for(let De=Ae;De>=1;De/=2)k(ce,De,S.shape)}let A=S;S=Xr({inputs:{x:S},backend:t,attrs:{begin:0,size:[g,s]}}),zi(t,A);let R=Av({inputs:{x:h,indices:S},backend:t,attrs:{axis:1,batchDims:1}});zi(t,h);let D=i.slice(0,-1);D.push(s),A=S,S=L({inputs:{x:S},attrs:{shape:D},backend:t}),zi(t,A);let M=R;return R=L({inputs:{x:R},attrs:{shape:D},backend:t}),zi(t,M),[R,S]}var g$={kernelName:bs,backendName:"webgl",kernelFunc:B6};var Hd=class{constructor(e,t,n,o,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let u=n==="nearest"?1:2,c;switch(o){case"constant":c=1;break;case"reflect":c=2;break;case"wrap":c=3;break;case"nearest":c=4;break;default:c=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${c} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${c} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${c} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${e} && 0 <= coordX && coordX < ${t}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${t}));
                float mapY = mapCoord(inY, float(${e}));

                if (${u} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function L6(r){let{inputs:e,backend:t,attrs:n}=r,{image:o,transforms:s}=e,{interpolation:a,fillMode:u,fillValue:c,outputShape:i}=n,[l,p,m,f]=o.shape,[d,g]=i??[p,m],h=[l,d,g,f],x=new Hd(p,m,a,u,c,h);return t.runWebGLProgram(x,[o,s],"float32")}var x$={kernelName:ws,backendName:"webgl",kernelFunc:L6};function U6(r){let{inputs:e,attrs:t,backend:n}=r,{axis:o}=t,{x:s}=e;yn(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=n.readSync(s.dataId),{outputValues:u,outputShape:c,indices:i}=E1(a,o,s.shape,s.dtype);return[n.makeTensorInfo(c,s.dtype,u),n.makeTensorInfo([i.length],"int32",i)]}var y$={kernelName:ui,backendName:"webgl",kernelFunc:U6};function V6(r){let{inputs:e,backend:t,attrs:n}=r,{value:o}=e,{axis:s}=n;s<0&&(s+=o.shape.length);let a=o,u=a.shape.length,c=o.shape[s],i=new Array(u-1),l=0;for(let g=0;g<u;g++)g!==s&&(i[l++]=a.shape[g]);let p=[],m=new Array(u).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(c);for(let g=0;g<d.length;g++){m[s]=g;let h=Xr({inputs:{x:a},backend:t,attrs:{begin:m,size:f}}),x=L({inputs:{x:h},backend:t,attrs:{shape:i}});d[g]=x,p.push(h)}return p.forEach(g=>t.disposeIntermediateTensorInfo(g)),d}var b$={kernelName:ci,backendName:"webgl",kernelFunc:V6};var qd=class{constructor(e,t){this.variableNames=["x","segmentIds"];let n=e.windowSize,o=e.batchSize,s=e.inSize,a=e.numSegments,u=a*Math.ceil(s/n);this.outputShape=[o,u];let c="0.0",i="sumValue",l=Math.floor(n/4)*4,p=n%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%n>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%n>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${c};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${n}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${l}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${l};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${i});
      }
    `}};function W6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,segmentIds:s}=e,{numSegments:a}=n,u=o.shape.length,c=[],i=0,l=T.getAxesPermutation([i],u),p=o;l!=null&&(p=Le({inputs:{x:o},backend:t,attrs:{perm:l}}),c.push(p),i=T.getInnerMostAxes(1,u)[0]);let m=T.segment_util.computeOutShape(p.shape,i,a),f=b.sizeFromShape([p.shape[i]]),d=L({inputs:{x:p},backend:t,attrs:{shape:[-1,f]}});c.push(d);let g=Ts(o.dtype),h=(N,k,A,R,D)=>{let M=N.shape[0],B=N.shape[1],V=T.segment_util.segOpComputeOptimalWindowSize(B,D),G={windowSize:V,inSize:B,batchSize:M,numSegments:D},Z=new qd(G,k),ae=t.compileAndRun(Z,[N,A],R);if(c.push(ae),ae.shape[1]===D)return ae;let ue=Mv({backend:t,attrs:{start:0,stop:D,step:1,dtype:"float32"}}),Ae=Bv({inputs:{x:ue},backend:t,attrs:{reps:[B/V]}});return c.push(ue),c.push(Ae),h(ae,k,Ae,R,D)},x=h(d,"unsortedSegmentSum",s,g,a),v=L({inputs:{x},backend:t,attrs:{shape:m}}),S=v;if(l!=null){c.push(v);let N=T.getUndoAxesPermutation(l);S=Le({inputs:{x:S},backend:t,attrs:{perm:N}})}return c.forEach(N=>t.disposeIntermediateTensorInfo(N)),S}var w$={kernelName:Mc,backendName:"webgl",kernelFunc:W6};var G6=[rk,ok,sk,ak,uk,ck,lk,pk,dk,hk,gk,xk,yk,bk,wk,vk,Ik,Sk,Ck,Tk,Nk,kk,Ek,$k,Ak,Ok,Mk,Bk,q1,Uk,Wk,Gk,zk,Hk,qk,Kk,jk,Xk,Yk,Qk,eE,tE,rE,nE,oE,sE,aE,iE,uE,cE,lE,pE,mE,fE,dE,hE,xE,yE,bE,wE,IE,SE,CE,TE,NE,_E,kE,EE,$E,H1,AE,Vk,RE,DE,FE,K1,OE,PE,ME,BE,LE,UE,VE,WE,GE,zE,qE,KE,jE,XE,YE,QE,ZE,t2,r2,n2,o2,s2,l2,Y1,p2,m2,f2,d2,Rk,h2,y2,b2,w2,v2,j1,I2,S2,C2,T2,N2,Dk,a2,_2,k2,E2,J1,$2,A2,R2,D2,F2,O2,P2,M2,B2,L2,U2,V2,W2,G2,z2,H2,_k,c2,q2,K2,j2,X2,Y2,Q2,J2,Z2,t$,r$,o$,s$,a$,i$,u$,c$,l$,u2,ek,p$,m$,f$,d$,g$,x$,tk,y$,b$,w$,g2];for(let r of G6)xu(r);var Q;(function(r){r[r.float32=0]="float32",r[r.int32=1]="int32",r[r.bool=2]="bool",r[r.string=3]="string",r[r.complex64=4]="complex64"})(Q||(Q={}));var Ks;(function(r){r[r.linear=0]="linear",r[r.relu=1]="relu",r[r.relu6=2]="relu6",r[r.prelu=3]="prelu",r[r.leakyrelu=4]="leakyrelu",r[r.sigmoid=5]="sigmoid",r[r.elu=6]="elu"})(Ks||(Ks={}));var v$;function z6(r){v$=r.wasm.cwrap(Kn,null,["number","array","number","number","array","number","number","number","number","number","number","number","number"])}function H6(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s,bias:a,preluActivationWeights:u}=e;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("_FusedMatMul for non non-float32 tensors not yet supported.");let{transposeA:c,transposeB:i,activation:l,leakyreluAlpha:p}=n,m=t.dataIdMap.get(o.dataId).id,f=t.dataIdMap.get(s.dataId).id,d=0;if(a!=null){let D=t.dataIdMap.get(a.dataId);if(D.shape.length!==1)throw new Error(`_FusedMatMul only supports rank-1 bias but got rank ${D.shape.length}.`);d=D.id}let g=u==null?0:t.dataIdMap.get(u.dataId).id,h=Ks[l];if(h==null)throw new Error(`${l} activation not yet supported for FusedConv2D in the wasm backend.`);let x=c?o.shape[2]:o.shape[1],v=i?s.shape[1]:s.shape[2],S=gr.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)),N=t.makeOutput([...S,x,v],o.dtype),k=t.dataIdMap.get(N.dataId).id,A=new Uint8Array(new Int32Array(o.shape).buffer),R=new Uint8Array(new Int32Array(s.shape).buffer);return v$(m,A,o.shape.length,f,R,s.shape.length,c,i,h,d,g,p||0,k),N}var I$={kernelName:Kn,backendName:"wasm",setupFunc:z6,kernelFunc:H6};function K(r,e){let t;function n(s){t=s.wasm.cwrap(r,null,["number","number","number"])}function o(s){let{backend:a,inputs:{x:u}}=s,c=a.dataIdMap.get(u.dataId).id,i=a.makeOutput(u.shape,e||u.dtype),l=a.dataIdMap.get(i.dataId).id;return b.sizeFromShape(i.shape)===0||t(c,Q[u.dtype],l),i}return{kernelName:r,backendName:"wasm",setupFunc:n,kernelFunc:o}}var S$=K(Co);var C$=K(na);var T$=K(oa);function xe(r,e,t){let n;function o(a){n=a.wasm.cwrap(r,null,["number","array","number","number","array","number","number","number"])}function s(a){let{backend:u,inputs:c}=a,{a:i,b:l}=c,p=u.dataIdMap.get(i.dataId).id,m=u.dataIdMap.get(l.dataId).id,f=t??i.dtype,d=T.assertAndGetBroadcastShape(i.shape,l.shape),g=u.makeOutput(d,f);if(b.sizeFromShape(d)===0)return g;let h=new Uint8Array(new Int32Array(i.shape).buffer),x=new Uint8Array(new Int32Array(l.shape).buffer),v=u.dataIdMap.get(g.dataId).id;return n(p,h,i.shape.length,m,x,l.shape.length,Q[i.dtype],v),g}return{kernelName:r,backendName:"wasm",setupFunc:o,kernelFunc:s}}var q6=!0,N$=xe(Fr,q6);var _$;function K6(r){_$=r.wasm.cwrap(To,null,["array","number","number","number"])}function j6(r){let{inputs:e,backend:t}=r,n=t.makeOutput(e[0].shape,e[0].dtype);if(b.sizeFromShape(n.shape)===0)return n;let o=e.map(u=>t.dataIdMap.get(u.dataId).id),s=new Uint8Array(new Int32Array(o).buffer),a=t.dataIdMap.get(n.dataId).id;return _$(s,o.length,Q[n.dtype],a),n}var k$={kernelName:To,backendName:"wasm",setupFunc:K6,kernelFunc:j6};function Hi(r){let{inputs:{x:e},backend:t}=r;if(e.dtype==="string")return gt(t.readSync(e.dataId),e.shape,e.dtype);let n=t.makeOutput(e.shape,e.dtype),o=t.typedArrayFromHeap(e);return t.typedArrayFromHeap(n).set(o),n}var E$={kernelName:en,backendName:"wasm",kernelFunc:Hi};var $$;function X6(r){$$=r.wasm.cwrap(rn,null,["number","array","number","number","number","array","number"])}function wr(r){let{inputs:e,backend:t,attrs:n}=r,[o,s]=Q6(e.x.shape,n.perm),a=!0;for(let d=0;d<s.length;d++)s[d]!==d&&(a=!1);let u=Y6(e.x.shape,n.perm),c={dataId:e.x.dataId,shape:o,dtype:e.x.dtype};if(a){let d=Hi({inputs:e,backend:t});return d.shape=u,d}let i=t.makeOutput(u,c.dtype),l=t.dataIdMap.get(c.dataId).id,p=t.dataIdMap.get(i.dataId).id,m=new Uint8Array(new Int32Array(s).buffer),f=new Uint8Array(new Int32Array(c.shape).buffer);return $$(l,f,c.shape.length,Q[c.dtype],p,m,s.length),i}function Y6(r,e){let t=new Array(r.length);for(let n=0;n<t.length;n++)t[n]=r[e[n]];return t}function Q6(r,e){let t=[],n=[];for(let o=0;o<r.length;++o)r[o]!==1&&t.push(r[o]),r[e[o]]!==1&&n.push(e[o]);for(let o=0;o<n.length;++o){let s=-1;for(let a=0;a<n.length;++a)n[a]>=o&&(s===-1||n[s]>n[a])&&(s=a);n[s]=o}return[t,n]}var A$={kernelName:rn,backendName:"wasm",kernelFunc:wr,setupFunc:X6};function Gt(r,e,t){let n=r.shape,o=r.shape.length,s=b.parseAxisParam(e,n),a=s,u=T.getAxesPermutation(a,o),c=null,i=!1;if(u!=null){let l=new Array(o);for(let f=0;f<l.length;f++)l[f]=n[u[f]];a=T.getInnerMostAxes(a.length,o),c=wr({inputs:{x:r},attrs:{perm:u},backend:t});let p=t.dataIdMap.get(r.dataId).id;t.dataIdMap.get(c.dataId).id!==p&&(i=!0)}return{transposed:c,originalAxes:s,axes:a,inputWasTransposed:i}}var R$;function J6(r){R$=r.wasm.cwrap(No,null,["number, number, number"])}function Z6(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,c=e.dataIdMap.get(a.dataId).id,i=a,{transposed:l,axes:p,originalAxes:m,inputWasTransposed:f}=Gt(a,o,e);if(f){let S=e.dataIdMap.get(l.dataId).id;i=l,c=S}let d=i.shape.length;T.assertAxesAreInnerMostDims("all",p,d);let[g,h]=T.computeOutAndReduceShapes(i.shape,p),x=b.sizeFromShape(h),v=e.makeOutput(g,a.dtype);if(b.sizeFromShape(i.shape)!==0){let S=e.dataIdMap.get(v.dataId).id;R$(c,x,S)}if(f&&e.disposeData(l.dataId),s){let S=T.expandShapeToKeepDim(v.shape,m);v.shape=S}return v}var D$={kernelName:No,backendName:"wasm",setupFunc:J6,kernelFunc:Z6};var F$;function ej(r){F$=r.wasm.cwrap(_o,null,["number, number, number"])}function tj(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,c=e.dataIdMap.get(a.dataId).id,i=a,{transposed:l,axes:p,originalAxes:m,inputWasTransposed:f}=Gt(a,o,e);if(f){let S=e.dataIdMap.get(l.dataId).id;i=l,c=S}let d=i.shape.length;T.assertAxesAreInnerMostDims("any",p,d);let[g,h]=T.computeOutAndReduceShapes(i.shape,p),x=b.sizeFromShape(h),v=e.makeOutput(g,a.dtype);if(b.sizeFromShape(i.shape)!==0){let S=e.dataIdMap.get(v.dataId).id;F$(c,x,S)}if(f&&e.disposeData(l.dataId),s){let S=T.expandShapeToKeepDim(v.shape,m);v.shape=S}return v}var O$={kernelName:_o,backendName:"wasm",setupFunc:ej,kernelFunc:tj};function Kd(r){let e;function t(o){e=o.wasm.cwrap(r,null,["number","number","number","number","number"])}function n(o){let{backend:s,inputs:a,attrs:u}=o,{axis:c}=u,{x:i}=a,l=s.dataIdMap.get(i.dataId).id,p=l,m=i,{transposed:f,axes:d,inputWasTransposed:g}=Gt(i,c,s);if(g){let k=s.dataIdMap.get(f.dataId).id;k!==l&&(m=f,p=k)}let h=m.shape.slice(0,-1),x=s.makeOutput(h,"int32"),v=s.dataIdMap.get(x.dataId).id,S=b.sizeFromShape(x.shape),N=m.shape[d[0]];return e(p,Q[m.dtype],S,N,v),g&&s.disposeData(f.dataId),x}return{kernelName:r,backendName:"wasm",setupFunc:t,kernelFunc:n}}var P$=Kd(sa);var M$=Kd(aa);var B$=K(ia);var L$=K(ua);var U$=K(ca);var V$=xe(pa,!1);var W$=K(la);var G$;function rj(r){G$=r.wasm.cwrap(ko,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function nj(r){let{inputs:e,attrs:t,backend:n}=r,o=e.x,s=n.dataIdMap.get(o.dataId).id,{filterSize:a,strides:u,pad:c,dimRoundingMode:i}=t,l=T.computePool2DInfo(o.shape,a,u,1,c,i),p=l.filterHeight,m=l.filterWidth,f=l.padInfo.top,d=l.padInfo.right,g=l.padInfo.bottom,h=l.padInfo.left,x=l.strideHeight,v=l.strideWidth,S=l.inChannels;if(l.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${l.dataFormat}'. Please use 'channelsLast'.`);if(l.dilationWidth!==1||l.dilationHeight!==1)throw new Error(`was backend only supports average pooling with dilation = [1, 1], got [${l.dilationHeight}, ${l.dilationWidth}].`);let N=n.makeOutput(l.outShape,"float32"),k=n.dataIdMap.get(N.dataId).id;return G$(s,o.shape[0],o.shape[1],o.shape[2],p,m,f,d,g,h,x,v,S,k),N}var z$={kernelName:ko,backendName:"wasm",setupFunc:rj,kernelFunc:nj};var H$;function oj(r){H$=r.wasm.cwrap("AvgPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function sj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dimRoundingMode:c,dataFormat:i}=n,l=T.computePool3DInfo(o.shape,s,a,1,u,c,i),p=t.makeOutput(l.outShape,o.dtype);return H$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,l.batchSize,l.inChannels,l.inDepth,l.inHeight,l.inWidth,l.outDepth,l.outHeight,l.outWidth,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.effectiveFilterDepth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),p}var q$={kernelName:ma,backendName:"wasm",setupFunc:oj,kernelFunc:sj};var K$;function aj(r){K$=r.wasm.cwrap("AvgPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function ij(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:c,dimRoundingMode:i}=n,l=T.computePool3DInfo(s.shape,a,u,1,c,i),p=t.makeOutput(s.shape,s.dtype);return K$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,l.batchSize,l.inChannels,l.inDepth,l.inHeight,l.inWidth,l.outDepth,l.outHeight,l.outWidth,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.effectiveFilterDepth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left,l.filterDepth,l.filterHeight,l.filterWidth),p}var j$={kernelName:Ic,backendName:"wasm",setupFunc:aj,kernelFunc:ij};var X$;function uj(r){X$=r.wasm.cwrap("AvgPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function cj(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:c}=n,i=T.computePool2DInfo(s.shape,a,u,1,c),l=t.makeOutput(s.shape,s.dtype);return X$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(l.dataId).id,i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.effectiveFilterHeight,i.effectiveFilterWidth,i.padInfo.top,i.padInfo.left,i.filterHeight,i.filterWidth),l}var Y$={kernelName:vc,backendName:"wasm",setupFunc:uj,kernelFunc:cj};function ot(r){let{inputs:e,attrs:t}=r,{x:n}=e,{shape:o}=t,s=b.sizeFromShape(n.shape),a=b.inferFromImplicitShape(o,s);return b.assert(s===b.sizeFromShape(a),()=>`new shape: ${a}, old shape: ${n.shape}. New shape and old shape must have the same number of elements.`),r.backend.incRef(n.dataId),{dataId:n.dataId,shape:a,dtype:n.dtype}}var Q$={kernelName:Wa,backendName:"wasm",kernelFunc:ot};var J$;function lj(r){J$=r.wasm.cwrap(Eo,null,["number","array","number","number","array","number","number","number","number"])}function pj(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s}=e,{transposeA:a,transposeB:u}=n;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("BatchMatMul for non non-float32 tensors not yet supported.");let c=o.shape.length,i=s.shape.length,l=a?o.shape[c-2]:o.shape[c-1],p=u?s.shape[i-1]:s.shape[i-2],m=a?o.shape[c-1]:o.shape[c-2],f=u?s.shape[i-2]:s.shape[i-1],d=o.shape.slice(0,-2),g=s.shape.slice(0,-2),h=b.sizeFromShape(d),x=b.sizeFromShape(g),S=gr.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);b.assert(l===p,()=>`Error in matMul: inner shapes (${l}) and (${p}) of Tensors with shapes ${o.shape} and ${s.shape} and transposeA=${a} and transposeB=${u} must match.`);let N=a?[h,l,m]:[h,m,l],k=u?[x,f,p]:[x,p,f],A=ot({inputs:{x:o},backend:t,attrs:{shape:N}}),R=ot({inputs:{x:s},backend:t,attrs:{shape:k}}),D=t.dataIdMap.get(A.dataId).id,M=t.dataIdMap.get(R.dataId).id,B=a?A.shape[2]:A.shape[1],V=u?R.shape[1]:R.shape[2],G=Math.max(h,x),Z=t.makeOutput([G,B,V],A.dtype),ae=t.dataIdMap.get(Z.dataId).id,ue=new Uint8Array(new Int32Array(A.shape).buffer),Ae=new Uint8Array(new Int32Array(R.shape).buffer);return J$(D,ue,A.shape.length,M,Ae,R.shape.length,a,u,ae),t.disposeData(A.dataId),t.disposeData(R.dataId),Z.shape=S,Z}var Z$={kernelName:Eo,backendName:"wasm",setupFunc:lj,kernelFunc:pj};function $r(r){let{inputs:{x:e},attrs:{begin:t,size:n},backend:o}=r,[s,a]=rt.parseSliceParams(e,t,n),u=rt.isSliceContinous(e.shape,s,a),c=o.readSync(e.dataId),i=o.makeOutput(a,e.dtype),l=b.computeStrides(e.shape),p=o.dataIdMap.get(i.dataId);if(u){let d=rt.computeFlatOffset(s,l);return e.dtype==="string"?p.stringBytes=c.slice(d,d+b.sizeFromShape(a)):o.typedArrayFromHeap(i).set(c.subarray(d,d+b.sizeFromShape(a))),i}if(e.dtype==="string"){let d=Yu(c,s,a,e.shape,e.dtype);return p.stringBytes=d,i}let m=o.typedArrayFromHeap(i),f=e.shape.length;if(f===2)mj(c,l[0],m,s,a);else if(f===3)fj(c,l[0],l[1],m,s,a);else if(f===4)dj(c,l[0],l[1],l[2],m,s,a);else{let d=Yu(c,s,a,e.shape,e.dtype);m.set(d)}return i}function mj(r,e,t,n,o){let s=0,a=n[0],u=n[1],c=a+o[0];for(let i=a;i<c;i++){let l=i*e+u;t.set(r.subarray(l,l+o[1]),s),s+=o[1]}}function fj(r,e,t,n,o,s){let a=0,u=o[0],c=o[1],i=o[2],l=u+s[0],p=c+s[1];for(let m=u;m<l;m++)for(let f=c;f<p;f++){let d=m*e+f*t+i;n.set(r.subarray(d,d+s[2]),a),a+=s[2]}}function dj(r,e,t,n,o,s,a){let u=0,c=s[0],i=s[1],l=s[2],p=c+a[0],m=i+a[1],f=l+a[2],d=s[3];for(let g=c;g<p;g++)for(let h=i;h<m;h++)for(let x=l;x<f;x++){let v=g*e+h*t+x*n+d;o.set(r.subarray(v,v+a[3]),u),u+=a[3]}}var eA={kernelName:fs,backendName:"wasm",kernelFunc:$r};function hj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,crops:a}=n,u=s.reduce((x,v)=>x*v),c=T.getReshaped(o.shape,s,u),i=T.getPermuted(c.length,s.length),l=T.getReshapedPermuted(o.shape,s,u),p=T.getSliceBeginCoords(a,s.length),m=T.getSliceSize(l,a,s.length),f=ot({inputs:{x:o},backend:t,attrs:{shape:c}}),d=wr({inputs:{x:f},backend:t,attrs:{perm:i}}),g=ot({inputs:{x:d},backend:t,attrs:{shape:l}}),h=$r({inputs:{x:g},backend:t,attrs:{begin:p,size:m}});return t.disposeData(f.dataId),t.disposeData(d.dataId),t.disposeData(g.dataId),h}var tA={kernelName:fa,backendName:"wasm",kernelFunc:hj};var rA;function gj(r){rA=r.wasm.cwrap($o,null,["number","number","boolean","number","number","number"])}function xj(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,weights:s}=t,{size:a}=n,u=s.shape.reduce((p,m)=>p*m,1)!==0,c=o.shape.length===1?[a]:[o.shape[0],a],i=e.makeOutput(c,s.dtype);function l(p){return e.dataIdMap.get(p.dataId).id}return rA(l(o),a,u,l(s),Q[s.dtype],l(i)),i}var nA={kernelName:$o,backendName:"wasm",setupFunc:gj,kernelFunc:xj};var yj=!0,oA=xe(Tn,yj);function bj(r){let{inputs:e,backend:t}=r,{s0:n,s1:o}=e,s=t.typedArrayFromHeap(n),a=t.typedArrayFromHeap(o),u=T.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return t.makeOutput([u.length],"int32",void 0,new Int32Array(u))}var sA={kernelName:da,backendName:"wasm",kernelFunc:bj};function Qt(r){let{inputs:{x:e},attrs:{dtype:t},backend:n}=r,o=n.makeOutput(e.shape,t),s=n.typedArrayFromHeap(e);return n.typedArrayFromHeap(o).set(s),o}var aA={kernelName:Zr,backendName:"wasm",kernelFunc:Qt};var iA=K(Nn);var uA;function wj(r){uA=r.wasm.cwrap(Ao,null,["number","number","number","number"])}function vj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{clipValueMin:s,clipValueMax:a}=n,u=t.dataIdMap.get(o.dataId).id,c=t.makeOutput(o.shape,o.dtype),i=t.dataIdMap.get(c.dataId).id;return uA(u,s,a,i),c}var cA={kernelName:Ao,backendName:"wasm",setupFunc:wj,kernelFunc:vj};function Lv(r){let{inputs:e,backend:t}=r,n=b.parseAxisParam(r.attrs.axis,e[0].shape)[0],o=e.map(f=>f.shape);T.assertParamsConsistent(o,n);let s=T.computeOutShape(e.map(f=>f.shape),n),a=e.filter(f=>b.sizeFromShape(f.shape)>0);if(a.length===1)return Hi({inputs:{x:a[0]},backend:t});let u=t.makeOutput(s,e[0].dtype);if(b.sizeFromShape(s)===0)return u;if(a[0].dtype==="string"){let f=a.map(S=>{let k=[-1,b.sizeFromShape(S.shape.slice(n))];return ot({inputs:{x:S},backend:t,attrs:{shape:k}})}),d=f.map(S=>({vals:t.readSync(S.dataId),shape:S.shape}));s=T.computeOutShape(f.map(S=>S.shape),1);let g=f[0].shape[0]===1,h=Gl(d,s,e[0].dtype,g),x=T.computeOutShape(a.map(S=>S.shape),n);u.shape=x;let v=t.dataIdMap.get(u.dataId);return v.stringBytes=T.fromStringArrayToUint8(h),f.forEach(S=>t.disposeData(S.dataId)),u}let c=b.sizeFromShape(a[0].shape.slice(0,n)),i=0,l=a.map(f=>{let d=b.sizeFromShape(f.shape.slice(n));return i+=d,d}),p=a.map(f=>t.typedArrayFromHeap(f)),m=t.typedArrayFromHeap(u);for(let f=0;f<c;f++){let d=f*i;for(let g=0;g<p.length;g++){let h=l[g],x=f*h,v=p[g].subarray(x,x+h);m.set(v,d),d+=h}}return u}var lA={kernelName:ha,backendName:"wasm",kernelFunc:Lv};var pA;function Ij(r){pA=r.wasm.cwrap(Ro,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Sj(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s}=e,a=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:c,dilations:i,pad:l,dimRoundingMode:p,dataFormat:m}=t,f=T.convertConv2DDataFormat(m),d=T.computeConv2DInfo(o.shape,s.shape,c,i,l,p,!1,f),g=d.filterHeight,h=d.filterWidth,x=d.padInfo.top,v=d.padInfo.right,S=d.padInfo.bottom,N=d.padInfo.left,k=d.dilationHeight,A=d.dilationWidth,R=d.strideHeight,D=d.strideWidth,M=d.inChannels,B=d.outChannels,V=d.padInfo.type==="SAME"?1:0;if(d.dataFormat!=="channelsLast")throw new Error(`wasm backend Conv2D does not support dataFormat:'${d.dataFormat}'. Please use 'channelsLast'.`);let G=n.makeOutput(d.outShape,"float32"),Z=n.dataIdMap.get(G.dataId).id;return pA(a,o.shape[0],o.shape[1],o.shape[2],u,g,h,x,v,S,N,V,k,A,R,D,M,B,Z),G}var mA={kernelName:Ro,backendName:"wasm",setupFunc:Ij,kernelFunc:Sj};var fA;function Cj(r){fA=r.wasm.cwrap(Do,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Tj(r){let{backend:e,inputs:t,attrs:n}=r,{dy:o,filter:s}=t,{strides:a,pad:u,dataFormat:c,dimRoundingMode:i,inputShape:l}=n,p=1,m=T.convertConv2DDataFormat(c),f=T.computeConv2DInfo(l,s.shape,a,p,u,i,!1,m),{batchSize:d,filterHeight:g,filterWidth:h,inChannels:x,inHeight:v,inWidth:S,outChannels:N,outHeight:k,outWidth:A,strideHeight:R,strideWidth:D}=f,M=g-1-f.padInfo.top,B=h-1-f.padInfo.left,V=f.dataFormat==="channelsLast",G=b.computeStrides(f.inShape),Z=b.computeStrides(o.shape),[ae,ue,Ae]=b.computeStrides(s.shape),ce=G[0],De=V?G[1]:G[2],Qe=V?G[2]:1,ct=V?1:G[1],Ft=Z[0],et=V?Z[1]:Z[2],st=V?Z[2]:1,Fe=V?1:Z[1],vr=e.makeOutput(f.inShape,"float32"),mr=e.dataIdMap.get(vr.dataId).id,wn=e.dataIdMap.get(o.dataId).id,lc=e.dataIdMap.get(s.dataId).id;return fA(wn,lc,d,g,h,v,S,x,k,A,N,R,D,M,B,ae,ue,Ae,ce,De,Qe,ct,Ft,et,st,Fe,mr),vr}var dA={kernelName:Do,backendName:"wasm",setupFunc:Cj,kernelFunc:Tj};var hA;function Nj(r){hA=r.wasm.cwrap(Fo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function _j(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:c}=n;if(o.dtype!=="float32")throw new Error(`Tensor x must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=T.computeConv3DInfo(o.shape,s.shape,a,c,u),l=t.makeOutput(i.outShape,o.dtype);return hA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(l.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),l}var gA={kernelName:Fo,backendName:"wasm",setupFunc:Nj,kernelFunc:_j};var xA;function kj(r){xA=r.wasm.cwrap(cu,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Ej(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,pad:u,filterShape:c}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=T.computeConv3DInfo(o.shape,c,a,1,u),l=t.makeOutput(i.filterShape,s.dtype);return xA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(l.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),l}var yA={kernelName:cu,backendName:"wasm",setupFunc:kj,kernelFunc:Ej};var bA;function $j(r){bA=r.wasm.cwrap(Oo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Aj(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{pad:a,strides:u,inputShape:c}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=T.computeConv3DInfo(c,s.shape,u,1,a),l=t.makeOutput(i.inShape,o.dtype);return bA(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(l.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),l}var wA={kernelName:Oo,backendName:"wasm",setupFunc:$j,kernelFunc:Aj};var vA=K(ga);var IA=K(xa);var Uv;(function(r){r[r.bilinear=0]="bilinear",r[r.nearest=1]="nearest"})(Uv||(Uv={}));var SA;function Rj(r){SA=r.wasm.cwrap(Bo,null,["number","number","number","number","array","number","number","number","number","number"])}function Dj(r){let{backend:e,inputs:t,attrs:n}=r,{method:o,extrapolationValue:s,cropSize:a}=n,{image:u,boxes:c,boxInd:i}=t,l=c.shape[0],[p,m]=a,f=[l,p,m,u.shape[3]],d=e.dataIdMap.get(u.dataId),g;u.dtype!=="float32"&&(g=Qt({backend:e,inputs:{x:u},attrs:{dtype:"float32"}}),d=e.dataIdMap.get(g.dataId));let h=d.id,x=e.dataIdMap.get(c.dataId).id,v=e.dataIdMap.get(i.dataId).id,S=e.makeOutput(f,"float32"),N=e.dataIdMap.get(S.dataId).id,k=new Uint8Array(new Int32Array(u.shape).buffer);return SA(h,x,v,l,k,p,m,Uv[o],s,N),g!=null&&e.disposeData(g.dataId),S}var CA={kernelName:Bo,backendName:"wasm",setupFunc:Rj,kernelFunc:Dj};var TA;function Fj(r){TA=r.wasm.cwrap(Po,null,["number","number","number","number","number","number"])}function Oj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n,c=o.shape.length;b.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumprod does not support ${o.dtype} tensors in the WASM backend`);let i=T.getAxesPermutation([s],c),l=o;i!==null&&(l=wr({inputs:{x:o},attrs:{perm:i},backend:t}));let p=T.getInnerMostAxes(1,c)[0];T.assertAxesAreInnerMostDims("cumprod",[p],c);let m=t.makeOutput(l.shape,l.dtype),f=l.shape[p],d=t.dataIdMap.get(l.dataId).id,g=t.dataIdMap.get(m.dataId).id;TA(d,a?1:0,u?1:0,f,g,Q[o.dtype]);let h=m;if(i!==null){let x=T.getUndoAxesPermutation(i);h=wr({inputs:{x:m},attrs:{perm:x},backend:t}),t.disposeData(l.dataId),t.disposeData(m.dataId)}return h}var NA={kernelName:Po,backendName:"wasm",setupFunc:Fj,kernelFunc:Oj};var _A;function Pj(r){_A=r.wasm.cwrap(Mo,null,["number","number","number","number","number","number"])}function Mj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n,c=o.shape.length;b.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumsum does not support ${o.dtype} tensors in the WASM backend`);let i=T.getAxesPermutation([s],c),l=o;i!==null&&(l=wr({inputs:{x:o},attrs:{perm:i},backend:t}));let p=T.getInnerMostAxes(1,c)[0];T.assertAxesAreInnerMostDims("cumsum",[p],c);let m=t.makeOutput(l.shape,l.dtype),f=l.shape[p],d=t.dataIdMap.get(l.dataId).id,g=t.dataIdMap.get(m.dataId).id;_A(d,a?1:0,u?1:0,f,g,Q[o.dtype]);let h=m;if(i!==null){let x=T.getUndoAxesPermutation(i);h=wr({inputs:{x:m},attrs:{perm:x},backend:t}),t.disposeData(l.dataId),t.disposeData(m.dataId)}return h}var kA={kernelName:Mo,backendName:"wasm",setupFunc:Pj,kernelFunc:Mj};var EA;function Bj(r){EA=r.wasm.cwrap("DenseBincount",null,["number","array","number","number","boolean","number","number","boolean","number"])}function Lj(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,weights:s}=t,{size:a,binaryOutput:u}=n,c=s.shape.reduce((m,f)=>m*f,1)!==0,i=o.shape.length===1?[a]:[o.shape[0],a],l=e.makeOutput(i,s.dtype);function p(m){return e.dataIdMap.get(m.dataId).id}return EA(p(o),new Uint8Array(new Int32Array(o.shape).buffer),o.shape.length,a,c,p(s),Q[s.dtype],u,p(l)),l}var $A={kernelName:ya,backendName:"wasm",setupFunc:Bj,kernelFunc:Lj};var AA;function Uj(r){AA=r.wasm.cwrap(Lo,null,["number","number","number","array","number","array","array","number","number"])}function Vj(r){let{backend:e,inputs:t,attrs:n}=r,{x:o}=t,{blockSize:s,dataFormat:a}=n,u=o.shape[0],c=a==="NHWC"?o.shape[1]:o.shape[2],i=a==="NHWC"?o.shape[2]:o.shape[3],l=a==="NHWC"?o.shape[3]:o.shape[1],p=c*s,m=i*s,f=l/(s*s),d=a==="NHWC"?[u,p,m,f]:[u,f,p,m],g=e.makeOutput(d,"float32"),x=e.dataIdMap.get(o.dataId).id,v=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),S=new Uint8Array(new Int32Array(d).buffer),N=new Uint8Array(new Int32Array(b.computeStrides(d)).buffer),k=e.dataIdMap.get(g.dataId).id;return AA(x,s,a==="NHWC"?1:0,v,o.shape.length-1,S,N,d.length,k),g}var RA={kernelName:Lo,backendName:"wasm",setupFunc:Uj,kernelFunc:Vj};var DA;function Wj(r){DA=r.wasm.cwrap(Uo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Gj(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s}=e,a=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:c,dilations:i,pad:l,dimRoundingMode:p}=t,m=i??[1,1],f=T.computeConv2DInfo(o.shape,s.shape,c,m,l,p,!0),d=f.filterHeight,g=f.filterWidth,h=f.padInfo.top,x=f.padInfo.right,v=f.padInfo.bottom,S=f.padInfo.left,N=f.dilationHeight,k=f.dilationWidth,A=f.strideHeight,R=f.strideWidth,D=f.inChannels,M=f.outChannels,B=f.padInfo.type==="SAME"?1:0;if(f.dataFormat!=="channelsLast")throw new Error(`wasm backend DepthwiseConv2dNative does not support dataFormat:'${f.dataFormat}'. Please use 'channelsLast'.`);let V=n.makeOutput(f.outShape,"float32"),G=n.dataIdMap.get(V.dataId).id;return DA(a,o.shape[0],o.shape[1],o.shape[2],u,d,g,h,x,v,S,B,N,k,A,R,D,M,G),V}var FA={kernelName:Uo,backendName:"wasm",setupFunc:Wj,kernelFunc:Gj};var OA;function zj(r){OA=r.wasm.cwrap("Diag",null,["number","number","number","number"])}function Hj(r){let{inputs:e,backend:t}=r,{x:n}=e,o=b.sizeFromShape(n.shape),s=t.makeOutput([...n.shape,...n.shape],n.dtype);return OA(t.dataIdMap.get(n.dataId).id,Q[n.dtype],o,t.dataIdMap.get(s.dataId).id),s}var PA={kernelName:ba,backendName:"wasm",setupFunc:zj,kernelFunc:Hj};var MA;function qj(r){MA=r.wasm.cwrap(Vo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Kj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:c}=n;if(o.dtype!==s.dtype)throw new Error(`Dilation2D error: x must have the same dtype as filter. Got ${o.dtype} and ${s.dtype}`);let i=T.computeDilation2DInfo(o.shape,s.shape,a,u,"NHWC",c),l=t.makeOutput(i.outShape,o.dtype);return MA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(l.dataId).id,Q[o.dtype],i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.filterHeight,i.filterWidth,i.padInfo.top,i.padInfo.left),l}var BA={kernelName:Vo,backendName:"wasm",setupFunc:qj,kernelFunc:Kj};var LA;function jj(r){LA=r.wasm.cwrap(Qp,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Xj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,dy:a}=e,{strides:u,pad:c,dilations:i}=n;if(o.dtype!==s.dtype||o.dtype!==a.dtype)throw new Error(`Dilation2DBackpropFilter error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${a.dtype}`);let l=T.computeDilation2DInfo(o.shape,s.shape,u,c,"NHWC",i),p=t.makeOutput(s.shape,s.dtype);return LA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(a.dataId).id,t.dataIdMap.get(p.dataId).id,Q[o.dtype],l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.filterHeight,l.filterWidth,l.padInfo.top,l.padInfo.left),p}var UA={kernelName:Qp,backendName:"wasm",setupFunc:jj,kernelFunc:Xj};var VA;function Yj(r){VA=r.wasm.cwrap(Yp,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Qj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,dy:a}=e,{strides:u,pad:c,dilations:i}=n;if(o.dtype!==s.dtype||o.dtype!==a.dtype)throw new Error(`Dilation2DBackpropInput error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${a.dtype}`);let l=T.computeDilation2DInfo(o.shape,s.shape,u,c,"NHWC",i),p=t.makeOutput(o.shape,o.dtype);return VA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(a.dataId).id,t.dataIdMap.get(p.dataId).id,Q[o.dtype],l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.filterHeight,l.filterWidth,l.padInfo.top,l.padInfo.left),p}var WA={kernelName:Yp,backendName:"wasm",setupFunc:Yj,kernelFunc:Qj};var GA=K(va);var zA;function Jj(r){zA=r.wasm.cwrap(lu,null,["number","number","number"])}function Zj(r){let{inputs:e,backend:t}=r,{dy:n,y:o}=e,s=t.makeOutput(o.shape,"float32"),a=u=>t.dataIdMap.get(u.dataId).id;return zA(a(o),a(n),a(s)),s}var HA={kernelName:lu,backendName:"wasm",setupFunc:Jj,kernelFunc:Zj};var e8=!1,qA=xe(_n,e8,"bool");var KA=K(Ia);var jA=K(kn,"float32");function jd(r){let{inputs:e,attrs:t,backend:n}=r,{input:o}=e,{dim:s}=t,a=o.shape.length,u=o.shape.slice(),c=s;return s<0&&(b.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),c=a+s+1),u.splice(c,0,1),ot({inputs:{x:o},backend:n,attrs:{shape:u}})}var XA={kernelName:Sa,backendName:"wasm",kernelFunc:jd};var YA=K(En,"float32");function Vv(r){let{attrs:{shape:e,value:t},backend:n}=r,{attrs:{dtype:o}}=r;o=o||b.inferDtype(t);let s=n.makeOutput(e,o);return n.typedArrayFromHeap(s).fill(t),s}var QA={kernelName:Ca,backendName:"wasm",kernelFunc:Vv};var JA;function t8(r){JA=r.wasm.cwrap(Wo,null,["number","number","number","number","number","number"])}function r8(r){let{inputs:e,backend:t}=r,{image:n}=e,o=t.makeOutput(n.shape,n.dtype),s=t.dataIdMap.get(n.dataId).id,a=t.dataIdMap.get(o.dataId).id,[u,c,i,l]=n.shape;return JA(s,u,c,i,l,a),o}var ZA={kernelName:Wo,backendName:"wasm",kernelFunc:r8,setupFunc:t8};var eR=K($n);var n8=!1,tR=xe(An,n8);var rR;function o8(r){rR=r.wasm.cwrap(Go,null,["number","number","number","number","number","number","number"])}function s8(r){let{backend:e,inputs:t,attrs:n}=r,{varianceEpsilon:o}=n,{x:s,mean:a,variance:u,offset:c,scale:i}=t,l=e.dataIdMap.get(s.dataId).id,p=e.dataIdMap.get(a.dataId).id,m=e.dataIdMap.get(u.dataId).id,f=c!=null?e.dataIdMap.get(c.dataId).id:0,d=i!=null?e.dataIdMap.get(i.dataId).id:0,g=e.makeOutput(s.shape,s.dtype);if(b.sizeFromShape(s.shape)===0)return g;let h=e.dataIdMap.get(g.dataId).id;return rR(l,p,m,f,d,o,h),g}var nR={kernelName:Go,backendName:"wasm",setupFunc:o8,kernelFunc:s8};var oR;function a8(r){oR=r.wasm.cwrap(jn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function i8(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:c,pad:i,dilations:l,dataFormat:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=t,g=T.computeConv2DInfo(o.shape,s.shape,c,l,i,m),h=Ks[f];if(h==null)throw new Error(`${f} activation not yet supported for FusedConv2D in the wasm backend.`);let x=n.dataIdMap.get(o.dataId).id,v=n.dataIdMap.get(s.dataId).id,S=g.outChannels,N=0;if(a!=null){let st=n.dataIdMap.get(a.dataId);if(st.shape.length!==1)throw new Error(`FusedConv2D only supports rank-1 bias but got rank ${st.shape.length}.`);if(st.shape[0]!==S)throw new Error(`FusedConv2D bias shape (${st.shape}) does not match the number of output channels (${S})`);N=st.id}let k=g.filterHeight,A=g.filterWidth,R=g.padInfo.top,D=g.padInfo.right,M=g.padInfo.bottom,B=g.padInfo.left,V=g.dilationHeight,G=g.dilationWidth,Z=g.strideHeight,ae=g.strideWidth,ue=g.inChannels,Ae=g.padInfo.type==="SAME"?1:0,ce=g.batchSize,De=g.inHeight,Qe=g.inWidth;if(p!=="NHWC")throw new Error(`wasm backend FusedConv2D does not support dataFormat:'${p}'. Please use 'NHWC'.`);let ct=n.makeOutput(g.outShape,"float32"),Ft=n.dataIdMap.get(ct.dataId).id,et=u==null?0:n.dataIdMap.get(u.dataId).id;return oR(x,ce,De,Qe,v,k,A,N,R,D,M,B,Ae,V,G,Z,ae,ue,S,h,et,d||0,Ft),ct}var sR={kernelName:jn,backendName:"wasm",setupFunc:a8,kernelFunc:i8};var aR;function u8(r){aR=r.wasm.cwrap(Xn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function c8(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:c,pad:i,dilations:l,dataFormat:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=t,g=T.computeConv2DInfo(o.shape,s.shape,c,l,i,m,!0),h=Ks[f];if(h==null)throw new Error(`${f} activation not yet supported for FusedDepthwiseConv2D in the wasm backend.`);let x=n.dataIdMap.get(o.dataId).id,v=n.dataIdMap.get(s.dataId).id,S=g.outChannels,N=0;if(a!=null){let st=n.dataIdMap.get(a.dataId);if(st.shape.length!==1)throw new Error(`FusedDepthwiseConv2D only supports rank-1 bias but got rank ${st.shape.length}.`);if(st.shape[0]!==S)throw new Error(`FusedDepthwiseConv2D bias shape (${st.shape}) does not match the number of output channels (${S})`);N=st.id}let k=g.filterHeight,A=g.filterWidth,R=g.padInfo.top,D=g.padInfo.right,M=g.padInfo.bottom,B=g.padInfo.left,V=g.dilationHeight,G=g.dilationWidth,Z=g.strideHeight,ae=g.strideWidth,ue=g.inChannels,Ae=g.padInfo.type==="SAME"?1:0,ce=g.batchSize,De=g.inHeight,Qe=g.inWidth;if(p!=="NHWC")throw new Error(`wasm backend FusedDepthwiseConv2D does not support dataFormat:'${p}'. Please use 'NHWC'.`);let ct=n.makeOutput(g.outShape,"float32"),Ft=n.dataIdMap.get(ct.dataId).id,et=u==null?0:n.dataIdMap.get(u.dataId).id;return aR(x,ce,De,Qe,v,k,A,N,R,D,M,B,Ae,V,G,Z,ae,ue,S,h,et,d||0,Ft),ct}var iR={kernelName:Xn,backendName:"wasm",setupFunc:u8,kernelFunc:c8};var uR;function l8(r){uR=r.wasm.cwrap(zo,null,["number","number","number","number","number","number","array","number"])}function p8(r){let{backend:e,inputs:t}=r,{params:n,indices:o}=t,[s,a,u,c]=El.prepareAndValidate(n,o),i=e.makeOutput(s,n.dtype);if(a===0)return i;let l=o.shape,p=l[l.length-1],f=e.dataIdMap.get(n.dataId).id,g=e.dataIdMap.get(o.dataId).id,h=new Uint8Array(new Int32Array(c).buffer),x=e.dataIdMap.get(i.dataId).id;return uR(f,Q[n.dtype],g,a,p,u,h,x),i}var cR={kernelName:zo,backendName:"wasm",setupFunc:l8,kernelFunc:p8};var lR;function m8(r){lR=r.wasm.cwrap("Gather",null,["number","number","array","number","number","number","array","number"])}function f8(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,indices:s}=t,{axis:a,batchDims:u}=n,c=b.parseAxisParam(a,o.shape)[0],i=e.readSync(s.dataId),l=o.shape[c];for(let M=0;M<i.length;++M){let B=i[M];b.assert(B<=l-1&&B>=0,()=>`GatherV2: the index value ${B} is not in [0, ${l-1}]`)}let p=T.segment_util.collectGatherOpShapeInfo(o,s,c,u),m=ot({inputs:{x:o},attrs:{shape:[p.batchSize,p.outerSize,p.dimSize,p.sliceSize]},backend:e}),f=b.sizeFromShape(s.shape),d=ot({inputs:{x:s},attrs:{shape:[p.batchSize,f/p.batchSize]},backend:e}),g=[p.batchSize,p.outerSize,f/p.batchSize,p.sliceSize],h=e.makeOutput(g,o.dtype);if(b.sizeFromShape(o.shape)===0)return h;let x=m.shape.length-1,S=e.dataIdMap.get(m.dataId).id,k=e.dataIdMap.get(d.dataId).id,A=e.dataIdMap.get(h.dataId).id,R=new Uint8Array(new Int32Array(b.computeStrides(m.shape)).buffer),D=new Uint8Array(new Int32Array(b.computeStrides(g)).buffer);return lR(S,Q[o.dtype],R,x,k,p.batchSize,D,A),e.disposeData(m.dataId),e.disposeData(d.dataId),h.shape=p.outputShape,h}var pR={kernelName:Ta,backendName:"wasm",setupFunc:m8,kernelFunc:f8};var d8=!1,mR=xe(Rn,d8,"bool");var h8=!1,fR=xe(Dn,h8,"bool");var dR=K(Na,"bool");var hR=K(_a,"bool");var gR=K(ka,"bool");var xR;function g8(r){xR=r.wasm.cwrap(Ho,null,["number","number","number","number"])}function x8(r){let{inputs:{x:e},attrs:{alpha:t},backend:n}=r,o=n.dataIdMap.get(e.dataId).id,s=n.makeOutput(e.shape,"float32");if(b.sizeFromShape(e.shape)!==0){let a=n.dataIdMap.get(s.dataId).id;xR(o,Q[e.dtype],t,a)}return s}var yR={kernelName:Ho,backendName:"wasm",setupFunc:g8,kernelFunc:x8};var y8=!1,bR=xe(Fn,y8,"bool");var b8=!1,wR=xe(On,b8,"bool");var vR;function w8(r){vR=r.wasm.cwrap(qo,null,["number","number","number","number"])}function v8(r){let{attrs:e,backend:t}=r,{start:n,stop:o,num:s}=e,a=Math.floor(s),u=t.makeOutput([a],"float32");return vR(t.dataIdMap.get(u.dataId).id,n,o,a),u}var IR={kernelName:qo,backendName:"wasm",setupFunc:w8,kernelFunc:v8};var SR=K(Pn);var CR=K(Ea);var I8=!1,TR=xe($a,I8,"bool");var NR=K(Aa);var S8=!1,_R=xe(Ra,S8,"bool");var C8=!1,kR=xe(oy,C8,"bool");var ER;function T8(r){ER=r.wasm.cwrap(Ko,null,["number","number","number","number","number","number","number"])}function N8(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{depthRadius:s,bias:a,alpha:u,beta:c}=n;if(o.dtype!=="float32")throw new Error("LRN error: x must have dtype float32");let i=t.makeOutput(o.shape,o.dtype);return ER(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(i.dataId).id,o.shape[3],s,a,u,c),i}var $R={kernelName:Ko,backendName:"wasm",setupFunc:T8,kernelFunc:N8};var AR;function _8(r){AR=r.wasm.cwrap(pu,null,["number","number","number","number","number","number","number","number","number"])}function k8(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,y:s,dy:a}=e,{depthRadius:u,bias:c,alpha:i,beta:l}=n;if(o.dtype!=="float32"||s.dtype!=="float32"||a.dtype!=="float32")throw new Error("LRNGrad error: x, y, and dy must have dtype float32");let p=t.makeOutput(o.shape,o.dtype);return AR(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(a.dataId).id,t.dataIdMap.get(p.dataId).id,a.shape[3],u,c,i,l),p}var RR={kernelName:pu,backendName:"wasm",setupFunc:_8,kernelFunc:k8};var DR;function E8(r){DR=r.wasm.cwrap(jo,null,["number","number","number","number"])}function $8(r){let{backend:e,inputs:t,attrs:n}=r,{reductionIndices:o,keepDims:s}=n,{x:a}=t,c=e.dataIdMap.get(a.dataId).id,i=a,{transposed:l,axes:p,originalAxes:m,inputWasTransposed:f}=Gt(a,o,e);if(f){let S=e.dataIdMap.get(l.dataId).id;i=l,c=S}let d=i.shape.length;T.assertAxesAreInnerMostDims("max",p,d);let[g,h]=T.computeOutAndReduceShapes(i.shape,p),x=b.sizeFromShape(h),v=e.makeOutput(g,a.dtype);if(b.sizeFromShape(i.shape)!==0){let S=e.dataIdMap.get(v.dataId).id;DR(c,Q[a.dtype],x,S)}if(f&&e.disposeData(l.dataId),s){let S=T.expandShapeToKeepDim(v.shape,m);v.shape=S}return v}var FR={kernelName:jo,backendName:"wasm",setupFunc:E8,kernelFunc:$8};var A8=!1,OR=xe(Mn,A8);var PR;function R8(r){PR=r.wasm.cwrap(Xo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function D8(r){let{inputs:e,attrs:t,backend:n}=r,o=e.x,s=n.dataIdMap.get(o.dataId).id;b.assert(o.dtype==="float32",()=>`Error in MaxPool: only float32 input is supported. Got ${o.dtype}.`);let{filterSize:a,strides:u,pad:c,dimRoundingMode:i}=t,l=T.computePool2DInfo(o.shape,a,u,1,c,i),p=l.filterHeight,m=l.filterWidth,f=l.padInfo.top,d=l.padInfo.right,g=l.padInfo.bottom,h=l.padInfo.left,x=l.dilationHeight,v=l.dilationWidth,S=l.strideHeight,N=l.strideWidth,k=l.inChannels,A=l.outChannels;if(l.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${l.dataFormat}'. Please use 'channelsLast'.`);let R=n.makeOutput(l.outShape,"float32"),D=n.dataIdMap.get(R.dataId).id;return PR(s,o.shape[0],o.shape[1],o.shape[2],p,m,f,d,g,h,x,v,S,N,k,A,D),R}var MR={kernelName:Xo,backendName:"wasm",setupFunc:R8,kernelFunc:D8};var BR;function F8(r){BR=r.wasm.cwrap("MaxPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function O8(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dimRoundingMode:c,dataFormat:i}=n,l=T.computePool3DInfo(o.shape,s,a,1,u,c,i),p=t.makeOutput(l.outShape,o.dtype);return BR(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,l.batchSize,l.inChannels,l.inDepth,l.inHeight,l.inWidth,l.outDepth,l.outHeight,l.outWidth,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.effectiveFilterDepth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),p}var LR={kernelName:Da,backendName:"wasm",setupFunc:F8,kernelFunc:O8};var UR;function P8(r){UR=r.wasm.cwrap("MaxPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function M8(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:c,dimRoundingMode:i}=n,l=T.computePool3DInfo(s.shape,a,u,1,c,i),p=t.makeOutput(s.shape,s.dtype);return UR(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,l.batchSize,l.inChannels,l.inDepth,l.inHeight,l.inWidth,l.outDepth,l.outHeight,l.outWidth,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.effectiveFilterDepth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),p}var VR={kernelName:Rc,backendName:"wasm",setupFunc:P8,kernelFunc:M8};var WR;function B8(r){WR=r.wasm.cwrap("MaxPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function L8(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:c,dimRoundingMode:i}=n,l=T.computePool2DInfo(s.shape,a,u,1,c,i),p=t.makeOutput(s.shape,s.dtype);return WR(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.top,l.padInfo.left),p}var GR={kernelName:Ac,backendName:"wasm",setupFunc:B8,kernelFunc:L8};var zR;function U8(r){zR=r.wasm.cwrap("MaxPoolWithArgmax",null,["number","number","number","number","boolean","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function V8(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,includeBatchInIndex:c}=n;b.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let i=[1,1];b.assert(T.eitherStridesOrDilationsAreOne(a,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let l=T.computePool2DInfo(o.shape,s,a,[1,1],u),p=t.makeOutput(l.outShape,o.dtype),m=t.makeOutput(l.outShape,"int32");return zR(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,t.dataIdMap.get(m.dataId).id,Q[o.dtype],c,l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.top,l.padInfo.left),[p,m]}var HR={kernelName:Fa,backendName:"wasm",setupFunc:U8,kernelFunc:V8};var qR;function W8(r){qR=r.wasm.cwrap(Yo,null,["number, number, number"])}function G8(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,c=u,i=a,{transposed:l,axes:p,originalAxes:m,inputWasTransposed:f}=Gt(a,o,e),d=p;if(f){let N=e.dataIdMap.get(l.dataId).id;N!==u&&(i=l,c=N,d=T.getInnerMostAxes(d.length,i.shape.length))}T.assertAxesAreInnerMostDims("mean",d,i.shape.length);let[g,h]=T.computeOutAndReduceShapes(i.shape,d),x=b.sizeFromShape(h),v=i;i.dtype!=="float32"&&(v=Qt({backend:e,inputs:{x:i},attrs:{dtype:"float32"}}),c=e.dataIdMap.get(v.dataId).id);let S=e.makeOutput(g,"float32");if(b.sizeFromShape(i.shape)!==0){let N=e.dataIdMap.get(S.dataId).id;qR(c,x,N)}if(f&&e.disposeData(l.dataId),s){let N=T.expandShapeToKeepDim(S.shape,m);S.shape=N}return i.dtype!=="float32"&&e.disposeData(v.dataId),S}var KR={kernelName:Yo,backendName:"wasm",setupFunc:W8,kernelFunc:G8};var jR;function z8(r){jR=r.wasm.cwrap(Qo,null,["number","number","number","number"])}function H8(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,c=u,i=a,{transposed:l,axes:p,originalAxes:m,inputWasTransposed:f}=Gt(a,o,e);if(f){let S=e.dataIdMap.get(l.dataId).id;S!==u&&(i=l,c=S)}let d=i.shape.length;T.assertAxesAreInnerMostDims("min",p,d);let[g,h]=T.computeOutAndReduceShapes(i.shape,p),x=b.sizeFromShape(h),v=e.makeOutput(g,i.dtype);if(b.sizeFromShape(i.shape)!==0){let S=e.dataIdMap.get(v.dataId).id;jR(c,Q[a.dtype],x,S)}if(f&&e.disposeData(l.dataId),s){let S=T.expandShapeToKeepDim(v.shape,m);v.shape=S}return v}var XR={kernelName:Qo,backendName:"wasm",setupFunc:z8,kernelFunc:H8};var q8=!1,YR=xe(Bn,q8);var Wv;(function(r){r[r.reflect=0]="reflect",r[r.symmetric=1]="symmetric"})(Wv||(Wv={}));var QR;function K8(r){QR=r.wasm.cwrap(Jo,null,["number","array","number","number","array","array","number","number"])}function j8(r){let{inputs:{x:e},backend:t,attrs:{paddings:n,mode:o}}=r,s=n.map((d,g)=>d[0]+e.shape[g]+d[1]),a=t.dataIdMap.get(e.dataId).id,u=t.makeOutput(s,e.dtype),c=t.dataIdMap.get(u.dataId).id,i=new Uint8Array(new Int32Array(e.shape).buffer),l=n.map(d=>d[0]),p=n.map(d=>d[1]),m=new Uint8Array(new Int32Array(l).buffer),f=new Uint8Array(new Int32Array(p).buffer);return QR(a,i,e.shape.length,Q[e.dtype],m,f,Wv[o],c),u}var JR={kernelName:Jo,backendName:"wasm",kernelFunc:j8,setupFunc:K8};var ZR;function X8(r){ZR=r.wasm.cwrap(hs,null,["number","number","number","number"])}function Gv(r){let{backend:e,inputs:{logits:t},attrs:{dim:n}}=r,o=e.dataIdMap.get(t.dataId).id,s=e.makeOutput(t.shape,t.dtype),a=e.dataIdMap.get(s.dataId).id,u=t.shape[n],c=b.sizeFromShape(t.shape)/u;return b.sizeFromShape(s.shape)===0||ZR(o,a,u,c),s}var eD={kernelName:hs,backendName:"wasm",setupFunc:X8,kernelFunc:Gv};var tD;function Y8(r){tD=r.wasm.cwrap(Zo,null,["number","number","number","number","number","number"])}function Q8(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{numSamples:s,seed:a,normalized:u}=n;if(o.dtype!=="float32")throw new Error(`Tensor logits must have dtype float32, got ${o.dtype}`);let c=u?o:Gv({inputs:{logits:o},backend:t,attrs:{dim:o.shape.length-1}}),[i,l]=c.shape,p=t.makeOutput([i,s],"int32");return tD(t.dataIdMap.get(c.dataId).id,i,l,s,a,t.dataIdMap.get(p.dataId).id),u||t.disposeData(c.dataId),p}var rD={kernelName:Zo,backendName:"wasm",setupFunc:Y8,kernelFunc:Q8};var nD=xe(Oa,!0);var J8=!0,oD=xe(Ln,J8);var sD=K(es);function ac(r,e){let t=new Int32Array(r.wasm.HEAPU8.buffer,e,4),n=t[0],o=t[1],s=t[2],a=t[3];return r.wasm._free(e),{pSelectedIndices:n,selectedSize:o,pSelectedScores:s,pValidOutputs:a}}var aD;function Z8(r){aD=r.wasm.cwrap(ts,"number",["number","number","number","number","number"])}function eX(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a}=n,{boxes:u,scores:c}=t,i=e.dataIdMap.get(u.dataId).id,l=e.dataIdMap.get(c.dataId).id,p=aD(i,l,s,o,a),{pSelectedIndices:m,selectedSize:f,pSelectedScores:d,pValidOutputs:g}=ac(e,p);return e.wasm._free(d),e.wasm._free(g),e.makeOutput([f],"int32",m)}var iD={kernelName:ts,backendName:"wasm",setupFunc:Z8,kernelFunc:eX};var uD;function tX(r){uD=r.wasm.cwrap(rs,"number",["number","number","number","number","number","bool"])}function rX(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a,padToMaxOutputSize:u}=n,{boxes:c,scores:i}=t,l=e.dataIdMap.get(c.dataId).id,p=e.dataIdMap.get(i.dataId).id,m=uD(l,p,s,o,a,u),{pSelectedIndices:f,selectedSize:d,pSelectedScores:g,pValidOutputs:h}=ac(e,m);e.wasm._free(g);let x=e.makeOutput([d],"int32",f),v=e.makeOutput([],"int32",h);return[x,v]}var cD={kernelName:rs,backendName:"wasm",setupFunc:tX,kernelFunc:rX};var lD;function nX(r){lD=r.wasm.cwrap(ns,"number",["number","number","number","number","number","number"])}function oX(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a,softNmsSigma:u}=n,{boxes:c,scores:i}=t,l=e.dataIdMap.get(c.dataId).id,p=e.dataIdMap.get(i.dataId).id,m=lD(l,p,s,o,a,u),{pSelectedIndices:f,selectedSize:d,pSelectedScores:g,pValidOutputs:h}=ac(e,m);e.wasm._free(h);let x=e.makeOutput([d],"int32",f),v=e.makeOutput([d],"float32",g);return[x,v]}var pD={kernelName:ns,backendName:"wasm",setupFunc:nX,kernelFunc:oX};var sX=!1,mD=xe(Un,sX,"bool");var fD;function aX(r){fD=r.wasm.cwrap(os,null,["number","number","number","number","number"])}function iX(r){let{inputs:e,backend:t,attrs:n}=r,{indices:o}=e,{dtype:s,depth:a,onValue:u,offValue:c}=n,i=t.makeOutput([...o.shape,a],s),l=t.dataIdMap.get(i.dataId).id,m=t.dataIdMap.get(o.dataId).id;return fD(m,a,u,c,l),i}var dD={kernelName:os,backendName:"wasm",setupFunc:aX,kernelFunc:iX};function uX(r){let{inputs:{x:e},backend:t}=r,n=t.makeOutput(e.shape,e.dtype);return t.typedArrayFromHeap(n).fill(1),n}var hD={kernelName:Pa,backendName:"wasm",kernelFunc:uX};function cX(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n;if(e.length===1)return jd({inputs:{input:e[0]},backend:t,attrs:{dim:o}});let s=e[0].shape,a=e[0].dtype;e.forEach(l=>{b.assertShapesMatch(s,l.shape,"All tensors passed to stack must have matching shapes"),b.assert(a===l.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],c=e.map(l=>{let p=jd({inputs:{input:l},backend:t,attrs:{dim:o}});return u.push(p),p}),i=Lv({inputs:c,backend:t,attrs:{axis:o}});return u.forEach(l=>t.disposeData(l.dataId)),i}var gD={kernelName:Ma,backendName:"wasm",kernelFunc:cX};var xD;function lX(r){xD=r.wasm.cwrap(ss,null,["number","array","number","number","array","array","number","number"])}function pX(r){let{inputs:{x:e},backend:t,attrs:{paddings:n,constantValue:o}}=r,s=n.map((g,h)=>g[0]+e.shape[h]+g[1]);if(b.sizeFromShape(e.shape)===0)return Vv({backend:t,attrs:{shape:s,value:o,dtype:e.dtype}});let a=t.dataIdMap.get(e.dataId).id,u=t.makeOutput(s,e.dtype),i=t.dataIdMap.get(u.dataId).id,l=new Uint8Array(new Int32Array(e.shape).buffer),p=n.map(g=>g[0]),m=n.map(g=>g[1]),f=new Uint8Array(new Int32Array(p).buffer),d=new Uint8Array(new Int32Array(m).buffer);return xD(a,l,e.shape.length,Q[e.dtype],f,d,o,i),u}var Xd={kernelName:ss,backendName:"wasm",kernelFunc:pX,setupFunc:lX};var mX=!1,yD=xe(Ba,mX);var bD;function fX(r){bD=r.wasm.cwrap(as,null,["number","number","number"])}function dX(r){let{inputs:e,backend:t}=r,{x:n,alpha:o}=e,s=t.dataIdMap.get(n.dataId).id,a=t.dataIdMap.get(o.dataId).id,u=s,c=n,i=c;c.dtype!=="float32"&&(i=Qt({backend:t,inputs:{x:n},attrs:{dtype:"float32"}}),u=t.dataIdMap.get(i.dataId).id);let l=t.makeOutput(n.shape,"float32"),p=t.dataIdMap.get(l.dataId).id;return bD(u,a,p),c.dtype!=="float32"&&t.disposeData(i.dataId),l}var wD={kernelName:as,backendName:"wasm",setupFunc:fX,kernelFunc:dX};var vD;function hX(r){vD=r.wasm.cwrap(Vn,null,["number","number","number","number"])}function gX(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,c=u,i=a,{transposed:l,axes:p,originalAxes:m,inputWasTransposed:f}=Gt(a,o,e),d=p;if(f){let S=e.dataIdMap.get(l.dataId).id;S!==u&&(i=l,c=S,d=T.getInnerMostAxes(d.length,i.shape.length))}T.assertAxesAreInnerMostDims("prod",d,i.shape.length);let[g,h]=T.computeOutAndReduceShapes(i.shape,d),x=b.sizeFromShape(h),v=e.makeOutput(g,i.dtype);if(b.sizeFromShape(i.shape)!==0){let S=e.dataIdMap.get(v.dataId).id;vD(c,x,Q[v.dtype],S)}if(f&&e.disposeData(l.dataId),s){let S=T.expandShapeToKeepDim(v.shape,m);v.shape=S}return v}var ID={kernelName:Vn,backendName:"wasm",setupFunc:hX,kernelFunc:gX};var xX=r=>{let{backend:e,attrs:t}=r,{start:n,stop:o,step:s,dtype:a}=t,u=Hl(n,o,s,a),c=e.makeOutput([u.length],a);return e.typedArrayFromHeap(c).set(u),c},SD={kernelName:La,backendName:"wasm",kernelFunc:xX};var yX=!0,CD=xe(wa,yX);var TD=K(Ua);var ND=K(Va);var _D=K(Ga);var kD;function bX(r){kD=r.wasm.cwrap(us,null,["number","number","number","number","number","number","number","number","number","number"])}function wX(r){let{backend:e,inputs:t,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:a,size:u}=n,[c,i]=u,[l,p,m,f]=o.shape,d=[l,c,i,f],g=e.dataIdMap.get(o.dataId),h;g.dtype!=="float32"&&(h=Qt({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),g=e.dataIdMap.get(h.dataId));let x=g.id,v=e.makeOutput(d,"float32");if(b.sizeFromShape(o.shape)===0)return v;let S=e.dataIdMap.get(v.dataId).id;return kD(x,l,p,m,f,c,i,s?1:0,a?1:0,S),h!=null&&e.disposeData(h.dataId),v}var ED={kernelName:us,backendName:"wasm",setupFunc:bX,kernelFunc:wX};var $D;function vX(r){$D=r.wasm.cwrap(du,null,["number","number","number","array","array","boolean"])}function IX(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=t.makeOutput(o.shape,"float32"),c=t.dataIdMap.get(o.dataId),i;return c.dtype!=="float32"&&(i=Qt({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),c=t.dataIdMap.get(i.dataId)),$D(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),a),i!=null&&t.disposeData(i.dataId),u}var AD={kernelName:du,backendName:"wasm",setupFunc:vX,kernelFunc:IX};var RD;function SX(r){RD=r.wasm.cwrap(is,null,["number","number","number","number","number","number","number","number","number","number"])}function CX(r){let{backend:e,inputs:t,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:a,size:u}=n,[c,i]=u,[l,p,m,f]=o.shape,d=[l,c,i,f],g=e.makeOutput(d,"float32");if(b.sizeFromShape(o.shape)===0)return g;let h=e.dataIdMap.get(o.dataId),x;h.dtype!=="float32"&&(x=Qt({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),h=e.dataIdMap.get(x.dataId));let v=h.id,S=e.dataIdMap.get(g.dataId).id;return RD(v,l,p,m,f,c,i,s?1:0,a?1:0,S),x!=null&&e.disposeData(x.dataId),g}var DD={kernelName:is,backendName:"wasm",setupFunc:SX,kernelFunc:CX};var FD;function TX(r){FD=r.wasm.cwrap(fu,null,["number","number","number","array","array","boolean"])}function NX(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=t.makeOutput(o.shape,"float32"),c=t.dataIdMap.get(o.dataId),i;return c.dtype!=="float32"&&(i=Qt({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),c=t.dataIdMap.get(i.dataId)),FD(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),a),i!=null&&t.disposeData(i.dataId),u}var OD={kernelName:fu,backendName:"wasm",setupFunc:TX,kernelFunc:NX};var PD;function _X(r){PD=r.wasm.cwrap(cs,null,["number","array","number","array","number","number"])}function kX(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dims:s}=n,a=b.parseAxisParam(s,o.shape);if(o.shape.length===0)return Hi({inputs:{x:o},backend:t});let u=t.makeOutput(o.shape,o.dtype),c=t.dataIdMap.get(o.dataId).id,i=t.dataIdMap.get(u.dataId).id,l=new Uint8Array(new Int32Array(a).buffer),p=new Uint8Array(new Int32Array(o.shape).buffer);PD(c,l,a.length,p,o.shape.length,i);let m=ot({inputs:{x:u},attrs:{shape:o.shape},backend:t});return t.disposeData(u.dataId),m}var MD={kernelName:cs,backendName:"wasm",kernelFunc:kX,setupFunc:_X};var BD;function EX(r){BD=r.wasm.cwrap(Is,null,["number","number","number","number","number","number","number","number","array","number","number"])}function $X(r){let{inputs:e,backend:t,attrs:n}=r,{image:o}=e,{radians:s,fillValue:a,center:u}=n,c=t.makeOutput(o.shape,o.dtype),i=t.dataIdMap.get(o.dataId).id,l=t.dataIdMap.get(c.dataId).id,[p,m,f,d]=o.shape,[g,h]=T.getImageCenter(u,m,f),x=a===0,v=255,S=typeof a=="number"?[a,a,a,x?0:v]:[...a,v],N=new Uint8Array(new Int32Array(S).buffer);return BD(i,p,m,f,d,s,g,h,N,S.length,l),c}var LD={kernelName:Is,backendName:"wasm",kernelFunc:$X,setupFunc:EX};var UD=K(za);var VD=K(Wn);var WD;function AX(r){WD=r.wasm.cwrap(ls,null,["number","number","number","number","number","number","array","number","number"])}function RX(r){let{backend:e,inputs:t,attrs:n}=r,{indices:o,updates:s}=t,{shape:a}=n,u=e.makeOutput(a,s.dtype);if(b.sizeFromShape(a)===0)return u;let{sliceRank:c,numUpdates:i,sliceSize:l,strides:p,outputSize:m}=lo.calculateShapes(s,o,a),d=e.dataIdMap.get(o.dataId).id,h=e.dataIdMap.get(s.dataId).id,x=new Uint8Array(new Int32Array(p).buffer),v=e.dataIdMap.get(u.dataId).id;return WD(d,h,Q[s.dtype],c,i,l,x,m,v),u}var GD={kernelName:ls,backendName:"wasm",setupFunc:AX,kernelFunc:RX};var zD;function DX(r){zD=r.wasm.cwrap(ms,null,["number","number","number","number","number","number","bool","number"])}function FX(r){let{inputs:e,backend:t,attrs:n}=r,{sortedSequence:o,values:s}=e,{side:a}=n;if(o.dtype!==s.dtype)throw new Error(`SearchSorted error: sorted_sequence must have the same dtype as values. Got ${o.dtype} and ${s.dtype}`);let u=t.makeOutput(s.shape,"int32");function c(i){return t.dataIdMap.get(i.dataId).id}return zD(c(o),c(s),o.shape[0],o.shape[1],s.shape[1],Q[o.dtype],a==="left",c(u)),u}var HD={kernelName:ms,backendName:"wasm",setupFunc:DX,kernelFunc:FX};var qD;function OX(r){qD=r.wasm.cwrap("SelectV2",null,["number","number","number","number","number"])}function PX(r){let{inputs:e,backend:t}=r,{condition:n,t:o,e:s}=e,a=t.dataIdMap.get(n.dataId).id,u=t.dataIdMap.get(o.dataId).id,c=t.dataIdMap.get(s.dataId).id,i=t.makeOutput(o.shape,o.dtype),l=t.dataIdMap.get(i.dataId).id,p=n.shape.length,m=o.shape.length,f=p===0||p>1||m===1?1:b.sizeFromShape(o.shape.slice(1));return qD(a,u,c,f,l),i}var KD={kernelName:Ha,backendName:"wasm",kernelFunc:PX,setupFunc:OX};var jD=K(qa);var XD;function MX(r){XD=r.wasm.cwrap(Gn,null,["number","number"])}function BX(r){let{backend:e,inputs:{x:t}}=r,n=e.dataIdMap.get(t.dataId).id,o=e.makeOutput(t.shape,t.dtype),s=e.dataIdMap.get(o.dataId).id;return b.sizeFromShape(o.shape)===0||XD(n,s),o}var YD={kernelName:"Sigmoid",backendName:"wasm",setupFunc:MX,kernelFunc:BX};var QD=K(Xa);var JD=K(Ka);var ZD=K(ja);var eF=K(Ya);function LX(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,paddings:a}=n,u=b.sizeFromShape(s),c=[[0,0]];c.push(...a);for(let A=1+s.length;A<o.shape.length;++A)c.push([0,0]);let i=Xd.kernelFunc({inputs:{x:o},backend:t,attrs:{paddings:c,constantValue:0}}),l=T.getReshaped(i.shape,s,u,!1),p=T.getPermuted(l.length,s.length,!1),m=T.getReshapedPermuted(i.shape,s,u,!1),g=ot({inputs:{x:i},backend:t,attrs:{shape:l}}),v=wr({inputs:{x:g},backend:t,attrs:{perm:p}}),k=ot({inputs:{x:v},backend:t,attrs:{shape:m}});return t.disposeData(i.dataId),t.disposeData(g.dataId),t.disposeData(v.dataId),k}var tF={kernelName:Qa,backendName:"wasm",kernelFunc:LX};var rF;function UX(r){rF=r.wasm.cwrap("SparseFillEmptyRows","number",["number","number","number","number","number","number","number","number","number","number","number","number"])}function VX(r){let{backend:e,inputs:t}=r,{indices:n,values:o,denseShape:s,defaultValue:a}=t,u=n.shape[0],c=n.shape[1],i=e.readSync(s.dataId)[0],l=[u+i,c],p=e.dataIdMap.get(n.dataId).id,m=e.dataIdMap.get(o.dataId).id,f=e.dataIdMap.get(a.dataId).id,d=e.makeOutput(l,n.dtype),g=e.dataIdMap.get(d.dataId).id,h=e.makeOutput(l.slice(0,1),o.dtype),x=e.dataIdMap.get(h.dataId).id,v=e.makeOutput([i],"bool"),S=e.dataIdMap.get(v.dataId).id,N=e.makeOutput([u],n.dtype),k=e.dataIdMap.get(N.dataId).id,A=e.makeOutput([4],"int32"),R=e.dataIdMap.get(A.dataId).id,D=rF(p,m,Q[o.dtype],u,i,c,f,g,x,S,k,R),M=e.readSync(A.dataId),B;switch(M[0]){case 1:{B=T.getSparseFillEmptyRowsIndicesDenseShapeMismatch(M[1]);break}case 2:{B=T.getSparseFillEmptyRowsNegativeIndexErrorMessage(M[1],M[2]);break}case 3:B=T.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(M[1],M[2],M[3]);break;default:B=""}if(e.disposeData(A.dataId),B)throw e.disposeData(d.dataId),e.disposeData(h.dataId),e.disposeData(v.dataId),e.disposeData(N.dataId),new Error(B);let V=d,G=h;return D!==l[0]&&(V=$r({inputs:{x:d},attrs:{begin:0,size:[D,c]},backend:e}),G=$r({inputs:{x:h},attrs:{begin:0,size:D},backend:e}),e.disposeData(d.dataId),e.disposeData(h.dataId)),[V,G,v,N]}var nF={kernelName:Za,backendName:"wasm",setupFunc:UX,kernelFunc:VX};var oF;function WX(r){oF=r.wasm.cwrap(gs,null,["number","number","number","number","number","number","number"])}function GX(r){let{backend:e,inputs:t}=r,{inputIndices:n,inputShape:o,newShape:s}=t;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=e.dataIdMap.get(n.dataId).id,u=e.dataIdMap.get(o.dataId).id,c=e.dataIdMap.get(s.dataId).id,i=n.shape[0],l=b.sizeFromShape(s.shape),p=e.makeOutput([i,l],n.dtype),m=e.dataIdMap.get(p.dataId).id,f=e.makeOutput([l],s.dtype),d=e.dataIdMap.get(f.dataId).id,g=e.makeOutput([3],"int32"),h=e.dataIdMap.get(g.dataId).id;oF(a,u,c,i,m,d,h);let x=e.readSync(g.dataId),v;switch(x[0]){case 0:{v=T.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(x[1],x[2]);break}case 1:{v=T.getSparseReshapeNegativeOutputDimErrorMessage(x[1],x[2]);break}case 2:v=T.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage();break;case 3:{let S=Array.from(e.readSync(o.dataId)),N=Array.from(e.readSync(f.dataId));v=T.getSparseReshapeInputOutputMultipleErrorMessage(S,N);break}case 4:{let S=Array.from(e.readSync(o.dataId)),N=Array.from(e.readSync(f.dataId));v=T.getSparseReshapeInputOutputMismatchErrorMessage(S,N);break}default:v=""}if(e.disposeData(g.dataId),v)throw e.disposeData(p.dataId),e.disposeData(f.dataId),new Error(v);return[p,f]}var sF={kernelName:gs,backendName:"wasm",setupFunc:WX,kernelFunc:GX};var aF;function Yd(r){aF=r.wasm.cwrap("SparseSegmentReduction",null,["number","number","number","number","number","number","number","number","number"])}function Qd(r,e){let{backend:t,inputs:n}=r,{data:o,indices:s,segmentIds:a}=n,u=s.shape[0],c=t.readSync(a.dataId,u-1,u)[0],l=u>0?c+1:0;if(l<0)throw new Error(T.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let p=o.shape.slice();p[0]=l;let m=t.dataIdMap.get(o.dataId).id,f=t.dataIdMap.get(s.dataId).id,d=t.dataIdMap.get(a.dataId).id,g=t.makeOutput(p,o.dtype),h=t.dataIdMap.get(g.dataId).id,x=t.makeOutput([4],"int32"),v=t.dataIdMap.get(x.dataId).id;aF(m,Q[o.dtype],o.shape[0],f,d,h,v,e,0);let S=t.readSync(x.dataId),N;switch(S[0]){case 0:{N=T.getSparseSegmentReductionNegativeSegmentIdsErrorMessage();break}case 1:{N=T.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage();break}case 2:N=T.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(S[1],S[2]);break;case 3:N=T.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(S[1],S[2],S[3]);break;default:N=""}if(t.disposeData(x.dataId),N)throw t.disposeData(g.dataId),new Error(N);return g}function zX(r){return Qd(r,!0)}var iF={kernelName:ei,backendName:"wasm",setupFunc:Yd,kernelFunc:zX};function HX(r){return Qd(r,!1)}var uF={kernelName:ti,backendName:"wasm",setupFunc:Yd,kernelFunc:HX};var cF;function qX(r){cF=r.wasm.cwrap(xs,null,["number","number","number","number","number","number","number","number","array","number","number"])}function KX(r){let{backend:e,inputs:t,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:a}=t,{outputShape:u}=n,c=e.makeOutput(u,a.dtype);if(b.sizeFromShape(u)===0)return c;let{sliceRank:i,numUpdates:l,sliceSize:p,strides:m,outputSize:f}=T.calculateShapes(s,o,u),d=e.dataIdMap.get(o.dataId).id,g=e.dataIdMap.get(s.dataId).id,h=e.dataIdMap.get(a.dataId).id,x=new Uint8Array(new Int32Array(m).buffer),v=e.dataIdMap.get(c.dataId).id;return cF(d,g,s.shape.length,h,Q[a.dtype],i,l,p,x,f,v),c}var lF={kernelName:xs,backendName:"wasm",setupFunc:qX,kernelFunc:KX};function jX(r){let{inputs:e,attrs:t,backend:n}=r,{x:o}=e,{numOrSizeSplits:s,axis:a}=t,u=b.parseAxisParam(a,o.shape)[0],c=T.prepareSplitSize(o,s,u),i=new Array(o.shape.length).fill(0),l=o.shape.slice();return c.map(p=>{let m=[...l];m[u]=p;let f=$r({inputs:{x:o},attrs:{begin:i,size:m},backend:n});return i[u]+=p,f})}var pF={kernelName:Ja,backendName:"wasm",kernelFunc:jX};var mF=K(zn);var fF=K(Pc);var XX=!0,dF=xe(Hn,XX);var hF;function YX(r){hF=r.wasm.cwrap(vs,null,["number","number","number","number"])}function QX(r){let{backend:e,inputs:t,attrs:n}=r,{alpha:o}=n,{x:s}=t,a=e.dataIdMap.get(s.dataId).id,u=e.makeOutput(s.shape,s.dtype),c=e.dataIdMap.get(u.dataId).id;return hF(a,o,Q[s.dtype],c),u}var gF={kernelName:vs,backendName:"wasm",setupFunc:YX,kernelFunc:QX};var xF;function JX(r){xF=r.wasm.cwrap(ys,null,["number","array","number","array","array","array","array","array","number","number"])}function ZX(r){let{backend:e,inputs:t,attrs:n}=r,{x:o}=t,{begin:s,end:a,strides:u,beginMask:c,endMask:i,ellipsisMask:l,newAxisMask:p,shrinkAxisMask:m}=n,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:v,end:S,strides:N}=rt.sliceInfo(o.shape,s,a,u,c,i,l,p,m),k;if(g)k=ot({inputs:{x:o},backend:e,attrs:{shape:d}});else if(h||x){b.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let A=rt.computeOutShape(v,S,N),R=$r({inputs:{x:o},backend:e,attrs:{begin:v,size:A}});k=ot({inputs:{x:R},backend:e,attrs:{shape:d}}),e.disposeData(R.dataId)}else{let A=e.makeOutput(f,"float32"),R=e.dataIdMap.get(o.dataId).id,D=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),M=new Uint8Array(new Int32Array(v).buffer),B=new Uint8Array(new Int32Array(S).buffer),V=new Uint8Array(new Int32Array(N).buffer),G=new Uint8Array(new Int32Array(f).buffer),Z=new Uint8Array(new Int32Array(b.computeStrides(f)).buffer),ae=e.dataIdMap.get(A.dataId).id;xF(R,D,o.shape.length,M,B,V,G,Z,f.length,ae),k=ot({inputs:{x:A},backend:e,attrs:{shape:d}}),e.disposeData(A.dataId)}return k}var yF={kernelName:ys,backendName:"wasm",setupFunc:JX,kernelFunc:ZX};function e5(r){let{backend:e,inputs:t,attrs:n}=r,{data:o,dataSplits:s}=t,{separator:a,nGramWidths:u,leftPad:c,rightPad:i,padWidth:l,preserveShortSequences:p}=n,m=e.readSync(o.dataId),f=e.readSync(s.dataId),[d,g]=ql(m,f,a,u,c,i,l,p),h=e.makeOutput([d.length],"string"),x=e.dataIdMap.get(h.dataId);x.stringBytes=d;let v=e.makeOutput(s.shape,"int32");return e.typedArrayFromHeap(v).set(g),[h,v]}var bF={kernelName:ni,backendName:"wasm",kernelFunc:e5};function t5(r){let{backend:e,inputs:t,attrs:n}=r,{input:o,delimiter:s}=t,{skipEmpty:a}=n,u=e.readSync(o.dataId),c=e.readSync(s.dataId),[i,l,p]=Kl(u,c[0],a),m=l.length,f=e.makeOutput([m,2],"int32");e.typedArrayFromHeap(f).set(i);let g=e.makeOutput([m],"string"),h=e.dataIdMap.get(g.dataId);h.stringBytes=l;let x=e.makeOutput([2],"int32");return e.typedArrayFromHeap(x).set(p),[f,g,x]}var wF={kernelName:oi,backendName:"wasm",kernelFunc:t5};function r5(r){let{backend:e,inputs:t,attrs:n}=r,{input:o}=t,{numBuckets:s}=n,a=e.readSync(o.dataId),u=jl(a,s),c=e.makeOutput(o.shape,"int32");return e.typedArrayFromHeap(c).set(u),c}var vF={kernelName:si,backendName:"wasm",kernelFunc:r5};var n5=!0,IF=xe(qn,n5);var SF;function o5(r){SF=r.wasm.cwrap(ds,null,["number","number","number","number"])}function s5(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,c=u,i=a,{transposed:l,axes:p,originalAxes:m,inputWasTransposed:f}=Gt(a,o,e),d=p;if(f){let S=e.dataIdMap.get(l.dataId).id;S!==u&&(i=l,c=S,d=T.getInnerMostAxes(d.length,i.shape.length))}T.assertAxesAreInnerMostDims("sum",d,i.shape.length);let[g,h]=T.computeOutAndReduceShapes(i.shape,d),x=b.sizeFromShape(h),v=e.makeOutput(g,i.dtype);if(b.sizeFromShape(i.shape)!==0){let S=e.dataIdMap.get(v.dataId).id;SF(c,x,Q[v.dtype],S)}if(f&&e.disposeData(l.dataId),s){let S=T.expandShapeToKeepDim(v.shape,m);v.shape=S}return v}var CF={kernelName:ds,backendName:"wasm",setupFunc:o5,kernelFunc:s5};var TF=K(ai);var NF=K(ii);var _F;function a5(r){_F=r.wasm.cwrap(ps,null,["number","number","number","number","number","number","array","number","number","number"])}function i5(r){let{backend:e,inputs:t,attrs:n}=r,{tensor:o,indices:s,updates:a}=t,{}=n,u=e.makeOutput(o.shape,o.dtype);if(b.sizeFromShape(o.shape)===0)return u;let{sliceRank:c,numUpdates:i,sliceSize:l,strides:p,outputSize:m}=lo.calculateShapes(a,s,o.shape),d=e.dataIdMap.get(s.dataId).id,h=e.dataIdMap.get(a.dataId).id,v=e.dataIdMap.get(o.dataId).id,S=new Uint8Array(new Int32Array(p).buffer),N=e.dataIdMap.get(u.dataId).id;return _F(d,h,Q[a.dtype],c,i,l,S,m,N,v),u}var kF={kernelName:ps,backendName:"wasm",setupFunc:a5,kernelFunc:i5};var EF;function u5(r){EF=r.wasm.cwrap(tn,null,["number","array","number","array","number","number"])}function c5(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,s=t.dataIdMap.get(o.dataId).id,{reps:a}=n,u=new Array(o.shape.length);for(let m=0;m<u.length;m++)u[m]=o.shape[m]*a[m];let c=new Uint8Array(new Int32Array(o.shape).buffer),i=new Uint8Array(new Int32Array(u).buffer),l=t.makeOutput(u,o.dtype),p=t.dataIdMap.get(l.dataId).id;return EF(s,c,o.shape.length,i,u.length,Q[l.dtype],p),l}var $F={kernelName:tn,backendName:"wasm",setupFunc:u5,kernelFunc:c5};var AF;function l5(r){AF=r.wasm.cwrap(bs,null,["number","array","number","number","number","bool","number","number"])}var p5=({inputs:r,backend:e,attrs:t})=>{let{x:n}=r,{k:o,sorted:s}=t,a=e.dataIdMap.get(n.dataId).id,u=new Uint8Array(new Int32Array(n.shape).buffer),c=n.shape.slice();c[c.length-1]=o;let i=e.makeOutput(c,n.dtype),l=e.dataIdMap.get(i.dataId).id,p=e.makeOutput(c,"int32"),m=e.dataIdMap.get(p.dataId).id;return AF(a,u,n.shape.length,Q[n.dtype],o,s,l,m),[i,p]},RF={kernelName:bs,backendName:"wasm",setupFunc:l5,kernelFunc:p5};var DF;function m5(r){DF=r.wasm.cwrap(ws,null,["number","number","bool","number","number","number","number","number","number","array","number","array","number","number","number","number","number"])}function f5(r){let{backend:e,inputs:t,attrs:n}=r,{image:o,transforms:s}=t,{interpolation:a,fillMode:u,fillValue:c,outputShape:i}=n,[l,p,m,f]=o.shape,[d,g]=i??[p,m],h=[l,d,g,f],x=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),v=new Uint8Array(new Int32Array(b.computeStrides(h)).buffer),S=e.makeOutput(h,o.dtype),N=e.dataIdMap.get(S.dataId).id,A=e.dataIdMap.get(o.dataId).id,D=e.dataIdMap.get(s.dataId).id,M=a==="nearest"?1:2,B;switch(u){case"constant":B=1;break;case"reflect":B=2;break;case"wrap":B=3;break;case"nearest":B=4;break;default:B=1;break}return DF(A,D,s.shape[0]>1,l,d,g,f,m,p,x,o.shape.length-1,v,h.length-1,M,B,c,N),S}var FF={kernelName:ws,backendName:"wasm",setupFunc:m5,kernelFunc:f5};function d5(r){let{inputs:e,attrs:t,backend:n}=r,{axis:o}=t,{x:s}=e,{outputValues:a,outputShape:u,indices:c}=Yl(n.readSync(s.dataId),o,s.shape,s.dtype);return[n.makeOutput(u,s.dtype,void 0,a),n.makeOutput([c.length],"int32",void 0,c)]}var OF={kernelName:ui,backendName:"wasm",kernelFunc:d5};function h5(r){let{inputs:e,backend:t,attrs:n}=r,{value:o}=e,{axis:s}=n;s<0&&(s+=o.shape.length);let a=o.shape[s],u=o.shape.length,c=new Array(u-1),i=0;for(let f=0;f<u;f++)f!==s&&(c[i++]=o.shape[f]);let l=new Array(a),p=new Array(u).fill(0),m=o.shape.slice();m[s]=1;for(let f=0;f<l.length;f++)p[s]=f,l[f]=$r({inputs:{x:o},attrs:{begin:p,size:m},backend:t});return l.map(({dataId:f,dtype:d})=>({dataId:f,dtype:d,shape:c}))}var PF={kernelName:ci,backendName:"wasm",kernelFunc:h5};function g5(r){let{inputs:{x:e},backend:t}=r,n=t.makeOutput(e.shape,e.dtype);return t.typedArrayFromHeap(n).fill(0),n}var MF={kernelName:li,backendName:"wasm",kernelFunc:g5};var x5=[I$,S$,C$,T$,N$,k$,D$,O$,P$,M$,B$,L$,U$,V$,W$,z$,Y$,q$,j$,Z$,tA,nA,oA,sA,aA,iA,cA,lA,mA,dA,gA,yA,wA,vA,IA,CA,NA,kA,$A,RA,FA,PA,BA,UA,WA,GA,HA,qA,KA,jA,XA,YA,QA,ZA,eR,tR,nR,sR,iR,cR,pR,mR,fR,E$,dR,hR,gR,yR,bR,wR,IR,CR,SR,TR,NR,_R,kR,$R,RR,FR,OR,MR,LR,VR,GR,HR,KR,XR,YR,JR,rD,nD,oD,sD,iD,cD,pD,mD,dD,hD,gD,Xd,yD,wD,ID,SD,CD,TD,ND,_D,Q$,ED,AD,DD,OD,MD,LD,UD,VD,GD,HD,KD,jD,YD,QD,JD,ZD,eA,eD,eF,tF,nF,sF,iF,uF,lF,pF,mF,fF,dF,gF,yF,bF,wF,vF,IF,CF,TF,NF,kF,$F,RF,FF,A$,OF,PF,MF];for(let r of x5)xu(r);var zv=$();zv.registerFlag("WASM_HAS_SIMD_SUPPORT",async()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]))}catch{return!1}});zv.registerFlag("WASM_HAS_MULTITHREAD_SUPPORT",async()=>{if(zv.get("IS_NODE"))return!1;try{return new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}});var Jv=ru(VF()),KF=ru(GF()),Zv=ru(zF());var HF=Jv.default||Jv,y5=Zv.default||Zv,ap=class extends Yr{constructor(e){super(),this.wasm=e,this.dataIdNextNumber=1,this.wasm.tfjs.initWithThreadsCount(I5),S5=this.wasm.tfjs.getThreadsCount(),this.dataIdMap=new vo(this,Tr())}write(e,t,n){let o={id:this.dataIdNextNumber++};return this.move(o,e,t,n,1),o}numDataIds(){return this.dataIdMap.numDataIds()}async time(e){let t=b.now();return e(),{kernelMs:b.now()-t}}move(e,t,n,o,s){let a=this.dataIdNextNumber++;if(o==="string"){let l=t;this.dataIdMap.set(e,{id:a,stringBytes:l,shape:n,dtype:o,memoryOffset:null,refCount:s});return}let u=b.sizeFromShape(n),c=u*b.bytesPerElement(o),i=this.wasm._malloc(c)>>>0;this.dataIdMap.set(e,{id:a,memoryOffset:i,shape:n,dtype:o,refCount:s}),this.wasm.tfjs.registerTensor(a,u,i),t!=null&&this.wasm.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,c),i)}async read(e){return this.readSync(e)}readSync(e,t,n){let{memoryOffset:o,dtype:s,shape:a,stringBytes:u}=this.dataIdMap.get(e);if(s==="string")return(t==null||t===0)&&(n==null||n>=u.length)?u:u.slice(t,n);t=t||0,n=n||b.sizeFromShape(a);let c=b.bytesPerElement(s),i=this.wasm.HEAPU8.slice(o+t*c,o+n*c);return w5(i.buffer,s)}disposeData(e,t=!1){if(this.dataIdMap.has(e)){let n=this.dataIdMap.get(e);if(n.refCount--,!t&&n.refCount>0)return!1;this.wasm._free(n.memoryOffset),this.wasm.tfjs.disposeData(n.id),this.dataIdMap.delete(e)}return!0}refCount(e){return this.dataIdMap.has(e)?this.dataIdMap.get(e).refCount:0}incRef(e){let t=this.dataIdMap.get(e);t!=null&&t.refCount++}floatPrecision(){return 32}getMemoryOffset(e){return this.dataIdMap.get(e).memoryOffset}dispose(){this.wasm.tfjs.dispose(),"PThread"in this.wasm&&this.wasm.PThread.terminateAllThreads(),this.wasm=null}memory(){return{unreliable:!1}}makeOutput(e,t,n,o){let s;if(n==null)s=this.write(o??null,e,t);else{let a=this.dataIdNextNumber++;s={id:a},this.dataIdMap.set(s,{id:a,memoryOffset:n,shape:e,dtype:t,refCount:1});let u=b.sizeFromShape(e);this.wasm.tfjs.registerTensor(a,u,n)}return{dataId:s,shape:e,dtype:t}}typedArrayFromHeap({shape:e,dtype:t,dataId:n}){let o=this.wasm.HEAPU8.buffer,{memoryOffset:s}=this.dataIdMap.get(n),a=b.sizeFromShape(e);switch(t){case"float32":return new Float32Array(o,s,a);case"int32":return new Int32Array(o,s,a);case"bool":return new Uint8Array(o,s,a);default:throw new Error(`Unknown dtype ${t}`)}}};function b5(r){return(e,t)=>(b.fetch(r,{credentials:"same-origin"}).then(n=>{n.ok||e.env.a(`failed to load wasm binary file at '${r}'`),n.arrayBuffer().then(o=>{WebAssembly.instantiate(o,e).then(s=>{t(s.instance,s.module)})})}),{})}function qF(r,e,t){if(Qv!=null)return Qv;let n="tfjs-backend-wasm.wasm";return r&&e?n="tfjs-backend-wasm-threaded-simd.wasm":r&&(n="tfjs-backend-wasm-simd.wasm"),sp!=null&&sp[n]!=null?sp[n]:t+n}async function jF(){let[r,e]=await Promise.all([$().getAsync("WASM_HAS_SIMD_SUPPORT"),$().getAsync("WASM_HAS_MULTITHREAD_SUPPORT")]);return new Promise((t,n)=>{let o={};o.locateFile=(u,c)=>{if(u.endsWith(".worker.js")){let i=KF.wasmWorkerContents.replace(/\n/g,"\\n"),l=new Blob([i],{type:"application/javascript"});return URL.createObjectURL(l)}return u.endsWith(".wasm")?qF(r,e,op??c):c+u},XF&&(o.instantiateWasm=b5(qF(r,e,op??"")));let s=!1;o.onAbort=()=>{if(s||eh)return;eh=!0,n({message:"Make sure the server can serve the `.wasm` file relative to the bundled js file. For more details see https://github.com/tensorflow/tfjs/blob/master/tfjs-backend-wasm/README.md#using-bundlers"})};let a;e&&r&&Qv==null?(o.mainScriptUrlOrBlob=new Blob(["var WasmBackendModuleThreadedSimd = "+HF.toString()],{type:"text/javascript"}),a=HF(o)):a=y5(o),a.then(u=>{s=!0,eh=!1;let c=null;u.tfjs={init:u.cwrap("init",null,[]),initWithThreadsCount:u.cwrap("init_with_threads_count",null,["number"]),getThreadsCount:u.cwrap("get_threads_count","number",[]),registerTensor:u.cwrap("register_tensor",null,["number","number","number"]),disposeData:u.cwrap("dispose_data",c,["number"]),dispose:u.cwrap("dispose",c,[])},t({wasm:u})}).catch(n)})}function w5(r,e){switch(e){case"float32":return new Float32Array(r);case"int32":return new Int32Array(r);case"bool":return new Uint8Array(r);default:throw new Error(`Unknown dtype ${e}`)}}var v5=["tfjs-backend-wasm.wasm","tfjs-backend-wasm-simd.wasm","tfjs-backend-wasm-threaded-simd.wasm"],Qv=null,op=null,sp={},eh=!1,XF=!1;function YF(r,e=!1){if(eh)throw new Error("The WASM backend was already initialized. Make sure you call `setWasmPaths()` before you call `tf.setBackend()` or `tf.ready()`");if(typeof r=="string")op=r;else{sp=r;let t=v5.filter(n=>sp[n]==null);if(t.length>0)throw new Error(`There were no entries found for the following binaries: ${t.join(",")}. Please either call setWasmPaths with a map providing a path for each binary, or with a string indicating the directory where all the binaries can be found.`)}XF=e}var I5=-1,S5=-1;var C5=2;qc("wasm",async()=>{let{wasm:r}=await jF();return new ap(r)},C5);var yY=ru(hO()),ph=21,fI=22050,xO=2,mh=256,bY=Math.floor(fI/mh),wY=bY*xO,vY=fI*xO-mh,tct=mh/fI*(wY-vY/mh)+.0018,pI=87,IY=3;var SY=88,rct=SY*IY,gO=r=>12*(Math.log2(r)-Math.log2(440))+69;function CY(r){return r.length===0?null:r.reduce((e,t,n)=>r[e]>t?e:n,-1)}function TY(r,e){let t=[],n=[];for(let o=0;o<r.length;o++)for(let s=0;s<r[o].length;s++)r[o][s]>e&&(t.push(o),n.push(s));return[t,n]}function NY(r){let[e,t,n]=r.reduce((a,u)=>{let[c,i,l]=u.reduce((p,m)=>[p[0]+m,p[1]+m*m,p[2]+1],[0,0,0]);return[a[0]+c,a[1]+i,a[2]+l]},[0,0,0]),o=e/n,s=Math.sqrt(1/(n-1)*(t-e*e/n));return[o,s]}function mI(r){return r.reduce((e,t)=>Math.max(e,...t),0)}function _Y(r){let e=r[0].map(t=>t.slice());for(let t=1;t<r.length;++t)for(let n=0;n<r[0].length;++n)for(let o=0;o<r[0][0].length;++o)e[n][o]=Math.min(e[n][o],r[t][n][o]);return e}function kY(r,e=1){let t=[];for(let n=0;n<r[0].length;++n)for(let o=0;o<r.length;++o){let s=!0;for(let a=Math.max(0,o-e);s&&a<=Math.min(r.length-1,o+e);++a)a!==o&&(s=s&&r[o][n]>r[a][n]);s&&t.push([o,n])}return t}function EY(r){let e=r[0].map(t=>t.slice());for(let t=1;t<r.length;++t)for(let n=0;n<r[0].length;++n)for(let o=0;o<r[0][0].length;++o)e[n][o]=Math.max(e[n][o],r[t][n][o]);return e}function $Y(r){return r!==null}function AY(r,e,t,n){if(t){let o=gO(t)-ph;for(let s=0;s<r.length;s++)r[s].fill(0,o);for(let s=0;s<e.length;s++)e[s].fill(0,o)}if(n){let o=gO(n)-ph;for(let s=0;s<r.length;s++)r[s].fill(0,0,o);for(let s=0;s<e.length;s++)e[s].fill(0,0,o)}}function RY(r,e,t=2){let n=Array.from(Array(t).keys()).map(u=>u+1).map(u=>{let c=Array(u).fill(Array(e[0].length).fill(0)).concat(e),i=c.slice(u),l=c.slice(0,-u);if(i.length!==l.length)throw new Error(`nPlus length !== minusN length: ${i.length} !== ${l.length}`);return i.map((p,m)=>p.map((f,d)=>f-l[m][d]))}),o=_Y(n);o=o.map(u=>u.map(c=>Math.max(c,0))),o=o.map((u,c)=>c<t?u.fill(0):u);let s=mI(r),a=mI(o);return o=o.map(u=>u.map(c=>s*c/a)),EY([r,o])}function DY(r,e,t=.5,n=.3,o=5,s=!0,a=null,u=null,c=!0,i=11){let l=n;if(l===null){let[v,S]=NY(r);l=v+S}let p=r.length;AY(e,r,a,u);let m=e;s&&(m=RY(e,r));let f=m.map(v=>v.map(()=>0));kY(m).forEach(([v,S])=>{f[v][S]=m[v][S]});let[d,g]=TY(f,t);d.reverse(),g.reverse();let h=r.map(v=>v.slice()),x=d.map((v,S)=>{let N=g[S];if(v>=p-1)return null;let k=v+1,A=0;for(;k<p-1&&A<i;)h[k][N]<l?A+=1:A=0,k+=1;if(k-=A,k-v<=o)return null;for(let D=v;D<k;++D)h[D][N]=0,N<pI&&(h[D][N+1]=0),N>0&&(h[D][N-1]=0);let R=r.slice(v,k).reduce((D,M)=>D+M[N],0)/(k-v);return{startFrame:v,durationFrames:k-v,pitchMidi:N+ph,amplitude:R}}).filter($Y);if(c===!0)for(;mI(h)>l;){let[v,S]=h.reduce((M,B,V)=>{let G=CY(B);return B[G]>h[M[0]][M[1]]?[V,G]:M},[0,0]);h[v][S]=0;let N=v+1,k=0;for(;N<p-1&&k<i;)h[N][S]<l?k+=1:k=0,h[N][S]=0,S<pI&&(h[N][S+1]=0),S>0&&(h[N][S-1]=0),N+=1;let A=N-1-k;for(N=v-1,k=0;N>0&&k<i;)h[N][S]<l?k+=1:k=0,h[N][S]=0,S<pI&&(h[N][S+1]=0),S>0&&(h[N][S-1]=0),N-=1;let R=N+1+k;if(R<0)throw new Error(`iStart is not positive! value: ${R}`);if(A>=p)throw new Error(`iEnd is past end of times. (iEnd, times.length): (${A}, ${p})`);let D=r.slice(R,A).reduce((M,B)=>M+B[S],0)/(A-R);A-R<=o||x.push({startFrame:R,durationFrames:A-R,pitchMidi:S+ph,amplitude:D})}return x}var ict={...$l,loadGraphModel:A0};export{DY as outputToNotesPoly,YF as setWasmPaths,ict as tf};
