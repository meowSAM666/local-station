var Ff=Object.defineProperty;var Of=(i,t)=>{for(var e in t)Ff(i,e,{get:t[e],enumerable:!0})};var Na=class{constructor(){this.rules={A:["[A] =aa"," [ARE] =aa RR"," [AR]O=aa RR","[AR]#=E RR"," ^[AS]#=E SS","[A]WA=aa","[AW]=aa"," :[ANY]=E nn I","[A]^+#=E","#:[ALLY]=aa nn I"," [AL]#=aa nn","[AGAIN]=aa kk E nn","#:[AG]E=I kk","[A]^+:#=aa",":[A]^+ =E","[A]^%=E"," [ARR]=aa RR","[ARR]=aa RR"," :[AR] =aa RR","[AR] =E","[AR]=aa RR","[AIR]=E RR","[AI]=E","[AY]=E","[AU]=aa","#:[AL] =aa nn","#:[ALS] =aa nn SS","[ALK]=aa kk","[AL]^=aa nn"," :[ABLE]=E PP aa nn","[ABLE]=aa PP aa nn","[ANG]+=E nn kk","[A]=aa"],B:[" [BE]^#=PP I","[BEING]=PP I I nn"," [BOTH] =PP O TH"," [BUS]#=PP I SS","[BUIL]=PP I nn","[B]=PP"],C:[" [CH]^=kk","^E[CH]=kk","[CH]=CH"," S[CI]#=SS aa","[CI]A=SS","[CI]O=SS","[CI]EN=SS","[C]+=SS","[CK]=kk","[COM]%=kk aa PP","[C]=kk"],D:["#:[DED] =DD I DD",".E[D] =DD","#^:E[D] =DD"," [DE]^#=DD I"," [DO] =DD U"," [DOES]=DD aa SS"," [DOING]=DD U I nn"," [DOW]=DD aa","[DU]A=kk U","[D]=DD"],E:["#:[E] =","'^:[E] ="," :[E] =I","#[ED] =DD","#:[E]D =","[EV]ER=E FF","[E]^%=I","[ERI]#=I RR I","[ERI]=E RR I","#:[ER]#=E","[ER]#=E RR","[ER]=E"," [EVEN]=I FF E nn","#:[E]W=","@[EW]=U","[EW]=I U","[E]O=I","#:&[ES] =I SS","#:[E]S =","#:[ELY] =nn I","#:[EMENT]=PP E nn DD","[EFUL]=FF U nn","[EE]=I","[EARN]=E nn"," [EAR]^=E","[EAD]=E DD","#:[EA] =I aa","[EA]SU=E","[EA]=I","[EIGH]=E","[EI]=I"," [EYE]=aa","[EY]=I","[EU]=I U","[E]=E"],F:["[FUL]=FF U nn","[F]=FF"],G:["[GIV]=kk I FF"," [G]I^=kk","[GE]T=kk E","SU[GGES]=kk kk E SS","[GG]=kk"," B#[G]=kk","[G]+=kk","[GREAT]=kk RR E DD","#[GH]=","[G]=kk"],H:[" [HAV]=I aa FF"," [HERE]=I I RR"," [HOUR]=aa EE","[HOW]=I aa","[H]#=I","[H]="],I:[" [IN]=I nn"," [I] =aa","[IN]D=aa nn","[IER]=I E","#:R[IED] =I DD","[IED] =aa DD","[IEN]=I E nn","[IE]T=aa E"," :[I]%=aa","[I]%=I","[IE]=I","[I]^+:#=I","[IR]#=aa RR","[IZ]%=aa SS","[IS]%=aa SS","[I]D%=aa","+^[I]^+=I","[I]T%=aa","#^:[I]^+=I","[I]^+=aa","[IR]=E","[IGH]=aa","[ILD]=aa nn DD","[IGN] =aa nn","[IGN]^=aa nn","[IGN]%=aa nn","[IQUE]=I kk","[I]=I"],J:["[J]=kk"],K:[" [K]N=","[K]=kk"],L:["[LO]C#=nn O","L[L]=","#^:[L]%=aa nn","[LEAD]=nn I DD","[L]=nn"],M:["[MOV]=PP U FF","[M]=PP"],N:["E[NG]+=nn kk","[NG]R=nn kk","[NG]#=nn kk","[NGL]%=nn kk aa nn","[NG]=nn","[NK]=nn kk"," [NOW] =nn aa","[N]=nn"],O:["[OF] =aa FF","[OROUGH]=E O","#:[OR] =E","#:[ORS] =E SS","[OR]=aa RR"," [ONE]=FF aa nn","[OW]=O"," [OVER]=O FF E","[OV]=aa FF","[O]^%=O","[O]^EN=O","[O]^I#=O","[OL]D=O nn","[OUGHT]=aa DD","[OUGH]=aa FF"," [OU]=aa","H[OU]S#=aa","[OUS]=aa SS","[OUR]=aa RR","[OULD]=U DD","^[OU]^L=aa","[OUP]=U OO","[OU]=aa","[OY]=O","[OING]=O I nn","[OI]=O","[OOR]=aa RR","[OOK]=U kk","[OOD]=U DD","[OO]=U","[O]E=O","[O] =O","[OA]=O"," [ONLY]=O nn nn I"," [ONCE]=FF aa nn SS","[ON'T]=O nn DD","C[O]N=aa","[O]NG=aa"," ^:[O]N=aa","I[ON]=aa nn","#:[ON] =aa nn","#^[ON]=aa nn","[O]ST =O","[OF]^=aa FF","[OTHER]=aa TH E","[OSS] =aa SS","#^:[OM]=aa PP","[O]=aa"],P:["[PH]=FF","[PEOP]=PP I PP","[POW]=PP aa","[PUT] =PP U DD","[P]=PP"],Q:["[QUAR]=kk FF aa RR","[QU]=kk FF","[Q]=kk"],R:[" [RE]^#=RR I","[R]=RR"],S:["[SH]=SS","#[SION]=SS aa nn","[SOME]=SS aa PP","#[SUR]#=SS E","[SUR]#=SS E","#[SU]#=SS U","#[SSU]#=SS U","#[SED] =SS DD","#[S]#=SS","[SAID]=SS E DD","^[SION]=SS aa nn","[S]S=",".[S] =SS","#:.E[S] =SS","#^:##[S] =SS","#^:#[S] =SS","U[S] =SS"," :#[S] =SS"," [SCH]=SS kk","[S]C+=","#[SM]=SS PP","#[SN]'=SS aa nn","[S]=SS"],T:[" [THE] =TH aa","[TO] =DD U","[THAT] =TH aa DD"," [THIS] =TH I SS"," [THEY]=TH E"," [THERE]=TH E RR","[THER]=TH E","[THEIR]=TH E RR"," [THAN] =TH aa nn"," [THEM] =TH E PP","[THESE] =TH I SS"," [THEN]=TH E nn","[THROUGH]=TH RR U","[THOSE]=TH O SS","[THOUGH] =TH O"," [THUS]=TH aa SS","[TH]=TH","#:[TED] =DD I DD","S[TI]#N=CH","[TI]O=SS","[TI]A=SS","[TIEN]=SS aa nn","[TUR]#=CH E","[TU]A=CH U"," [TWO]=DD U","[T]=DD"],U:[" [UN]I=I U nn"," [UN]=aa nn"," [UPON]=aa PP aa nn","@[UR]#=U RR","[UR]#=I U RR","[UR]=E","[U]^ =aa","[U]^^=aa","[UY]=aa"," G[U]#=","G[U]%=","G[U]#=FF","#N[U]=I U","@[U]=I","[U]=I U"],V:["[VIEW]=FF I U","[V]=FF"],W:[" [WERE]=FF E","[WA]S=FF aa","[WA]T=FF aa","[WHERE]=FF E RR","[WHAT]=FF aa DD","[WHOL]=I O nn","[WHO]=I U","[WH]=FF","[WAR]=FF aa RR","[WOR]^=FF E","[WR]=RR","[W]=FF"],X:[" [X]=SS","[X]=kk SS"],Y:["[YOUNG]=I aa nn"," [YOU]=I U"," [YES]=I E SS"," [Y]=I","#^:[Y] =I","#^:[Y]I=I"," :[Y] =aa"," :[Y]#=aa"," :[Y]^+:#=I"," :[Y]^#=I","[Y]=I"],Z:["[Z]=SS"]};let t={"#":"[AEIOUY]+",".":"[BDVGJLMNRWZ]","%":"(?:ER|E|ES|ED|ING|ELY)","&":"(?:[SCGZXJ]|CH|SH)","@":"(?:[TSRDLZNJ]|TH|CH|SH)","^":"[BCDFGHJKLMNPQRSTVWXZ]","+":"[EIY]",":":"[BCDFGHJKLMNPQRSTVWXZ]*"," ":"\\b"};Object.keys(this.rules).forEach(e=>{this.rules[e]=this.rules[e].map(n=>{let s=n.indexOf("["),r=n.indexOf("]"),a=n.indexOf("="),o=n.substring(0,s),l=n.substring(s+1,r),c=n.substring(r+1,a),h=n.substring(a+1),d={regex:"",move:0,visemes:[]},u="";u+=[...o].map(m=>t[m]||m).join("");let f=[...l];return f[0]=f[0].toLowerCase(),u+=f.join(""),d.move=f.length,u+=[...c].map(m=>t[m]||m).join(""),d.regex=new RegExp(u),h.length&&h.split(" ").forEach(m=>{d.visemes.push(m)}),d})}),this.visemeDurations={aa:.95,E:.9,I:.92,O:.96,U:.95,PP:1.08,SS:1.23,TH:1,DD:1.05,FF:1,kk:1.21,nn:.88,RR:.88,DD:1.05,sil:1},this.specialDurations={" ":1,",":3,"-":.5,"'":.5},this.digits=["oh","one","two","three","four","five","six","seven","eight","nine"],this.ones=["","one","two","three","four","five","six","seven","eight","nine"],this.tens=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"],this.teens=["ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],this.decades={20:"twenties",30:"thirties",40:"forties",50:"fifties",60:"sixties",70:"seventies",80:"eighties",90:"nineties"},this.ordinals={1:"first",2:"second",3:"third",4:"fourth",5:"fifth",6:"sixth",7:"seventh",8:"eighth",9:"ninth",10:"tenth",11:"eleventh",12:"twelfth",13:"thirteenth",14:"fourteenth",15:"fifteenth",16:"sixteenth",17:"seventeeth",18:"eighteenth",19:"nineteenth",20:"twentieth",30:"thirtieth",40:"fortieth",50:"fiftieth",60:"sixtieth",70:"seventieth",80:"eightieth",90:"ninetieth"},this.symbols={"%":"percent","\u20AC":"euros","&":"and","+":"plus",$:"dollars"},this.symbolsReg=/[%€&\+\$]/g}convert_digit_by_digit(t){t=String(t).split("");let e="";for(let n=0;n<t.length;n++)e+=this.digits[t[n]]+" ";return e=e.substring(0,e.length-1),e}convert_sets_of_two(t){let e=String(t).substring(0,2),n=String(t).substring(2,4),s=this.convert_tens(e);return s+=" "+this.convert_tens(n),s}convert_millions(t){return t>=1e6?this.convert_millions(Math.floor(t/1e6))+" million "+this.convert_thousands(t%1e6):this.convert_thousands(t)}convert_thousands(t){return t>=1e3?this.convert_hundreds(Math.floor(t/1e3))+" thousand "+this.convert_hundreds(t%1e3):this.convert_hundreds(t)}convert_hundreds(t){return t>99?this.ones[Math.floor(t/100)]+" hundred "+this.convert_tens(t%100):this.convert_tens(t)}convert_tens(t){return t<10?(Number(t)!=0&&t.toString().startsWith("0")?"oh ":"")+this.ones[Number(t)]:t>=10&&t<20?this.teens[t-10]:(this.tens[Math.floor(t/10)]+" "+this.ones[t%10]).trim()}convertNumberToWords(t,e=!1){let n=parseFloat(t);if(t=="0")return"zero";if(t<0)return" minus "+this.convertNumberToWords(Math.abs(t).toString(),e).trim();if(n&&!Number.isInteger(n)){let s=n.toString().split(".");return this.convertNumberToWords(s[0],e).trim()+" point "+this.convert_digit_by_digit(s[1]).trim()}else return t.toString().startsWith("0")?this.convert_digit_by_digit(t).trim():!e&&(t<1e3&&t>99&&t%100!==0||t>1e4&&t<1e6)?this.convert_digit_by_digit(t).trim():!e&&(t>1e3&&t<2e3||t>2009&&t<3e3)?t%100!=0?this.convert_sets_of_two(t).trim():this.convert_tens(t.toString().substring(0,2)).trim()+" hundred":this.convert_millions(t).trim()}convertDecade(t){let e=parseInt(t),n=!isNaN(e)&&t.length===2,s=!isNaN(e)&&t.length>2&&e>0&&e<=3e3,r=s&&e%1e3===0?Math.floor(e/1e3):null,a=s&&!r?Math.floor(e/100):null,o=n||s?Math.floor(e%100/10)*10:null,l=[];return r?l.push(this.convertNumberToWords(r).trim(),"thousands"):(a&&l.push(this.convertNumberToWords(a).trim()),o?l.push(this.decades[o]||this.convertNumberToWords(o).trim()+"s"):a?l.push("hundreds"):l.push(t)),l.join(" ")}convertOrdinal(t){if(this.ordinals.hasOwnProperty(t))return this.ordinals[t];let e=Math.floor(t/100),n=Math.floor(t%100/10)*10,s=t%10,r=[];return e&&(r.push(this.convertNumberToWords(e).trim()),n||s?r.push("hundred"):r.push("hundredth")),n&&(s?r.push(this.convertNumberToWords(n).trim()):r.push(this.ordinals[n])),s&&r.push(this.ordinals[s]),r.join(" ")}preProcessText(t){let e=t.replace('/[#_*":;]/g',"");return e=e.replace(this.symbolsReg,n=>" "+this.symbols[n]+" "),/\d/.test(e)&&(e=e.replace(/\b(\d{2,4})[''']?\s?[sS](?=\s|[.,!?;:]|$)/g,(n,s)=>{let r=this.convertDecade(s);return r===s?n:r}),e=e.replace(/\b(\d+)\s*(st|nd|rd|th)(?=\s|[.,!?;:]|$)/gi,(n,s)=>this.convertOrdinal(Number(s))),e=e.replace(/\b(\w*?)(\d+)([A-Za-z]+)\b/g,(n,s,r,a)=>{let o=this.convertNumberToWords(r);return`${s}${o} ${a}`}).replace(/\b([A-Za-z]+)(\d+)(\w*?)\b/g,(n,s,r,a)=>{let o=this.convertNumberToWords(r);return`${s} ${o}${a}`}),e=e.replace(/-?(?:\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/g,(n,s)=>{let r=n,a=!1;return/,/.test(r)&&(r=r.replace(/,/g,""),a=!0),s&&(a=!0),this.convertNumberToWords(r,a)})),e=e.replace(/(\D)\1\1+/g,"$1$1").replaceAll("  "," ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").normalize("NFC").trim(),e}wordsToVisemes(t){let e={words:t.toUpperCase(),visemes:[],times:[],durations:[],i:0},n=0,s=[...e.words];for(;e.i<s.length;){let r=s[e.i],a=this.rules[r];if(a)for(let o=0;o<a.length;o++){let l=a[o];if((e.words.substring(0,e.i)+r.toLowerCase()+e.words.substring(e.i+1)).match(l.regex)){l.visemes.forEach(d=>{if(e.visemes.length&&e.visemes[e.visemes.length-1]===d){let u=.7*(this.visemeDurations[d]||1);e.durations[e.durations.length-1]+=u,n+=u}else{let u=this.visemeDurations[d]||1;e.visemes.push(d),e.times.push(n),e.durations.push(u),n+=u}}),e.i+=l.move;break}}else e.i++,n+=this.specialDurations[r]||0}return e}};var Gu=0,Nc=1,Vu=2;var cs=1,Hu=2,sr=3,ai=0,cn=1,Se=2,hs=0,rr=1,Uc=2,Fc=3,Oc=4,Wu=5;var us=100,Xu=101,qu=102,Yu=103,Zu=104,Ju=200,$u=201,Ku=202,ju=203,Bc=204,kc=205,Qu=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,ho=0,uo=1,fo=2,Gs=3,po=4,mo=5,go=6,_o=7,zc=0,ld=1,cd=2,Hn=0,Gc=1,Vc=2,Hc=3,Wc=4,Xc=5,qc=6,Yc=7,Sc="attached",hd="detached",Zc=300,ds=301,ar=302,Wo=303,Xo=304,Ni=1e3,ni=1001,xo=1002,sn=1003,ud=1004;var fa=1005;var Mn=1006,qo=1007;var Si=1008;var En=1009,Jc=1010,$c=1011,or=1012,Yo=1013,Un=1014,Fn=1015,On=1016,Zo=1017,Jo=1018,fs=1020,Kc=35902,jc=35899,Qc=1021,th=1022,Wn=1023,vi=1026,bi=1027,$o=1028,Ko=1029,ki=1030,jo=1031;var Qo=1033,pa=33776,ma=33777,ga=33778,_a=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37488,ll=37489,xa=37490,cl=37491,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,_l=37815,xl=37816,yl=37817,vl=37818,Ml=37819,Sl=37820,bl=37821,wl=36492,Tl=36494,El=36495,Al=36283,Rl=36284,ya=36285,Cl=36286;var Ur=2300,yo=2301,lo=2302,bc=2303,wc=2400,Tc=2401,Ec=2402;var dd=3200,eh=3201;var Il=0,fd=1,wi="",nn="srgb",ts="srgb-linear",Fr="linear",Te="srgb";var co=7680;var pd=519,md=512,gd=513,_d=514,nh=515,xd=516,yd=517,ih=518,sh=519,rh=35044;var ah="300 es",zn=2e3,Vs=2001;function Bf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=Or("canvas");return i.style.display="block",i}var eu={},Hs=null;function Br(...i){let t="THREE."+i.shift();Hs?Hs("log",t,...i):console.log(t,...i)}function Md(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Md(i);let t="THREE."+i.shift();if(Hs)Hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Md(i);let t="THREE."+i.shift();if(Hs)Hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qi(...i){let t=i.join(" ");t in eu||(eu[t]=!0,Jt(...i))}function Sd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bd={[ho]:ho,[fo]:go,[po]:po,[Gs]:mo,[uo]:uo,[go]:fo,[_o]:_o,[mo]:Gs},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=1234567,Pr=Math.PI/180,Ws=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function oh(i,t){return(i%t+t)%t}function zf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gf(i,t,e){return i!==t?(e-i)/(t-i):0}function Lr(i,t,e){return(1-e)*i+e*t}function Vf(i,t,e,n){return Lr(i,t,1-Math.exp(-e*n))}function Hf(i,t=1){return t-Math.abs(oh(i,t*2)-t)}function Wf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yf(i,t){return i+Math.random()*(t-i)}function Zf(i){return i*(.5-Math.random())}function Jf(i){i!==void 0&&(nu=i);let t=nu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $f(i){return i*Pr}function Kf(i){return i*Ws}function jf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Qf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ch(i,t){if(t.constructor===Float32Array)return i;let e=Pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hh(i,t){if(t.constructor===Float32Array)return i;let e=Pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var va={DEG2RAD:Pr,RAD2DEG:Ws,generateUUID:oi,clamp:le,euclideanModulo:oh,mapLinear:zf,inverseLerp:Gf,lerp:Lr,damp:Vf,pingpong:Hf,smoothstep:Wf,smootherstep:Xf,randInt:qf,randFloat:Yf,randFloatSpread:Zf,seededRandom:Jf,degToRad:$f,radToDeg:Kf,isPowerOfTwo:jf,ceilPowerOfTwo:Qf,floorPowerOfTwo:lh,setQuaternionFromProperEuler:tp,normalize:hh,denormalize:ch},rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*x;p<0&&(u=-u,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new N,iu=new $e,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],v=s[1],y=s[4],_=s[7],T=s[2],S=s[5],M=s[8];return r[0]=a*x+o*v+l*T,r[3]=a*p+o*y+l*S,r[6]=a*g+o*_+l*M,r[1]=c*x+h*v+d*T,r[4]=c*p+h*y+d*S,r[7]=c*g+h*_+d*M,r[2]=u*x+f*v+m*T,r[5]=u*p+f*y+m*S,r[8]=u*g+f*_+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new ne,su=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:t,whitePoint:n,transfer:Fr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var _e=ep();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Or("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},np=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jl(s[a].image)):r.push(jl(s[a]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var ip=0,Ql=new N,ln=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=Mn,a=Si,o=Wn,l=En,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=oi(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Zc;ln.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(f+1)/2,T=(g+1)/2,S=(h+u)/4,M=(d+x)/4,b=(m+p)/4;return y>_&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=M/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=M/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,x,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ci.crossVectors(n,In),Ci.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ci.crossVectors(n,In)),Ci.normalize(),Ua.crossVectors(In,Ci),s[0]=Ci.x,s[4]=Ua.x,s[8]=In.x,s[1]=Ci.y,s[5]=Ua.y,s[9]=In.y,s[2]=Ci.z,s[6]=Ua.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],y=n[7],_=n[11],T=n[15],S=s[0],M=s[4],b=s[8],I=s[12],C=s[1],L=s[5],B=s[9],H=s[13],D=s[2],V=s[6],J=s[10],W=s[14],ot=s[3],Y=s[7],nt=s[11],st=s[15];return r[0]=a*S+o*C+l*D+c*ot,r[4]=a*M+o*L+l*V+c*Y,r[8]=a*b+o*B+l*J+c*nt,r[12]=a*I+o*H+l*W+c*st,r[1]=h*S+d*C+u*D+f*ot,r[5]=h*M+d*L+u*V+f*Y,r[9]=h*b+d*B+u*J+f*nt,r[13]=h*I+d*H+u*W+f*st,r[2]=m*S+x*C+p*D+g*ot,r[6]=m*M+x*L+p*V+g*Y,r[10]=m*b+x*B+p*J+g*nt,r[14]=m*I+x*H+p*W+g*st,r[3]=v*S+y*C+_*D+T*ot,r[7]=v*M+y*L+_*V+T*Y,r[11]=v*b+y*B+_*J+T*nt,r[15]=v*I+y*H+_*W+T*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],v=l*f-c*u,y=o*f-c*d,_=o*u-l*d,T=a*f-c*h,S=a*u-l*h,M=a*d-o*h;return e*(x*v-p*y+g*_)-n*(m*v-p*T+g*S)+s*(m*y-x*T+g*M)-r*(m*_-x*S+p*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],v=e*o-n*a,y=e*l-s*a,_=e*c-r*a,T=n*l-s*o,S=n*c-r*o,M=s*c-r*l,b=h*x-d*m,I=h*p-u*m,C=h*g-f*m,L=d*p-u*x,B=d*g-f*x,H=u*g-f*p,D=v*H-y*B+_*L+T*C-S*I+M*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return t[0]=(o*H-l*B+c*L)*V,t[1]=(s*B-n*H-r*L)*V,t[2]=(x*M-p*S+g*T)*V,t[3]=(u*S-d*M-f*T)*V,t[4]=(l*C-a*H-c*I)*V,t[5]=(e*H-s*C+r*I)*V,t[6]=(p*_-m*M-g*y)*V,t[7]=(h*M-u*_+f*y)*V,t[8]=(a*B-o*C+c*b)*V,t[9]=(n*C-e*B-r*b)*V,t[10]=(m*S-x*_+g*v)*V,t[11]=(d*_-h*S-f*v)*V,t[12]=(o*I-a*L-l*b)*V,t[13]=(e*L-n*I+s*b)*V,t[14]=(x*y-m*T-p*v)*V,t[15]=(h*T-d*y+u*v)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,x=a*h,p=a*d,g=o*d,v=l*c,y=l*h,_=l*d,T=n.x,S=n.y,M=n.z;return s[0]=(1-(x+g))*T,s[1]=(f+_)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(u+g))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(m+y)*M,s[9]=(p-v)*M,s[10]=(1-(u+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,d=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,e.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===zn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===zn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},bs=new N,qn=new ee,sp=new N(0,0,0),rp=new N(1,1,1),Ci=new N,Ua=new N,In=new N,au=new ee,ou=new $e,$n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,lu=new N,ws=new $e,fi=new ee,Fa=new N,vr=new N,op=new N,lp=new $e,cu=new N(1,0,0),hu=new N(0,1,0),uu=new N(0,0,1),du={type:"added"},cp={type:"removed"},Ts={type:"childadded",child:null},tc={type:"childremoved",child:null},Pe=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new $n,n=new $e,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new ne}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(vr,Fa,this.up):fi.lookAt(Fa,vr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(fi),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pe.DEFAULT_UP=new N(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=oh(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ec(a,r,t+1/3),this.g=ec(a,r,t),this.b=ec(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return _e.workingToColorSpace(pn.copy(this),t),Math.round(le(pn.r*255,0,255))*65536+Math.round(le(pn.g*255,0,255))*256+Math.round(le(pn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=nn){_e.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Oa);let n=Lr(Ii.h,Oa.h,e),s=Lr(Ii.s,Oa.s,e),r=Lr(Ii.l,Oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Dt;Dt.NAMES=wd;var Gr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var es=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new N,pi=new N,nc=new N,mi=new N,Es=new N,As=new N,fu=new N,ic=new N,sc=new N,rc=new N,ac=new Ce,oc=new Ce,lc=new Ce,xi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),pi.subVectors(n,e),nc.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(pi),l=Yn.dot(nc),c=pi.dot(pi),h=pi.dot(nc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ac.setScalar(0),oc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,n),lc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ac,r.x),a.addScaledVector(oc,r.y),a.addScaledVector(lc,r.z),a}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),pi.subVectors(t,e),Yn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),As.subVectors(r,n),ic.subVectors(t,n);let l=Es.dot(ic),c=As.dot(ic);if(l<=0&&c<=0)return e.copy(n);sc.subVectors(t,s);let h=Es.dot(sc),d=As.dot(sc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Es,a);rc.subVectors(t,r);let f=Es.dot(rc),m=As.dot(rc);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(As,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return fu.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(fu,o);let g=1/(p+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(Es,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),ka.subVectors(this.max,Mr),Rs.subVectors(t.a,Mr),Cs.subVectors(t.b,Mr),Is.subVectors(t.c,Mr),Pi.subVectors(Cs,Rs),Li.subVectors(Is,Cs),Zi.subVectors(Rs,Is);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Zi.z,Zi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Zi.z,0,-Zi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Zi.y,Zi.x,0];return!cc(e,Rs,Cs,Is,ka)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Rs,Cs,Is,ka))?!1:(za.crossVectors(Pi,Li),e=[za.x,za.y,za.z],cc(e,Rs,Cs,Is,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new N,new N,new N,new N,new N,new N,new N,new N],Zn=new N,Ba=new Kn,Rs=new N,Cs=new N,Is=new N,Pi=new N,Li=new N,Zi=new N,Mr=new N,ka=new N,za=new N,Ji=new N;function cc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new N,Ga=new rt,up=0,Xe=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ch(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hh(t,this.array)}};var Vr=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},dp=new Kn,Sr=new N,hc=new N,si=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(hc)),this.expandByPoint(Sr.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fp=0,kn=new ee,uc=new Pe,Ps=new N,Pn=new Kn,br=new Kn,en=new N,ke=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?Hr:Vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];br.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Pn.min,br.min),Pn.expandByPoint(en),en.addVectors(Pn.max,br.max),Pn.expandByPoint(en)):(Pn.expandByPoint(br.min),Pn.expandByPoint(br.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),en.add(Ps)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let h=new N,d=new N,u=new N,f=new rt,m=new rt,x=new rt,p=new N,g=new N;function v(I,C,L){c[I]=c[C]=c[L]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),m.sub(f),x.sub(f);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(B),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(B),o[I].add(p),o[C].add(p),o[L].add(p),l[I].add(g),l[C].add(g),l[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,C=y.length;I<C;++I){let L=y[I],B=L.start,H=L.count;for(let D=B,V=B+H;D<V;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new N,T=new N,S=new N,M=new N;function b(I){S.fromBufferAttribute(s,I),M.copy(S);let C=o[I];_.copy(C),_.sub(S.multiplyScalar(S.dot(C))).normalize(),T.crossVectors(M,C);let B=T.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,B)}for(let I=0,C=n.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new N,Wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Pl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ch(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hh(t,this.data.array)}},dc=new N,pp=new N,mp=new ne,Jn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dc.subVectors(n,e).cross(pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mp.getNormalMatrix(t),s=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gp=0,Mi=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=rr,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=kc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ys=class extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ls,wr=new N,Ds=new N,Ns=new N,Us=new rt,Tr=new rt,Td=new ee,Va=new N,Er=new N,Ha=new N,mu=new rt,fc=new rt,gu=new rt,Xr=class extends Pe{constructor(t=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bo(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new Wr(n,3,0,!1)),Ls.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),Td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ns.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Wa(Va.set(-.5,-.5,0),Ns,a,Ds,s,r),Wa(Er.set(.5,-.5,0),Ns,a,Ds,s,r),Wa(Ha.set(.5,.5,0),Ns,a,Ds,s,r),mu.set(0,0),fc.set(1,0),gu.set(1,1);let o=t.ray.intersectTriangle(Va,Er,Ha,!1,wr);if(o===null&&(Wa(Er.set(-.5,.5,0),Ns,a,Ds,s,r),fc.set(0,1),o=t.ray.intersectTriangle(Va,Ha,Er,!1,wr),o===null))return;let l=t.ray.origin.distanceTo(wr);l<t.near||l>t.far||e.push({distance:l,point:wr.clone(),uv:xi.getInterpolation(wr,Va,Er,Ha,mu,fc,gu,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Wa(i,t,e,n,s,r){Us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Tr.x=r*Us.x-s*Us.y,Tr.y=s*Us.x+r*Us.y):Tr.copy(Us),i.copy(t),i.x+=Tr.x,i.y+=Tr.y,i.applyMatrix4(Td)}var _i=new N,pc=new N,Xa=new N,qa=new N,qr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pc).addScaledVector(Xa,u),f}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,v=n.y-a.y,y=n.z-a.z,_=Math.abs(l),T=Math.abs(c),S=Math.abs(h),M,b,I,C,L,B,H,D,V,J,W,ot;if(_>=T&&_>=S?(I=l,B=d,V=m,ot=g,l>=0?(M=c,b=h,C=u,L=f,H=x,D=p,J=v,W=y):(M=h,b=c,C=f,L=u,H=p,D=x,J=y,W=v)):T>=S?(I=c,B=u,V=x,ot=v,c>=0?(M=h,b=l,C=f,L=d,H=p,D=m,J=y,W=g):(M=l,b=h,C=d,L=f,H=m,D=p,J=g,W=y)):(I=h,B=f,V=p,ot=y,h>=0?(M=l,b=c,C=d,L=u,H=m,D=x,J=g,W=v):(M=c,b=l,C=u,L=d,H=x,D=m,J=v,W=g)),I===0)return null;let Y=M/I,nt=b/I,st=1/I,Pt=C-Y*B,Xt=L-nt*B,O=H-Y*V,ht=D-nt*V,K=J-Y*ot,Tt=W-nt*ot,yt=K*ht-Tt*O,Ft=Pt*Tt-Xt*K,Ut=O*Xt-ht*Pt;if(s){if(yt<0||Ft<0||Ut<0)return null}else if((yt<0||Ft<0||Ut<0)&&(yt>0||Ft>0||Ut>0))return null;let Lt=yt+Ft+Ut;if(Lt===0)return null;let te=st*(yt*B+Ft*V+Ut*ot);return(Lt>0?te<0:te>0)?null:this.at(te/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new ee,$i=new qr,Ya=new si,xu=new N,Za=new N,Ja=new N,$a=new N,mc=new N,Ka=new N,yu=new N,ja=new N,Je=class extends Pe{constructor(t=new ke,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(mc.fromBufferAttribute(d,t),a?Ka.addScaledVector(mc,h):Ka.addScaledVector(mc.sub(e),h))}e.add(Ka)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Ya.containsPoint($i.origin)===!1&&($i.intersectSphere(Ya,xu)===null||$i.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),$i.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let S=o.getX(_),M=o.getX(_+1),b=o.getX(_+2);s=Qa(this,g,t,n,c,h,d,S,M,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let v=o.getX(p),y=o.getX(p+1),_=o.getX(p+2);s=Qa(this,a,t,n,c,h,d,v,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let S=_,M=_+1,b=_+2;s=Qa(this,g,t,n,c,h,d,S,M,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let v=p,y=p+1,_=p+2;s=Qa(this,a,t,n,c,h,d,v,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function _p(i,t,e,n,s,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ai,o),l===null)return null;ja.copy(o),ja.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ja);return c<e.near||c>e.far?null:{distance:c,point:ja.clone(),object:i}}function Qa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Za),i.getVertexPosition(l,Ja),i.getVertexPosition(c,$a);let h=_p(i,t,e,n,Za,Ja,$a,yu);if(h){let d=new N;xi.getBarycoord(yu,Za,Ja,$a,d),s&&(h.uv=xi.getInterpolatedAttribute(s,o,l,c,d,new rt)),r&&(h.uv1=xi.getInterpolatedAttribute(r,o,l,c,d,new rt)),a&&(h.normal=xi.getInterpolatedAttribute(a,o,l,c,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};xi.getNormal(Za,Ja,$a,u.normal),h.face=u,h.barycoord=d}return h}var Ar=new Ce,vu=new Ce,Mu=new Ce,xp=new Ce,Su=new ee,to=new N,gc=new si,bu=new ee,_c=new qr,Yr=class extends Je{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sc,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(s),t.ray.intersectsSphere(gc)!==!1&&(bu.copy(s).invert(),_c.copy(t.ray).applyMatrix4(bu),!(this.boundingBox!==null&&_c.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_c)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Sc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;vu.fromBufferAttribute(s.attributes.skinIndex,t),Mu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ar.copy(e),e.set(0,0,0,0)):(Ar.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ar.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Mu.getComponent(r);if(a!==0){let o=vu.getComponent(r);Su.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(xp.copy(Ar).applyMatrix4(Su),a)}}return e.isVector4&&(e.w=Ar.w),e.applyMatrix4(this.bindMatrixInverse)}},Zs=class extends Pe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends ln{constructor(t=null,e=1,n=1,s,r,a,o,l,c=sn,h=sn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wu=new ee,yp=new ee,Zr=class i{constructor(t=[],e=[]){this.uuid=oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ee;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:yp;wu.multiplyMatrices(o,e[r]),wu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Js(e,t,t,Wn,Fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Jt("Skeleton: No bone found with UUID:",r),a=new Zs),this.bones.push(a),this.boneInverses.push(new ee().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Jr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new ee,Tu=new ee,eo=[],Eu=new Kn,vp=new ee,Rr=new Je,Cr=new si,bn=class extends Je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Eu.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Cr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Tu.multiplyMatrices(n,Fs),Rr.matrixWorld=Tu,Rr.raycast(t,eo);for(let a=0,o=eo.length;a<o;a++){let l=eo[a];l.instanceId=r,l.object=this,e.push(l)}eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,$o,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ki=new si,Mp=new rt(.5,.5),no=new N,Ui=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],v=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-m,T-v).normalize(),s[1].setComponents(c+a,f+h,g+m,T+v).normalize(),s[2].setComponents(c+o,f+d,g+x,T+y).normalize(),s[3].setComponents(c-o,f-d,g-x,T-y).normalize(),n)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,f-u,g-p,T-_).normalize();else if(s[4].setComponents(c-l,f-u,g-p,T-_).normalize(),e===zn)s[5].setComponents(c+l,f+u,g+p,T+_).normalize();else if(e===Vs)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=Mp.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Au=new ee,wo=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(Au,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $r=class extends ln{constructor(t=[],e=ds,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$s=class extends ln{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends ln{constructor(t,e,n=Un,s,r,a,o=sn,l=sn,c,h=vi,d=1){if(h!==vi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends jn{constructor(t,e=Un,n=ds,s,r,a=sn,o=sn,l,c=vi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gn=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function m(x,p,g,v,y,_,T,S,M,b,I){let C=_/M,L=T/b,B=_/2,H=T/2,D=S/2,V=M+1,J=b+1,W=0,ot=0,Y=new N;for(let nt=0;nt<J;nt++){let st=nt*L-H;for(let Pt=0;Pt<V;Pt++){let Xt=Pt*C-B;Y[x]=Xt*v,Y[p]=st*y,Y[g]=D,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[g]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Pt/M),d.push(1-nt/b),W+=1}}for(let nt=0;nt<b;nt++)for(let st=0;st<M;st++){let Pt=u+st+V*nt,Xt=u+st+V*(nt+1),O=u+(st+1)+V*(nt+1),ht=u+(st+1)+V*nt;l.push(Pt,Xt,ht),l.push(Xt,O,ht),ot+=6}o.addGroup(f,ot,I),f+=ot,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ns=class i extends ke{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,m=n*2+r,x=s+1,p=new N,g=new N;for(let v=0;v<=m;v++){let y=0,_=0,T=0,S=0;if(v<=n){let I=v/n,C=I*Math.PI/2;_=-h-t*Math.cos(C),T=t*Math.sin(C),S=-t*Math.cos(C),y=I*d}else if(v<=n+r){let I=(v-n)/r;_=-h+I*e,T=t,S=0,y=d+I*u}else{let I=(v-n-r)/n,C=I*Math.PI/2;_=h+t*Math.sin(C),T=t*Math.cos(C),S=t*Math.sin(C),y=d+u+I*d}let M=Math.max(0,Math.min(1,y/f)),b=0;v===0?b=.5/s:v===m&&(b=-.5/s);for(let I=0;I<=s;I++){let C=I/s,L=C*Math.PI*2,B=Math.sin(L),H=Math.cos(L);g.x=-T*H,g.y=_,g.z=T*B,o.push(g.x,g.y,g.z),p.set(-T*H,S,T*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+b,M)}if(v>0){let I=(v-1)*x;for(let C=0;C<s;C++){let L=I+C,B=I+C+1,H=v*x+C,D=v*x+C+1;a.push(L,B,H),a.push(B,D,H)}}}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ln=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Le=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],p=n/2,g=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2));function v(){let _=new N,T=new N,S=0,M=(e-t)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,L=C*(e-t)+t;for(let B=0;B<=s;B++){let H=B/s,D=H*l+o,V=Math.sin(D),J=Math.cos(D);T.x=L*V,T.y=-C*n+p,T.z=L*J,d.push(T.x,T.y,T.z),_.set(V,M,J).normalize(),u.push(_.x,_.y,_.z),f.push(H,1-C),I.push(m++)}x.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=x[I][b],L=x[I+1][b],B=x[I+1][b+1],H=x[I][b+1];(t>0||I!==0)&&(h.push(C,L,H),S+=3),(e>0||I!==r-1)&&(h.push(L,B,H),S+=3)}c.addGroup(g,S,0),g+=S}function y(_){let T=m,S=new rt,M=new N,b=0,I=_===!0?t:e,C=_===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),m++;let L=m;for(let B=0;B<=s;B++){let D=B/s*l+o,V=Math.cos(D),J=Math.sin(D);M.x=I*J,M.y=p*C,M.z=I*V,d.push(M.x,M.y,M.z),u.push(0,C,0),S.x=V*.5+.5,S.y=J*.5*C+.5,f.push(S.x,S.y),m++}for(let B=0;B<s;B++){let H=T+B,D=L+B;_===!0?h.push(D,D+1,H):h.push(D+1,D,H),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},is=class i extends Le{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class i extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new N,_=new N,T=new N;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],_),f(e[S+2],T),l(y,_,T,v)}function l(v,y,_,T){let S=T+1,M=[];for(let b=0;b<=S;b++){M[b]=[];let I=v.clone().lerp(_,b/S),C=y.clone().lerp(_,b/S),L=S-b;for(let B=0;B<=L;B++)B===0&&b===S?M[b][B]=I:M[b][B]=I.clone().lerp(C,B/L)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let C=Math.floor(I/2);I%2===0?(u(M[b][C+1]),u(M[b+1][C]),u(M[b][C])):(u(M[b][C+1]),u(M[b+1][C+1]),u(M[b+1][C]))}}function c(v){let y=new N;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=p(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(_,1-T)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],T=a[v+4],S=Math.max(y,_,T),M=Math.min(y,_,T);S>.9&&M<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){let v=new N,y=new N,_=new N,T=new N,S=new rt,M=new rt,b=new rt;for(let I=0,C=0;I<r.length;I+=9,C+=6){v.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),S.set(a[C+0],a[C+1]),M.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),T.copy(v).add(y).add(_).divideScalar(3);let L=p(T);x(S,C+0,v,L),x(M,C+2,y,L),x(b,C+4,_,L)}}function x(v,y,_,T){T<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ee;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ks=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eo=class extends Ks{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ru=new N,Cu=new N,xc=new uh,yc=new uh,vc=new uh,js=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Cu.subVectors(s[0],s[1]).add(s[0]),c=Cu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ru.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ru),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),xc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,p),yc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,p),vc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),yc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),vc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(xc.calc(l),yc.calc(l),vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Iu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Sp(i,t){let e=1-i;return e*e*t}function bp(i,t){return 2*(1-i)*i*t}function wp(i,t){return i*i*t}function Dr(i,t,e,n){return Sp(i,t)+bp(i,e)+wp(i,n)}function Tp(i,t){let e=1-i;return e*e*e*t}function Ep(i,t){let e=1-i;return 3*e*e*i*t}function Ap(i,t){return 3*(1-i)*i*i*t}function Rp(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return Tp(i,t)+Ep(i,e)+Ap(i,n)+Rp(i,s)}var Qr=class extends Dn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends Dn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y),Nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends Dn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Dn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Dn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Dn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ss=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Iu(o,l.x,c.x,h.x,d.x),Iu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Co=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:js,CubicBezierCurve:Qr,CubicBezierCurve3:Ao,EllipseCurve:Ks,LineCurve:ta,LineCurve3:Ro,QuadraticBezierCurve:ea,QuadraticBezierCurve3:na,SplineCurve:ss}),Io=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Co[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ia=class extends Io{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ea(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Qr(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ss(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ks(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qn=class extends ia{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ia().fromJSON(s))}return this}};function Cp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ed(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Np(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return sa(r,a,e,o,l,c,0),a}function Ed(i,t,e,n,s){let r;if(s===Xp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pu(a/n|0,i[a],i[a+1],r);return r&&Qs(r,r.next)&&(aa(r),r=r.next),r}function rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qs(e,e.next)||Ve(e.prev,e,e.next)===0)){if(aa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&kp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Pp(i,n,s,r):Ip(i)){t.push(l.i,i.i,c.i),aa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lp(rs(i),t),sa(i,t,e,n,s,r,2)):a===2&&Dp(i,t,e,n,s,r):sa(rs(i),t,e,n,s,r,1);break}}}function Ip(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Ir(s,o,r,l,a,c,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),p=Math.max(h,d,u),g=Ac(f,m,t,e,n),v=Ac(x,p,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Ir(o,h,l,d,c,u,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&Ir(o,h,l,d,c,u,_.x,_.y)&&Ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Ir(o,h,l,d,c,u,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&Ir(o,h,l,d,c,u,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Lp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qs(n,s)&&Rd(n,e,e.next,s)&&ra(n,s)&&ra(s,n)&&(t.push(n.i,e.i,s.i),aa(e),aa(e.next),e=i=s),e=e.next}while(e!==i);return rs(e)}function Dp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vp(a,o)){let l=Cd(a,o);a=rs(a,a.next),l=rs(l,l.next),sa(a,t,e,n,s,r,0),sa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Np(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ed(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gp(c))}s.sort(Up);for(let r=0;r<s.length;r++)e=Fp(s[r],e);return e}function Up(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fp(i,t){let e=Op(i,t);if(!e)return t;let n=Cd(e,i);return rs(n,n.next),rs(e,e.next)}function Op(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Qs(i,e))return e;do{if(Qs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ad(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ra(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Bp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Bp(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function kp(i,t,e,n){let s=i;do s.z===0&&(s.z=Ac(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zp(s)}function zp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ac(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ad(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ir(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ad(i,t,e,n,s,r,a,o)}function Vp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hp(i,t)&&(ra(i,t)&&ra(t,i)&&Wp(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Qs(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qs(i,t){return i.x===t.x&&i.y===t.y}function Rd(i,t,e,n){let s=so(Ve(i,t,e)),r=so(Ve(i,t,n)),a=so(Ve(e,n,i)),o=so(Ve(e,n,t));return!!(s!==r&&a!==o||s===0&&io(i,e,t)||r===0&&io(i,n,t)||a===0&&io(e,i,n)||o===0&&io(e,t,n))}function io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function so(i){return i>0?1:i<0?-1:0}function Hp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ra(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function Wp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cd(i,t){let e=Rc(i.i,i.x,i.y),n=Rc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pu(i,t,e,n){let s=Rc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cc=class{static triangulate(t,e,n=2){return Cp(t,e,n)}},ji=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Lu(t),Du(n,t);let a=t.length;e.forEach(Lu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Du(n,e[l]);let o=Cc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Du(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ri=class i extends ke{constructor(t=new Qn([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:qp,y,_=!1,T,S,M,b;if(g){y=g.getSpacedPoints(h),_=!0,u=!1;let et=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,et),S=new N,M=new N,b=new N}u||(p=0,f=0,m=0,x=0);let I=o.extractPoints(c),C=I.shape,L=I.holes;if(!ji.isClockWise(C)){C=C.reverse();for(let et=0,mt=L.length;et<mt;et++){let dt=L[et];ji.isClockWise(dt)&&(L[et]=dt.reverse())}}function H(et){let dt=10000000000000001e-36,Et=et[0];for(let Mt=1;Mt<=et.length;Mt++){let Kt=Mt%et.length,Nt=et[Kt],fe=Nt.x-Et.x,pe=Nt.y-Et.y,ve=fe*fe+pe*pe,F=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Et.x),Math.abs(Et.y)),ze=dt*F*F;if(ve<=ze){et.splice(Kt,1),Mt--;continue}Et=Nt}}H(C),L.forEach(H);let D=L.length,V=C;for(let et=0;et<D;et++){let mt=L[et];C=C.concat(mt)}function J(et,mt,dt){return mt||Qt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(mt,dt)}let W=C.length;function ot(et,mt,dt){let Et,Mt,Kt,Nt=et.x-mt.x,fe=et.y-mt.y,pe=dt.x-et.x,ve=dt.y-et.y,F=Nt*Nt+fe*fe,ze=Nt*ve-fe*pe;if(Math.abs(ze)>Number.EPSILON){let de=Math.sqrt(F),Vt=Math.sqrt(pe*pe+ve*ve),it=mt.x-fe/de,Oe=mt.y+Nt/de,qt=dt.x-ve/Vt,Yt=dt.y+pe/Vt,R=((qt-it)*ve-(Yt-Oe)*pe)/(Nt*ve-fe*pe);Et=it+Nt*R-et.x,Mt=Oe+fe*R-et.y;let w=Et*Et+Mt*Mt;if(w<=2)return new rt(Et,Mt);Kt=Math.sqrt(w/2)}else{let de=!1;Nt>Number.EPSILON?pe>Number.EPSILON&&(de=!0):Nt<-Number.EPSILON?pe<-Number.EPSILON&&(de=!0):Math.sign(fe)===Math.sign(ve)&&(de=!0),de?(Et=-fe,Mt=Nt,Kt=Math.sqrt(F)):(Et=Nt,Mt=fe,Kt=Math.sqrt(F/2))}return new rt(Et/Kt,Mt/Kt)}let Y=[];for(let et=0,mt=V.length,dt=mt-1,Et=et+1;et<mt;et++,dt++,Et++)dt===mt&&(dt=0),Et===mt&&(Et=0),Y[et]=ot(V[et],V[dt],V[Et]);let nt=[],st,Pt=Y.concat();for(let et=0,mt=D;et<mt;et++){let dt=L[et];st=[];for(let Et=0,Mt=dt.length,Kt=Mt-1,Nt=Et+1;Et<Mt;Et++,Kt++,Nt++)Kt===Mt&&(Kt=0),Nt===Mt&&(Nt=0),st[Et]=ot(dt[Et],dt[Kt],dt[Nt]);nt.push(st),Pt=Pt.concat(st)}let Xt;if(p===0)Xt=ji.triangulateShape(V,L);else{let et=[],mt=[];for(let dt=0;dt<p;dt++){let Et=dt/p,Mt=f*Math.cos(Et*Math.PI/2),Kt=m*Math.sin(Et*Math.PI/2)+x;for(let Nt=0,fe=V.length;Nt<fe;Nt++){let pe=J(V[Nt],Y[Nt],Kt);Ft(pe.x,pe.y,-Mt),Et===0&&et.push(pe)}for(let Nt=0,fe=D;Nt<fe;Nt++){let pe=L[Nt];st=nt[Nt];let ve=[];for(let F=0,ze=pe.length;F<ze;F++){let de=J(pe[F],st[F],Kt);Ft(de.x,de.y,-Mt),Et===0&&ve.push(de)}Et===0&&mt.push(ve)}}Xt=ji.triangulateShape(et,mt)}let O=Xt.length,ht=m+x;for(let et=0;et<W;et++){let mt=u?J(C[et],Pt[et],ht):C[et];_?(M.copy(T.normals[0]).multiplyScalar(mt.x),S.copy(T.binormals[0]).multiplyScalar(mt.y),b.copy(y[0]).add(M).add(S),Ft(b.x,b.y,b.z)):Ft(mt.x,mt.y,0)}for(let et=1;et<=h;et++)for(let mt=0;mt<W;mt++){let dt=u?J(C[mt],Pt[mt],ht):C[mt];_?(M.copy(T.normals[et]).multiplyScalar(dt.x),S.copy(T.binormals[et]).multiplyScalar(dt.y),b.copy(y[et]).add(M).add(S),Ft(b.x,b.y,b.z)):Ft(dt.x,dt.y,d/h*et)}for(let et=p-1;et>=0;et--){let mt=et/p,dt=f*Math.cos(mt*Math.PI/2),Et=m*Math.sin(mt*Math.PI/2)+x;for(let Mt=0,Kt=V.length;Mt<Kt;Mt++){let Nt=J(V[Mt],Y[Mt],Et);Ft(Nt.x,Nt.y,d+dt)}for(let Mt=0,Kt=L.length;Mt<Kt;Mt++){let Nt=L[Mt];st=nt[Mt];for(let fe=0,pe=Nt.length;fe<pe;fe++){let ve=J(Nt[fe],st[fe],Et);_?Ft(ve.x,ve.y+y[h-1].y,y[h-1].x+dt):Ft(ve.x,ve.y,d+dt)}}}K(),Tt();function K(){let et=s.length/3;if(u){let mt=0,dt=W*mt;for(let Et=0;Et<O;Et++){let Mt=Xt[Et];Ut(Mt[2]+dt,Mt[1]+dt,Mt[0]+dt)}mt=h+p*2,dt=W*mt;for(let Et=0;Et<O;Et++){let Mt=Xt[Et];Ut(Mt[0]+dt,Mt[1]+dt,Mt[2]+dt)}}else{for(let mt=0;mt<O;mt++){let dt=Xt[mt];Ut(dt[2],dt[1],dt[0])}for(let mt=0;mt<O;mt++){let dt=Xt[mt];Ut(dt[0]+W*h,dt[1]+W*h,dt[2]+W*h)}}n.addGroup(et,s.length/3-et,0)}function Tt(){let et=s.length/3,mt=0;yt(V,mt),mt+=V.length;for(let dt=0,Et=L.length;dt<Et;dt++){let Mt=L[dt];yt(Mt,mt),mt+=Mt.length}n.addGroup(et,s.length/3-et,1)}function yt(et,mt){let dt=et.length;for(;--dt>=0;){let Et=dt,Mt=dt-1;Mt<0&&(Mt=et.length-1);for(let Kt=0,Nt=h+p*2;Kt<Nt;Kt++){let fe=W*Kt,pe=W*(Kt+1),ve=mt+Et+fe,F=mt+Mt+fe,ze=mt+Mt+pe,de=mt+Et+pe;Lt(ve,F,ze,de)}}}function Ft(et,mt,dt){l.push(et),l.push(mt),l.push(dt)}function Ut(et,mt,dt){te(et),te(mt),te(dt);let Et=s.length/3,Mt=v.generateTopUV(n,s,Et-3,Et-2,Et-1);ie(Mt[0]),ie(Mt[1]),ie(Mt[2])}function Lt(et,mt,dt,Et){te(et),te(mt),te(Et),te(mt),te(dt),te(Et);let Mt=s.length/3,Kt=v.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);ie(Kt[0]),ie(Kt[1]),ie(Kt[3]),ie(Kt[1]),ie(Kt[2]),ie(Kt[3])}function te(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function ie(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Co[s.type]().fromJSON(s)),new i(n,t.options)}},qp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-m),new rt(x,1-g)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-m),new rt(p,1-g)]}};function Yp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var as=class i extends To{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},os=class i extends ke{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new N,u=new rt,f=new N,m=new N,x=new N,p=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let v=0;v<=e;v++){let y=n+v*h*s,_=Math.sin(y),T=Math.cos(y);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*_,d.y=t[S].y,d.z=t[S].x*T,a.push(d.x,d.y,d.z),u.x=v/e,u.y=S/(t.length-1),o.push(u.x,u.y);let M=l[3*S+0]*_,b=l[3*S+1],I=l[3*S+0]*T;c.push(M,b,I)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,T=_,S=_+t.length,M=_+t.length+1,b=_+1;r.push(T,S,b),r.push(M,b,S)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var xe=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*u-a;for(let y=0;y<c;y++){let _=y*d-r;m.push(_,-v,0),x.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,_=v+c*(g+1),T=v+1+c*(g+1),S=v+1+c*g;f.push(y,_,S),f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ee=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],y=g/n,_=a+y*o,T=t*Math.cos(_),S=Math.sqrt(t*t-T*T),M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let I=b/e,C=s+I*r;d.x=-S*Math.cos(C),d.y=T,d.z=S*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(I+M,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let y=h[g][v+1],_=h[g][v],T=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&f.push(y,_,S),(g!==n-1||l<Math.PI)&&f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new N,f=new N,m=new N;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,y=(s+1)*(x-1)+p,_=(s+1)*x+p;l.push(g,v,_),l.push(v,y,_)}this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var oa=class i extends ke{constructor(t=new na(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new rt,h=new N,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),g()}function p(y){h=t.getPointAt(y/e,h);let _=a.normals[y],T=a.binormals[y];for(let S=0;S<=s;S++){let M=S/s*Math.PI*2,b=Math.sin(M),I=-Math.cos(M);l.x=I*_.x+b*T.x,l.y=I*_.y+b*T.y,l.z=I*_.z+b*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let T=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),M=(s+1)*y+_,b=(s+1)*(y-1)+_;m.push(T,S,b),m.push(S,M,b)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Co[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nu(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=ps(i[e]);for(let s in n)t[s]=n[s]}return t}function Nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Id={clone:ps,merge:gn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qe=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ti=class extends qe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var tr=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends Fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tc:r=t,o=2*e-n;break;case Ec:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:a=t,l=2*n-e;break;case Ec:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-f)*p+(1.5+f)*x+.5*m,_=f*p-f*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+v*a[c+T]+y*a[l+T]+_*a[d+T];return r}},No=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Uo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fo=class extends Fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=f*u+m*2,v=d[g],y=d[g+1],_=t*u+m*2,T=h[_],S=h[_+1],M=jp(n,e,v,T,s);r[m]=Pd(M,x,y,S,p)}return r}};function Pd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Kp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Pd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ro(t.settings)&&(n.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break;case bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return lo;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ro(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ro(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=yo;var Oi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Ur;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="color";var Bo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="number";var ko=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)$e.slerpFlat(r,0,a,c-o,a,c,l);return r}},la=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ur;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new Go,Vo=class{constructor(t){this.manager=t!==void 0?t:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ca=class extends er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mc=new ee,Ou=new N,Bu=new N,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ao=new N,oo=new $e,ei=new N,ua=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ao,oo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ao,oo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Di=new N,ku=new rt,zu=new rt,mn=class extends ua{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,ku,zu),e.subVectors(zu,ku)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ic=class extends ha{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},da=class extends er{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ic}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ls=class extends ua{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pc=class extends ha{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=-90,ks=1,ir=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Bs,ks,t,e);s.layers=this.layers,this.add(s);let r=new mn(Bs,ks,t,e);r.layers=this.layers,this.add(r);let a=new mn(Bs,ks,t,e);a.layers=this.layers,this.add(a);let o=new mn(Bs,ks,t,e);o.layers=this.layers,this.add(o);let l=new mn(Bs,ks,t,e);l.layers=this.layers,this.add(l);let c=new mn(Bs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ho=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fh="\\[\\]\\.:\\/",Qp=new RegExp("["+fh+"]","g"),ph="[^"+fh+"]",tm="[^"+fh.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",ph),nm=/(WCOD+)?/.source.replace("WCOD",tm),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),rm=new RegExp("^"+em+nm+im+sm+"$"),am=["material","materials","bones","map"],Lc=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(t){let e=rm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Lc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A1=new Float32Array(1);var Dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mh(i,t,e,n){let s=om(n);switch(e){case Qc:return i*t;case $o:return i*t/s.components*s.byteLength;case Ko:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case jo:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case Qo:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(i,8)*Math.max(t,8)/2;case sl:case rl:case ol:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case xa:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wl:case Tl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Al:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(i){switch(i){case En:case Jc:return{byteLength:1,components:1};case or:case $c:case On:return{byteLength:2,components:1};case Zo:case Jo:return{byteLength:2,components:4};case Un:case Yo:case Fn:return{byteLength:4,components:1};case Kc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function tf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,o0=`uniform sampler2D dfgLUT;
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
}`,l0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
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
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:dm,alphamap_pars_fragment:fm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:_m,batching_pars_vertex:xm,batching_vertex:ym,begin_vertex:vm,beginnormal_vertex:Mm,bsdfs:Sm,iridescence_fragment:bm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Im,color_pars_vertex:Pm,color_vertex:Lm,common:Dm,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Um,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:km,colorspace_pars_fragment:zm,envmap_fragment:Gm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Hm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:e0,envmap_vertex:Xm,fog_vertex:qm,fog_pars_vertex:Ym,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Km,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Qm,lights_pars_begin:t0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:a0,lights_physical_pars_fragment:o0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:h0,lightprobes_pars_fragment:u0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:_0,map_particle_fragment:x0,map_particle_pars_fragment:y0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:b0,morphnormal_vertex:w0,morphtarget_pars_vertex:T0,morphtarget_vertex:E0,normal_fragment_begin:A0,normal_fragment_maps:R0,normal_pars_fragment:C0,normal_pars_vertex:I0,normal_vertex:P0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:k0,project_vertex:z0,dithering_fragment:G0,dithering_pars_fragment:V0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:$0,skinning_vertex:K0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:ag,uv_vertex:og,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:dg,cube_vert:fg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distance_vert:_g,distance_frag:xg,equirect_vert:yg,equirect_frag:vg,linedashed_vert:Mg,linedashed_frag:Sg,meshbasic_vert:bg,meshbasic_frag:wg,meshlambert_vert:Tg,meshlambert_frag:Eg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Ig,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Dg,meshphysical_frag:Ng,meshtoon_vert:Ug,meshtoon_frag:Fg,points_vert:Og,points_frag:Bg,shadow_vert:kg,shadow_frag:zg,sprite_vert:Gg,sprite_frag:Vg},Rt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ci={basic:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:gn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:gn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:gn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:gn([Rt.points,Rt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:gn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:gn([Rt.common,Rt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:gn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:gn([Rt.sprite,Rt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:gn([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:gn([Rt.lights,Rt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ci.physical={uniforms:gn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Ll={r:0,b:0,g:0},Hg=new ee,ef=new ne;ef.set(-1,0,0,0,1,0,0,0,1);function Wg(i,t,e,n,s,r){let a=new Dt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let _=v.backgroundBlurriness>0;y=t.get(y,_)}return y}function m(v){let y=!1,_=f(v);_===null?p(a,o):_&&_.isColor&&(p(_,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new Je(new Gn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:ps(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ef),c.material.toneMapped=_e.getTransfer(_.colorSpace)!==Te,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Je(new xe(2,2),new wn({name:"BackgroundMaterial",uniforms:ps(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=_e.getTransfer(_.colorSpace)!==Te,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Ll,dh(i)),e.buffers.color.setClear(Ll.r,Ll.g,Ll.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:m,addToRenderList:x,dispose:g}}function Xg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,B,H,D,V){let J=!1,W=d(L,D,H,B);r!==W&&(r=W,c(r.object)),J=f(L,D,H,V),J&&m(L,D,H,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(L,B,H,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,B,H,D){let V=D.wireframe===!0,J=n[B.id];J===void 0&&(J={},n[B.id]=J);let W=L.isInstancedMesh===!0?L.id:0,ot=J[W];ot===void 0&&(ot={},J[W]=ot);let Y=ot[H.id];Y===void 0&&(Y={},ot[H.id]=Y);let nt=Y[V];return nt===void 0&&(nt=u(l()),Y[V]=nt),nt}function u(L){let B=[],H=[],D=[];for(let V=0;V<e;V++)B[V]=0,H[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,B,H,D){let V=r.attributes,J=B.attributes,W=0,ot=H.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let st=V[Y],Pt=J[Y];if(Pt===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Pt=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Pt=L.instanceColor)),st===void 0||st.attribute!==Pt||Pt&&st.data!==Pt.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function m(L,B,H,D){let V={},J=B.attributes,W=0,ot=H.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let st=J[Y];st===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(st=L.instanceColor));let Pt={};Pt.attribute=st,st&&st.data&&(Pt.data=st.data),V[Y]=Pt,W++}r.attributes=V,r.attributesNum=W,r.index=D}function x(){let L=r.newAttributes;for(let B=0,H=L.length;B<H;B++)L[B]=0}function p(L){g(L,0)}function g(L,B){let H=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;H[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),V[L]!==B&&(i.vertexAttribDivisor(L,B),V[L]=B)}function v(){let L=r.newAttributes,B=r.enabledAttributes;for(let H=0,D=B.length;H<D;H++)B[H]!==L[H]&&(i.disableVertexAttribArray(H),B[H]=0)}function y(L,B,H,D,V,J,W){W===!0?i.vertexAttribIPointer(L,B,H,V,J):i.vertexAttribPointer(L,B,H,D,V,J)}function _(L,B,H,D){x();let V=D.attributes,J=H.getAttributes(),W=B.defaultAttributeValues;for(let ot in J){let Y=J[ot];if(Y.location>=0){let nt=V[ot];if(nt===void 0&&(ot==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),ot==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor)),nt!==void 0){let st=nt.normalized,Pt=nt.itemSize,Xt=t.get(nt);if(Xt===void 0)continue;let O=Xt.buffer,ht=Xt.type,K=Xt.bytesPerElement,Tt=ht===i.INT||ht===i.UNSIGNED_INT||nt.gpuType===Yo;if(nt.isInterleavedBufferAttribute){let yt=nt.data,Ft=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Ut=nt.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Lt=0;Lt<Y.locationSize;Lt++)g(Y.location+Lt,yt.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Lt=0;Lt<Y.locationSize;Lt++)p(Y.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Lt=0;Lt<Y.locationSize;Lt++)y(Y.location+Lt,Pt/Y.locationSize,ht,st,Ft*K,(Ut+Pt/Y.locationSize*Lt)*K,Tt)}else{if(nt.isInstancedBufferAttribute){for(let yt=0;yt<Y.locationSize;yt++)g(Y.location+yt,nt.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let yt=0;yt<Y.locationSize;yt++)p(Y.location+yt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let yt=0;yt<Y.locationSize;yt++)y(Y.location+yt,Pt/Y.locationSize,ht,st,Pt*K,Pt/Y.locationSize*yt*K,Tt)}}else if(W!==void 0){let st=W[ot];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(Y.location,st);break;case 3:i.vertexAttrib3fv(Y.location,st);break;case 4:i.vertexAttrib4fv(Y.location,st);break;default:i.vertexAttrib1fv(Y.location,st)}}}}v()}function T(){I();for(let L in n){let B=n[L];for(let H in B){let D=B[H];for(let V in D){let J=D[V];for(let W in J)h(J[W].object),delete J[W];delete D[V]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let B=n[L.id];for(let H in B){let D=B[H];for(let V in D){let J=D[V];for(let W in J)h(J[W].object),delete J[W];delete D[V]}}delete n[L.id]}function M(L){for(let B in n){let H=n[B];for(let D in H){let V=H[D];if(V[L.id]===void 0)continue;let J=V[L.id];for(let W in J)h(J[W].object),delete J[W];delete V[L.id]}}}function b(L){for(let B in n){let H=n[B],D=L.isInstancedMesh===!0?L.id:0,V=H[D];if(V!==void 0){for(let J in V){let W=V[J];for(let ot in W)h(W[ot].object),delete W[ot];delete V[J]}delete H[D],Object.keys(H).length===0&&delete n[B]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function qg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Wn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let b=M===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==En&&M!==Fn&&!b&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:S}}function Zg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Jn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,y=v*4,_=g.clippingState||null;l.value=_,_=h(m,u,y,f);for(let T=0;T!==y;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var ba=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:hs});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===Si&&(e.minFilter=Mn),new ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Dd=256,Jg=3,$g=20,nf=256,sf=16,Kg=3,jg=new N,Qg=new Dt,cr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ir(1,10,null),this._boxMesh=new Je(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=jg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Qg));let p=new ir(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dd,lh(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===ar?this._setSize(t.image.length===0?Dd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nd(t,!1,!1),n=Math.log2(t)-Jg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ds||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ud()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t_(),this._integrationMaterial=e_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Kg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(nf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Nd(i,t,e){return new ba(i,{minFilter:Si,generateMipmaps:t,type:On,colorSpace:ts,depthBuffer:e})}function wa(i,t,e){return new wn({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:cn,blending:hs,depthTest:!1,depthWrite:!1})}function t_(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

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
	`)}function e_(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sf}},`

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
	`)}function n_(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$g}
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
	`)}function Ud(){return wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fd(){return wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Wo||f===Xo)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new ba(m.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Wo||f===Xo,x=f===ds||f===ar;if(m||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new cr(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new cr(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Wo?u.mapping=ds:f===Xo&&(u.mapping=ar),u}function l(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function s_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qi("WebGLRenderer: "+n+" extension not supported."),s}}}function r_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function d(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?Hr:Vr,_=new y(Math.ceil(v/3)*6,1),T=_.array;if(x!==null){let M=x.array;g=x.version;for(let b=0,I=0;b<v;b+=3){let C=M[b+0],L=M[b+1],B=M[b+2];T[I++]=C,T[I++]=L,T[I++]=L,T[I++]=B,T[I++]=B,T[I++]=C}}else{g=p.version;for(let M=0,b=0;M<v;M+=3){let I=M+0,C=M+1,L=M+2;T[b++]=I,T[b++]=C,T[b++]=C,T[b++]=L,T[b++]=L,T[b++]=I}}_.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,_)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function a_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function o_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l_(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*T*4*d),M=new kr(S,_,T,d);M.type=Fn,M.needsUpdate=!0;let b=y*4;for(let C=0;C<d;C++){let L=p[C],B=g[C],H=v[C],D=_*T*4*C;for(let V=0;V<L.count;V++){let J=V*b;f===!0&&(s.fromBufferAttribute(L,V),S[D+J+0]=s.x,S[D+J+1]=s.y,S[D+J+2]=s.z,S[D+J+3]=0),m===!0&&(s.fromBufferAttribute(B,V),S[D+J+4]=s.x,S[D+J+5]=s.y,S[D+J+6]=s.z,S[D+J+7]=0),x===!0&&(s.fromBufferAttribute(H,V),S[D+J+8]=s.x,S[D+J+9]=s.y,S[D+J+10]=s.z,S[D+J+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new rt(_,T)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function c_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var h_={[Gc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[Wc]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function u_(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ke;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let d=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Je(h,d),f=new ls(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,v=null,y=[],_=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),l!==null&&l.setSize(T,S);for(let M=0;M<y.length;M++){let b=y[M];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){y=T,_=y.length>0&&y[0].isRenderPass===!0;let S=a.width,M=a.height;y.length>0&&o===null&&(o=new Sn(S,M,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(S,M,{type:On,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&y.some(I=>I.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new jn(S,M),r===!0&&(c.format=bi,c.type=fs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let I=0;I<y.length;I++){let C=y[I];C.setSize&&C.setSize(S,M),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,S){if(p||T.toneMapping===Hn&&y.length===0)return!1;if(v=S,S!==null){let M=S.width,b=S.height;(a.width!==M||a.height!==b)&&this.setSize(M,b)}return _===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Hn,!0},this.hasRenderPass=function(){return _},this.end=function(T,S){T.toneMapping=g,p=!0;let M=a,b=o;for(let I=0;I<y.length;I++){let C=y[I];C.enabled!==!1&&(C.render(T,b,M,S),C.needsSwap!==!1&&(M=b,b=b===o?l:o))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,d.defines={},_e.getTransfer(m)===Te&&(d.defines.SRGB_TRANSFER="");let I=h_[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,T.setRenderTarget(v),T.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var rf=new ln,af=new jn(1,1),of=new Kr(1),lf=new kr,cf=new So,hf=new $r,Od=[],Bd=[],kd=new Float32Array(16),zd=new Float32Array(9),Gd=new Float32Array(4);function hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Od[s];if(r===void 0&&(r=new Float32Array(s),Od[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function g_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Gd.set(n),i.uniformMatrix2fv(this.addr,!1,Gd),je(e,n)}}function __(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),je(e,n)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;kd.set(n),i.uniformMatrix4fv(this.addr,!1,kd),je(e,n)}}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function b_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Fl(i){return i.version===0&&(i.compareFunction=sh,i.needsUpdate=!0),i}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(af):r=rf,e.setTexture2D(t||r,s)}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cf,s)}function C_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(of):r=hf,e.setTextureCube(t||r,s)}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lf,s)}function P_(i){switch(i){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return __;case 35676:return x_;case 5124:case 35670:return y_;case 35667:case 35671:return v_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return b_;case 36294:return w_;case 36295:return T_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return I_}}function L_(i,t){i.uniform1fv(this.addr,t)}function D_(i,t){let e=hr(t,this.size,2);i.uniform2fv(this.addr,e)}function N_(i,t){let e=hr(t,this.size,3);i.uniform3fv(this.addr,e)}function U_(i,t){let e=hr(t,this.size,4);i.uniform4fv(this.addr,e)}function F_(i,t){let e=hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O_(i,t){let e=hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B_(i,t){let e=hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k_(i,t){i.uniform1iv(this.addr,t)}function z_(i,t){i.uniform2iv(this.addr,t)}function G_(i,t){i.uniform3iv(this.addr,t)}function V_(i,t){i.uniform4iv(this.addr,t)}function H_(i,t){i.uniform1uiv(this.addr,t)}function W_(i,t){i.uniform2uiv(this.addr,t)}function X_(i,t){i.uniform3uiv(this.addr,t)}function q_(i,t){i.uniform4uiv(this.addr,t)}function Y_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fl(af):a=rf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Z_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cf,r[a])}function J_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fl(of):a=hf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||lf,r[a])}function K_(i){switch(i){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return k_;case 35667:case 35671:return z_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return H_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return $_}}var xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P_(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K_(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Vd(i,t){i.seq.push(t),i.map[t.id]=t}function j_(i,t,e){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),a=gh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vd(e,c===void 0?new xh(o,i,t):new yh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new vh(o),Vd(e,d)),e=d}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);j_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Q_=37297,tx=0;function ex(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Wd=new ne;function nx(i){_e._getMatrix(Wd,_e.workingColorSpace,i);let t=`mat3( ${Wd.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Fr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ex(i.getShaderSource(t),o)}else return r}function ix(i,t){let e=nx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sx={[Gc]:"Linear",[Vc]:"Reinhard",[Hc]:"Cineon",[Wc]:"ACESFilmic",[qc]:"AgX",[Yc]:"Neutral",[Xc]:"Custom"};function rx(i,t){let e=sx[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dl=new N;function ax(){_e.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),t=Dl.y.toFixed(4),e=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function lx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Sa(i){return i!==""}function qd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(hx,ux)}function ux(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mh(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(i){return i.replace(dx,fx)}function fx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var px={[cs]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function mx(i){return px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gx={[ar]:"ENVMAP_MODE_REFRACTION"};function _x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xx={[zc]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xx[i.combine]||"ENVMAP_BLENDING_NONE"}function vx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_x(e),d=yx(e),u=ox(e),f=lx(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Sa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Sa).join(`
`),p.length>0&&(p+=`
`)):(x=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),p=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?he.tonemapping_pars_fragment:"",e.toneMapping!==Hn?rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Mh(a),a=qd(a,e),a=Yd(a,e),o=Mh(o),o=qd(o,e),o=Yd(o,e),a=Zd(a),o=Zd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+a,y=g+p+o,_=Hd(s,s.VERTEX_SHADER,v),T=Hd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,_),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(T)||"",D=L.trim(),V=B.trim(),J=H.trim(),W=!0,ot=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,T);else{let Y=Xd(s,_,"vertex"),nt=Xd(s,T,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Y+`
`+nt)}else D!==""?Jt("WebGLProgram: Program Info Log:",D):(V===""||J==="")&&(ot=!1);ot&&(C.diagnostics={runnable:W,programLog:D,vertexShader:{log:V,prefix:x},fragmentShader:{log:J,prefix:p}})}s.deleteShader(_),s.deleteShader(T),M=new lr(s,m),b=cx(s,m)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Q_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=T,this}var Mx=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=Mx++,this.code=t,this.usedTimes=0}};function Sx(i){return i===ki||i===xa||i===ya}function bx(i,t,e,n,s,r){let a=new zr,o=new Sh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,C,L,B){let H=C.fog,D=L.geometry,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=t.get(M.envMap||V,J),ot=u[M.type],Y=n.precision;M.precision!==null&&(Y=n.getMaxPrecision(M.precision),Y!==M.precision&&Jt("WebGLProgram.getParameters:",M.precision,"not supported, using",Y,"instead."));let nt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,st=nt!==void 0?nt.length:0,Pt=0;D.morphAttributes.position!==void 0&&(Pt=1),D.morphAttributes.normal!==void 0&&(Pt=2),D.morphAttributes.color!==void 0&&(Pt=3);let Xt,O,ht,K;if(ot){let At=ci[ot];Xt=At.vertexShader,O=At.fragmentShader}else{Xt=M.vertexShader,O=M.fragmentShader;let At=o.getVertexShaderStage(M),Re=o.getFragmentShaderStage(M);o.update(M,At,Re),ht=At.id,K=Re.id}let Tt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,Ut=L.isBatchedMesh===!0,Lt=!!M.map,te=!!M.matcap,ie=!!W,et=ie&&W.isPMREMTexture===!0,mt=!!M.aoMap,dt=!!M.lightMap,Et=!!M.bumpMap&&M.wireframe===!1,Mt=!!M.normalMap,Kt=!!M.displacementMap,Nt=!!M.emissiveMap,fe=!!M.metalnessMap,pe=!!M.roughnessMap,ve=M.anisotropy>0,F=M.clearcoat>0,ze=M.diffuseRoughness>0,de=M.dispersion>0,Vt=M.retroreflectivity>0,it=M.iridescence>0,Oe=M.sheen>0,qt=M.transmission>0,Yt=ve&&!!M.anisotropyMap,R=F&&!!M.clearcoatMap,w=F&&!!M.clearcoatNormalMap,k=F&&!!M.clearcoatRoughnessMap,ct=ze&&!!M.diffuseRoughnessMap,Q=it&&!!M.iridescenceMap,tt=it&&!!M.iridescenceThicknessMap,lt=Oe&&!!M.sheenColorMap,X=Oe&&!!M.sheenRoughnessMap,$=!!M.specularMap,ut=!!M.specularColorMap,P=!!M.specularIntensityMap,j=qt&&!!M.transmissionMap,Z=qt&&!!M.thicknessMap,xt=!!M.gradientMap,gt=!!M.alphaMap,_t=M.alphaTest>0,Wt=!!M.alphaHash,oe=!!M.extensions,ft=Hn;M.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Zt=et?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ae={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:Xt,fragmentShader:O,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Y,batching:Ut,batchingColor:Ut&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Lt,matcap:te,envMap:ie,envMapMode:ie&&W.mapping,envMapPMREM:et,envMapMaxLod:et?Zt.length-1:null,envMapSize:et?Zt[0].width:null,aoMap:mt,lightMap:dt,bumpMap:Et,normalMap:Mt,displacementMap:Kt,emissiveMap:Nt,normalMapObjectSpace:Mt&&M.normalMapType===fd,normalMapTangentSpace:Mt&&M.normalMapType===Il,packedNormalMap:Mt&&M.normalMapType===Il&&Sx(M.normalMap.format),metalnessMap:fe,roughnessMap:pe,anisotropy:ve,anisotropyMap:Yt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:k,diffuseRoughness:ze,diffuseRoughnessMap:ct,dispersion:de,retroreflection:Vt,iridescence:it,iridescenceMap:Q,iridescenceThicknessMap:tt,sheen:Oe,sheenColorMap:lt,sheenRoughnessMap:X,specularMap:$,specularColorMap:ut,specularIntensityMap:P,transmission:qt,transmissionMap:j,thicknessMap:Z,gradientMap:xt,opaque:M.transparent===!1&&M.blending===rr&&M.alphaToCoverage===!1,alphaMap:gt,alphaTest:_t,alphaHash:Wt,combine:M.combine,mapUv:Lt&&f(M.map.channel),aoMapUv:mt&&f(M.aoMap.channel),lightMapUv:dt&&f(M.lightMap.channel),bumpMapUv:Et&&f(M.bumpMap.channel),normalMapUv:Mt&&f(M.normalMap.channel),displacementMapUv:Kt&&f(M.displacementMap.channel),emissiveMapUv:Nt&&f(M.emissiveMap.channel),metalnessMapUv:fe&&f(M.metalnessMap.channel),roughnessMapUv:pe&&f(M.roughnessMap.channel),anisotropyMapUv:Yt&&f(M.anisotropyMap.channel),clearcoatMapUv:R&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(M.sheenRoughnessMap.channel),specularMapUv:$&&f(M.specularMap.channel),specularColorMapUv:ut&&f(M.specularColorMap.channel),specularIntensityMapUv:P&&f(M.specularIntensityMap.channel),transmissionMapUv:j&&f(M.transmissionMap.channel),thicknessMapUv:Z&&f(M.thicknessMap.channel),alphaMapUv:gt&&f(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Mt||ve),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Lt||gt),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Mt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Pt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Lt&&M.map.isVideoTexture===!0&&_e.getTransfer(M.map.colorSpace)===Te,decodeVideoTextureEmissive:Nt&&M.emissiveMap.isVideoTexture===!0&&_e.getTransfer(M.emissiveMap.colorSpace)===Te,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Se,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:oe&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&M.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(p(b,M),g(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function p(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function v(M){let b=u[M.type],I;if(b){let C=ci[b];I=Id.clone(C.uniforms)}else I=M.uniforms;return I}function y(M,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new vx(i,b,M,s),c.push(I),h.set(b,I)),I}function _(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function T(M){o.remove(M)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:S}}function wx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,x,p,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function l(u,f,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);let y=o(u,f,m,x,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(u,f,m,x,p,g){let v=o(u,f,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||Tx),n.length>1&&n.sort(f||$d),s.length>1&&s.sort(f||$d)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ex(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kd,i.set(n,[a])):s>=r.length?(a=new Kd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Dt};break;case"SpotLight":e={position:new N,direction:new N,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cx=0;function Ix(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Px(i){let t=new Ax,e=Rx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ee,a=new ee;function o(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,v=0,y=0,_=0,T=0,S=0,M=0,b=0,I=0,C=0;c.sort(Ix);for(let B=0,H=c.length;B<H;B++){let D=c[B],V=D.color,J=D.intensity,W=D.distance,ot=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ki?ot=D.shadow.map.texture:ot=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*J,d+=V.g*J,u+=V.b*J;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(D.sh.coefficients[Y],J);C++}else if(D.isSunLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let nt=D.shadow,st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[m]=st,n.sunShadowMap[m]=ot;let Pt=nt.getViewportCount();for(let Xt=0;Xt<Pt;Xt++)n.sunShadowMatrix[x+Xt]=nt.getMatrix(Xt),n.sunShadowCascade[x+Xt]=nt._cascadeData[Xt];x+=Pt,m++}n.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let nt=D.shadow,st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.directionalShadow[p]=st,n.directionalShadowMap[p]=ot,n.directionalShadowMatrix[p]=D.shadow.matrix,T++}n.directional[p]=Y,p++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(V).multiplyScalar(J),Y.distance=W,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[v]=Y;let nt=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,nt.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=nt.matrix,D.castShadow){let st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.spotShadow[v]=st,n.spotShadowMap[v]=ot,M++}v++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(V).multiplyScalar(J),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=Y,y++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let nt=D.shadow,st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=Y,g++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(J),Y.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[_]=Y,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==y||L.hemiLength!==_||L.numSunShadows!==m||L.numDirectionalShadows!==T||L.numPointShadows!==S||L.numSpotShadows!==M||L.numSpotMaps!==b||L.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,L.sunLength=f,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=y,L.hemiLength=_,L.numSunShadows=m,L.numDirectionalShadows=T,L.numPointShadows=S,L.numSpotShadows=M,L.numSpotMaps=b,L.numLightProbes=C,n.version=Cx++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(_.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function jd(i){let t=new Px(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jd(i),t.set(s,[o])):r>=a.length?(o=new jd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
}`,Ux=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Fx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Qd=new ee,Ma=new N,_h=new N;function Ox(i,t,e){let n=new Ui,s=new rt,r=new rt,a=new Ce,o=new tr,l=new Lo,c={},h=e.maxTextureSize,d={[ai]:cn,[cn]:ai,[Se]:Se},u=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Dx,fragmentShader:Nx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ke;m.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Je(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let g=this.type;this.render=function(S,M,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Hu&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(hs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=g!==this.type;H&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=S.length;D<V;D++){let J=S[D],W=J.shadow;if(W===void 0){Jt("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();s.multiply(ot),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||H===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===sr){if(J.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Sn(s.x,s.y,{format:ki,type:On,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new jn(s.x,s.y,Fn),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=vi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=sn,W.map.depthTexture.magFilter=sn}else J.isPointLight?(W.map=new ba(s.x),W.map.depthTexture=new Kr(s.x,Un)):(W.map=new Sn(s.x,s.y),W.map.depthTexture=new jn(s.x,s.y,Un)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=vi,this.type===cs?(W.map.depthTexture.compareFunction=Y?ih:nh,W.map.depthTexture.minFilter=Mn,W.map.depthTexture.magFilter=Mn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=sn,W.map.depthTexture.magFilter=sn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let nt=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,b);let st=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let Pt=0;Pt<nt;Pt++){let Xt=W.getCamera(Pt);if(J.isPointLight){let O=W.camera,ht=W.matrix,K=J.distance||O.far;K!==O.far&&(O.far=K,O.updateProjectionMatrix()),Ma.setFromMatrixPosition(J.matrixWorld),O.position.copy(Ma),_h.copy(O.position),_h.add(Ux[Pt]),O.up.copy(Fx[Pt]),O.lookAt(_h),O.updateMatrixWorld(),ht.makeTranslation(-Ma.x,-Ma.y,-Ma.z),Qd.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Qd,O.coordinateSystem,O.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(W.map),i.clear());let O=W.getViewport(Pt);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),B.viewport(a)}n=W.getFrustum(Pt),_(M,b,Xt,J,st,this.type)}W.isPointLightShadow!==!0&&this.type===sr&&v(W,b),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,C,L)};function v(S,M){let b=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Sn(s.x,s.y,{format:ki,type:On}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(M,null,b,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(M,null,b,f,x,null)}function y(S,M,b,I){let C=null,L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let B=C.uuid,H=M.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let V=D[H];V===void 0&&(V=C.clone(),D[H]=V,M.addEventListener("dispose",T)),C=V}if(C.visible=M.visible,C.wireframe=M.wireframe,I===sr?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:d[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=b}return C}function _(S,M,b,I,C,L){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===sr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let D=t.update(S),V=S.material;if(Array.isArray(V)){let J=D.groups;for(let W=0,ot=J.length;W<ot;W++){let Y=J[W],nt=V[Y.materialIndex];if(nt&&nt.visible){let st=y(S,nt,I,L);S.onBeforeShadow(i,S,M,b,D,st,Y),i.renderBufferDirect(b,null,D,st,S,Y),S.onAfterShadow(i,S,M,b,D,st,Y)}}}else if(V.visible){let J=y(S,V,I,L);S.onBeforeShadow(i,S,M,b,D,J,null),i.renderBufferDirect(b,null,D,J,S,null),S.onAfterShadow(i,S,M,b,D,J,null)}}let H=S.children;for(let D=0,V=H.length;D<V;D++)_(H[D],M,b,I,C,L)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let I=c[b],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Bx(i,t){function e(){let P=!1,j=new Ce,Z=null,xt=new Ce(0,0,0,0);return{setMask:function(gt){Z!==gt&&!P&&(i.colorMask(gt,gt,gt,gt),Z=gt)},setLocked:function(gt){P=gt},setClear:function(gt,_t,Wt,oe,ft){ft===!0&&(gt*=oe,_t*=oe,Wt*=oe),j.set(gt,_t,Wt,oe),xt.equals(j)===!1&&(i.clearColor(gt,_t,Wt,oe),xt.copy(j))},reset:function(){P=!1,Z=null,xt.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,Z=null,xt=null,gt=null;return{setReversed:function(_t){if(j!==_t){let Wt=t.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),j=_t;let oe=gt;gt=null,this.setClear(oe)}},getReversed:function(){return j},setTest:function(_t){_t?yt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(_t){Z!==_t&&!P&&(i.depthMask(_t),Z=_t)},setFunc:function(_t){if(j&&(_t=bd[_t]),xt!==_t){switch(_t){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=_t}},setLocked:function(_t){P=_t},setClear:function(_t){gt!==_t&&(gt=_t,j&&(_t=1-_t),i.clearDepth(_t))},reset:function(){P=!1,Z=null,xt=null,gt=null,j=!1}}}function s(){let P=!1,j=null,Z=null,xt=null,gt=null,_t=null,Wt=null,oe=null,ft=null;return{setTest:function(Zt){P||(Zt?yt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Zt){j!==Zt&&!P&&(i.stencilMask(Zt),j=Zt)},setFunc:function(Zt,ae,At){(Z!==Zt||xt!==ae||gt!==At)&&(i.stencilFunc(Zt,ae,At),Z=Zt,xt=ae,gt=At)},setOp:function(Zt,ae,At){(_t!==Zt||Wt!==ae||oe!==At)&&(i.stencilOp(Zt,ae,At),_t=Zt,Wt=ae,oe=At)},setLocked:function(Zt){P=Zt},setClear:function(Zt){ft!==Zt&&(i.clearStencil(Zt),ft=Zt)},reset:function(){P=!1,j=null,Z=null,xt=null,gt=null,_t=null,Wt=null,oe=null,ft=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,y=null,_=null,T=null,S=null,M=null,b=new Dt(0,0,0),I=0,C=!1,L=null,B=null,H=null,D=null,V=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ot=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=ot>=1):Y.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=ot>=2);let nt=null,st={},Pt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),O=new Ce().fromArray(Pt),ht=new Ce().fromArray(Xt);function K(P,j,Z,xt){let gt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(P,_t),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Z;Wt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(j+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return _t}let Tt={};Tt[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(Gs),Et(!1),Mt(Nc),yt(i.CULL_FACE),mt(hs);function yt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ft(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ut(P,j){return u[P]!==j?(i.bindFramebuffer(P,j),u[P]=j,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=j),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Lt(P,j){let Z=m,xt=!1;if(P){Z=f.get(j),Z===void 0&&(Z=[],f.set(j,Z));let gt=P.textures;if(Z.length!==gt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Wt=gt.length;_t<Wt;_t++)Z[_t]=i.COLOR_ATTACHMENT0+_t;Z.length=gt.length,xt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,xt=!0);xt&&i.drawBuffers(Z)}function te(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let ie={[us]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};ie[Yu]=i.MIN,ie[Zu]=i.MAX;let et={[Ju]:i.ZERO,[$u]:i.ONE,[Ku]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(P,j,Z,xt,gt,_t,Wt,oe,ft,Zt){if(P===hs){p===!0&&(Ft(i.BLEND),p=!1);return}if(p===!1&&(yt(i.BLEND),p=!0),P!==Wu){if(P!==g||Zt!==C){if((v!==us||T!==us)&&(i.blendEquation(i.FUNC_ADD),v=us,T=us),Zt)switch(P){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",P);break}else switch(P){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",P);break}y=null,_=null,S=null,M=null,b.set(0,0,0),I=0,g=P,C=Zt}return}gt=gt||j,_t=_t||Z,Wt=Wt||xt,(j!==v||gt!==T)&&(i.blendEquationSeparate(ie[j],ie[gt]),v=j,T=gt),(Z!==y||xt!==_||_t!==S||Wt!==M)&&(i.blendFuncSeparate(et[Z],et[xt],et[_t],et[Wt]),y=Z,_=xt,S=_t,M=Wt),(oe.equals(b)===!1||ft!==I)&&(i.blendColor(oe.r,oe.g,oe.b,ft),b.copy(oe),I=ft),g=P,C=!1}function dt(P,j){P.side===Se?Ft(i.CULL_FACE):yt(i.CULL_FACE);let Z=P.side===cn;j&&(Z=!Z),Et(Z),P.blending===rr&&P.transparent===!1?mt(hs):mt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let xt=P.stencilWrite;o.setTest(xt),xt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Nt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Mt(P){P!==Gu?(yt(i.CULL_FACE),P!==B&&(P===Nc?i.cullFace(i.BACK):P===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),B=P}function Kt(P){P!==H&&(W&&i.lineWidth(P),H=P)}function Nt(P,j,Z){P?(yt(i.POLYGON_OFFSET_FILL),(D!==j||V!==Z)&&(D=j,V=Z,a.getReversed()&&(j=-j,Z=-Z),i.polygonOffset(j,Z))):Ft(i.POLYGON_OFFSET_FILL)}function fe(P){P?yt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function pe(P){P===void 0&&(P=i.TEXTURE0+J-1),nt!==P&&(i.activeTexture(P),nt=P)}function ve(P,j,Z){Z===void 0&&(nt===null?Z=i.TEXTURE0+J-1:Z=nt);let xt=st[Z];xt===void 0&&(xt={type:void 0,texture:void 0},st[Z]=xt),(xt.type!==P||xt.texture!==j)&&(nt!==Z&&(i.activeTexture(Z),nt=Z),i.bindTexture(P,j||Tt[P]),xt.type=P,xt.texture=j)}function F(){let P=st[nt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Vt(){try{i.texSubImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function it(){try{i.texSubImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Yt(){try{i.texStorage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function R(){try{i.texStorage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function w(){try{i.texImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function k(){try{i.texImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function ct(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function Q(P,j){d[P]!==j&&(i.pixelStorei(P,j),d[P]=j)}function tt(P){O.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),O.copy(P))}function lt(P){ht.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ht.copy(P))}function X(P,j){let Z=c.get(j);Z===void 0&&(Z=new WeakMap,c.set(j,Z));let xt=Z.get(P);xt===void 0&&(xt=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,xt,xt),Z.set(P,xt))}function $(P,j,Z){let gt=c.get(j).get(P);l[gt]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,Z),l[gt]=Z)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,st={},u={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,y=null,_=null,T=null,S=null,M=null,b=new Dt(0,0,0),I=0,C=!1,L=null,B=null,H=null,D=null,V=null,O.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ft,bindFramebuffer:Ut,drawBuffers:Lt,useProgram:te,setBlending:mt,setMaterial:dt,setFlipSided:Et,setCullFace:Mt,setLineWidth:Kt,setPolygonOffset:Nt,setScissorTest:fe,activeTexture:pe,bindTexture:ve,unbindTexture:F,compressedTexImage2D:ze,compressedTexImage3D:de,texImage2D:w,texImage3D:k,pixelStorei:Q,getParameter:ct,updateUBOMapping:X,uniformBlockBinding:$,texStorage2D:Yt,texStorage3D:R,texSubImage2D:Vt,texSubImage3D:it,compressedTexSubImage2D:Oe,compressedTexSubImage3D:qt,scissor:tt,viewport:lt,reset:ut}}function kx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):Or("canvas")}function v(R,w,k){let ct=1,Q=Yt(R);if((Q.width>k||Q.height>k)&&(ct=k/Math.max(Q.width,Q.height)),ct<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let tt=Math.floor(ct*Q.width),lt=Math.floor(ct*Q.height);u===void 0&&(u=g(tt,lt));let X=w?g(tt,lt):u;return X.width=tt,X.height=lt,X.getContext("2d").drawImage(R,0,0,tt,lt),Jt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+tt+"x"+lt+")."),X}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function y(R){return R.generateMipmaps}function _(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,w,k,ct,Q,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let lt;ct&&(lt=t.get("EXT_texture_norm16"),lt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=w;if(w===i.RED&&(k===i.FLOAT&&(X=i.R32F),k===i.HALF_FLOAT&&(X=i.R16F),k===i.UNSIGNED_BYTE&&(X=i.R8),k===i.UNSIGNED_SHORT&&lt&&(X=lt.R16_EXT),k===i.SHORT&&lt&&(X=lt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.R8UI),k===i.UNSIGNED_SHORT&&(X=i.R16UI),k===i.UNSIGNED_INT&&(X=i.R32UI),k===i.BYTE&&(X=i.R8I),k===i.SHORT&&(X=i.R16I),k===i.INT&&(X=i.R32I)),w===i.RG&&(k===i.FLOAT&&(X=i.RG32F),k===i.HALF_FLOAT&&(X=i.RG16F),k===i.UNSIGNED_BYTE&&(X=i.RG8),k===i.UNSIGNED_SHORT&&lt&&(X=lt.RG16_EXT),k===i.SHORT&&lt&&(X=lt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RG8UI),k===i.UNSIGNED_SHORT&&(X=i.RG16UI),k===i.UNSIGNED_INT&&(X=i.RG32UI),k===i.BYTE&&(X=i.RG8I),k===i.SHORT&&(X=i.RG16I),k===i.INT&&(X=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGB8UI),k===i.UNSIGNED_SHORT&&(X=i.RGB16UI),k===i.UNSIGNED_INT&&(X=i.RGB32UI),k===i.BYTE&&(X=i.RGB8I),k===i.SHORT&&(X=i.RGB16I),k===i.INT&&(X=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),k===i.UNSIGNED_INT&&(X=i.RGBA32UI),k===i.BYTE&&(X=i.RGBA8I),k===i.SHORT&&(X=i.RGBA16I),k===i.INT&&(X=i.RGBA32I)),w===i.RGB&&(k===i.UNSIGNED_SHORT&&lt&&(X=lt.RGB16_EXT),k===i.SHORT&&lt&&(X=lt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),w===i.RGBA){let $=tt?Fr:_e.getTransfer(Q);k===i.FLOAT&&(X=i.RGBA32F),k===i.HALF_FLOAT&&(X=i.RGBA16F),k===i.UNSIGNED_BYTE&&(X=$===Te?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&lt&&(X=lt.RGBA16_EXT),k===i.SHORT&&lt&&(X=lt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(R,w){let k;return R?w===null||w===Un||w===fs?k=i.DEPTH24_STENCIL8:w===Fn?k=i.DEPTH32F_STENCIL8:w===or&&(k=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Un||w===fs?k=i.DEPTH_COMPONENT24:w===Fn?k=i.DEPTH_COMPONENT32F:w===or&&(k=i.DEPTH_COMPONENT16),k}function b(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function I(R){let w=new WeakRef(R);n.get(R).__ref=w,m.add(w),x.register(R,w,w)}function C(R){let w=n.get(R).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function L(R){H(R.target)}function B(R){D(R.target)}function H(R){R.removeEventListener("dispose",L),C(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",B),C(R),ot(R)}function V(){for(let R of m){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):H(w))}m.clear(),d.clear()}function J(R){let w=n.get(R);if(w.__webglInit===void 0)return;let k=R.source,ct=f.get(k);if(ct){let Q=ct[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&W(R),Object.keys(ct).length===0&&f.delete(k)}n.remove(R)}function W(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let k=R.source,ct=f.get(k);delete ct[w.__cacheKey],a.memory.textures--}function ot(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&H(k),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let tt=0;tt<w.__webglFramebuffer[Q].length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[Q][tt]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ct=R.textures;for(let Q=0,tt=ct.length;Q<tt;Q++){let lt=n.get(ct[Q]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(ct[Q])}n.remove(R)}let Y=0;function nt(){Y=0}function st(){return Y}function Pt(R){Y=R}function Xt(){let R=Y;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function O(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ht(R,w){let k=n.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let ct=R.image;if(ct===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(k,R,w);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function K(R,w){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){dt(k,R,w);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function Tt(R,w){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){dt(k,R,w);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function yt(R,w){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Et(k,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}let Ft={[Ni]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},Ut={[sn]:i.NEAREST,[ud]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[qo]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Lt={[md]:i.NEVER,[sh]:i.ALWAYS,[gd]:i.LESS,[nh]:i.LEQUAL,[_d]:i.EQUAL,[ih]:i.GEQUAL,[xd]:i.GREATER,[yd]:i.NOTEQUAL};function te(R,w){if(w.type===Fn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Mn||w.magFilter===qo||w.magFilter===fa||w.magFilter===Si||w.minFilter===Mn||w.minFilter===qo||w.minFilter===fa||w.minFilter===Si)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ft[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ft[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ft[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ut[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ut[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==fa&&w.minFilter!==Si||w.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ie(R,w){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",L),I(w));let ct=w.source,Q=f.get(ct);Q===void 0&&(Q={},f.set(ct,Q));let tt=O(w);if(tt!==R.__cacheKey){Q[tt]===void 0&&(Q[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[tt].usedTimes++;let lt=Q[R.__cacheKey];lt!==void 0&&(Q[R.__cacheKey].usedTimes--,lt.usedTimes===0&&W(w)),R.__cacheKey=tt,R.__webglTexture=Q[tt].texture}return k}function et(R,w,k){return Math.floor(Math.floor(R/k)/w)}function mt(R,w,k,ct){let tt=R.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,k,ct,w.data);else{tt.sort((P,j)=>P.start-j.start);let lt=0;for(let P=1;P<tt.length;P++){let j=tt[lt],Z=tt[P],xt=j.start+j.count,gt=et(Z.start,w.width,4),_t=et(j.start,w.width,4);Z.start<=xt+1&&gt===_t&&et(Z.start+Z.count-1,w.width,4)===gt?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++lt,tt[lt]=Z)}tt.length=lt+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let P=0,j=tt.length;P<j;P++){let Z=tt[P],xt=Math.floor(Z.start/4),gt=Math.ceil(Z.count/4),_t=xt%w.width,Wt=Math.floor(xt/w.width),oe=gt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Wt,oe,ft,k,ct,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function dt(R,w,k){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);let Q=ie(R,w),tt=w.source;e.bindTexture(ct,R.__webglTexture,i.TEXTURE0+k);let lt=n.get(tt);if(tt.version!==lt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ft=_e.getPrimaries(_e.workingColorSpace),Zt=w.colorSpace===wi?null:_e.getPrimaries(w.colorSpace),ae=w.colorSpace===wi||ft===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let $=v(w.image,!1,s.maxTextureSize);$=qt(w,$);let ut=r.convert(w.format,w.colorSpace),P=r.convert(w.type),j=S(w.internalFormat,ut,P,w.normalized,w.colorSpace,w.isVideoTexture);te(ct,w);let Z,xt=w.mipmaps,gt=w.isVideoTexture!==!0,_t=lt.__version===void 0||Q===!0,Wt=tt.dataReady,oe=b(w,$);if(w.isDepthTexture)j=M(w.format===bi,w.type),_t&&(gt?e.texStorage2D(i.TEXTURE_2D,1,j,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,j,$.width,$.height,0,ut,P,null));else if(w.isDataTexture)if(xt.length>0){gt&&_t&&e.texStorage2D(i.TEXTURE_2D,oe,j,xt[0].width,xt[0].height);for(let ft=0,Zt=xt.length;ft<Zt;ft++)Z=xt[ft],gt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Z.width,Z.height,ut,P,Z.data):e.texImage2D(i.TEXTURE_2D,ft,j,Z.width,Z.height,0,ut,P,Z.data);w.generateMipmaps=!1}else gt?(_t&&e.texStorage2D(i.TEXTURE_2D,oe,j,$.width,$.height),Wt&&mt(w,$,ut,P)):e.texImage2D(i.TEXTURE_2D,0,j,$.width,$.height,0,ut,P,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){gt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,j,xt[0].width,xt[0].height,$.depth);for(let ft=0,Zt=xt.length;ft<Zt;ft++)if(Z=xt[ft],w.format!==Wn)if(ut!==null)if(gt){if(Wt)if(w.layerUpdates.size>0){let ae=mh(Z.width,Z.height,w.format,w.type);for(let At of w.layerUpdates){let Re=Z.data.subarray(At*ae/Z.data.BYTES_PER_ELEMENT,(At+1)*ae/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,At,Z.width,Z.height,1,ut,Re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Z.width,Z.height,$.depth,ut,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,j,Z.width,Z.height,$.depth,0,Z.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Z.width,Z.height,$.depth,ut,P,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,j,Z.width,Z.height,$.depth,0,ut,P,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{gt&&_t&&e.texStorage2D(i.TEXTURE_2D,oe,j,xt[0].width,xt[0].height);for(let ft=0,Zt=xt.length;ft<Zt;ft++)Z=xt[ft],w.format!==Wn?ut!==null?gt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Z.width,Z.height,ut,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,j,Z.width,Z.height,0,Z.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Z.width,Z.height,ut,P,Z.data):e.texImage2D(i.TEXTURE_2D,ft,j,Z.width,Z.height,0,ut,P,Z.data)}else if(w.isDataArrayTexture)if(gt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,j,$.width,$.height,$.depth),Wt)if(w.layerUpdates.size>0){let ft=mh($.width,$.height,w.format,w.type);for(let Zt of w.layerUpdates){let ae=$.data.subarray(Zt*ft/$.data.BYTES_PER_ELEMENT,(Zt+1)*ft/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,$.width,$.height,1,ut,P,ae)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ut,P,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,$.width,$.height,$.depth,0,ut,P,$.data);else if(w.isData3DTexture)gt?(_t&&e.texStorage3D(i.TEXTURE_3D,oe,j,$.width,$.height,$.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ut,P,$.data)):e.texImage3D(i.TEXTURE_3D,0,j,$.width,$.height,$.depth,0,ut,P,$.data);else if(w.isFramebufferTexture){if(_t)if(gt)e.texStorage2D(i.TEXTURE_2D,oe,j,$.width,$.height);else{let ft=$.width,Zt=$.height;for(let ae=0;ae<oe;ae++)e.texImage2D(i.TEXTURE_2D,ae,j,ft,Zt,0,ut,P,null),ft>>=1,Zt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),$.parentNode!==ft){ft.appendChild($),d.add(w),ft.onpaint=Zt=>{let ae=Zt.changedElements;for(let At of d)ae.includes(At.image)&&(At.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let ae=i.RGBA,At=i.RGBA,Re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,At,Re,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(gt&&_t){let ft=Yt(xt[0]);e.texStorage2D(i.TEXTURE_2D,oe,j,ft.width,ft.height)}for(let ft=0,Zt=xt.length;ft<Zt;ft++)Z=xt[ft],gt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,ut,P,Z):e.texImage2D(i.TEXTURE_2D,ft,j,ut,P,Z);w.generateMipmaps=!1}else if(gt){if(_t){let ft=Yt($);e.texStorage2D(i.TEXTURE_2D,oe,j,ft.width,ft.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,P,$)}else e.texImage2D(i.TEXTURE_2D,0,j,ut,P,$);y(w)&&w.mipmapsAutoUpdate===!0&&_(ct),lt.__version=tt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Et(R,w,k){if(w.image.length!==6)return;let ct=ie(R,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let tt=n.get(Q);if(Q.version!==tt.__version||ct===!0){e.activeTexture(i.TEXTURE0+k);let lt=_e.getPrimaries(_e.workingColorSpace),X=w.colorSpace===wi?null:_e.getPrimaries(w.colorSpace),$=w.colorSpace===wi||lt===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ut=w.isCompressedTexture||w.image[0].isCompressedTexture,P=w.image[0]&&w.image[0].isDataTexture,j=[];for(let At=0;At<6;At++)!ut&&!P?j[At]=v(w.image[At],!0,s.maxCubemapSize):j[At]=P?w.image[At].image:w.image[At],j[At]=qt(w,j[At]);let Z=j[0],xt=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),_t=S(w.internalFormat,xt,gt,w.normalized,w.colorSpace),Wt=w.isVideoTexture!==!0,oe=tt.__version===void 0||ct===!0,ft=Q.dataReady,Zt=b(w,Z);te(i.TEXTURE_CUBE_MAP,w);let ae;if(w.isDepthTexture){if(_t=M(w.format===bi,w.type),oe)if(Wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,Z.width,Z.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,Z.width,Z.height,0,xt,gt,null)}else if(ut){Wt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,_t,Z.width,Z.height);for(let At=0;At<6;At++){ae=j[At].mipmaps;for(let Re=0;Re<ae.length;Re++){let Qe=ae[Re];w.format!==Wn?xt!==null?Wt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Re,0,0,Qe.width,Qe.height,xt,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Re,_t,Qe.width,Qe.height,0,Qe.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Re,0,0,Qe.width,Qe.height,xt,gt,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Re,_t,Qe.width,Qe.height,0,xt,gt,Qe.data)}}}else{if(ae=w.mipmaps,Wt&&oe){ae.length>0&&Zt++;let At=Yt(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,_t,At.width,At.height)}for(let At=0;At<6;At++)if(P){Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,j[At].width,j[At].height,xt,gt,j[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,j[At].width,j[At].height,0,xt,gt,j[At].data);for(let Re=0;Re<ae.length;Re++){let Ai=ae[Re].image[At].image;Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Re+1,0,0,Ai.width,Ai.height,xt,gt,Ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Re+1,_t,Ai.width,Ai.height,0,xt,gt,Ai.data)}}else{Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,xt,gt,j[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,xt,gt,j[At]);for(let Re=0;Re<ae.length;Re++){let Qe=ae[Re];Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Re+1,0,0,xt,gt,Qe.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Re+1,_t,xt,gt,Qe.image[At])}}}y(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),tt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Mt(R,w,k,ct,Q,tt){let lt=r.convert(k.format,k.colorSpace),X=r.convert(k.type),$=S(k.internalFormat,lt,X,k.normalized,k.colorSpace),ut=n.get(w),P=n.get(k);if(P.__renderTarget=w,!ut.__hasExternalTextures){let j=Math.max(1,w.width>>tt),Z=Math.max(1,w.height>>tt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,tt,$,j,Z,w.depth,0,lt,X,null):e.texImage2D(Q,tt,$,j,Z,0,lt,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),it(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Q,P.__webglTexture,0,Vt(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,Q,P.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(R,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let ct=w.depthTexture,Q=ct&&ct.isDepthTexture?ct.type:null,tt=M(w.stencilBuffer,Q),lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;it(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(w),tt,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(w),tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,R)}else{let ct=w.textures;for(let Q=0;Q<ct.length;Q++){let tt=ct[Q],lt=r.convert(tt.format,tt.colorSpace),X=r.convert(tt.type),$=S(tt.internalFormat,lt,X,tt.normalized,tt.colorSpace);it(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(w),$,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(w),$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(R,w,k){let ct=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(w.depthTexture);Q.__renderTarget=w;let tt=ct?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||tt.width!==w.width||tt.height!==w.height)&&(tt.width=w.width,tt.height=w.height,w.depthTexture.needsUpdate=!0),ct?yt(w.depthTexture,0):ht(w.depthTexture,0);let lt=Q.__webglTexture,X=Vt(w),$=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ut=w.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===vi)it(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,$,lt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ut,$,lt,0);else if(w.depthTexture.format===bi)it(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,$,lt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ut,$,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(R){let w=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ct=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",Q)};ct.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=ct}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(k)for(let ct=0;ct<6;ct++)Nt(w.__webglFramebuffer[ct],R,ct);else R.texture.mipmaps.length>0?Nt(w.__webglFramebuffer[0],R,0):Nt(w.__webglFramebuffer,R,0);else if(k){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=i.createRenderbuffer(),Kt(w.__webglDepthbuffer[ct],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,tt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Kt(w.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(R,w,k){let ct=n.get(R);w!==void 0&&Mt(ct.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&fe(R)}function ve(R){let w=R.texture,k=n.get(R),ct=n.get(w);R.addEventListener("dispose",B),I(R);let Q=R.textures,tt=R.isWebGLCubeRenderTarget===!0,lt=Q.length>1;if(lt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,a.memory.textures++),tt){k.__webglFramebuffer=[];for(let X=0;X<6;X++)if(w.mipmaps.length>0){k.__webglFramebuffer[X]=[];for(let $=0;$<w.mipmaps.length;$++)k.__webglFramebuffer[X][$]=i.createFramebuffer()}else k.__webglFramebuffer[X]=i.createFramebuffer()}else{if(w.mipmaps.length>0){k.__webglFramebuffer=[];for(let X=0;X<w.mipmaps.length;X++)k.__webglFramebuffer[X]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(lt)for(let X=0,$=Q.length;X<$;X++){let ut=n.get(Q[X]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&it(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let X=0;X<Q.length;X++){let $=Q[X];k.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[X]);let ut=r.convert($.format,$.colorSpace),P=r.convert($.type),j=S($.internalFormat,ut,P,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),Z=Vt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,j,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,k.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),te(i.TEXTURE_CUBE_MAP,w);for(let X=0;X<6;X++)if(w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)Mt(k.__webglFramebuffer[X][$],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else Mt(k.__webglFramebuffer[X],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);y(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let X=0,$=Q.length;X<$;X++){let ut=Q[X],P=n.get(ut),j=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,P.__webglTexture),te(j,ut),Mt(k.__webglFramebuffer,R,ut,i.COLOR_ATTACHMENT0+X,j,0),y(ut)&&_(j)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(X=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,ct.__webglTexture),te(X,w),w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)Mt(k.__webglFramebuffer[$],R,w,i.COLOR_ATTACHMENT0,X,$);else Mt(k.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,X,0);y(w)?_(X):w.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&fe(R)}function F(R){let w=R.textures;for(let k=0,ct=w.length;k<ct;k++){let Q=w[k];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let tt=T(R),lt=n.get(Q).__webglTexture;e.bindTexture(tt,lt),_(tt),e.unbindTexture()}}}let ze=[];function de(R){if(R.samples>0){if(it(R)===!1){let w=R.textures,k=R.width,ct=R.height,Q=i.COLOR_BUFFER_BIT,tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(R),X=w.length>1;if(X)for(let ut=0;ut<w.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ut=0;ut<w.length;ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ut]);let P=n.get(w[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,k,ct,0,0,k,ct,Q,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+ut),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ze.push(tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ut=0;ut<w.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ut]);let P=n.get(w[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Vt(R){return Math.min(s.maxSamples,R.samples)}function it(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Oe(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function qt(R,w){let k=R.colorSpace,ct=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==ts&&k!==wi&&(_e.getTransfer(k)===Te?(ct!==Wn||Q!==En)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",k)),w}function Yt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=nt,this.getTextureUnits=st,this.setTextureUnits=Pt,this.setTexture2D=ht,this.setTexture2DArray=K,this.setTexture3D=Tt,this.setTextureCube=yt,this.rebindTextures=pe,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=it,this.dispose=V}function zx(i,t){function e(n,s=wi){let r,a=_e.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return i.BYTE;if(n===$c)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Yo)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===th)return i.RGB;if(n===Wn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===$o)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===Qo)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===_a)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===al||n===ol||n===ll||n===xa||n===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Tl||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Rl||n===ya||n===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:Gx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new wh,g={},v=e.getContextAttributes(),y=null,_=null,T=[],S=[],M=new rt,b=null,I=null,C=new mn;C.viewport=new Ce;let L=new mn;L.viewport=new Ce;let B=[C,L],H=new Ho,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let ht=T[O];return ht===void 0&&(ht=new qs,T[O]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(O){let ht=T[O];return ht===void 0&&(ht=new qs,T[O]=ht),ht.getGripSpace()},this.getHand=function(O){let ht=T[O];return ht===void 0&&(ht=new qs,T[O]=ht),ht.getHandSpace()};function J(O){let ht=S.indexOf(O.inputSource);if(ht===-1)return;let K=T[ht];K!==void 0&&(K.update(O.inputSource,O.frame,c||a),K.dispatchEvent({type:O.type,data:O.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ot);for(let O=0;O<T.length;O++){let ht=S[O];ht!==null&&(S[O]=null,T[O].disconnect(ht))}D=null,V=null,p.reset();for(let O in g)delete g[O];if(t.setRenderTarget(y),f=null,u=null,d=null,s=null,_=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),I!==null){let O=I.camera;O.fov=I.fov,O.zoom=I.zoom,O.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ot),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,Tt=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=v.stencil?bi:vi,Tt=v.stencil?fs:Un);let Ft={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Sn(u.textureWidth,u.textureHeight,{format:Wn,type:En,depthTexture:new jn(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let K={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Sn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot(O){for(let ht=0;ht<O.removed.length;ht++){let K=O.removed[ht],Tt=S.indexOf(K);Tt>=0&&(S[Tt]=null,T[Tt].disconnect(K))}for(let ht=0;ht<O.added.length;ht++){let K=O.added[ht],Tt=S.indexOf(K);if(Tt===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=S.length){S.push(K),Tt=Ft;break}else if(S[Ft]===null){S[Ft]=K,Tt=Ft;break}if(Tt===-1)break}let yt=T[Tt];yt&&yt.connect(K)}}function Y(O,ht){ht===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(ht.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let ht=O.near,K=O.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(K=p.depthFar)),H.near=L.near=C.near=ht,H.far=L.far=C.far=K,(D!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,V=H.far),H.layers.mask=O.layers.mask|6,C.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let Tt=O.parent,yt=H.cameras;Y(H,Tt);for(let Ft=0;Ft<yt.length;Ft++)Y(yt[Ft],Tt);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&O.isPerspectiveCamera&&(I={camera:O,fov:O.fov,zoom:O.zoom}),nt(O,H,Tt)};function nt(O,ht,K){K===null?O.matrix.copy(ht.matrixWorld):(O.matrix.copy(K.matrixWorld),O.matrix.invert(),O.matrix.multiply(ht.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(ht.projectionMatrix),O.projectionMatrixInverse.copy(ht.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ws*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(O){return g[O]};let st=null;function Pt(O,ht){if(h=ht.getViewerPose(c||a),m=ht,h!==null){let K=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Tt=!1;K.length!==H.cameras.length&&(H.cameras.length=0,Tt=!0);for(let Lt=0;Lt<K.length;Lt++){let te=K[Lt],ie=null;if(f!==null)ie=f.getViewport(te);else{let mt=d.getViewSubImage(u,te);ie=mt.viewport,Lt===0&&(t.setRenderTargetTextures(_,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(_))}let et=B[Lt];et===void 0&&(et=new mn,et.layers.enable(Lt),et.viewport=new Ce,B[Lt]=et),et.matrix.fromArray(te.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(te.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ie.x,ie.y,ie.width,ie.height),Lt===0&&(H.matrix.copy(et.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Tt===!0&&H.cameras.push(et)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Lt=d.getDepthInformation(K[0]);Lt&&Lt.isValid&&Lt.texture&&p.init(Lt,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Lt=0;Lt<K.length;Lt++){let te=K[Lt].camera;if(te){let ie=g[te];ie||(ie=new jr,g[te]=ie);let et=d.getCameraImage(te);ie.sourceTexture=et}}}}for(let K=0;K<T.length;K++){let Tt=S[K],yt=T[K];Tt!==null&&yt!==void 0&&yt.update(Tt,ht,c||a)}st&&st(O,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let Xt=new tf;Xt.setAnimationLoop(Pt),this.setAnimationLoop=function(O){st=O},this.dispose=function(){}}},Hx=new ee,uf=new ne;uf.set(-1,0,0,0,1,0,0,0,1);function Wx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,dh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(uf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xx(i,t,e,n){let s={},r={};function a(v,y){let _=y.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,y){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",p));let T=y.program;n.updateUBOMapping(v,T);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let y=i.createBuffer(),_=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,M=_.length;S<M;S++){let b=_[S];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],S,I,T);else h(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,_,T){if(u(v,y,_,T)===!0){let S=v.__offset,M=v.value;if(Array.isArray(M)){let b=0;for(let I=0;I<M.length;I++){let C=M[I],L=x(C,!0);d(C,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function u(v,y,_,T){let S=v.value,M=y+"_"+_;if(Array.isArray(S)){T[M]===void 0&&(T[M]=[]);let b=T[M],I=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(I=!0);return I}return f(S,T,M)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let T=y[_];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let y=v.uniforms,_=0,T=16;for(let M=0,b=y.length;M<b;M++){let I=Array.isArray(y[M])?y[M]:[y[M]];for(let C=0,L=I.length;C<L;C++){let B=I[C],H=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(y[M])||Array.isArray(B.value),V=_;for(let W=0,ot=H.length;W<ot;W++){let Y=H[W],nt=x(Y,D),st=_%T,Pt=st%nt.boundary,Xt=st+Pt;_+=Pt,Xt!==0&&T-Xt<nt.storage&&(_+=T-Xt),W===0&&(V=_),_+=nt.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((_-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let S=_%T;return S>0&&(_+=T-S),v.__size=_,v.__cache={},this}function x(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(v){let y=v.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function Yx(){return li===null&&(li=new Js(qx,16,16,ki,On),li.name="DFG_LUT",li.minFilter=Mn,li.magFilter=Mn,li.wrapS=ni,li.wrapT=ni,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Nl=class{constructor(t={}){let{canvas:e=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=En}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,p=new Set([Qo,jo,Ko]),g=new Set([En,Un,or,fs,Zo,Jo]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,S=null,M=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,B=null,H=null,D=null,V=null;this._outputColorSpace=nn;let J=0,W=0,ot=null,Y=-1,nt=null,st=new Ce,Pt=new Ce,Xt=null,O=new Dt(0),ht=0,K=e.width,Tt=e.height,yt=1,Ft=null,Ut=null,Lt=new Ce(0,0,K,Tt),te=new Ce(0,0,K,Tt),ie=!1,et=new Ui,mt=new wo,dt=!1,Et=!1,Mt=new ee,Kt=new N,Nt=new Ce,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function ve(){return ot===null?yt:1}let F=n;function ze(E,U){return e.getContext(E,U)}let de,Vt,it,Oe,qt,Yt,R,w,k,ct,Q,tt,lt,X,$,ut,P,j,Z,xt,gt,_t,Wt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",At,!1),F===null){let U="webgl2";if(F=ze(U,E),F===null)throw ze(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(E){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Qt("WebGLRenderer: "+E.message),E}function oe(){de=new s_(F),de.init(),gt=new zx(F,de),Vt=new Yg(F,de,t,gt),it=new Bx(F,de),Vt.reversedDepthBuffer&&u&&it.buffers.depth.setReversed(!0),H=F.createFramebuffer(),D=F.createFramebuffer(),V=F.createFramebuffer(),Oe=new o_(F),qt=new wx,Yt=new kx(F,de,it,qt,Vt,gt,Oe),R=new i_(C),w=new cm(F),_t=new Xg(F,w),k=new r_(F,w,Oe,_t),ct=new c_(F,k,w,_t,Oe),j=new l_(F,Vt,Yt),$=new Zg(qt),Q=new bx(C,R,de,Vt,_t,$),tt=new Wx(C,qt),lt=new Ex,X=new Lx(de),P=new Wg(C,R,it,ct,m,l),ut=new Ox(C,ct,Vt),Wt=new Xx(F,Oe,Vt,it),Z=new qg(F,de,Oe),xt=new a_(F,de,Oe),Oe.programs=Q.programs,C.capabilities=Vt,C.extensions=de,C.properties=qt,C.renderLists=lt,C.shadowMap=ut,C.state=it,C.info=Oe}x!==En&&(I=new u_(x,e.width,e.height,o,s,r));let ft=new Th(C,F);this.xr=ft,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=de.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=de.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(E){E!==void 0&&(yt=E,this.setSize(K,Tt,!1))},this.getSize=function(E){return E.set(K,Tt)},this.setSize=function(E,U,q=!0){if(ft.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,Tt=U,e.width=Math.floor(E*yt),e.height=Math.floor(U*yt),q===!0&&(e.style.width=E+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(K*yt,Tt*yt).floor()},this.setDrawingBufferSize=function(E,U,q){K=E,Tt=U,yt=q,e.width=Math.floor(E*q),e.height=Math.floor(U*q),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===En){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(Lt)},this.setViewport=function(E,U,q,z){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,U,q,z),it.viewport(st.copy(Lt).multiplyScalar(ve()).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,U,q,z){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,U,q,z),it.scissor(Pt.copy(te).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(E){it.setScissorTest(ie=E)},this.setOpaqueSort=function(E){Ft=E},this.setTransparentSort=function(E){Ut=E},this.getClearColor=function(E){return E.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,q=!0){let z=0;if(E){let G=!1;if(ot!==null){let St=ot.texture.format;G=p.has(St)}if(G){let St=ot.texture.type,Ot=g.has(St),vt=P.getClearColor(),Ct=P.getClearAlpha(),Ht=vt.r,se=vt.g,me=vt.b;Ot?(v[0]=Ht,v[1]=se,v[2]=me,v[3]=Ct,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=Ht,y[1]=se,y[2]=me,y[3]=Ct,F.clearBufferiv(F.COLOR,0,y))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",At,!1),P.dispose(),lt.dispose(),X.dispose(),Yt.dispose(),qt.dispose(),R.dispose(),ct.dispose(),k.dispose(),_t.dispose(),Wt.dispose(),Q.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Xh),ft.removeEventListener("sessionend",qh),Xi.stop()};function Zt(E){E.preventDefault(),Br("WebGLRenderer: Context Lost."),L=!0}function ae(){Br("WebGLRenderer: Context Restored."),L=!1;let E=Oe.autoReset,U=ut.enabled,q=ut.autoUpdate,z=ut.needsUpdate,G=ut.type;oe(),Oe.autoReset=E,ut.enabled=U,ut.autoUpdate=q,ut.needsUpdate=z,ut.type=G}function At(E){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Re(E){let U=E.target;U.removeEventListener("dispose",Re),Qe(U)}function Qe(E){Ai(E),qt.remove(E)}function Ai(E){let U=qt.get(E).programs;U!==void 0&&(U.forEach(function(q){Q.releaseProgram(q)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,q,z,G,St){U===null&&(U=fe);let Ot=G.isMesh&&G.matrixWorld.determinantAffine()<0,vt=Df(E,U,q,z,G);it.setMaterial(z,Ot);let Ct=q.index,Ht=1;if(z.wireframe===!0){if(Ct=k.getWireframeAttribute(q),Ct===void 0)return;Ht=2}let se=q.drawRange,me=q.attributes.position,kt=se.start*Ht,ge=(se.start+se.count)*Ht;St!==null&&(kt=Math.max(kt,St.start*Ht),ge=Math.min(ge,(St.start+St.count)*Ht)),Ct!==null?(kt=Math.max(kt,0),ge=Math.min(ge,Ct.count)):me!=null&&(kt=Math.max(kt,0),ge=Math.min(ge,me.count));let Ye=ge-kt;if(Ye<0||Ye===1/0)return;_t.setup(G,z,vt,q,Ct);let Fe,Ne=Z;if(Ct!==null&&(Fe=w.get(Ct),Ne=xt,Ne.setIndex(Fe)),G.isMesh)z.wireframe===!0?(it.setLineWidth(z.wireframeLinewidth*ve()),Ne.setMode(F.LINES)):Ne.setMode(F.TRIANGLES);else if(G.isLine){let un=z.linewidth;un===void 0&&(un=1),it.setLineWidth(un*ve()),G.isLineSegments?Ne.setMode(F.LINES):G.isLineLoop?Ne.setMode(F.LINE_LOOP):Ne.setMode(F.LINE_STRIP)}else G.isPoints?Ne.setMode(F.POINTS):G.isSprite&&Ne.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Ne.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let un=G._multiDrawStarts,zt=G._multiDrawCounts,yn=G._multiDrawCount,be=Ct?w.get(Ct).bytesPerElement:1,qi=qt.get(z).currentProgram.getUniforms();for(let dn=0;dn<yn;dn++)qi.setValue(F,"_gl_DrawID",dn),Ne.render(un[dn]/be,zt[dn])}else if(G.isInstancedMesh)Ne.renderInstances(kt,Ye,G.count);else if(q.isInstancedBufferGeometry){let un=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,zt=Math.min(q.instanceCount,un);Ne.renderInstances(kt,Ye,zt)}else Ne.render(kt,Ye)};function Wh(E,U,q,z){B!==null&&E.isNodeMaterial&&B.setObject(z,E),dt===!0&&$.setState(E,q,!1),E.transparent===!0&&E.side===Se&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,yr(E,U,z),E.side=ai,E.needsUpdate=!0,yr(E,U,z),E.side=Se):yr(E,U,z)}this.compile=function(E,U,q=null){q===null&&(q=E),B!==null&&B.renderStart(E,U,q),S=X.get(q),S.init(U),b.push(S),q.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),E!==q&&E.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,dt=$.init(this.clippingPlanes,Et),dt===!0&&$.setGlobalState(this.clippingPlanes,U),B!==null&&ut.render(S.state.shadowsArray,q,U);let z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let St=G.material;if(St)if(Array.isArray(St))for(let Ot=0;Ot<St.length;Ot++){let vt=St[Ot];Wh(vt,q,U,G),z.add(vt)}else Wh(St,q,U,G),z.add(St)}),S=b.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(E,U,q=null){let z=this.compile(E,U,q);return new Promise(G=>{function St(){if(z.forEach(function(Ot){let Ct=qt.get(Ot).currentProgram;(Ct===void 0||Ct.isReady())&&z.delete(Ot)}),z.size===0){G(E);return}setTimeout(St,10)}de.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Zl=null;function Pf(E){Zl&&Zl(E)}function Xh(){Xi.stop()}function qh(){Xi.start()}let Xi=new tf;Xi.setAnimationLoop(Pf),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(E){Zl=E,ft.setAnimationLoop(E),E===null?Xi.stop():Xi.start()},ft.addEventListener("sessionstart",Xh),ft.addEventListener("sessionend",qh),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(E,U);let q=ft.enabled===!0&&ft.isPresenting===!0,z=I!==null&&(ot===null||q)&&I.begin(C,ot);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(U),U=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,U,ot),S=X.get(E,b.length),S.init(U),S.state.textureUnits=Yt.getTextureUnits(),b.push(S),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?mt.setFromArrayCamera(U):et.setFromProjectionMatrix(Mt,zn,U.reversedDepth),Et=this.localClippingEnabled,dt=$.init(this.clippingPlanes,Et),T=lt.get(E,M.length),T.init(),M.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ot=C.xr.getDepthSensingMesh();Ot!==null&&Jl(Ot,U,-1/0,C.sortObjects)}Jl(E,U,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(Ft,Ut),pe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,pe&&P.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),dt===!0&&$.beginShadows();let G=S.state.shadowsArray;if(ut.render(G,E,U),dt===!0&&$.endShadows(),(z&&I.hasRenderPass())===!1){let Ot=T.opaque,vt=T.transmissive;if(S.setupLights(),U.isArrayCamera){let Ct=U.cameras;if(vt.length>0)for(let Ht=0,se=Ct.length;Ht<se;Ht++){let me=Ct[Ht];Zh(Ot,vt,E,me)}pe&&P.render(E);for(let Ht=0,se=Ct.length;Ht<se;Ht++){let me=Ct[Ht];Yh(T,E,me,me.viewport)}}else vt.length>0&&Zh(Ot,vt,E,U),pe&&P.render(E),Yh(T,E,U)}ot!==null&&W===0&&(Yt.updateMultisampleRenderTarget(ot),Yt.updateRenderTargetMipmap(ot)),z&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,U),_t.resetDefaultState(),Y=-1,nt=null,b.pop(),b.length>0?(S=b[b.length-1],Yt.setTextureUnits(S.state.textureUnits),dt===!0&&$.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?T=M[M.length-1]:T=null,B!==null&&B.renderEnd()};function Jl(E,U,q,z){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ot=U.isArrayCamera?mt:et;if(!E.frustumCulled||E.intersectsFrustum(Ot)){z&&Nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let vt=ct.update(E),Ct=E.material;Ct.visible&&T.push(E,vt,Ct,q,Nt.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Ot=U.isArrayCamera?mt:et;if(!E.frustumCulled||E.intersectsFrustum(Ot)){let vt=ct.update(E),Ct=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Nt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Nt.copy(vt.boundingSphere.center)),Nt.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ct)){let Ht=vt.groups;for(let se=0,me=Ht.length;se<me;se++){let kt=Ht[se],ge=Ct[kt.materialIndex];ge&&ge.visible&&T.push(E,vt,ge,q,Nt.z,kt,U)}}else Ct.visible&&T.push(E,vt,Ct,q,Nt.z,null,U)}}}let St=E.children;for(let Ot=0,vt=St.length;Ot<vt;Ot++)Jl(St[Ot],U,q,z)}function Yh(E,U,q,z){let{opaque:G,transmissive:St,transparent:Ot}=E;S.setupLightsView(q),dt===!0&&$.setGlobalState(C.clippingPlanes,q),z&&it.viewport(st.copy(z)),G.length>0&&La(G,U,q),St.length>0&&La(St,U,q),Ot.length>0&&La(Ot,U,q),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Zh(E,U,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let kt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new Sn(1,1,{generateMipmaps:!0,type:kt?On:En,minFilter:Si,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let St=S.state.transmissionRenderTarget[z.id],Ot=z.viewport||st;St.setSize(Ot.z*C.transmissionResolutionScale,Ot.w*C.transmissionResolutionScale);let vt=C.getRenderTarget(),Ct=C.getActiveCubeFace(),Ht=C.getActiveMipmapLevel();C.setRenderTarget(St),C.getClearColor(O),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),pe&&P.render(q);let se=C.toneMapping;C.toneMapping=Hn;let me=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),dt===!0&&$.setGlobalState(C.clippingPlanes,z),La(E,q,z),Yt.updateMultisampleRenderTarget(St),Yt.updateRenderTargetMipmap(St),de.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ge=0,Ye=U.length;ge<Ye;ge++){let Fe=U[ge],{object:Ne,geometry:un,material:zt,group:yn}=Fe;if(zt.side===Se&&Ne.layers.test(z.layers)){let be=zt.side;zt.side=cn,zt.needsUpdate=!0,Jh(Ne,q,z,un,zt,yn),zt.side=be,zt.needsUpdate=!0,kt=!0}}kt===!0&&(Yt.updateMultisampleRenderTarget(St),Yt.updateRenderTargetMipmap(St))}C.setRenderTarget(vt,Ct,Ht),C.setClearColor(O,ht),me!==void 0&&(z.viewport=me),C.toneMapping=se}function La(E,U,q){let z=U.isScene===!0?U.overrideMaterial:null;for(let G=0,St=E.length;G<St;G++){let Ot=E[G],{object:vt,geometry:Ct,group:Ht}=Ot,se=Ot.material;se.allowOverride===!0&&z!==null&&(se=z),vt.layers.test(q.layers)&&Jh(vt,U,q,Ct,se,Ht)}}function Jh(E,U,q,z,G,St){B!==null&&G.isNodeMaterial&&B.setObject(E,G),E.onBeforeRender(C,U,q,z,G,St),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(C,U,q,z,E,St),G.transparent===!0&&G.side===Se&&G.forceSinglePass===!1?(G.side=cn,G.needsUpdate=!0,C.renderBufferDirect(q,U,z,G,E,St),G.side=ai,G.needsUpdate=!0,C.renderBufferDirect(q,U,z,G,E,St),G.side=Se):C.renderBufferDirect(q,U,z,G,E,St),E.onAfterRender(C,U,q,z,G,St)}function $h(E){let U=0;for(let q of E)q.texture!==null&&U++;return U}function yr(E,U,q){U.isScene!==!0&&(U=fe);let z=qt.get(E),G=S.state.lights,St=S.state.shadowsArray,Ot=G.state.version,vt=Q.getParameters(E,G.state,St,U,q,S.state.lightProbeGridArray),Ct=Q.getProgramCacheKey(vt),Ht=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let se=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=R.get(E.envMap||z.environment,se),z.envMapRotation=z.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",Re),Ht=new Map,z.programs=Ht,z.programVariants=new Map);let me=Ht.get(Ct);if(me!==void 0){if(z.currentProgram===me&&z.lightsStateVersion===Ot)return jh(E,vt),me}else vt.uniforms=Q.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,q,vt),E.onBeforeCompile(vt,C),me=Q.acquireProgram(vt,Ct),Ht.set(Ct,me),z.uniforms=vt.uniforms;let kt=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=$.uniform),jh(E,vt),z.needsLights=Uf(E),z.lightsStateVersion=Ot,z.needsLights&&(kt.ambientLightColor.value=G.state.ambient,kt.lightProbe.value=G.state.probe,kt.sunLights.value=G.state.sun,kt.sunLightShadows.value=G.state.sunShadow,kt.directionalLights.value=G.state.directional,kt.directionalLightShadows.value=G.state.directionalShadow,kt.spotLights.value=G.state.spot,kt.spotLightShadows.value=G.state.spotShadow,kt.rectAreaLights.value=G.state.rectArea,kt.ltc_1.value=G.state.rectAreaLTC1,kt.ltc_2.value=G.state.rectAreaLTC2,kt.pointLights.value=G.state.point,kt.pointLightShadows.value=G.state.pointShadow,kt.hemisphereLights.value=G.state.hemi,kt.sunShadowMatrix.value=G.state.sunShadowMatrix,kt.sunShadowCascade.value=G.state.sunShadowCascade,kt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,kt.spotLightMatrix.value=G.state.spotLightMatrix,kt.spotLightMap.value=G.state.spotLightMap,kt.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=$h(S.state.lightProbeGridArray),z.currentProgram=me,z.uniformsList=null,me}function Lf(E,U,q,z,G){let St=qt.get(E),Ot=St.currentProgram.id+","+z+","+G,vt=St.programVariants.get(Ot);return vt===void 0?(vt=yr(E,U,q),St.programVariants.set(Ot,vt)):(St.currentProgram=vt,St.uniformsList=null,St.outputColorSpace=z,St.toneMapping=G),vt}function Kh(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=lr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function jh(E,U){let q=qt.get(E);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Df(E,U,q,z,G){U.isScene!==!0&&(U=fe),Yt.resetTextureUnits();let St=U.fog,Ot=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,vt=ot===null?C.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:_e.workingColorSpace,Ct=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ht=R.get(z.envMap||Ot,Ct),se=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,me=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),kt=!!q.morphAttributes.position,ge=!!q.morphAttributes.normal,Ye=!!q.morphAttributes.color,Fe=Hn;z.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Fe=C.toneMapping);let Ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,un=Ne!==void 0?Ne.length:0,zt=qt.get(z),yn=S.state.lights;if(dt===!0&&(Et===!0||E!==nt)){let Ge=E===nt&&z.id===Y;$.setState(z,E,Ge)}let be=!1,qi=!1;z.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==yn.state.version||G.isBatchedMesh&&zt.batching===!1||!G.isBatchedMesh&&zt.batching===!0||G.isBatchedMesh&&zt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&zt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&zt.instancing===!1||!G.isInstancedMesh&&zt.instancing===!0||G.isSkinnedMesh&&zt.skinning===!1||!G.isSkinnedMesh&&zt.skinning===!0||G.isInstancedMesh&&zt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&zt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&zt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&zt.instancingMorph===!1&&G.morphTexture!==null||zt.envMap!==Ht||z.fog===!0&&zt.fog!==St||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==$.numPlanes||zt.numIntersection!==$.numIntersection)||zt.vertexAlphas!==se||zt.vertexTangents!==me||zt.morphTargets!==kt||zt.morphNormals!==ge||zt.morphColors!==Ye||zt.morphTargetsCount!==un||zt.numLightProbeGrids!==$h(S.state.lightProbeGridArray)?be=!0:(zt.outputColorSpace!==vt||zt.toneMapping!==Fe)&&(qi=!0):(be=!0,zt.__version=z.version);let dn=zt.currentProgram;(be===!0||qi===!0)&&(dn=qi===!0?Lf(z,U,G,vt,Fe):yr(z,U,G),B&&z.isNodeMaterial&&B.onUpdateProgram(z,dn,zt));let Da=!1,Ri=!1,Yi=!1,Me=dn.getUniforms(),on=zt.uniforms;if(it.useProgram(dn.program)&&(Da=!0,Ri=!0,Yi=!0),z.id!==Y&&(Y=z.id,Ri=!0),Da||nt!==E){it.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Me.setValue(F,"projectionMatrix",E.projectionMatrix),Me.setValue(F,"viewMatrix",E.matrixWorldInverse);let tn=Me.map.cameraPosition;tn!==void 0&&tn.setValue(F,Kt.setFromMatrixPosition(E.matrixWorld)),Vt.logarithmicDepthBuffer&&Me.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Me.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),nt!==E&&(nt=E,Ri=!0,Yi=!0)}if(zt.needsLights&&(yn.state.sunShadowMap.length>0&&Me.setValue(F,"sunShadowMap",yn.state.sunShadowMap,Yt),yn.state.directionalShadowMap.length>0&&Me.setValue(F,"directionalShadowMap",yn.state.directionalShadowMap,Yt),yn.state.spotShadowMap.length>0&&Me.setValue(F,"spotShadowMap",yn.state.spotShadowMap,Yt),yn.state.pointShadowMap.length>0&&Me.setValue(F,"pointShadowMap",yn.state.pointShadowMap,Yt)),G.isSkinnedMesh){Me.setOptional(F,G,"bindMatrix"),Me.setOptional(F,G,"bindMatrixInverse");let Ge=G.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Me.setValue(F,"boneTexture",Ge.boneTexture,Yt))}G.isBatchedMesh&&(Me.setOptional(F,G,"batchingTexture"),Me.setValue(F,"batchingTexture",G._matricesTexture,Yt),Me.setOptional(F,G,"batchingIdTexture"),Me.setValue(F,"batchingIdTexture",G._indirectTexture,Yt),Me.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&Me.setValue(F,"batchingColorTexture",G._colorsTexture,Yt));let Xn=q.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&j.update(G,q,dn),(Ri||zt.receiveShadow!==G.receiveShadow)&&(zt.receiveShadow=G.receiveShadow,Me.setValue(F,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(on.envMapIntensity.value=U.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Yx()),Ri){if(Me.setValue(F,"toneMappingExposure",C.toneMappingExposure),zt.needsLights&&Nf(on,Yi),St&&z.fog===!0&&tt.refreshFogUniforms(on,St),tt.refreshMaterialUniforms(on,z,yt,Tt,S.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Ge=_,tn=0;for(let di of S.state.lightProbeGridArray)di.texture!==null&&(Ge.textures[tn]=di.texture,Ge.min[tn]=di.boundingBox.min,Ge.max[tn]=di.boundingBox.max,Ge.resolution[tn]=di.resolution,tn++);for(let di in Ge)Ge[di].length=tn;on.probesSH.value=Ge.textures,on.probesMin.value=Ge.min,on.probesMax.value=Ge.max,on.probesResolution.value=Ge.resolution}lr.upload(F,Kh(zt),on,Yt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(lr.upload(F,Kh(zt),on,Yt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Me.setValue(F,"center",G.center),Me.setValue(F,"modelViewMatrix",G.modelViewMatrix),Me.setValue(F,"normalMatrix",G.normalMatrix),Me.setValue(F,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Ge=z.uniformsGroups;for(let tn=0,di=Ge.length;tn<di;tn++){let tu=Ge[tn];Wt.update(tu,dn),Wt.bind(tu,dn)}}return dn}function Nf(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Uf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(E,U,q){let z=qt.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),qt.get(E.texture).__webglTexture=U,qt.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let q=qt.get(E);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,q=0){ot=E,J=U,W=q;let z=null,G=!1,St=!1;if(E){let vt=qt.get(E);if(vt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(F.FRAMEBUFFER,vt.__webglFramebuffer),st.copy(E.viewport),Pt.copy(E.scissor),Xt=E.scissorTest,it.viewport(st),it.scissor(Pt),it.setScissorTest(Xt),Y=-1;return}else if(vt.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(vt.__hasExternalTextures)Yt.rebindTextures(E,qt.get(E.texture).__webglTexture,qt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let se=E.depthTexture;if(vt.__boundDepthTexture!==se){if(se!==null&&qt.has(se)&&(E.width!==se.image.width||E.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}let Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(St=!0);let Ht=qt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[U])?z=Ht[U][q]:z=Ht[U],G=!0):E.samples>0&&Yt.useMultisampledRTT(E)===!1?z=qt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?z=Ht[q]:z=Ht,st.copy(E.viewport),Pt.copy(E.scissor),Xt=E.scissorTest}else st.copy(Lt).multiplyScalar(yt).floor(),Pt.copy(te).multiplyScalar(yt).floor(),Xt=ie;if(q!==0&&(z=H),it.bindFramebuffer(F.FRAMEBUFFER,z)&&it.drawBuffers(E,z),it.viewport(st),it.scissor(Pt),it.setScissorTest(Xt),G){let vt=qt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,q)}else if(St){let vt=U;for(let Ct=0;Ct<E.textures.length;Ct++){let Ht=qt.get(E.textures[Ct]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ct,Ht.__webglTexture,q,vt)}}else if(E!==null&&q!==0){let vt=qt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,q)}Y=-1};function Qh(E){let U=qt.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Vt.textureFormatReadable(E.format),U.__typeReadable=Vt.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,q,z,G,St,Ot,vt=0){if(!(E&&E.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=qt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ct=Ct[Ot],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){it.bindFramebuffer(F.FRAMEBUFFER,Ct);try{let Ht=E.textures[vt],se=Ht.format,me=Ht.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+vt);let kt=Qh(Ht);if(kt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-z&&q>=0&&q<=E.height-G&&F.readPixels(U,q,z,G,gt.convert(se),gt.convert(me),St)}finally{let Ht=ot!==null?qt.get(ot).__webglFramebuffer:null;it.bindFramebuffer(F.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,U,q,z,G,St,Ot,vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=qt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ct=Ct[Ot],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(U>=0&&U<=E.width-z&&q>=0&&q<=E.height-G){it.bindFramebuffer(F.FRAMEBUFFER,Ct);let Ht=E.textures[vt],se=Ht.format,me=Ht.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+vt);let kt=Qh(Ht);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ge),F.bufferData(F.PIXEL_PACK_BUFFER,St.byteLength,F.STREAM_READ),F.readPixels(U,q,z,G,gt.convert(se),gt.convert(me),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ye=ot!==null?qt.get(ot).__webglFramebuffer:null;it.bindFramebuffer(F.FRAMEBUFFER,Ye);let Fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Sd(F,Fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ge),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,St),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ge),F.deleteSync(Fe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,q=0){let z=Math.pow(2,-q),G=Math.floor(E.image.width*z),St=Math.floor(E.image.height*z),Ot=U!==null?U.x:0,vt=U!==null?U.y:0;Yt.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ot,vt,G,St),it.unbindTexture()},this.copyTextureToTexture=function(E,U,q=null,z=null,G=0,St=0){let Ot,vt,Ct,Ht,se,me,kt,ge,Ye,Fe=E.isCompressedTexture?E.mipmaps[St]:E.image;if(q!==null)Ot=q.max.x-q.min.x,vt=q.max.y-q.min.y,Ct=q.isBox3?q.max.z-q.min.z:1,Ht=q.min.x,se=q.min.y,me=q.isBox3?q.min.z:0;else{let Me=Math.pow(2,-G);Ot=Math.floor(Fe.width*Me),vt=Math.floor(Fe.height*Me),E.isDataArrayTexture?Ct=Fe.depth:E.isData3DTexture?Ct=Math.floor(Fe.depth*Me):Ct=1,Ht=0,se=0,me=0}z!==null?(kt=z.x,ge=z.y,Ye=z.z):(kt=0,ge=0,Ye=0);let Ne=gt.convert(U.format),un=gt.convert(U.type),zt;U.isData3DTexture?(Yt.setTexture3D(U,0),zt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Yt.setTexture2DArray(U,0),zt=F.TEXTURE_2D_ARRAY):(Yt.setTexture2D(U,0),zt=F.TEXTURE_2D),it.activeTexture(F.TEXTURE0),it.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),it.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),it.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let yn=it.getParameter(F.UNPACK_ROW_LENGTH),be=it.getParameter(F.UNPACK_IMAGE_HEIGHT),qi=it.getParameter(F.UNPACK_SKIP_PIXELS),dn=it.getParameter(F.UNPACK_SKIP_ROWS),Da=it.getParameter(F.UNPACK_SKIP_IMAGES);it.pixelStorei(F.UNPACK_ROW_LENGTH,Fe.width),it.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fe.height),it.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),it.pixelStorei(F.UNPACK_SKIP_ROWS,se),it.pixelStorei(F.UNPACK_SKIP_IMAGES,me);let Ri=E.isDataArrayTexture||E.isData3DTexture,Yi=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let Me=qt.get(E),on=qt.get(U),Xn=qt.get(Me.__renderTarget),Ge=qt.get(on.__renderTarget);it.bindFramebuffer(F.READ_FRAMEBUFFER,Xn.__webglFramebuffer),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let tn=0;tn<Ct;tn++)Ri&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.get(E).__webglTexture,G,me+tn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.get(U).__webglTexture,St,Ye+tn)),F.blitFramebuffer(Ht,se,Ht+Ot,se+vt,kt,ge,kt+Ot,ge+vt,F.DEPTH_BUFFER_BIT,F.NEAREST);it.bindFramebuffer(F.READ_FRAMEBUFFER,null),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||qt.has(E)){let Me=qt.get(E),on=qt.get(U);it.bindFramebuffer(F.READ_FRAMEBUFFER,D),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let Xn=0;Xn<Ct;Xn++)Ri?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,G,me+Xn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,G),Yi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,on.__webglTexture,St,Ye+Xn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,on.__webglTexture,St),G!==0?F.blitFramebuffer(Ht,se,Ht+Ot,se+vt,kt,ge,kt+Ot,ge+vt,F.COLOR_BUFFER_BIT,F.NEAREST):Yi?F.copyTexSubImage3D(zt,St,kt,ge,Ye+Xn,Ht,se,Ot,vt):F.copyTexSubImage2D(zt,St,kt,ge,Ht,se,Ot,vt);it.bindFramebuffer(F.READ_FRAMEBUFFER,null),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Yi?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(zt,St,kt,ge,Ye,Ot,vt,Ct,Ne,un,Fe.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(zt,St,kt,ge,Ye,Ot,vt,Ct,Ne,Fe.data):F.texSubImage3D(zt,St,kt,ge,Ye,Ot,vt,Ct,Ne,un,Fe):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,St,kt,ge,Ot,vt,Ne,un,Fe.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,St,kt,ge,Fe.width,Fe.height,Ne,Fe.data):F.texSubImage2D(F.TEXTURE_2D,St,kt,ge,Ot,vt,Ne,un,Fe);it.pixelStorei(F.UNPACK_ROW_LENGTH,yn),it.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be),it.pixelStorei(F.UNPACK_SKIP_PIXELS,qi),it.pixelStorei(F.UNPACK_SKIP_ROWS,dn),it.pixelStorei(F.UNPACK_SKIP_IMAGES,Da),St===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(zt),it.unbindTexture()},this.initRenderTarget=function(E){qt.get(E).__webglFramebuffer===void 0&&Yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Yt.setTextureCube(E,0):E.isData3DTexture?Yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Yt.setTexture2DArray(E,0):Yt.setTexture2D(E,0),it.unbindTexture()},this.resetState=function(){J=0,W=0,ot=null,it.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var kl=["Hips","LowerBack","Spine","Spine1","Neck","Neck1","Head",...["L","R"].flatMap(i=>["Shoulder","Arm","ForeArm","Hand","UpLeg","Leg","Foot","ToeBase"].map(t=>i+t))],An=Object.fromEntries(kl.map((i,t)=>[i,t])),_n=()=>new $e,He=(i=0,t=0,e=0)=>new N(i,t,e),Zx=i=>{let t=i.endsWith(".L")?"L":i.endsWith(".R")?"R":"",e=t?i.slice(0,-2):i;return{root:"Hips",spine05:"LowerBack",spine04:"LowerBack",spine03:"Spine",spine02:"Spine1",spine01:"Spine1",neck01:"Neck",neck02:"Neck1",head:"Head",clav:t+"Shoulder",uparm:t+"Arm",lowerarm01:t+"ForeArm",lowerarm02:t+"ForeArm",hand:t+"Hand",thigh:t+"UpLeg",shin:t+"Leg",foot:t+"Foot",toe:t+"ToeBase"}[e]},Ol=class{constructor(t,e,n){this.n=t,this.q=e,this.p=n,this.len=(t-1)/30}at(t,e,n){let s=n?(t%this.len+this.len)%this.len*30:Math.min(Math.max(t,0),this.len)*30,r=Math.min(this.n-2,Math.floor(s)),a=s-r,o=kl.length,l=this.q;for(let h=0;h<o;h++){let d=(r*o+h)*4,u=d+o*4,f=l[d]*l[u]+l[d+1]*l[u+1]+l[d+2]*l[u+2]+l[d+3]*l[u+3],m=f<0?-1:1,x=l[d]+(m*l[u]-l[d])*a,p=l[d+1]+(m*l[u+1]-l[d+1])*a,g=l[d+2]+(m*l[u+2]-l[d+2])*a,v=l[d+3]+(m*l[u+3]-l[d+3])*a,y=1/Math.hypot(x,p,g,v);e.q[h].set(x*y,p*y,g*y,v*y)}let c=r*3;return e.p.set(this.p[c]+(this.p[c+3]-this.p[c])*a,this.p[c+1]+(this.p[c+4]-this.p[c+1])*a,this.p[c+2]+(this.p[c+5]-this.p[c+2])*a),e}},ur=()=>({q:kl.map(_n),p:He(0,1,0)}),zl=(i,t,e,n=i)=>{for(let s=0;s<kl.length;s++)n.q[s].copy(i.q[s]).slerp(t.q[s],e);return n.p.copy(i.p).lerp(t.p,e),n},Ah=i=>new Dt(i),Bl=class{constructor(t,e,n,s={}){let r=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,r))),o=4+r;this.h=a,this.rig=e,this.J=a.J.map(c=>He(...c)),this.B=e.bones,this.ix=Object.fromEntries(e.bones.map((c,h)=>[c,h])),this.par=e.par,this.H=a.H,this.hip=this.J[this.ix["thigh.L"]].y,this.bones=this.B.map((c,h)=>{let d=new Zs;return d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1,d.name=c,d}),this.sk=new Zr(this.bones,this.J.map(c=>new ee().makeTranslation(-c.x,-c.y,-c.z))),this.map=this.B.map(c=>{let h=Zx(c);return h==null?-1:An[h]}),this.C=this.B.map((c,h)=>{let d=c.endsWith(".L")?1:-1,u=c.slice(0,-2),f=(g,v)=>this.J[this.ix[v]].clone().sub(this.J[this.ix[g]]).normalize(),m=c.slice(-2),x=null,p=null;return u==="uparm"?(x=f(c,"lowerarm01"+m),p=He(d,0,0)):/^(lowerarm|hand)/.test(u)?(x=f("lowerarm01"+m,"hand"+m),p=He(d,0,0)):u==="thigh"?(x=f(c,"shin"+m),p=He(0,-1,0)):u==="shin"&&(x=f(c,"foot"+m),p=He(0,-1,0)),x?_n().setFromUnitVectors(x,p):_n()}),this.wr=this.B.map(_n),this.wp=this.B.map(()=>He()),this.group=new wt,this.m={},this.mats={};let l=e.morph;for(let c of a.parts){let h=new ke,d=c.nv,u=new Uint16Array(t,o+c.p,d*3),f=new Float32Array(d*3);for(let _=0;_<d*3;_++)f[_]=c.lo[_%3]+u[_]/65535*c.ex;h.setAttribute("position",new Xe(f,3));let m=new Int8Array(t,o+c.n,d*4),x=new Int8Array(d*3);for(let _=0;_<d;_++)x[_*3]=m[_*4],x[_*3+1]=m[_*4+1],x[_*3+2]=m[_*4+2];h.setAttribute("normal",new Xe(x,3,!0));let p=new Int16Array(t,o+c.uv,d*2),g=new Float32Array(d*2);for(let _=0;_<d*2;_++)g[_]=p[_]/16384;h.setAttribute("uv",new Xe(g,2)),h.setIndex(new Xe(new Uint16Array(t,o+c.i,c.ni),1)),h.setAttribute("skinIndex",new Xe(new Uint8Array(t,o+c.bi,d*4),4)),h.setAttribute("skinWeight",new Xe(new Uint8Array(t,o+c.bw,d*4),4,!0)),c.m.some(Boolean)&&(h.morphTargetsRelative=!0,h.morphAttributes.position=c.m.map(_=>{let T=new Float32Array(d*3);if(_){let S=new Uint16Array(t,o+_[1],_[0]),M=new Int16Array(t,o+_[2],_[0]*3);for(let b=0;b<_[0];b++)for(let I=0;I<3;I++)T[S[b]*3+I]=M[b*3+I]/32767*.04}return new Xe(T,3)}));let v=this.mat(c,n,s),y=new Yr(h,v);y.bindMode="detached",y.bind(this.sk,new ee),y.frustumCulled=!1,y.castShadow=!/eye|teeth|lash/.test(c.mat.k),y.receiveShadow=!0,y.name=c.name,c.mat.k==="hair"&&(y.renderOrder=2),c.mat.k==="lash"&&(y.renderOrder=3),this.group.add(y),(this.meshes??=[]).push(y)}this.sway={value:He()},this.face=new Float32Array(l.length),this.fi=Object.fromEntries(l.map((c,h)=>[c,h])),this.grip={L:.25,R:.25},this.gy=null,this.sv=He(),this.sp=He()}mat(t,e,n){let s=t.mat.k,r=e(t.mat.map,!0),a=t.mat.nrm&&e(t.mat.nrm,!1),o;s==="skin"?o=new ti({map:r,roughness:.52,sheen:n.dark?.06:.3,sheenRoughness:.5,sheenColor:Ah("#ff8a66"),specularIntensity:.55}):s==="eye"?o=new ti({map:r,roughness:.08,clearcoat:1,clearcoatRoughness:.03,transparent:!0,alphaTest:.05}):s==="hair"?o=new ti({map:r,roughness:.46,sheen:.5,sheenColor:Ah("#8a6a50"),side:Se,alphaTest:.32,alphaToCoverage:!0}):s==="lash"?o=new qe({map:r,roughness:.8,transparent:!0,depthWrite:!1,side:Se,polygonOffset:!0,polygonOffsetFactor:-1}):s==="teeth"?o=new qe({map:r,roughness:.25}):o=new qe({map:r,normalMap:a||null,normalScale:new rt(1.1,1.1),roughness:s==="shoe"?.55:.86,side:Se,alphaTest:t.mat.a?.4:0});let l=s==="hair"?n.hair:s==="skin"?n.skin:s==="cloth"?n.cloth:null;return this.mats[s]=o,o.onBeforeCompile=c=>{if(c.uniforms.uSway=this.sway,(s==="hair"||s==="cloth")&&(c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSway;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
{float d=${s==="hair"?`smoothstep(${(this.J[this.ix.head].y+.1).toFixed(3)},${(this.J[this.ix.head].y-.25).toFixed(3)},position.y)`:`smoothstep(${(this.hip*1.02).toFixed(3)},${(this.hip*.5).toFixed(3)},position.y)*.35`};transformed+=uSway*d*(.8+.4*sin(position.x*40.+position.z*30.));}`)),l){let h=Ah(l);c.uniforms.uTint={value:h},c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint;`).replace("#include <map_fragment>",s==="skin"?`#include <map_fragment>
diffuseColor.rgb*=uTint;float lu=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lu)*vec3(2.5,1.62,1.12),smoothstep(.22,.05,lu)*.85);`:s==="hair"?`#include <map_fragment>
diffuseColor.rgb=uTint*(.35+1.5*dot(diffuseColor.rgb,vec3(.33)));`:`#include <map_fragment>
{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));float s=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));if(vMapUv.y>-9.)diffuseColor.rgb=mix(diffuseColor.rgb,uTint*(.25+1.6*l),clamp(s*5.+.2,0.,1.)*TOPM);}`.replace("TOPM","max(step(uHip,vRest),max(step(.59,vMapUv.y),step(.755,vMapUv.x)))"))}s==="cloth"&&l&&(c.uniforms.uHip={value:n.dress?0:this.hip*1.12},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying float vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position.y;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vRest;uniform float uHip;`)),s==="skin"&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`{/* light that travels a little way under the skin */float nl=dot(normal,normalize(vViewPosition));outgoingLight+=diffuseColor.rgb*vec3(.10,.028,.018)*(1.-nl)*(reflectedLight.directDiffuse.r+.25)*smoothstep(.02,.3,diffuseColor.g);}
#include <opaque_fragment>`))},o.customProgramCacheKey=()=>s+(l?1:0)+(n.dress?1:0)+this.hip.toFixed(2),o}pose(t,e,n,s={}){let r=this._r??=_n(),a=this.wr,o=this.wp,l=this.ix,c=t.p;r.setFromAxisAngle(He(0,1,0),n);let h=this._t??=He(),d=this.J[l["thigh.L"]].y*1.02;for(let u=0;u<this.B.length;u++){let f=this.map[u],m=this.B[u],x=this.par[u];if(f>=0)a[u].copy(t.q[f]),m==="spine04"&&a[u].slerp(t.q[An.Spine],.5),m==="spine02"&&a[u].copy(t.q[An.Spine]).slerp(t.q[An.Spine1],.6),(m==="lowerarm02.L"||m==="lowerarm02.R")&&this.twist(u,t,m.slice(-1)),a[u].premultiply(r).multiply(this.C[u]);else if(m.startsWith("finger")){let p=m.slice(-1),g=+m[6],v=+m[8],y=s.grip?.[p]??this.grip[p],_=g===1?v===1?y*.5:y*.7:y*(v===1?1.15:v===2?1.45:1)+(g-2)*.05*(1-y),T=g===1?He(.35,p==="L"?-.9:.9,p==="L"?.3:-.3):He(0,0,p==="L"?-1:1),S=this.fax??={};S[p]??=this.palm(p);let M=g===1?S[p].th:S[p].ax;a[u].copy(a[x]).multiply(_n().setFromAxisAngle(M,_))}else a[u].copy(a[x]);x<0?(h.set(c.x*this.hip*(s.stay?0:1),c.y*this.hip,c.z*this.hip*(s.stay?0:1)).applyQuaternion(r),o[u].copy(e).add(h),o[u].y+=(this.J[u].y-this.J[l["thigh.L"]].y)*1):o[u].copy(this.J[u]).sub(this.J[x]).applyQuaternion(a[x]).add(o[x])}return this}palm(t){let e=d=>this.J[this.ix[d+"."+t]],n=e("finger2-1").clone().sub(e("hand")),s=e("finger5-1").clone().sub(e("finger2-1")).normalize(),r=e("finger3-2").clone().sub(e("finger3-1")).normalize();s.addScaledVector(r,-s.dot(r)).normalize();let a=t==="L"?1:-1,o=s.clone().multiplyScalar(1),l=r.clone().cross(s),c=l.y<0,h=e("finger1-2").clone().sub(e("finger1-1")).normalize();return{ax:o.multiplyScalar(c===(t==="L")?1:-1).multiplyScalar(1),th:r.clone().multiplyScalar(t==="L"?-1:1),f:r,n:l}}fingers(){for(let t=0;t<this.B.length;t++){let e=this.B[t];if(!e.startsWith("finger"))continue;let n=this.par[t],s=e.slice(-1),r=+e[6],a=+e[8],o=this.grip[s],l=r===1?a===1?o*.5:o*.7:o*(a===1?1.15:a===2?1.45:1)+(r-2)*.05*(1-o),c=(this.fax??={})[s]??=this.palm(s);this.wr[t].copy(this.wr[n]).multiply(_n().setFromAxisAngle(r===1?c.th:c.ax,l)),this.wp[t].copy(this.J[t]).sub(this.J[n]).applyQuaternion(this.wr[n]).add(this.wp[n])}}twist(t,e,n){let s=e.q[An[n+"ForeArm"]],r=e.q[An[n+"Hand"]],a=this._d??=_n();a.copy(s).invert().multiply(r);let o=a.x,l=a.w,c=Math.hypot(o,l)||1;a.set(o/c,0,0,l/c);let h=_n();h.slerp(a,.6),this.wr[t].copy(s).multiply(h)}re(t){for(let e=t+1;e<this.B.length;e++){let n=this.par[e],s=n;for(;s>t;)s=this.par[s];s===t&&this.wp[e].copy(this.J[e]).sub(this.J[n]).applyQuaternion(this.wr[n]).add(this.wp[n])}}turn(t,e){for(let n=t;n<this.B.length;n++){let s=n;for(;s>t;)s=this.par[s];s===t&&this.wr[n].premultiply(e)}this.re(t)}ik(t,e,n,s,r=1,a=null){let o=this.ix[t],l=this.ix[e],c=this.ix[n],h=this.wp[o],d=this.wp[l],u=this.wp[c],f=u.clone().lerp(s,r),m=d.distanceTo(h),x=u.distanceTo(d),p=f.clone().sub(h),g=p.length(),v=(m+x)*.995;g>v&&(p.multiplyScalar(v/g),g=v,f.copy(h).add(p));let y=u.clone().sub(h),_=_n().setFromUnitVectors(y.clone().normalize(),p.clone().normalize());this.turn(o,_);let T=p.clone().normalize(),S=a?a.clone().sub(h):this.wp[l].clone().sub(h);S.addScaledVector(T,-S.dot(T)),S.lengthSq()<1e-8&&S.set(0,-1,0).addScaledVector(T,T.y),S.normalize();let M=(m*m-x*x+g*g)/(2*g),b=Math.sqrt(Math.max(0,m*m-M*M)),I=h.clone().addScaledVector(T,M).addScaledVector(S,b);this.turn(o,_n().setFromUnitVectors(this.wp[l].clone().sub(h).normalize(),I.sub(h).normalize())),this.turn(l,_n().setFromUnitVectors(this.wp[c].clone().sub(this.wp[l]).normalize(),f.sub(this.wp[l]).normalize()))}hand(t,e,n=1,s){this.ik("uparm."+t,"lowerarm01."+t,"hand."+t,e,n,s)}grab(t,e,n=1,s){let r=He(),a=this.ix["hand."+t];for(let o=0;o<3&&(this.hold(t,r),this.hand(t,this.wp[a].clone().add(e).sub(r),o?1:n,s),!(n<1));o++);}hold(t,e=He()){let n=this.wp[this.ix["finger3-1."+t]],s=this.wp[this.ix["hand."+t]],r=(this.fax??={})[t]??=this.palm(t);return e.copy(s).lerp(n,.82).add(r.n.clone().multiplyScalar(t==="L"?-.022:.022).multiplyScalar((r.n.y<0==(t==="L"),1)).applyQuaternion(this.wr[this.ix["hand."+t]]))}feet(t=0,e=1/30,n){let s=this.J,r=a=>{let o=this.ix["foot."+a],l=this.ix["toe."+a],c=He(s[o].x,0,s[o].z-.05).sub(s[o]).applyQuaternion(this.wr[o]).add(this.wp[o]).y,h=He(s[l].x,0,s[l].z+.06).sub(s[l]).applyQuaternion(this.wr[l]).add(this.wp[l]).y;return Math.min(c,h)};return Math.min(r("L"),r("R"))-t}lift(t){for(let e of this.wp)e.y+=t}commit(t){this.fingers();let e=this._m??=new ee,n=He(1,1,1);for(let r=0;r<this.B.length;r++)this.bones[r].matrixWorld.compose(this.wp[r],this.wr[r],n);let s=this.wp[this.ix.head];if(t>0&&this.hp){let r=s.clone().sub(this.hp).divideScalar(t);r.y*=.4;let a=r.multiplyScalar(-.035).clampLength(0,.07).add(this.wind||He());this.sv.add(a.sub(this.sway.value).multiplyScalar(Math.min(1,t*60)*.09)).multiplyScalar(Math.pow(.86,t*30)),this.sway.value.add(this.sv.clone().multiplyScalar(Math.min(1,t*30)))}(this.hp??=He()).copy(s);for(let r of this.meshes)if(r.morphTargetInfluences)for(let a=0;a<this.face.length;a++)r.morphTargetInfluences[a]=this.face[a]}look(t,e=.7){let n=this.ix.head,s=this.wp[n],r=He(0,0,1).applyQuaternion(this.wr[n]),a=t.clone().sub(s).normalize(),o=_n().setFromUnitVectors(r,a),l=2*Math.acos(Math.min(1,Math.abs(o.w))),c=Math.min(1,.8/Math.max(l,.001));this.turn(n,_n().slerp(o,e*c));for(let h of["eye.L","eye.R"]){let d=this.ix[h],u=He(0,0,1).applyQuaternion(this.wr[d]),f=t.clone().sub(this.wp[d]).normalize(),m=_n().setFromUnitVectors(u,f),x=2*Math.acos(Math.min(1,Math.abs(m.w)));this.turn(d,_n().slerp(m,Math.min(1,.42/Math.max(x,.001))))}}};var Lh={};Of(Lh,{M:()=>ue,SETS:()=>ms,SKY:()=>ui,bench:()=>Ph,box:()=>Gt,chair:()=>Aa,cyl:()=>rn,glass:()=>$x,lathe:()=>Hl,mt:()=>jt,plant:()=>Vi,rbox:()=>gs,rnd:()=>Cn,rr:()=>We,seed:()=>Ch,skyDome:()=>dr,steel:()=>Gi,surf:()=>De,table:()=>Hi,text:()=>fr,tree:()=>Wl,windU:()=>Ti});var Ue=(i=0,t=0,e=0)=>new N(i,t,e),ye=Math.PI,Vl=7,Ch=i=>{Vl=i>>>0||7},Cn=()=>(Vl=Vl*1664525+1013904223>>>0,Vl/4294967296),We=(i,t)=>i+(t-i)*Cn(),Gl={},an=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},zi=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=(h,d)=>an(((n+h)%e+e)%e,((s+d)%e+e)%e);return(c(0,0)*(1-o)+c(1,0)*o)*(1-l)+(c(0,1)*(1-o)+c(1,1)*o)*l},Rn=(i,t,e,n=4)=>{let s=0,r=.5;for(let a=0;a<n;a++)s+=r*zi(i,t,e),i*=2,t*=2,e*=2,r*=.5;return s},Jx={wood(i,t){let e=Math.floor(i*6),n=Rn(i*6*3+e*7,t*2+e*3.3,48,3),s=Rn(i*60,t*3+e,60,2),r=Math.min(i*6-e,e+1-i*6),a=(.62+.3*an(e,3)+.28*n-.16*s)*(r<.02?.45:1);return[.5*a,.3*a,.165*a,n*.4+s*.4+(r<.02?-.6:0)]},plank(i,t){let e=Rn(i*5,t*40,40,3),n=zi(i*3,t*120,120),s=.75+.35*e-.12*n;return[.56*s,.37*s,.22*s,e*.3+n*.3]},tile(i,t){let e=i*8,n=t*8,s=Math.floor(e),r=Math.floor(n),a=Math.min(e-s,s+1-e,n-r,r+1-n),o=a<.035,l=o?.62:.93+.05*an(s,r)+.03*zi(i*30,t*30,30);return[l,l*.985,l*.95,o?0:1]},marble(i,t){let e=Rn(i*4+Rn(i*6,t*6,6)*1.6,t*4,4,5),s=.9-.32*Math.pow(1-Math.abs(e*2-1),9)+.05*zi(i*60,t*60,60);return[s,s*.99,s*.97,.5]},plaster(i,t){let e=Rn(i*24,t*24,24,4),n=.94+.08*e;return[n,n,n,e]},cloth(i,t){let e=(Math.sin(i*ye*160)*.5+.5)*(Math.sin(t*ye*160)*.5+.5),n=Rn(i*8,t*8,8),s=.8+.2*e+.12*n;return[s,s,s,e]},grass(i,t){let e=Rn(i*8,t*8,8,5),n=zi(i*120,t*120,120),s=.55+.55*e+.35*(n-.5);return[.34*s,.4*s,.17*s,n]},asphalt(i,t){let e=zi(i*150,t*150,150),n=Rn(i*6,t*6,6),s=.2+.12*e+.09*n;return[s,s,s*1.03,e]},pave(i,t){let e=i*6,n=t*6,s=Math.floor(e),r=Math.floor(n),a=Math.min(e-s,s+1-e,n-r,r+1-n),o=(a<.02?.3:.55+.1*an(s,r))+.1*Rn(i*30,t*30,30);return[o,o*.97,o*.92,a<.02?0:1]},brick(i,t){let e=t*16,n=Math.floor(e),s=i*7+n%2*.5,r=Math.floor(s),a=Math.min((s-r)*2.2,(r+1-s)*2.2,e-n,n+1-e),o=a<.09,l=an(r%7,n),c=zi(i*70,t*70,70);return o?[.62,.6,.56,0]:[.52+.16*l+.08*c,.24+.08*l+.05*c,.17+.05*l,.8+.2*c]},sand(i,t){let e=Rn(i*7,t*7,7,5),n=zi(i*170,t*170,170),s=Math.sin((t*26+Rn(i*4,t*4,4)*3)*ye*2)*.5+.5,r=.8+.14*e+.12*(n-.5)+.05*s;return[.86*r,.72*r,.5*r,s*.6+n*.4]},bark(i,t){let e=Rn(i*14,t*3,14,4),n=.4+.9*e;return[.34*n,.25*n,.17*n,e]}};function De(i,t=1,e=t,n={}){if(!Gl[i]){let a=document.createElement("canvas"),o=document.createElement("canvas");a.width=a.height=o.width=o.height=512;let l=a.getContext("2d"),c=o.getContext("2d"),h=l.createImageData(512,512),d=c.createImageData(512,512),u=Jx[i];for(let f=0,m=0;f<512;f++)for(let x=0;x<512;x++,m+=4){let p=u(x/512,f/512);h.data[m]=p[0]*255,h.data[m+1]=p[1]*255,h.data[m+2]=p[2]*255,d.data[m]=d.data[m+1]=d.data[m+2]=(p[3]*.5+.4)*255,h.data[m+3]=d.data[m+3]=255}l.putImageData(h,0,0),c.putImageData(d,0,0),Gl[i]=[a,o]}let r=(a,o)=>{let l=new $s(a);return l.wrapS=l.wrapT=Ni,l.repeat.set(t,e),l.anisotropy=8,o&&(l.colorSpace=nn),l};return new qe({map:r(Gl[i][0],1),bumpMap:r(Gl[i][1]),bumpScale:n.bump??1.2,roughness:n.rough??.8,metalness:0,color:n.color||"#fff",envMapIntensity:n.env??1,side:n.side??ai})}var jt=(i,t=.6,e=0,n={})=>new qe({color:i,roughness:t,metalness:e,...n}),Gi=()=>jt("#b9bcc0",.28,1),$x=()=>new ti({color:"#fff",roughness:.03,transmission:0,transparent:!0,opacity:.24,metalness:0,envMapIntensity:2.4,side:Se,depthWrite:!1});function gs(i,t,e,n=.012,s=2){n=Math.min(n,i/2.01,t/2.01,e/2.01);let r=new Gn(i,t,e,s*2+1,s*2+1,s*2+1),a=r.attributes.position,o=r.attributes.normal,l=Ue(),c=Ue(),h=i/2-n,d=t/2-n,u=e/2-n,f=s*2+1,m=(x,p,g)=>{let v=Math.round((x/p+.5)*f);return v<=s?-g-n*Math.cos(v/s*ye/2):g+n*Math.cos((f-v)/s*ye/2)};for(let x=0;x<a.count;x++)l.set(m(a.getX(x),i,h),m(a.getY(x),t,d),m(a.getZ(x),e,u)),c.set(va.clamp(l.x,-h,h),va.clamp(l.y,-d,d),va.clamp(l.z,-u,u)),l.sub(c),l.lengthSq()<1e-12&&l.set(o.getX(x),o.getY(x),o.getZ(x)),l.normalize(),o.setXYZ(x,l.x,l.y,l.z),a.setXYZ(x,c.x+l.x*n,c.y+l.y*n,c.z+l.z*n);return r}var ue=(i,t,e=0,n=0,s=0,r={})=>{let a=new Je(i,t);return a.position.set(e,n,s),r.r&&a.rotation.set(...r.r),r.s&&a.scale.set(...[].concat(r.s,r.s,r.s).slice(0,3)),a.castShadow=r.c??!0,a.receiveShadow=r.v??!0,a},Gt=(i,t,e,n,s,r,a,o)=>ue(gs(i,t,e,o?.b),n,s,r,a,o),rn=(i,t,e,n,s,r,a,o)=>ue(new Le(i,t,e,o?.n||28),n,s,r,a,o),Hl=(i,t,e,n,s,r)=>ue(new os(i.map(a=>new rt(...a)),36),t,e,n,s,r);var fr=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new $s(n);return r.colorSpace=nn,r.anisotropy=8,r.redo=a=>{a(s,i,t),r.needsUpdate=!0},r},hi=(i,t=3)=>De("cloth",t,t,{color:i,rough:.95});function Rh(i,t,e,n,s){let r=0;for(;r<s;){let a=We(.018,.045),o=We(.17,.25);i.add(Gt(a,o,.15,jt(["#8c2f2b","#28506e","#d8c9a3","#3e6b4d","#c78a35","#4a3b5c","#ddd","#1f2a38"][Cn()*8|0],.7),t+r+a/2,e+o/2,n,{b:.004,r:[0,0,Cn()<.1?.12:0]})),r+=a+.002}}function Vi(i,t,e,n=1,s=0){let r=new wt;r.add(Hl([[.001,0],[.13,0],[.17,.3],[.18,.32],[.15,.32],[.14,.27],[.001,.27]],jt("#c9b9a4",.8),0,0,0));let a=jt("#3f7a3a",.55,0,{side:Se}),o=new xe(.12,.6,2,6),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=(l.getY(c)+.3)/.6;l.setX(c,l.getX(c)*Math.sin(Math.min(1,h*1.05+.05)*ye)*1.1),l.setY(c,h*.6),l.setZ(c,h*h*.26-Math.abs(l.getX(c))*.25)}o.computeVertexNormals();for(let c=0;c<22;c++){let h=ue(o,a,0,.26,0,{s:We(.7,1.35)});h.rotation.set(We(.05,.75),c*2.4,0,"YXZ"),r.add(h)}return r.position.set(t,s,e),r.scale.setScalar(n),i.add(r),r}function Aa(i,t,e,n=0,s=De("plank",1)){let r=new wt;r.add(Gt(.44,.04,.42,s,0,.45,0));for(let a of[-1,1])for(let o of[-1,1])r.add(Gt(.04,o<0?.92:.44,.04,s,a*.19,o<0?.46:.22,o*.18));return r.add(Gt(.42,.09,.025,s,0,.86,-.185),Gt(.42,.07,.025,s,0,.68,-.185)),r.position.set(t,0,e),r.rotation.y=n,i.add(r),r}function Hi(i,t,e,n=1.3,s=.75,r=.74,a=De("plank",1.5,1)){let o=new wt;o.add(Gt(n,.04,s,a,0,r-.02,0),Gt(n-.12,.08,s-.12,a,0,r-.08,0));for(let l of[-1,1])for(let c of[-1,1])o.add(Gt(.06,r-.04,.06,a,l*(n/2-.06),(r-.04)/2,c*(s/2-.06)));return o.position.set(t,0,e),i.add(o),o}function Ta(i,t){let{w:e=6,h:n=2.75,back:s=-2.6,front:r=5.5,wall:a="#e9e3d8",floor:o="wood",win:l=1.6}=t,c=ue(new xe(e+4,r-s+3).rotateX(-ye/2),De(o,o==="tile"?2.2:2.4,o==="tile"?2.4:2.8,{rough:o==="tile"?.35:.45}),0,0,(r+s)/2,{c:!1});i.add(c);let h=De("plaster",3,1.5,{color:a,bump:.4,rough:.92}),d=1.5,u=1.25,f=1.55,m=(x,p,g,v)=>i.add(ue(new Gn(p-x,v-g,.12),h,(x+p)/2,(g+v)/2,s-.06));if(l!=null){m(-e/2,l-d/2,0,n),m(l+d/2,e/2,0,n),m(l-d/2,l+d/2,0,f-u/2),m(l-d/2,l+d/2,f+u/2,n);let x=jt("#f6f4ef",.5);for(let[y,_,T,S]of[[0,u/2,d+.1,.06],[0,-u/2,d+.1,.06],[-d/2,0,.06,u],[d/2,0,.06,u],[0,0,.04,u],[0,.12,d,.03]])i.add(Gt(T,S,.09,x,l+y,f+_,s-.02));i.add(Gt(d+.24,.04,.22,x,l,f-u/2-.05,s+.08));let p=fr(512,400,(y,_,T)=>{let S=y.createLinearGradient(0,0,0,T),M=t.night?["#0a1024","#1c2847"]:t.dusk?["#7a86b8","#ffc58a"]:["#8fc0ee","#e9f3fa"];S.addColorStop(0,M[0]),S.addColorStop(.75,M[1]),y.fillStyle=S,y.fillRect(0,0,_,T);for(let b=0;b<3;b++){y.fillStyle=t.night?["#121a2e","#0f1626","#0b101c"][b]:["#9db8a8","#7d9f76","#5c8450"][b],y.beginPath(),y.moveTo(0,T);for(let I=0;I<=_;I+=8)y.lineTo(I,T*(.62+.1*b)-28*Math.sin(I*.013*(b+1)+b*2)-18*Math.sin(I*.041+b));y.lineTo(_,T),y.fill()}if(t.night)for(let b=0;b<60;b++)y.fillStyle="rgba(255,255,255,"+(.3+.7*an(b,1))+")",y.fillRect(an(b,2)*_,an(b,3)*T*.5,2,2)}),g=new Tn({map:p,color:t.night?"#fff":new Dt(1.7,1.7,1.7),toneMapped:!0});i.add(ue(new xe(8,5),g,l,f+.5,s-1.6,{c:!1,v:!1}));let v=hi(t.curtain||"#d9cbb2",2);v.side=Se;for(let y of[-1,1]){let _=new xe(.5,1.9,48,10),T=_.attributes.position;for(let M=0;M<T.count;M++)T.setZ(M,.045*Math.sin(T.getX(M)*62+y)+.012*Math.sin(T.getX(M)*23+T.getY(M)*2));_.computeVertexNormals();let S=ue(_,v,l+y*(d/2+.17),1.45,s+.13);S.userData.sway=y,i.add(S)}i.add(rn(.012,.012,2.3,jt("#6b5a48",.5),l,2.42,s+.13,{r:[0,0,ye/2],n:10}))}else m(-e/2,e/2,0,n);for(let x of[-1,1])i.add(ue(new Gn(.12,n,r-s),h,x*(e/2+.06),n/2,(r+s)/2,{c:!1})),i.add(Gt(.02,.1,r-s,jt("#f3f0ea",.6),x*(e/2-.01),.05,(r+s)/2));return i.add(Gt(e,.1,.02,jt("#f3f0ea",.6),0,.05,s+.01)),i.add(ue(new xe(e,r-s).rotateX(ye/2),jt("#f7f5f1",.95,0,{emissive:"#f3ece0",emissiveIntensity:t.night?.06:.42}),0,n,(r+s)/2,{c:!1,v:!1})),{h:n,back:s,w:e,win:l}}function Ea(i,t,e,n,s,r,a,o=0){let l=fr(256,Math.round(256*r/s),(h,d,u)=>{let f=[["#f2e6cf","#d9734e","#2f5d62"],["#e8eef0","#5b8aa6","#e8b04a"],["#f4ecdf","#7a9a6a","#c2593f"]][a%3];h.fillStyle=f[0],h.fillRect(0,0,d,u),h.fillStyle=f[1],h.beginPath(),h.arc(d*.62,u*.36,d*.17,0,7),h.fill(),h.fillStyle=f[2],h.beginPath(),h.moveTo(0,u),h.quadraticCurveTo(d*.35,u*.35,d*.7,u*.75),h.quadraticCurveTo(d*.85,u*.9,d,u*.7),h.lineTo(d,u),h.fill()}),c=new wt;c.add(Gt(s+.06,r+.06,.03,jt("#3a2c20",.5),0,0,0),ue(new xe(s,r),new qe({map:l,roughness:.9}),0,0,.017)),c.position.set(t,e,n),c.rotation.y=o,i.add(c)}function df(i,t,e,n){let s=new wt;s.add(rn(.15,.16,.02,jt("#2b2b2b",.4,.6),0,.01,0),rn(.011,.011,1.45,jt("#2b2b2b",.4,.6),0,.74,0,{n:10}),ue(new Le(.13,.2,.26,32,1,!0),jt("#f3e3c4",.9,0,{side:Se,emissive:"#ffb866",emissiveIntensity:n?1.1:.05}),0,1.53,0)),s.position.set(t,0,e),i.add(s)}var Ti={t:{value:0},w:{value:1}},Ih=(i,t=1,e="position.y")=>(i.onBeforeCompile=n=>{n.uniforms.uT=Ti.t,n.uniforms.uW=Ti.w,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec4 q=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
float a=uT*1.7+q.x*.5+q.z*.35;float b=(sin(a)+.45*sin(a*2.3+1.))*uW*${t.toFixed(3)}*max(0.,${e});transformed.x+=b;transformed.z+=b*.5;}`)},i);function Kx(i,t,e,n="#6f9440",s=0){let r=new xe(.028,.2,1,3).translate(0,.1,0),a=r.attributes.position;for(let f=0;f<a.count;f++){let m=a.getY(f)/.2;a.setX(f,a.getX(f)*(1-m*.9)),a.setZ(f,m*m*.05)}let o=r.attributes.normal;for(let f=0;f<o.count;f++)o.setXYZ(f,0,1,.2);let l=Ih(new qe({color:"#fff",roughness:.75,side:Se}),.35),c=new bn(r,l,e),h=new Pe,d=new Dt,u=new Dt(n);for(let f=0;f<e;f++){let m=Cn()*ye*2,x=Math.pow(Cn(),.62)*t,p=Math.cos(m)*x,g=Math.sin(m)*x-1;s&&Math.abs(p)<s&&(p=(p<0?-1:1)*(s+Math.abs(p)*.6)),h.position.set(p,0,g),h.rotation.set(We(-.25,.25),Cn()*6.3,We(-.25,.25)),h.scale.set(We(.8,1.4),We(.5,1.35),1),h.updateMatrix(),c.setMatrixAt(f,h.matrix),c.setColorAt(f,d.copy(u).multiplyScalar(We(.6,1.35)).offsetHSL(We(-.02,.03),0,0))}return c.receiveShadow=!0,i.add(c),c}var jx,ff=()=>jx??=fr(128,128,i=>{for(let t=0;t<34;t++){let e=an(t,4)*128,n=an(t,5)*128,s=9+an(t,6)*9;i.save(),i.translate(e,n),i.rotate(an(t,7)*6.3),i.fillStyle=`hsl(${80+an(t,8)*28} ${26+an(t,9)*14}% ${24+an(t,10)*18}%)`,i.beginPath(),i.ellipse(0,0,s,s*.44,0,0,7),i.fill(),i.restore()}});function Wl(i,t,e,n=5,s=1){let r=new wt,a=De("bark",2,3,{bump:3}),o=new Le(.09*n/5,.19*n/5,n*.55,14,8),l=o.attributes.position;for(let m=0;m<l.count;m++)l.setX(m,l.getX(m)+Math.sin(l.getY(m)*1.1+t)*.09);o.computeVertexNormals(),r.add(ue(o,a,0,n*.275,0));for(let m=0;m<5;m++){let x=ue(new Le(.02,.06,n*.32,8),a,0,n*.52,0),p=m*1.26+t;x.position.x+=Math.cos(p)*.35,x.position.z+=Math.sin(p)*.35,x.rotation.set(Math.sin(p)*.75,0,-Math.cos(p)*.75),x.position.y+=.35,r.add(x)}let c=460*s|0,h=Ih(new qe({map:ff(),alphaTest:.45,side:Se,roughness:.7,color:"#dfe8c8"}),.05,"1."),d=new bn(new xe(.62,.62),h,c),u=new Pe,f=new Dt;for(let m=0;m<c;m++){let x=Cn()*2-1,p=Cn()*6.283,g=Math.cbrt(We(.35,1)),v=Math.sqrt(1-x*x),y=1+.22*Math.sin(p*3+t);u.position.set(Math.cos(p)*v*g*n*.33*y,n*.72+x*g*n*.25,Math.sin(p)*v*g*n*.33*y),u.rotation.set(Cn()*6,Cn()*6,Cn()*6),u.scale.setScalar(We(.8,1.5)*n/5),u.updateMatrix(),d.setMatrixAt(m,u.matrix),d.setColorAt(m,f.setScalar(.55+.6*(x*.5+.5)*g+We(-.08,.08)))}return d.castShadow=d.receiveShadow=!0,d.customDepthMaterial=new tr({depthPacking:eh,map:ff(),alphaTest:.45}),r.add(d),r.position.set(t,0,e),r.rotation.y=t*3,i.add(r),r}var Qx=`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform float t,cl,nt;float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float s=0.,k=.5;for(int i=0;i<6;i++){s+=k*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;k*=.5;}return s;}
void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 k=mix(c,b,smoothstep(0.,.18,y));k=mix(k,a,smoothstep(.12,.7,y));float s=max(dot(n,sd),0.);k+=sc*(pow(s,8.)*.14+pow(s,200.)*.6+smoothstep(.9993,.9997,s)*6.);if(nt>.5){vec3 q=floor(n*190.);k+=vec3(.9,.95,1.)*smoothstep(.988,1.,h2(q.xy+q.z*17.))*smoothstep(.45,0.,length(fract(n*190.)-.5));}vec2 u=n.xz/(n.y+.12);float w=fbm(u*.9+vec2(t*.01,0.)+fbm(u*1.7)*.6);float m=smoothstep(.72-cl*.42,.98-cl*.3,w)*smoothstep(.02,.2,n.y);vec3 L=mix(c*.9+b*.2,sc*.75+vec3(.35),.6+.4*s)*(1.-.4*smoothstep(.6,1.,w));if(nt>.5)L=b*1.6;if(cl>.8)L*=.72;k=mix(k,L,m*.92);gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,ui={day:["#2f74c4","#8fc0ea","#dcebf3","#fff1d6",[.45,.62,.55],3.4,.45],sunset:["#3d4c8f","#e58a5c","#ffcf8f","#ffb070",[-.75,.2,-.6],3,.5],night:["#050a1c","#101c3a","#24365c","#aebfe8",[.4,.6,.4],.9,.3],storm:["#4d5a66","#77838c","#a3adb2","#dfe6ea",[.3,.8,.4],1.2,1],mist:["#9fb0ba","#c4ced2","#dde2e2","#fff4e4",[.4,.45,.5],1.8,.75]};function dr(i,t,e){let n=ui[e]||ui.day,s={a:{value:new Dt(n[0])},b:{value:new Dt(n[1])},c:{value:new Dt(n[2])},sc:{value:new Dt(n[3])},sd:{value:Ue(...n[4]).normalize()},t:Ti.t,cl:{value:n[6]},nt:{value:e==="night"?1:0}},r=new Je(new Ee(180,40,24),new wn({uniforms:s,side:cn,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Qx}));return r.frustumCulled=!1,r.renderOrder=-5,i.add(r),r}function t1(i,t,e){for(let n=0;n<3;n++){let s=125-n*24,r=220,a=[],o=[];for(let h=0;h<=r;h++){let d=h/r*2*ye,u=15-n*4.2+(9-n*2)*Math.sin(d*(3+n)+n*2)*Math.sin(d*(7+n*2)+n)+4*Math.sin(d*(11+n)+n*3)+5*Rn(h/r*24,n*3,24,4);a.push(Math.cos(d)*s,-6,Math.sin(d)*s,Math.cos(d)*s,Math.max(1.5,u*.8),Math.sin(d)*s),h<r&&o.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2)}let l=new ke;l.setAttribute("position",new ce(a,3)),l.setIndex(o);let c=ue(l,new Tn({color:new Dt(t).lerp(new Dt(e),.72-n*.2),fog:!1,side:Se}),0,0,0,{c:!1,v:!1});c.userData.follow=1,c.renderOrder=-4+n*.1,i.add(c)}}var pf=(i,t)=>{i.userData.loop=(i.userData.loop||[]).concat(t)},e1={},mf=(i,t)=>e1[(i?"n":"d")+t]??=fr(680,340,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);i?(r.addColorStop(0,"#ffdf9e"),r.addColorStop(1,"#b87f3c")):(r.addColorStop(0,"#5d7280"),r.addColorStop(1,"#2d3a44")),e.fillStyle=r,e.fillRect(0,0,n,s);for(let a=0;a<2;a++){e.fillStyle=i?"#6d4722":"#1f2930",e.fillRect(20,s*(.52+a*.4),n-40,9);for(let o=0,l=34;l<n-60;o++){let c=22+an(o,t+a*7)*34,h=30+an(o,t+a*7+1)*70;e.fillStyle=`hsl(${an(o,t*3+a)*360} ${i?52:26}% ${i?52:42}%)`,t===1?(e.beginPath(),e.ellipse(l+c/2,s*(.52+a*.4)-h/2,c/2,h/2,0,0,7),e.fill()):e.fillRect(l,s*(.52+a*.4)-h,c,h),l+=c+9}}e.strokeStyle="#e9e4d8",e.lineWidth=10,e.strokeRect(5,5,n-10,s-10),e.beginPath(),e.moveTo(n/2,0),e.lineTo(n/2,s),e.stroke(),i||(e.fillStyle="rgba(255,255,255,.13)",e.beginPath(),e.moveTo(n*.1,0),e.lineTo(n*.32,0),e.lineTo(n*.08,s),e.lineTo(-n*.14,s),e.fill(),e.beginPath(),e.moveTo(n*.6,0),e.lineTo(n*.7,0),e.lineTo(n*.46,s),e.lineTo(n*.36,s),e.fill())}),Ph=(i,t,e)=>{let n=new wt,s=De("plank",1),r=jt("#2a2d30",.5,.6);for(let a=0;a<3;a++)n.add(Gt(1.6,.03,.12,s,0,.45,-.14+a*.14));for(let a=0;a<2;a++)n.add(Gt(1.6,.11,.03,s,0,.65+a*.16,-.26));for(let a of[-.65,.65])n.add(Gt(.05,.44,.4,r,a,.22,0),Gt(.05,.5,.04,r,a,.64,-.28));return n.position.set(t,0,e),i.add(n),n},ms={kitchen(i,t){let e=Ta(i,{...t,w:6.4,wall:t.wall||"#eee9df",floor:"tile",win:1.75,back:-2.3,curtain:"#e7dcc6"}),n=e.back,s=jt(t.cab||"#50706f",.5),r=De("marble",2,1,{rough:.24,bump:.1,color:"#d9d6d0"}),a=De("plank",2,1);i.add(Gt(4.6,.86,.6,s,-.6,.43,n+.31),Gt(4.7,.04,.66,r,-.6,.89,n+.33));for(let c=0;c<7;c++)i.add(Gt(.6,.7,.02,s,-2.6+c*.655,.46,n+.62)),i.add(rn(.007,.007,.16,Gi(),-2.4+c*.655,.72,n+.645,{r:[0,0,ye/2],n:8}));i.add(ue(new xe(3.1,.62),De("tile",1.7,.4,{rough:.2}),-1.45,1.22,n+.012,{c:!1}));for(let c=0;c<4;c++)i.add(Gt(.76,.72,.34,s,-2.6+c*.79,1.95,n+.18),rn(.007,.007,.14,Gi(),-2.35+c*.79,1.68,n+.36,{n:8}));i.add(Gt(.82,1.95,.72,jt("#d5d8da",.3,.75),2.72,.975,n+.38,{b:.03}),Gt(.02,.7,.03,Gi(),2.4,1.35,n+.76)),i.add(Gt(.62,.03,.42,jt("#9aa0a4",.3,.9),1.35,.905,n+.33),ue(new Vn(.1,.013,10,24,ye),Gi(),1.35,1.16,n+.18,{r:[0,ye/2,0]}),rn(.013,.013,.26,Gi(),1.35,1.03,n+.08,{n:10}));for(let c=0;c<4;c++)i.add(Hl([[.001,0],[.055,0],[.058,.16],[.05,.17],[.001,.17]],jt(["#d6c7a8","#b8674a","#8a9a6a","#e8e2d4"][c],.4),-2.5+c*.15,.91,n+.18));i.add(rn(.055,.065,.16,jt("#e6ded0",.5),-.2,.99,n+.2));for(let c=0;c<5;c++)i.add(rn(.006,.007,.24,a,-.2+Math.cos(c*1.3)*.025,1.12,n+.2+Math.sin(c*1.3)*.025,{r:[Math.sin(c)*.2,0,Math.cos(c*1.3)*-.22],n:8}));Vi(i,.75,n+.2,.55,.91);let o=De("plank",2.4,1,{color:"#d8c4a6"});i.add(Gt(2.2,.84,.7,jt("#f1ede4",.55),0,.42,.62),Gt(2.36,.05,.86,r,0,.885,.62));for(let c=0;c<4;c++)i.add(Gt(.5,.7,.014,jt("#e8e3d7",.5),-.795+c*.53,.44,.977,{b:.005}));let l=new wt;l.add(Gt(.62,.012,.5,jt("#0d0e10",.12,.2),0,.916,0,{b:.005}));for(let c of[-.15,.16])l.add(ue(new Vn(.075,.007,8,28).rotateX(ye/2),jt("#27282b",.4,.7),c,.935,0));l.position.set(-.28,0,.6),i.add(l),i.userData={...i.userData,top:.91,hob:Ue(-.12,.94,.6),board:Ue(.42,.912,.52),stand:Ue(0,0,-.05),lamp:Ue(0,2.2,.7)};for(let c of[-.6,.6])i.add(rn(.004,.004,.55,jt("#222",.5),c,2.48,.6,{n:6}),ue(new Ee(.13,28,14,0,7,0,ye/2),jt("#30302f",.4,.4,{side:Se}),c,2.1,.6),ue(new Ee(.045,16,12),new Tn({color:new Dt(3,2.4,1.5)}),c,2.12,.6,{c:!1}))},room(i,t){let e=Ta(i,{...t,wall:t.wall||"#dfe3dc",win:-1.7,curtain:"#c8a98a"}),n=e.back,s=new wt,r=hi(t.sofa||"#6f8590",4);s.add(Gt(2,.26,.86,r,0,.28,0,{b:.07}),Gt(2,.5,.22,r,0,.62,-.36,{b:.09}));for(let l of[-1,1])s.add(Gt(.2,.42,.86,r,l*1,.42,0,{b:.08}),Gt(.86,.16,.68,r,l*.44,.46,.06,{b:.07}),Gt(.4,.38,.13,hi(l<0?"#d6a24b":"#e9e2d3",2),l*.62,.68,-.16,{b:.06,r:[-.25,l*.2,0]}));s.position.set(.75,0,n+.62),i.add(s),i.add(Gt(3,.012,2.1,hi("#c9b8a0",9),.3,.007,.35)),df(i,2.25,n+.45,!0),Vi(i,-2.75,n+.5,1.35),Ea(i,.35,1.72,n+.02,.62,.46,1),Ea(i,1.15,1.72,n+.02,.46,.6,0);let a=new wt,o=De("plank",1);a.add(Gt(.9,2,.03,o,0,1,-.15));for(let l=0;l<6;l++)a.add(Gt(.9,.025,.28,o,0,.02+l*.39,0));for(let l of[-1,1])a.add(Gt(.025,2,.3,o,l*.45,1,0));for(let l=0;l<5;l++)Rh(a,-.4,.035+l*.39,-.02,We(.35,.75));a.position.set(-2.95,0,.6),a.rotation.y=ye/2,i.add(a),i.userData={...i.userData,stand:Ue(0,0,.55),seat:Ue(.32,.55,n+.72),lamp:Ue(2.2,1.6,n+.5)}},bedroom(i,t){let e=Ta(i,{...t,wall:"#d9dfe6",win:1.8,curtain:"#a9b8c9"}),n=e.back,s=De("plank",2),r=new wt;r.add(Gt(1.7,.25,2.1,s,0,.2,0),Gt(1.64,.22,2.02,hi("#f3f1ec",3),0,.42,0,{b:.07}),Gt(1.78,.95,.07,s,0,.55,-1.06));for(let a of[-1,1])r.add(Gt(.62,.14,.4,hi("#fff",2),a*.38,.58,-.78,{b:.065}));r.position.set(-.5,0,n+1.15),i.add(r),i.add(Gt(.45,.5,.4,s,.75,.25,n+.25)),i.add(rn(.05,.07,.18,jt("#c98f5a",.5),.75,.59,n+.25),ue(new Le(.08,.14,.17,28,1,!0),jt("#f7e7c9",.9,0,{side:Se,emissive:"#ffb866",emissiveIntensity:1}),.75,.76,n+.25)),Ea(i,-.5,1.85,n+.02,.9,.5,2),i.add(Gt(2.6,.012,1.8,hi("#b9c4cf",8),.6,.007,1.2)),Vi(i,2.7,n+.4,1.2),i.userData={...i.userData,bed:r,stand:Ue(.6,0,.9),lie:Ue(-.5,.6,n+1.15),lamp:Ue(.75,1.1,n+.4)}},classroom(i,t){let e=Ta(i,{...t,w:7.4,wall:"#ece8d9",win:2.75,curtain:"#8aa0a8"}),n=e.back,s=3.3,r=fr(1650,640,a=>{a.fillStyle="#1f4037",a.fillRect(0,0,1650,640)});i.add(Gt(s+.1,1.38,.04,De("plank",3,1),-.35,1.62,n+.03),ue(new xe(s,1.28),new qe({map:r,roughness:.85}),-.35,1.62,n+.056,{c:!1}),Gt(s+.1,.03,.1,De("plank",3,1),-.35,.93,n+.08));for(let a=0;a<4;a++)i.add(rn(.007,.007,.07,jt(["#fff","#f6d86b","#9ed0f0","#f0a8a0"][a],.9),-.9+a*.16,.955,n+.1,{r:[0,0,ye/2],n:8}));for(let a of[-1,1])for(let o=0;o<2;o++)Hi(i,a*1.55,2.5+o*1.25,1.15,.5,.72),Aa(i,a*1.55,2.95+o*1.25,ye);Hi(i,1.75,n+1.05,1.3,.65,.76),Rh(i,1.4,.76,n+1,.28),i.add(ue(new Ee(.13,28,20),jt("#4d86a8",.4),2.2,.98,n+1),rn(.06,.09,.03,jt("#7a5a38",.5),2.2,.78,n+1)),Ea(i,-2.9,1.6,n+.02,.7,.9,1),i.userData={...i.userData,board:r,bpos:Ue(-.35,1.62,n+.06),bw:s,stand:Ue(.75,0,n+1),lamp:Ue(0,2.5,1)}},office(i,t){let e=Ta(i,{...t,wall:"#e4e6e6",win:1.9,curtain:"#9aa7ad"}),n=e.back,s=De("plank",2,1,{color:"#e6cfae"});Hi(i,0,.62,1.6,.75,.74,s);let r=new wt;r.add(Gt(1.1,1.9,.03,s,0,.95,-.15));for(let l=0;l<5;l++)r.add(Gt(1.1,.025,.3,s,0,.03+l*.46,0)),l<4&&Rh(r,-.5,.045+l*.46,0,We(.4,.95));for(let l of[-1,1])r.add(Gt(.025,1.9,.32,s,l*.55,.95,0));r.position.set(-1.6,0,n+.2),i.add(r),Vi(i,2.8,n+.5,1.3),Ea(i,.1,1.75,n+.02,.8,.55,1);let a=new wt,o=jt("#25282c",.6);a.add(Gt(.48,.07,.46,hi("#2d3238",3),0,.45,0,{b:.03}),Gt(.44,.55,.06,hi("#2d3238",3),0,.84,-.24,{b:.03}),rn(.025,.025,.3,Gi(),0,.28,0,{n:12}));for(let l=0;l<5;l++)a.add(Gt(.03,.03,.28,o,Math.sin(l*1.257)*.14,.08,Math.cos(l*1.257)*.14,{r:[0,l*1.257,0]}));a.position.set(0,0,-.02),i.add(a),i.add(Hl([[.001,0],[.04,0],[.042,.09],[.038,.09],[.036,.01],[.001,.01]],jt("#c65b3a",.35),.55,.74,.55)),df(i,-2.6,.4,!0),i.userData={...i.userData,desk:Ue(0,.74,.62),seat:Ue(0,.5,0),chair:a,stand:Ue(-1.1,0,.9),lamp:Ue(-2.5,1.6,.5)}},dining(i,t){ms.room(i,t);let e=De("plank",2,1);Hi(i,0,.95,1.5,.85,.75,e),Aa(i,0,.3,0,e),i.userData.desk=Ue(0,.75,.95),i.userData.seat=Ue(0,.48,.28),i.userData.stand=Ue(0,0,.32)},park(i,t){dr(i,t,t.time),t1(i,{sunset:"#7a5a62",night:"#121b31",storm:"#4e5f5a"}[t.time]||"#5f7f58",ui[t.time]?.[2]||"#dcebf3");let e=ue(new Ln(80,48).rotateX(-ye/2),De("grass",46,46,{rough:.95,bump:2}),0,0,0,{c:!1});i.add(e);let n=ue(new xe(2.1,120).rotateX(-ye/2),De("sand",1.5,60,{color:"#d9cdb4",rough:.95}),0,.012,0,{c:!1});i.add(n),Kx(i,16,t.low?5e3:15e3,t.time==="sunset"?"#8c8a48":"#7d9455",1.15);let s=[];for(let r=0;r<9;r++){let a=r%2?1:-1;s.push(Wl(i,a*We(4.2,9),-30+r*4.6,We(4.6,6.6),.9))}for(let r=0;r<2;r++){let a=new wt,o=De("plank",1);for(let l=0;l<3;l++)a.add(Gt(1.6,.03,.11,o,0,.44,-.13+l*.13));for(let l=0;l<2;l++)a.add(Gt(1.6,.11,.03,o,0,.62+l*.15,-.23));for(let l of[-.65,.65])a.add(Gt(.05,.44,.4,jt("#2a2d30",.5,.6),l,.22,0),Gt(.05,.45,.04,jt("#2a2d30",.5,.6),l,.62,-.25));a.position.set(-2.1,0,-3+r*21),a.rotation.y=ye/2,i.add(a),s.push(a)}pf(i,s),i.userData={...i.userData,out:1,span:42,stand:Ue()}},garden(i,t){ms.park(i,t);let e=["#d8434e","#f0b429","#f4eef7","#b06bd1","#ef7fa8"];for(let n=0;n<70;n++){let s=Cn()<.5?-1:1,r=We(.25,.5),a=new wt;a.add(rn(.005,.007,r,jt("#4a7a35",.8),0,r/2,0,{n:6}),ue(new Ee(.05,10,7),jt(e[n%5],.7),0,r,0,{s:[1,.6,1]}),ue(new Ee(.018,8,6),jt("#f7d358",.8),0,r+.024,0)),a.position.set(s*We(1.25,3),0,We(-6,2)),i.add(a)}},field(i,t){ms.park(i,t);let e=De("sand",10,10,{color:"#8a6a4a",rough:1,bump:4});i.add(ue(new Ln(2.2,40).rotateX(-ye/2),e,0,.02,.7,{c:!1}))},street(i,t){dr(i,t,t.time);let e=ue(new xe(7,140).rotateX(-ye/2),De("asphalt",2,40,{rough:t.wet?.25:.85}),-5.2,0,0,{c:!1});i.add(e),i.add(ue(new xe(3.6,140).rotateX(-ye/2),De("pave",1.2,44,{rough:t.wet?.35:.85}),.1,.12,0,{c:!1}),Gt(.18,.13,140,jt("#a8a49c",.8),-1.72,.06,0));let n=[],s=t.time==="night";for(let r=0;r<8;r++){let a=We(6,11),o=5.1,l=new wt,c=r%3===1?De("plaster",2,3,{color:["#d9c3a0","#c9d3d3","#d8b7a4"][r%3]}):De("brick",2.4,a/2.2,{color:["#fff","#e8d9c8","#d7c3bb"][r%3]});l.add(ue(new Gn(4,a,o),c,2,a/2,0));let h=jt("#efece4",.5);for(let f=1;f<a/2.6;f++)for(let m of[-1,1])l.add(Gt(.08,1.4,1,h,-.01,f*2.6+1.1,m*1.25),ue(new xe(.84,1.24),jt(s?"#1c1710":"#3b4a58",.08,.4,s&&Cn()<.6?{emissive:"#ffb760",emissiveIntensity:1.6}:{}),-.055,f*2.6+1.1,m*1.25,{r:[0,-ye/2,0],c:!1}));l.add(ue(new xe(3.4,1.7),new qe({map:mf(s,r%3),roughness:.3,...s?{emissive:"#fff",emissiveMap:mf(s,r%3),emissiveIntensity:.95}:{}}),-.03,1.25,-.35,{r:[0,-ye/2,0],c:!1}),Gt(.1,2.2,.95,jt(["#6b2f2a","#2f4b5c","#3f5a3c"][r%3],.5),-.02,1.1,2));let d=ue(new Gn(1,.03,3.6),hi(["#b8433a","#3d6b7d","#c98f33"][r%3],2),-.5,2.45,-.35,{r:[0,0,.28]});l.add(d),l.position.set(1.95,.12,-26+r*5.1),i.add(l),n.push(l);let u=l.clone();u.position.x=-9,u.rotation.y=ye,i.add(u),n.push(u)}for(let r=0;r<5;r++){let a=new wt,o=jt("#2b2f33",.5,.6);a.add(rn(.04,.06,3.6,o,0,1.8,0,{n:12}),Gt(.7,.05,.05,o,-.32,3.58,0),ue(new Ee(.12,16,10),s?new Tn({color:new Dt(4,3,1.7)}):jt("#f5f2e8",.3),-.62,3.5,0)),a.userData.near=1,a.position.set(-1.45,.12,-24+r*8.16),i.add(a),n.push(a)}for(let r=0;r<4;r++){let a=new wt,o=jt(["#a62f2a","#e9e9e6","#2c4a6b","#3a3d42"][r],.25,.5);{let l=(c,h,d,u)=>{let f=new Qn;f.moveTo(...c[0]);for(let x=1;x<c.length;x++)f.lineTo(...c[x]);f.closePath();let m=new ri(f,{depth:h-2*u,bevelEnabled:!0,bevelSize:u,bevelThickness:u,bevelSegments:4});return m.translate(0,0,-h/2+u),m.rotateY(ye/2),ue(m,d)};a.add(l([[-2.05,.32],[-2.08,.62],[-1.95,.8],[-1.15,.86],[1.55,.88],[2.02,.78],[2.08,.5],[2,.32]],1.72,o,.05),l([[-1.08,.86],[-.5,1.3],[.75,1.33],[1.45,.88]],1.5,jt("#10151a",.06,.5),.06),l([[-.42,1.3],[-.3,1.39],[.62,1.4],[.76,1.33]],1.42,o,.05),Gt(1.4,.12,.04,jt("#fff",.2,0,{emissive:s?"#ff4030":"#200",emissiveIntensity:s?2:.4}),0,.68,-2.12),Gt(1.45,.12,.04,jt("#eef3f6",.1,0,{emissive:"#fff",emissiveIntensity:s?2.5:.3}),0,.66,2.12))}for(let l of[-1,1])for(let c of[-1,1])a.add(rn(.31,.31,.2,jt("#151515",.8),l*.8,.31,c*1.25,{r:[0,0,ye/2]}),rn(.17,.17,.21,Gi(),l*.8,.31,c*1.25,{r:[0,0,ye/2]}));a.userData.near=1,a.position.set(-3,0,-20+r*10.2),i.add(a),n.push(a)}pf(i,n),i.userData={...i.userData,out:1,span:40.8,stand:Ue(.1,.12,0),gy:.12}},beach(i,t){dr(i,t,t.time),i.add(ue(new xe(120,60,1,1).rotateX(-ye/2),De("sand",26,13,{rough:.95,bump:3}),0,0,18,{c:!1}));let e=ui[t.time]||ui.day,n={t:Ti.t,a:{value:new Dt(e[1])},b:{value:new Dt(e[2])},sc:{value:new Dt(e[3])},sd:{value:Ue(...e[4]).normalize()}},s=new Je(new xe(260,120,200,120).rotateX(-ye/2),new wn({uniforms:n,transparent:!0,vertexShader:"varying vec3 w;uniform float t;float W(vec2 p){return sin(p.y*.55+t*1.1+sin(p.x*.12)*1.4)*.13+sin(p.x*.4+p.y*.9+t*1.6)*.045;}varying float h;void main(){vec4 q=modelMatrix*vec4(position,1.);float k=smoothstep(-9.,-22.,q.z);h=W(q.xz)*(.35+k);q.y+=h;w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;varying float h;uniform float t;uniform vec3 a,b,sc,sd;float H(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}float F(vec2 p){return N(p*.7+t*.3)+N(p*1.9-t*.45)*.45+N(p*4.7+t*.8)*.2;}void main(){float D=length(w-cameraPosition),e=.05+D*.004;vec2 p=w.xz;float f=F(p);vec3 n=normalize(vec3(f-F(p+vec2(e,0.)),e*5.5,f-F(p+vec2(0.,e))));vec3 v=normalize(cameraPosition-w);float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 r=reflect(-v,n);vec3 sk=mix(b,a,smoothstep(0.,.5,abs(r.y)));float sh=w.z+9.+1.1*sin(t*.55)+.8*N(vec2(p.x*.35,t*.2));float dp=clamp(-sh/16.,0.,1.);vec3 wc=mix(vec3(.18,.52,.5),vec3(.02,.16,.24),dp);vec3 c=mix(wc*(.6+.5*sc),sk,clamp(fr,0.,.9))+sc*pow(max(dot(normalize(r),sd),0.),220.)*5.;float fo=smoothstep(-1.7,-.1,sh)*(.55+.6*N(p*3.+t))+smoothstep(.13,.2,h)*N(p*2.4+t)*.6;c=mix(c,vec3(1.),clamp(fo,0.,.9));float al=smoothstep(.15,-.7,sh);gl_FragColor=vec4(c,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));s.position.set(0,.02,-60),s.userData.follow=1,i.add(s);for(let r=0;r<2;r++){let a=new wt;a.add(ue(new Le(.09,.15,4.4,12,8),De("bark",2,5),0,2.2,0));let o=Ih(jt("#4b7f36",.6,0,{side:Se}),.05,"1."),l=new xe(.5,2.1,6,10),c=l.attributes.position;for(let h=0;h<c.count;h++){let d=(c.getY(h)+1.05)/2.1,u=c.getX(h);c.setX(h,u*Math.sin(Math.min(1,d+.1)*ye)*(.75+.25*Math.abs(Math.sin(d*40)))),c.setY(h,.55*Math.sin(d*2.1)-d*d*.9),c.setZ(h,d*1.9)}l.computeVertexNormals();for(let h=0;h<11;h++)a.add(ue(l,o,0,4.35,0,{r:[We(-.2,.25),h*.571,0]}));a.position.set(r?6.5:-5.2,0,-3-r*2),a.rotation.z=r?.12:-.14,i.add(a)}i.userData={...i.userData,out:1,span:0,stand:Ue()}}};var A=(i=0,t=0,e=0)=>new N(i,t,e),Ae=(i,t,e,n)=>new $e().setFromAxisAngle(A(i,t,e),n),bt=Math.PI,Bn=(i,t=0,e=1)=>i<t?t:i>e?e:i,pt=(i,t=0,e=1)=>(i=Bn((i-t)/(e-t)),i*i*(3-2*i)),Ie=(i,t,e)=>i+(t-i)*e,It=i=>{let t=Math.sin(i*127.1)*43758.5453;return t-Math.floor(t)},{M:Bt,box:$t,cyl:re,lathe:ys,mt:at,surf:we,steel:xn,glass:Bh,text:gr}=Lh,hn,Af,kh,Wi={};var Ia,n1="";var zh=class{constructor(){let t="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",e=new ke;e.setAttribute("position",new Xe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new Je(e),this.m.frustumCulled=!1,this.s=new es,this.s.add(this.m),this.c=new ls(-1,1,1,-1,0,1);let n=(r,a)=>new wn({uniforms:a,vertexShader:t,fragmentShader:"varying vec2 u;"+r,depthTest:!1,depthWrite:!1}),s=r=>({value:r});this.ao=n("uniform sampler2D d;uniform vec2 px,nf;uniform float asp,tf;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}vec3 Pp(vec2 p){float z=Z(p);return vec3((p*2.-1.)*vec2(asp,1.)*tf*z,-z);}void main(){vec3 p=Pp(u);if(-p.z>nf.y*.5){gl_FragColor=vec4(1.);return;}vec3 r=Pp(u+vec2(px.x,0.))-p,l=p-Pp(u-vec2(px.x,0.)),t=Pp(u+vec2(0.,px.y))-p,b=p-Pp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,o=0.;for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float an=a+float(i)*2.39996;float R=(i<7?.09:.38)*sqrt(f);vec2 q=u+vec2(cos(an),sin(an)*asp)*R/(tf*asp*2.*-p.z);vec3 w=Pp(q)-p;float L=length(w);o+=max(0.,dot(n,w/(L+1e-4))-.12)*smoothstep(.55,.0,L);}float k=clamp(1.-o/14.*1.7,0.,1.);gl_FragColor=vec4(k,-p.z*.02,0.,1.);}",{d:s(null),px:s(new rt),nf:s(new rt),asp:s(1),tf:s(1)}),this.bl=n("uniform sampler2D m;uniform vec2 px;void main(){vec4 c=texture2D(m,u);float s=0.,w=0.;for(int i=-3;i<4;i++){vec4 q=texture2D(m,u+px*float(i));float k=exp(-float(i*i)*.16)*step(abs(q.y-c.y),.012+c.y*.05);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/max(w,1e-3),c.y,0.,1.);}",{m:s(null),px:s(new rt)}),this.dn=n("uniform sampler2D m;uniform vec2 px;uniform float th;void main(){vec3 c=(texture2D(m,u+px*vec2(-1,-1)).rgb+texture2D(m,u+px*vec2(1,-1)).rgb+texture2D(m,u+px*vec2(-1,1)).rgb+texture2D(m,u+px*vec2(1,1)).rgb)*.25;c=min(c,vec3(8.));float l=max(c.r,max(c.g,c.b));if(th>0.)c*=max(0.,l-th)/max(l,1e-3);gl_FragColor=vec4(c,1.);}",{m:s(null),px:s(new rt),th:s(0)}),this.up=n("uniform sampler2D m,b;uniform vec2 px;void main(){vec3 c=texture2D(m,u).rgb*2.;for(int i=0;i<4;i++){float s=i<2?1.:-1.;c+=texture2D(m,u+px*((i&1)==0?vec2(s,0.):vec2(0.,s))).rgb;c+=texture2D(m,u+px*vec2((i&1)==0?1.:-1.,s)).rgb*.5;}gl_FragColor=vec4(texture2D(b,u).rgb+c/8.,1.);}",{m:s(null),b:s(null),px:s(new rt)}),this.df=n("uniform sampler2D m,d;uniform vec2 px,nf;uniform float fo,ap,asp;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}float K(float z){return clamp((abs(z-fo)-fo*.13)/z*ap,0.,1.);}void main(){float z=Z(u),c=K(z);vec3 s=texture2D(m,u).rgb;float w=1.;float a0=0.;for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),a=a0+float(i)*2.39996;vec2 q=u+vec2(cos(a),sin(a)*asp)*r*.0085;float zz=Z(q),k=K(zz);float e=zz>z?min(k,c):k;e=smoothstep(r-.25,r+.1,e);vec3 t=min(texture2D(m,q).rgb,vec3(1.8));s+=t*e;w+=e;}gl_FragColor=vec4(s/w,1.);}",{m:s(null),d:s(null),px:s(new rt),nf:s(new rt),fo:s(3),ap:s(.9),asp:s(1)}),this.fn=n("uniform sampler2D m,b,a;uniform vec2 px;uniform float t,ex,warm,sat,gl;vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(m,u).rgb;vec3 e=texture2D(m,u+vec2(px.x,0.)).rgb+texture2D(m,u-vec2(px.x,0.)).rgb+texture2D(m,u+vec2(0.,px.y)).rgb+texture2D(m,u-vec2(0.,px.y)).rgb;c=max(vec3(0.),c+(c-e*.25)*.22);c*=mix(vec3(.62,.6,.6)*texture2D(a,u).x+vec3(.38,.4,.4)*pow(texture2D(a,u).x,2.),vec3(1.),0.);c+=texture2D(b,u).rgb*gl;c=aces(c*ex*1.72);c=mix(c,c*c*(3.-2.*c),.26);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c*=mix(vec3(1.),vec3(1.035,1.,.95),warm);vec2 q=u-.5;c*=1.-dot(q,q)*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9,78.2)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}",{m:s(null),b:s(null),a:s(null),px:s(new rt),t:s(0),ex:s(1),warm:s(1),sat:s(1.12),gl:s(.17)})}size(t,e){if(this.w===t&&this.h===e)return;this.w=t,this.h=e,(this.r||[]).forEach(r=>r.dispose());let n=(r,a,o)=>new Sn(Math.max(2,r|0),Math.max(2,a|0),{type:On,depthBuffer:!1,...o}),s=new jn(t,e,Un);this.A=n(t,e,{depthBuffer:!0,samples:4,depthTexture:s}),this.D=n(t,e),this.O=n(t*.6,e*.6),this.P=n(t*.6,e*.6),this.L=[1,2,3,4,5].map(r=>n(t>>r,e>>r)),this.U=[1,2,3,4].map(r=>n(t>>r,e>>r)),this.r=[this.A,this.D,this.O,this.P,...this.L,...this.U]}go(t,e){this.m.material=t,hn.setRenderTarget(e),hn.render(this.s,this.c)}render(t,e,n,s,r){this.size(n,s),hn.setRenderTarget(this.A),hn.clear(),hn.render(t,e);let a=n/s,o=Math.tan(e.fov*bt/360),l=this.A.depthTexture,c=this.ao.uniforms;c.d.value=l,c.px.value.set(1/n,1/s),c.nf.value.set(e.near,e.far),c.asp.value=a,c.tf.value=o,this.go(this.ao,this.O),c=this.bl.uniforms,c.m.value=this.O.texture,c.px.value.set(1/this.O.width,0),this.go(this.bl,this.P),c.m.value=this.P.texture,c.px.value.set(0,1/this.O.height),this.go(this.bl,this.O);let h=this.A;r.ap>0&&(c=this.df.uniforms,c.m.value=h.texture,c.d.value=l,c.nf.value.set(e.near,e.far),c.fo.value=r.focus,c.ap.value=r.ap,c.asp.value=a,this.go(this.df,this.D),h=this.D);let d=h;this.L.forEach((u,f)=>{c=this.dn.uniforms,c.m.value=d.texture,c.px.value.set(.75/d.width,.75/d.height),c.th.value=f?0:1.05,this.go(this.dn,u),d=u});for(let u=3;u>=0;u--)c=this.up.uniforms,c.m.value=d.texture,c.b.value=this.L[u].texture,c.px.value.set(1/d.width,1/d.height),this.go(this.up,this.U[u]),d=this.U[u];c=this.fn.uniforms,c.m.value=h.texture,c.b.value=d.texture,c.a.value=this.O.texture,c.px.value.set(1/n,1/s),c.t.value=r.t,c.ex.value=r.ex,c.warm.value=r.warm,c.sat.value=r.sat,this.go(this.fn,null)}},xr={},xs=(i,t,e,n,s)=>{let r=xr[i];if(!r)return!1;let a=Bn(e*30,0,r.f.length-1.001),o=Math.floor(a),l=a-o,c=r.f[o],h=r.f[o+1],d=t*7;return n.set(Ie(c[d],h[d],l),Ie(c[d+1],h[d+1],l),Ie(c[d+2],h[d+2],l)),s&&(s.set(c[d+3],c[d+4],c[d+5],c[d+6]),s.slerp(i1.set(h[d+3],h[d+4],h[d+5],h[d+6]).normalize(),l)),!0},i1=new $e;async function s1(i,t=()=>{},e=null){if(n1=i,!kh){hn=new Nl({antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),hn.autoClear=!0,hn.shadowMap.enabled=!0,hn.shadowMap.type=cs,hn.toneMapping=Hn,hn.outputColorSpace=ts,hn.domElement.addEventListener("webglcontextlost",c=>{c.preventDefault(),Ms.lost=!0}),Af=new zh;let n=async c=>{let h=await fetch(i+c);if(!h.ok)throw Error(c+" "+h.status);return h.arrayBuffer()};Ms.get=n;let[s,r]=await Promise.all([n("act-rig.json"),n("act-moves.bin")]);try{xr=JSON.parse(new TextDecoder().decode(await n("act-phys.json")))}catch{xr={}}kh=JSON.parse(new TextDecoder().decode(s));let a=new DataView(r).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a)));for(let c in o){let h=o[c],d=4+a+h.o,u=new Int16Array(r,d,h.n*92),f=new Int16Array(r,d+h.n*184,h.n*3);Wi[c]=new Ol(h.n,Float32Array.from(u,m=>m/32767),Float32Array.from(f,m=>m/8e3)),Wi[c].sp=h.sp||0}let l={};Ia=(c,h)=>l[c]??=(()=>{let d=new ln;return h&&(d.colorSpace=nn),d.anisotropy=8,d.wrapS=d.wrapT=Ni,Ia.wait.push(n("act-"+c).then(u=>createImageBitmap(new Blob([u]),{imageOrientation:"flipY"})).then(u=>{d.image=u,d.flipY=!1,d.needsUpdate=!0})),d})(),Ia.wait=[]}return Ms}var r1={w1:"#c8594a",w2:"#3f7f86",w4:"#8a6d92",m1:"#3c6e9e",m2:"#c98a35",k1:"#e07b8f",k2:"#5b9a55"},a1={w1:"#dccbbd",m1:"#d2bfb0",w4:"#e2d3c6",m4:"#dccdc0",k1:"#e0d0c2",k2:"#d6c5b6"},o1={w1:"#3a2417",w2:"#5a3a22",m1:"#231812",k1:"#2c1c13",k2:"#1c1410",w4:"#8d8780",m4:"#77716b"},l1={},ql={},_r=(i,t,e=0)=>i+"|"+JSON.stringify(t||{})+"|"+e,Rf=async(i,t,e=0)=>{let n=_r(i,t,e);if(ql[n])return ql[n];let s=t;s={cloth:r1[i],skin:a1[i],hair:o1[i],dark:i==="m2"||i==="w3",...Object.fromEntries(Object.entries(s||{}).filter(o=>o[1]))};let r=await(l1[i]??=Ms.get("act-"+i+".bin")),a=new Bl(r,kh,Ia,s);return await Promise.all(Ia.wait),ql[n]=a},pr=ur(),gf=ur(),vs=ur();function c1(i,t,e={}){let n=Wi[i];if(n.sp)return n.at(t*(e.rate||1),pr,!0);let s=e.once?0:.55,r=n.len-s;if(e.once)return n.at(t,pr);let a=(t%r+r)%r;return n.at(a,pr),a<s&&t>=r&&(n.at(r+a,gf),zl(gf,pr,pt(a/s),pr)),pr}var Cf=["LUpLeg","LLeg","LFoot","LToeBase","RUpLeg","RLeg","RFoot","RToeBase"].map(i=>An[i]);function h1(i,t,e=1){Wi.idle.at(4+Math.sin(t*.25)*1.5,vs);for(let n of Cf)i.q[n].slerp(vs.q[n],e);i.p.lerp(vs.p,e)}function u1(i,t,e,n={}){let s=n.y??0;for(let[r,a]of[["L",1],["R",-1]])i.q[An[r+"UpLeg"]].copy(Ae(0,1,0,a*(n.w??.13))).multiply(Ae(1,0,0,-(n.u??1.42))),i.q[An[r+"Leg"]].copy(Ae(1,0,0,n.s??-.06)),i.q[An[r+"Foot"]].copy(Ae(0,1,0,a*.15)),i.q[An[r+"ToeBase"]].copy(Ae(0,1,0,a*.15));i.q[An.Hips].slerp(new $e,.75),i.p.set(0,(t+.085)/e,0)}var Gh;function Vh(i,t,e,n,s=1){Gh??=gr(64,64,a=>{let o=a.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(255,255,255,.9)"),o.addColorStop(.5,"rgba(255,255,255,.3)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,64,64)});let r=[];for(let a=0;a<t;a++){let o=new Xr(new Ys({map:Gh,color:e,transparent:!0,opacity:0,depthWrite:!1}));o.scale.setScalar(n),i.add(o),r.push(o)}return r}var Hh=(i,t,e=12,n=1)=>{let s=Vh(i,e,"#ffffff",.1);return r=>s.forEach((a,o)=>{let l=(r*.42+o/e)%1,c=It(o)*6.3;a.position.copy(t).add(A(Math.cos(c)*.07+Math.sin(r*1.3+o)*.025*l*2,l*.5,Math.sin(c)*.05+Math.cos(r+o*2)*.02)),a.scale.setScalar(.06+l*.2),a.material.opacity=.075*n*Math.sin(l*bt)})};function _f(i,t,e,n,s){let r=[],a=[].concat(t),o=s==="rice"?new ns(.0045,.011,3,6):s==="slice"?gs(.034,.012,.026,.004,1):new as(.017,1),l=s==="rice"?900:s==="liquid"?22:110,c=new bn(o,new qe({roughness:.42}),l),h=new Dt;for(let f=0;f<l;f++)h.set(a[Math.floor(It(f*3.1)*a.length)]).offsetHSL(0,0,(It(f)-.5)*.1),c.setColorAt(f,h);c.castShadow=c.receiveShadow=!0,i.add(c);let d=new Pe,u=s==="liquid"?Bt(new Ln(e,40).rotateX(-bt/2),at(a[0],.4),0,n,0):null;return u&&i.add(u),(f,m,x)=>{for(let p=0;p<l;p++){let g=It(p)*6.283,v=Math.sqrt(It(p*1.7))*e*.93,y=m*f*(1.15-.6*v/e)*.9,_=g+y,T=Math.cos(_)*v,S=Math.sin(_)*v,M=.008+It(p*2.3)*n*(1-.55*(v/e)*(v/e));if(x){let b=Math.hypot(T-x.x,S-x.z);M+=Math.max(0,.055-b)*.45*m}s==="liquid"&&(M=n+.001),d.position.set(T,M,S),d.rotation.set(It(p*4)*6+y*1.5,It(p*5)*6,It(p*6)*6+y),d.updateMatrix(),c.setMatrixAt(p,d.matrix)}c.instanceMatrix.needsUpdate=!0}}var xf=[[/rice|biryani|khichuri|pulao/,["#f2e6bf","#eadba6","#f5efdb","#e39a3b","#5b8f3a"],"rice"],[/curry|chicken|meat|beef|mutton|fish/,["#a4511c","#b9642a","#8a3f16","#c98a3c"],"slice"],[/soup|dal|lentil|tea|milk|stew/,["#d99a35","#e3b04e"],"liquid"],[/pasta|noodle|spaghetti/,["#efd48a","#e7c36e","#c33c22"],"slice"],[/egg|omelet/,["#f4cf4d","#f8e08a","#fff6dd"],"slice"],[/./,["#c8452c","#e08a2c","#5f9440","#efe1b6","#7e4a86"],"slice"]],d1=()=>{let i=new wt,t=at("#1b1c1f",.35,.5);return i.add(ys([[.001,0],[.125,0],[.15,.045],[.155,.047],[.13,.003],[.128,.008],[.001,.008]],t,0,0,0),$t(.03,.016,.2,at("#23201d",.6),0,.05,-.245,{b:.007,r:[-.08,0,0]})),i},f1=()=>{let i=new wt;i.add(ys([[.001,0],[.13,0],[.138,.01],[.138,.13],[.144,.133],[.132,.133],[.131,.01],[.001,.008]],xn(),0,0,0));for(let t of[-1,1])i.add(Bt(new Vn(.03,.007,8,16),at("#26262a",.5),t*.155,.105,0,{r:[bt/2,0,0]}));return i},yf=(i=.12,t="#f1ede4")=>ys([[.001,0],[i*.45,0],[i*.8,i*.32],[i,i*.72],[i*.965,i*.72],[i*.76,i*.35],[i*.4,.012],[.001,.01]],at(t,.3),0,0,0),Dh=(i=.034,t=.115)=>{let e=new wt;e.add(ys([[.001,0],[i*.82,0],[i,t],[i*.94,t],[i*.78,.009],[.001,.009]],Bh(),0,0,0)),e.children[0].castShadow=!1;let n=Bt(new Le(i*.9,i*.78,1,28),new ti({color:"#bfe3f2",roughness:.02,transparent:!0,opacity:.55,envMapIntensity:2}),0,0,0,{c:!1});return e.add(n),e.fill=s=>{n.visible=s>.02,n.scale.y=Math.max(.001,(t-.02)*s),n.position.y=.01+(t-.02)*s/2},e.fill(.85),e},Nh=(i=1)=>{let t=new wt,e=i?we("plank",1):xn();return t.add(re(.005,.007,.24,e,0,.06,0,{n:10}),Bt(new Ee(.024,16,10),e,0,-.07,0,{s:[1,1.35,.35]})),t},p1=()=>{let i=new wt,t=new Qn;return t.moveTo(0,0),t.lineTo(.185,0),t.quadraticCurveTo(.16,.04,0,.045),i.add(Bt(new ri(t,{depth:.0022,bevelEnabled:!1}),at("#dfe3e6",.16,1),0,0,0),$t(.115,.026,.018,at("#2a211b",.5),-.055,.03,0,{b:.008})),i};var Ei={stand:{clip:"idle",cam:[2.9,1.35,-.35,.35,1.02]},talk:{clip:"explain",legs:1,calm:.42,cam:[2.35,1.5,-.3,.3,1.25],gaze:"cam",talk:1},listen:{clip:"idle",nod:1},cook:{clip:"stir",set:"kitchen",legs:1,cam:[2.15,1.72,-.55,.5,1.1],aim:"hands",build(i,t,e){let n=/soup|dal|lentil|tea|stew|boil|milk/.test(e.obj)?f1():d1(),s=/soup|dal|lentil|tea|stew|boil|milk/.test(e.obj),r=xf.find(u=>u[0].test(e.obj||"veg")),a=t.hob.clone();n.position.copy(a),s||(n.rotation.y=-.72),i.add(n),n.updateMatrixWorld(!0);let o=new wt;o.position.copy(a),o.position.y+=s?.075:.006,i.add(o);let l=_f(o,r[1],s?.125:.122,s?.03:.034,r[2]),c=Nh(1);c.scale.setScalar(1.25),i.add(c);let h=Hh(i,a.clone().add(A(0,.08,0)),14,1.1),d=[];for(let u=0;u<14;u++){let f=u/14*6.283,m=Bt(new is(.007,.026,8),new Tn({color:new Dt(.35,.75,3),transparent:!0,opacity:.75}),a.x+Math.cos(f)*.066,a.y-.006,a.z+Math.sin(f)*.066,{c:!1,v:!1});i.add(m),d.push(m)}return{ik(u,f){let m=pt(Math.sin(f*.55),.86,1)*.11,x=f*2.55+.5*Math.sin(f*.7),p=(s?.05:.066)*(1-.25*Math.sin(f*.9)),g=Math.cos(x)*p,v=Math.sin(x)*p*.85,y=A(a.x+g,a.y+(s?.09:.022)+m+.012*Math.max(0,Math.sin(x*2)),a.z+v),_=y.clone().add(A(-.1-g*.25,.2,-.17-v*.2));this.tip=y,u.grab("R",_,1,u.wp[u.ix["uparm.R"]].clone().add(A(-.42,-.55,-.05))),u.grab("L",n.localToWorld(s?A(.175,.112,0):A(0,.056,-.27))),u.grip.R=.95,u.grip.L=.9;let T=_.clone().sub(y).normalize();c.quaternion.setFromUnitVectors(A(0,1,0),T),c.position.copy(y).addScaledVector(T,.09),l(f,1,{x:g,z:v}),h(f),d.forEach((S,M)=>S.scale.y=.8+.5*It(M+Math.floor(f*14)))},look:()=>a.clone().add(A(0,.03,0)),spot:a.clone().add(A(0,.12,0))}}},chop:{clip:"chop",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[1.95,1.68,.5,-.35,1.08],aim:"hands",build(i,t,e){let n=A(.53,.912,.54),s=$t(.4,.022,.27,we("plank",1,1,{color:"#e9cfa4"}),n.x,n.y+.008,n.z,{b:.008});i.add(s);let r=p1();i.add(r);let a=/onion/.test(e.obj)?["#e9d3e0","#a8577e"]:/tomato/.test(e.obj)?["#d8432c","#f0826a"]:/carrot/.test(e.obj)?["#e8842c","#f3a552"]:/potato/.test(e.obj)?["#e8d59a","#b98d55"]:/meat|chicken|beef/.test(e.obj)?["#c9685c","#e3a196"]:/fruit|apple|mango/.test(e.obj)?["#f3dc8a","#d8432c"]:["#7fae3f","#cfe08a"],o=Bt(new ns(.034,.1,8,24).rotateZ(bt/2),at(a[1],.35),n.x,n.y+.05,n.z);i.add(o);let l=30,c=new bn(new Le(.033,.033,.005,20).rotateZ(bt/2),at(a[0],.4),l),h=new Pe;c.castShadow=c.receiveShadow=!0,i.add(c);let d=.36,u=yf(.11);return u.position.set(n.x+.4,n.y,n.z+.06),i.add(u),{ik(f,m){let p=m%8/8,g=m/d%1,v=Math.min(l,Math.floor(m%8/d)),y=n.x-.075+p*.13;o.scale.x=Math.max(.05,1-p*.93),o.position.x=n.x+.09*p+.01;let _=n.y+.022+.075*Math.pow(Math.sin(Math.min(1,g*1.25)*bt),.8),T=A(y,_,n.z);r.position.set(y-.004,_,n.z-.1),r.rotation.set(0,-bt/2,0),r.rotation.x=0,r.rotateZ(.18*(_-n.y)*10*.35),f.grab("R",A(y-.004,_+.03,n.z-.165)),f.hand("L",A(o.position.x+.03,n.y+.095,n.z-.055),1),f.grip.R=1,f.grip.L=.75;for(let S=0;S<l;S++){let M=S<v?1:0,b=S===v-1?pt(g*2):1;h.position.set(n.x-.07-.065*It(S*1.3)-.004*S*0-.03*It(S),n.y+.0235+.006*(S%4)+(1-b)*.03,n.z+(It(S*2.1)-.5)*.13),h.rotation.set(0,It(S)*3,(bt/2-.12+It(S*7)*.2)*b),h.scale.setScalar(M*(.75+.3*It(S*3))),h.updateMatrix(),c.setMatrixAt(S,h.matrix)}c.instanceMatrix.needsUpdate=!0},look:()=>n.clone(),spot:n.clone().add(A(0,.1,0))}}},mixbowl:{clip:"stir",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2,1.68,-.45,.4,1.1],aim:"hands",build(i,t,e){let n=A(.52,.912,.58),s=yf(.15,"#e7e1d3");s.position.copy(n),i.add(s);let r=new wt;r.position.copy(n).add(A(0,.05,0)),i.add(r);let a=/choc|cake|cocoa/.test(e.obj)?"#6b3d20":"#f0dfb4",o=Bt(new Ln(.112,48).rotateX(-bt/2),at(a,.3),0,.012,0);r.add(o);let l=o.geometry=new xe(.23,.23,28,28).rotateX(-bt/2),c=l.attributes.position;for(let u=0;u<c.count;u++){let f=c.getX(u),m=c.getZ(u),x=Math.hypot(f,m),p=x>.112?.112/x:1;c.setX(u,f*p),c.setZ(u,m*p)}let h=c.array.slice(),d=Nh(1);return d.scale.setScalar(1.15),i.add(d),{ik(u,f){let m=f*3.3,x=Math.cos(m)*.055,p=Math.sin(m)*.05,g=A(n.x+x,n.y+.062,n.z+p),v=g.clone().add(A(-.07-x*.3,.21,-.13-p*.3)),y=v.clone().sub(g).normalize();for(let _=0;_<c.count;_++){let T=h[_*3],S=h[_*3+2],M=Math.hypot(T,S),b=Math.hypot(T-x,S-p);c.setY(_,.012*Math.sin(M*90-m*1+Math.atan2(S,T))*.3+.012*(M/.11)-.014*Math.exp(-b*b*900)+.01*Math.exp(-Math.pow(b-.035,2)*4e3))}c.needsUpdate=!0,l.computeVertexNormals(),d.quaternion.setFromUnitVectors(A(0,1,0),y),d.position.copy(g).addScaledVector(y,.08),u.grab("R",v),u.grab("L",A(n.x+.135,n.y+.105,n.z-.045)),u.grip.R=.95,u.grip.L=.55,s.rotation.y=.05*Math.sin(m)},look:()=>n.clone().add(A(0,.05,0)),spot:n.clone().add(A(0,.1,0))}}},pour:{clip:"idle",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2.15,1.6,-.4,.3,1.2],aim:"hands",build(i,t,e){let n=/tea|coffee|chai/.test(e.obj),s=/milk/.test(e.obj),r=n?"#8a4a1c":s?"#fbf8f0":/juice/.test(e.obj)?"#f0a030":"#bfe3f2",a=A(.62,.912,.62),o=Dh(.042,.12);o.children[1].material.color.set(r),o.children[1].material.opacity=n||s?.95:.55,o.position.copy(a),i.add(o);let l=new wt;l.add(ys([[.001,0],[.055,0],[.062,.05],[.045,.17],[.05,.2],[.046,.2],[.04,.165],[.056,.05],[.05,.008],[.001,.008]],n?at("#d9d2c4",.25):Bh(),0,0,0),Bt(new Vn(.045,.007,8,20,bt*1.1),n?at("#d9d2c4",.25):Bh(),.055,.105,0,{r:[0,0,-bt/2-.1]}));let c=re(.052,.05,.11,at(r,.05,0,{transparent:!0,opacity:n||s?1:.55}),0,.065,0);l.add(c),i.add(l);let h=Bt(new Le(.0055,.0035,1,12),at(r,.03,0,{transparent:!0,opacity:n||s?.95:.6,envMapIntensity:2}),0,0,0);i.add(h);let d=n?Hh(i,a.clone().add(A(0,.13,0)),8,.9):null;return{ik(u,f){let m=f%7,x=pt(m,.2,1.2)*(1-pt(m,5.4,6.4)),p=pt(m,1.2,1.9)*(1-pt(m,4.6,5.2)),g=.04+.8*pt(m,1.75,4.8)*(1-pt(m,6.7,7));o.fill(g);let v=A(.3,.912,.56).lerp(A(.505,1.17,.6),x);l.position.copy(v),l.rotation.set(0,bt,p*1.33),l.updateMatrixWorld();let y=l.localToWorld(A(-.047,.198,0)),_=a.y+.012+.1*g,T=p>.75&&m<4.95;if(h.visible=T,T){let S=y.y-_;h.scale.set(1+.15*Math.sin(f*40),S,1),h.position.set(a.x,_+S/2,a.z)}c.scale.y=1-.5*pt(m,1.75,4.8)*(1-pt(m,6.7,7)),u.grab("R",l.localToWorld(A(.1,.11,0))),u.grab("L",A(a.x+.02,a.y+.055,a.z-.045)),u.grip.R=.95,u.grip.L=.6,d&&d(f)},look:()=>a.clone().add(A(0,.1,0)),spot:a.clone().add(A(-.05,.14,0))}}},drink:{clip:"drink",set:"dining",legs:1,cam:[2.3,1.5,-.45,.4,1.1],aim:"head",once:1,len:6.4,build(i,t,e){let n=/tea|coffee|chai/.test(e.obj),s=/milk/.test(e.obj),r=t.desk||A(0,(t.gy||0)+.75,.95),a=Dh(.036,.125);t.desk||(Hi(i,0,.95,.8,.6,.75).position.y=t.gy||0),(n||s||/juice/.test(e.obj))&&(a.children[1].material.color.set(n?"#7a3f18":s?"#fbf8f0":"#f2a637"),a.children[1].material.opacity=.95),i.add(a);let o=A(-.19,r.y,r.z-.27);return{time:l=>{let c=l%6.4;return c<1.25?c*.6:c<5.1?.75+(c-1.25)*.72:3.52+(c-5.1)*.5},ik(l,c){let h=c%6.4;{let y=l.ix.head,_=l.ix.neck01,T=A(0,0,1).applyQuaternion(l.wr[y]),S=Math.asin(Bn(T.y,-1,1)),M=.32*pt(h,2,2.8)*(1-pt(h,3.7,4.3));if(S>M){let b=A(1,0,0).applyQuaternion(l.wr[y]).setY(0).normalize();l.turn(_,new $e().setFromAxisAngle(b,(S-M)*.5)),l.turn(y,new $e().setFromAxisAngle(b,(S-M)*.5))}}let d=pt(h,.25,1.05)*(1-pt(h,1.25,1.95)),u=pt(h,4.35,5.15)*(1-pt(h,5.35,6.1)),f=h>1.12&&h<5.2,m=pt(h,1.9,2.6)*(1-pt(h,3.7,4.3)),x=pt(h,2.3,3.2)*(1-pt(h,3.6,4.1)),p=o.clone().add(A(-.045,.06,-.055));l.hand("R",p,Math.max(d,u)),l.grip.R=Ie(.25,.78,Math.max(pt(h,.95,1.15)*(1-pt(h,5.2,5.4)),0));let g=l.wp[l.ix.head],v=A(0,-.005,.128).applyQuaternion(l.wr[l.ix.head]).add(g);if(m>0){let y=v.clone(),_=A(0,-Math.cos(x*1.25),Math.sin(x*1.25)*1).applyQuaternion(Ae(0,1,0,-.15)),T=y.clone().addScaledVector(_,.075).add(A(-0,0,.03));l.hand("R",T.clone().add(A(-.055,-.02,-.02)),m)}if(f){l.hold("R",a.position);let y=A(0,1,0).applyQuaternion(Ae(1,0,0,-x*1.2));a.quaternion.setFromUnitVectors(A(0,1,0),y),a.position.addScaledVector(y,-.06).add(A(.03,0,.022));let _=Math.max(pt(h,1.12,1.3)*0,0);m>.98&&a.position.lerp(v.clone().addScaledVector(y,-.125).add(A(0,.004,.03)),.8)}else a.position.copy(o),a.quaternion.identity();{let y=Math.floor(c/6.4),_=Math.max(.2,.88-.3*y),T=Math.max(.1,_-.3);a.fill(Ie(_,T,pt(h,2.5,3.7)))}l.face[l.fi.jaw]=Math.max(l.face[l.fi.jaw],m*.16),l.face[l.fi.round]=m*.45},look:(l,c)=>{let h=l%6.4;return h<1.2||h>4.5?o.clone():null}}}},eat:{clip:"eat",set:"dining",seat:1,cam:[1.9,1.32,-.42,.4,.98],aim:"chest",build(i,t,e){let n=t.desk,s=A(0,n.y,n.z-.2),r=new wt;r.add(ys([[.001,0],[.07,0],[.13,.022],[.128,.026],[.07,.007],[.001,.006]],at("#f6f3ec",.25),0,0,0)),r.position.copy(s),i.add(r);let a=new wt;a.position.y=.01,r.add(a);let o=xf.find(u=>u[0].test(e.obj||"rice"));_f(a,o[1],.082,.045,o[2]==="liquid"?"slice":o[2])(1,0);let c=Dh();c.position.set(.24,n.y,n.z-.1),i.add(c);let h=Nh(0);h.scale.setScalar(.8),i.add(h);let d=Bt(new as(.014,1),at(o[1][0],.5),0,0,0);return i.add(d),{ik(u,f){let m=f%4.2/4.2,x=pt(m,.22,.45)*(1-pt(m,.62,.85)),p=u.wp[u.ix.head],g=A(0,-.012,.135).applyQuaternion(u.wr[u.ix.head]).add(p),v=s.clone().add(A(.02*Math.sin(f*1.9),.035,.01)),y=v.lerp(g,x);y.y+=.05*Math.sin(x*bt);let _=A(-.55,.36+.1*x,-.6+.25*x).normalize();h.quaternion.setFromUnitVectors(A(0,1,0),_),h.position.copy(y).addScaledVector(_,.057),u.grab("R",y.clone().addScaledVector(_,.15)),u.hand("L",A(.2,n.y+.035,n.z-.3),1),u.grip.R=.9,u.grip.L=.3,d.position.copy(y).add(A(0,.008,0)),d.visible=m>.14&&m<.56,u.face[u.fi.jaw]=Math.max(pt(m,.36,.46)*(1-pt(m,.56,.62))*.5,m>.64||m<.2?.1+.1*Math.sin(f*13):0)},look:(u,f)=>s.clone()}}},teach:{clip:"teach",set:"classroom",legs:.55,cam:[3.5,1.55,-.42,.2,1.3],aim:"board",gaze:"cam",talk:1,build(i,t,e){return Sf(t,e.obj,1),{ik(n,s){let r=s%9/9,a=pt(r,.08,.18)*(1-pt(r,.48,.58)),o=t.bpos,l=A(o.x+.55+.55*Math.sin(s*.7),o.y+.05+.22*Math.sin(s*.45),o.z+.14);n.hand("R",l,a),n.grip.R=Ie(.3,.12,a),n.grip.L=.35},look:(n,s)=>{let r=n%9/9;return r>.1&&r<.3?t.bpos.clone():null}}}},chalk:{clip:"chalk",set:"classroom",yaw:bt*.9,at:i=>A(-.72,0,-1.98),legs:.6,cam:[3.4,1.6,.75,.3,1.4],aim:"board",build(i,t,e){let n=Sf(t,e.obj,0),s=40,r=[];for(let l=0;l<=s;l++)r.push(n(l/s)[0]);n(0);let a=r.map((l,c)=>{let h=0,d=0;for(let u=-4;u<=4;u++){let f=Math.min(s,Math.max(0,c+u));h+=r[f],d++}return h/d}),o=re(.006,.006,.05,at("#fff",.9),0,0,0,{n:10});return i.add(o),{off(l){let c=Bn(l/14)*s,h=Math.min(s-1,c|0);return A(Ie(a[h],a[h+1],c-h),0,0)},ik(l,c){let h=n(Bn(c/14)),d=A(t.bpos.x+h[0],t.bpos.y+h[1],t.bpos.z+.012);o.position.copy(d).add(A(.012,.012,.02)),o.rotation.set(bt/2-.5,0,-.4),l.hand("R",d.clone().add(A(-.02,-.02,.15)),1),l.grip.R=.8,l.grip.L=.25,this.q=d},look(){return this.q||t.bpos}}}},walk:{clip:"walk",go:1,set:"park",cam:[3.5,1.35,.95,.35,.98],travel:1},run:{clip:"run",go:1,set:"park",cam:[4,1.3,1.05,.5,.98],travel:1,grip:.6},type:{clip:"type",set:"office",seat:1,cam:[2.05,1.42,-.75,-.2,.98],aim:"chest",build(i,t,e){let n=t.desk,s=new wt,r=at("#c4c7ca",.35,.8),a=A(0,n.y,n.z-.1);s.add($t(.33,.014,.23,r,0,.007,0,{b:.005}));let o=new bn(gs(.019,.004,.017,.002,1),at("#17191c",.6),60),l=new Pe;s.add(o);let c=new wt;c.add($t(.33,.215,.008,r,0,.1075,0,{b:.004}));let h=gr(640,400,(u,f,m)=>Mf(u,f,m,0,e.obj));c.add(Bt(new xe(.31,.19),new Tn({map:h,color:new Dt(1.25,1.25,1.3)}),0,.11,-.0052,{r:[0,bt,0],c:!1,v:!1})),c.position.set(0,.012,.112),c.rotation.x=.32,s.add(c),s.position.copy(a),i.add(s);let d=-1;return{ik(u,f){let m=[];for(let[p,g,v]of[["L",1,0],["R",-1,1.7]]){let y=Math.floor(f*4.6+v),_=f*4.6+v-y,T=g*(.045+.055*It(y*1.3+g)),S=g*(.045+.055*It((y-1)*1.3+g)),M=Ie(S,T,pt(_*2)),b=-.03+.03*It(y*2.7),I=.012*Math.sin(pt(_)*bt);u.hand(p,A(a.x+M+g*.02,a.y+.075-I,a.z-.125+b*.4),1),u.grip[p]=.42,m.push([M,b])}for(let p=0;p<60;p++){let g=(p%12-5.5)*.0235,v=(Math.floor(p/12)-2)*.021+.02,y=m.some(_=>Math.hypot(g-_[0],v-_[1]-.02)<.013&&Math.sin(f*30)>0);l.position.set(g,y?.0145:.0165,v),l.updateMatrix(),o.setMatrixAt(p,l.matrix)}o.instanceMatrix.needsUpdate=!0;let x=Math.floor(f*11);x!==d&&(d=x,h.redo((p,g,v)=>Mf(p,g,v,x,e.obj)))},look:()=>a.clone().add(A(0,.13,.11))}}},write:{clip:"type",set:"office",seat:1,cam:[1.9,1.5,-.6,.25,.95],aim:"chest",build(i,t,e){let n=t.desk,s=A(-.04,n.y+.004,n.z-.17),r=gr(600,800,d=>{}),a=new wt;a.add($t(.21,.008,.29,at("#2b4a6b",.6),0,0,0,{b:.003}),Bt(new xe(.2,.28).rotateX(-bt/2),new qe({map:r,roughness:.95}),0,.0046,0,{c:!1})),a.position.copy(s),a.rotation.y=bt+.18,i.add(a);let o=new wt;o.add(re(.004,.004,.13,at("#1d2b4a",.3,.3),0,.077,0,{n:12}),Bt(new is(.004,.014,12),at("#c9a24a",.3,.8),0,.006,0,{r:[bt,0,0]})),i.add(o);let l=-1,c=14,h=3.2;return{ik(d,u){let f=Math.floor(u/h)%c,m=u%h/h,x=m>.9?1-(m-.9)*10:m/.9,p=-.08+.16*x,g=-.115+f*.0175,v=.004*Math.sin(u*23),y=a.localToWorld(A(p,.006,g+v+(m>.9,0)));m>.9&&(y.y+=.02);let _=A(-.35,.85,-.42).normalize();o.quaternion.setFromUnitVectors(A(0,1,0),_),o.position.copy(y),d.hand("R",y.clone().add(A(-.052,.07,-.1)),1),d.hand("L",a.localToWorld(A(-.115,.03,.02)).add(A(.015,.012,-.06)),1),d.grip.R=.85,d.grip.L=.2;let T=Math.floor(u*12);T!==l&&(l=T,r.redo((S,M,b)=>{S.fillStyle="#fbf8ef",S.fillRect(0,0,M,b),S.strokeStyle="#c3d3e6",S.lineWidth=1.5;for(let I=0;I<c+2;I++)S.beginPath(),S.moveTo(30,75+I*50),S.lineTo(M-30,75+I*50),S.stroke();S.strokeStyle="#22335c",S.lineWidth=3;for(let I=0;I<=f;I++){let C=I<f?1:Math.min(1,m/.9);S.beginPath();for(let L=0;L<=C*150;L++){let B=60+L*3.2,H=66+I*50-7*Math.sin(L*.9+I)-(It(Math.floor(L/7)+I*9)>.72?14*Math.abs(Math.sin(L*.45)):0);if(It(Math.floor(L/19)+I*31)>.86){S.moveTo(B,H);continue}L?S.lineTo(B,H):S.moveTo(B,H)}S.stroke()}}))},look:()=>s.clone()}}},read:{clip:"idle",set:"dining",seat:1,cam:[2,1.62,1.05,.7,1.02],aim:"chest",build(i,t,e){let n=t.desk,s=A(0,n.y+.17,n.z-.33),r=new wt,a=l=>{let c=new xe(.15,.21,12,1).translate(l*.075,0,0),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=Math.abs(h.getX(d))/.15;h.setZ(d,.018*Math.sin(u*bt*.8)+.004)}return c.computeVertexNormals(),Bt(c,new qe({map:gr(300,420,(d,u,f)=>{d.fillStyle="#f7f1e2",d.fillRect(0,0,u,f),d.fillStyle="#4a453c";for(let m=0;m<20;m++)for(let x=0,p=28;p<u-40;x++){let g=12+It(m*17+x+l)*34;p+g<u-24&&d.fillRect(p,34+m*18,g,3.2),p+=g+8}}),roughness:.95,side:Se}),0,0,0)};r.add(a(-1),a(1),$t(.155,.215,.005,at("#7a2e2a",.7),-.078,0,-.003,{b:.002}),$t(.155,.215,.005,at("#7a2e2a",.7),.078,0,-.003,{b:.002}));let o=a(1);return r.add(o),r.position.copy(s),r.rotation.set(-.62,bt,0),i.add(r),{ik(l,c){let h=c%6,d=pt(h,4.4,5.5);o.visible=d>0&&d<1,o.rotation.y=-d*bt*.97,r.position.y=s.y+.004*Math.sin(c*1.4),r.updateMatrixWorld();let u=r.localToWorld(A(.15,-.05,-.02)),f=r.localToWorld(A(-.15,-.05,-.02)),m=Math.sin(d*bt);l.hand("R",u.add(A(-.03,-.05,-.055)).lerp(r.localToWorld(A(0,0,.13)),m*.7),1),l.hand("L",f.add(A(.03,-.05,-.055)),1),l.grip.R=l.grip.L=.55},look:l=>r.localToWorld(A(.07*Math.sin(l*1.3),.05-.02*(l%6),0))}}},phone:{clip:"phone",set:"room",legs:1,cam:[2.3,1.5,-.4,.35,1.25],aim:"head",talk:1,build(i){let t=$t(.072,.15,.009,at("#15171a",.15,.4),0,0,0,{b:.004});return i.add(t),{ik(e,n){let s=e.wp[e.ix.head],r=e.wr[e.ix.head],a=A(.098,0,.02).applyQuaternion(r).add(s);e.hand("L",a.clone().add(A(.035,-.085,0)),1),e.grip.L=.8,t.position.copy(a).add(A(0,-.035,.012).applyQuaternion(r)),t.quaternion.copy(r).multiply(new $e().setFromEuler(new $n(.42,bt/2,0,"YXZ")))}}}},sweep:{clip:"idle",set:"room",legs:1,at:()=>A(-.2,0,.9),cam:[4.2,1.45,-.35,.4,.82],build(i){let t=new wt;t.add(re(.012,.012,1.42,we("plank",1),0,.71,0,{n:12}));let e=new bn(new Le(.0016,.0022,.2,5),at("#c9a254",.9),220),n=new Pe;for(let r=0;r<220;r++){let a=(It(r)-.5)*.25,o=(It(r*2)-.5)*.045;n.position.set(a,-.07,o),n.rotation.set(o*3,0,-a*1.6),n.updateMatrix(),e.setMatrixAt(r,n.matrix)}e.castShadow=!0,t.add(e,$t(.26,.045,.055,at("#8a3a2c",.6),0,.035,0)),i.add(t);let s=Vh(i,16,"#cbb79a",.1);return Pa(t,s,r=>{let a=Math.sin(r*2.5),o=Math.cos(r*2.5);return[A(-.02+.36*a,.13+.05*Math.max(0,-o)*(1-a*a),.72+.1*a*a-.06*o),A(.2+.06*a,1.24+.02*o,.24)]},1.08,.68,.2,.16)}},mop:{clip:"idle",set:"kitchen",legs:1,at:()=>A(-.3,0,2),cam:[4.3,1.5,-.3,.4,.8],build(i){let t=new wt;return t.add(re(.011,.011,1.4,at("#4f86b5",.4),0,.7,0,{n:12}),$t(.32,.03,.1,at("#dfe5e8",.8),0,.015,0,{b:.012})),i.add(t),Pa(t,null,e=>{let n=Math.sin(e*1.9),s=Math.sin(e*3.8);return[A(-.05+.42*n,0,.82+.1*s),A(.2+.08*n,1.2,.26)]},1.1,.66,.24,.18)}},dig:{clip:"idle",set:"field",legs:1,cam:[3.9,1.35,-.4,.35,.85],build(i){let t=new wt;t.add(re(.014,.014,1.05,we("plank",1),0,.78,0,{n:12}),$t(.16,.018,.02,we("plank",1),0,1.3,0));let e=new xe(.19,.27,8,8),n=e.attributes.position;for(let o=0;o<n.count;o++){let l=n.getX(o)/.095,c=n.getY(o);n.setZ(o,-.03*l*l),n.setX(o,n.getX(o)*(c<0?Math.sqrt(Math.max(.05,1-Math.pow(-c/.15,2))):1))}e.computeVertexNormals(),t.add(Bt(e,at("#777b7f",.35,.8,{side:Se}),0,.13,0)),i.add(t);let s=[];for(let o=0;o<26;o++){let l=Bt(new as(.02+.02*It(o),0),at("#5d422b",1),0,-1,0);i.add(l),s.push(l)}let r=Bt(new Ee(.55,28,14),we("sand",4,4,{color:"#6d4d33",rough:1,bump:4}),-1.3,-.06,.68,{s:[1,.4,.8]});i.add(r);let a=Pa(t,null,o=>{let l=o%3.6/3.6,c=pt(l,.12,.24)*(1-pt(l,.3,.42)),h=pt(l,.34,.52)*(1-pt(l,.72,.95)),d=pt(l,.5,.64)*(1-pt(l,.72,.95));return[A(Ie(-.08,-.62,d),Ie(Ie(.05,-.16,c),.62,h)+.12*Math.sin(d*bt),Ie(.72,.82,h)-.12*d),A(Ie(.12,.24,d),Ie(1.12,.98,h)-.12*c,Ie(.3,.16,h))]},1.12,.52,o=>{let l=o%3.6/3.6;return .22+.3*pt(l,.06,.24)*(1-pt(l,.36,.6))},o=>{let l=o%3.6/3.6;return .75*pt(l,.48,.64)*(1-pt(l,.72,.95))},1);return{ik(o,l){a.ik(o,l),r.scale.y=.25+Math.min(.35,l*.02),s.forEach((c,h)=>{let d=l%3.6/3.6,u=It(h),f=(d-.6)/.17-u*.12;d>.36&&f<=0?c.position.copy(t.position).add(A((u-.5)*.13,.05+.03*It(h*3),.02+(It(h*7)-.5)*.13)):f>0&&f<1.15&&l>1.2?c.position.set(-.62-f*(.45+.3*u),Math.max(.04,.68+f*(.5+.2*It(h*5))-1.15*f*f),.7+(It(h*7)-.5)*.35*f):c.position.y=-1})}}}},hammer:{clip:"hammer",set:"room",legs:0,at:()=>A(0,0,.1),cam:[2.6,1.4,-.5,.3,.95],aim:"hands",build(i,t){let e=Hi(i,0,.75,1,.6,.78),n=$t(.5,.045,.12,we("plank",1),0,.803,.68,{b:.005}),s=new wt;i.add(n),s.add(re(.011,.013,.28,we("plank",1),0,0,0,{n:12}),re(.016,.016,.09,at("#7c8085",.3,.9),0,.14,0,{r:[bt/2,0,0]})),i.add(s);let r=re(.0035,.0028,.06,xn(),0,.86,.68,{n:8}),a=re(.0075,.0075,.003,xn(),0,.89,.68,{n:12});return i.add(r,a),{ik(o,l){let c=l%.78/.78,h=c<.62?pt(c,0,.62):1-Math.pow((c-.62)/.38,2.2),d=Math.min(.05,l%8*.0065);r.position.y=.862-d,a.position.y=.893-d;let u=A(0,.9-d+h*.3,.66-h*.14),f=-1.52+h*1.15,m=u.clone().add(A(-.03,Math.sin(f)*0+0-.01+h*.02,-.27+h*.06));o.grab("R",m),o.hand("L",A(.12,.86,.62),1),o.grip.R=1,o.grip.L=.5,s.position.copy(m).lerp(u,.45),s.quaternion.setFromUnitVectors(A(0,1,0),u.clone().sub(m).normalize())},look:()=>A(0,.87,.68),spot:A(0,.95,.6)}}},paint:{clip:"paint",set:"room",legs:1,yaw:bt*.84,at:()=>A(.12,0,.55),cam:[2.7,1.55,-.7,-.25,1.25],aim:"canvas",build(i,t,e){let n=A(-.18,1.3,-.12),s=gr(640,800,h=>{h.fillStyle="#fbf8f1",h.fillRect(0,0,640,800)}),r=we("plank",1);i.add($t(.56,.7,.025,at("#efe9dc",.9),n.x,n.y,n.z-.015),Bt(new xe(.55,.69),new qe({map:s,roughness:.8}),n.x,n.y,n.z,{c:!1}),$t(.6,.03,.07,r,n.x,n.y-.37,n.z));for(let h of[-1,1])i.add(re(.013,.013,1.85,r,n.x+h*.27,.9,n.z-.05,{r:[-.06,0,h*.08],n:8}));i.add(re(.013,.013,1.7,r,n.x,.8,n.z-.35,{r:[.3,0,0],n:8}));let a=new wt;a.add(re(.004,.006,.2,r,0,.1,0,{n:10}),re(.007,.003,.03,at("#c94f3a",.6),0,-.01,0,{n:10})),i.add(a);let o=Bt(new Le(.13,.13,.008,36),we("plank",1),0,0,0);i.add(o),["#c93f35","#e9b23a","#3f7ab0","#4f8f4a","#fff"].forEach((h,d)=>o.add(Bt(new Ee(.018,12,8),at(h,.3),Math.cos(d*1.1)*.085,.006,Math.sin(d*1.1)*.085,{s:[1,.35,1]})));let l=-1,c=(h,d,u,f)=>{h.fillStyle="#fbf8f1",h.fillRect(0,0,d,u);let m=520;for(let x=0;x<m*f;x++){let p=x/m,g=It(x*1.37)*d,v=p<.36?0:p<.66?1:p<.82?2:3,y,_;v===0?(y=It(x*2.1)*u*.5,_=`hsl(${Ie(28,212,1-y/(u*.5))} 62% ${62+It(x)*16}%)`):v===1?(y=u*(.5+.5*It(x*2.1)),_=`hsl(${88+It(x)*34} 42% ${30+It(x*3)*22}%)`):v===2?(y=u*(.36+.14*It(x*2.1)),_=`hsl(${215+It(x)*20} 28% ${42+It(x)*18}%)`):(y=u*(.62+.36*It(x*2.1)),_=["#d8433a","#f0b93a","#f6f0ea","#b765c9"][x%4]),h.save(),h.translate(g,y),h.rotate(v===0?It(x)*.4-.2:It(x)*1.2-.6),h.globalAlpha=.86,h.fillStyle=_,h.beginPath(),h.ellipse(0,0,v===3?9:34+It(x)*26,v===3?9:7+It(x)*6,0,0,7),h.fill(),h.restore()}f>.3&&(h.globalAlpha=1,h.fillStyle="#fff3c4",h.beginPath(),h.arc(d*.7,u*.2,40*pt(f,.3,.4),0,7),h.fill())};return{ik(h,d){let u=Bn(d/14),f=Math.floor(u*520),m=Math.floor(d*10);m!==l&&(l=m,s.redo((_,T,S)=>c(_,T,S,u)));let x=.17*Math.sin(d*1.9),p=(u<.36?.17:u<.66?-.17:u<.82?.05:-.2)+.05*Math.sin(d*3.7),g=A(n.x+x,n.y+p,n.z+.012),v=A(.35,-.18,.9).normalize();a.position.copy(g).addScaledVector(v,.02),a.quaternion.setFromUnitVectors(A(0,1,0),v),h.grab("R",g.clone().addScaledVector(v,.17));let y=A(.3,1.12,.28);h.grab("L",y.clone().add(A(.06,-.02,.06))),o.position.copy(y),o.rotation.set(-.45,0,.2),h.grip.R=.85,h.grip.L=.7,this.q=g},look(){return this.q||n}}}},window:{clip:"window",set:"room",legs:.5,yaw:bt,at:i=>A(-1.85,0,-1.95),cam:[2.9,1.55,.75,.3,1.35],build(i,t){let e=Bt(new Ee(.07,16,10),we("cloth",2,2,{color:"#e8c94a"}),0,0,0,{s:[1.1,1,.4]});return i.add(e),{ik(n,s){let r=A(-1.5+.3*Math.sin(s*2.1),1.6+.28*Math.sin(s*1.05),-2.5);n.hand("R",r.clone().add(A(0,-.04,.1)),1),e.position.copy(r),n.grip.R=.35,this.q=r},look(){return this.q||A(-1.7,1.6,-2.5)}}}},wash:{clip:"wash",set:"kitchen",legs:1,yaw:bt*.92,at:()=>A(1.32,0,-1.27),cam:[2.4,1.6,-.95,-.55,1.2],build(i,t){let e=A(1.35,1.14,-1.92),n=Bt(new Le(.006,.008,.24,12),at("#d6eef7",.02,0,{transparent:!0,opacity:.6,envMapIntensity:3}),e.x,1.04,e.z+.02,{c:!1});i.add(n);let s=ys([[.001,0],[.06,0],[.11,.02],[.108,.025],[.06,.007],[.001,.006]],at("#f6f3ec",.2),0,0,0);i.add(s);let r=Vh(i,14,"#e9f7fc",.03);return{ik(a,o){n.scale.x=n.scale.z=1+.2*Math.sin(o*37);let l=A(e.x,1.03,e.z+.08);s.position.copy(l),s.rotation.set(.9,0,.25*Math.sin(o*1.2)),a.hand("L",l.clone().add(A(-.12,-.02,.06)),1);let c=o*5;a.hand("R",l.clone().add(A(.02+.05*Math.cos(c),.04+.03*Math.sin(c),.1)),1),a.grip.L=.8,a.grip.R=.5,r.forEach((h,d)=>{let u=(o*1.9+It(d))%1;h.position.set(l.x+(It(d*3)-.5)*.18*u*2,l.y+.05*Math.sin(u*bt)-.12*u,l.z+(It(d*7)-.3)*.1*u),h.scale.setScalar(.014),h.material.opacity=.7*(1-u)})},look:()=>e.clone().add(A(0,-.1,0))}}},water:{clip:"idle",set:"garden",legs:1,cam:[2.8,1.35,-.4,.35,.9],build(i){let t=new wt,e=at("#3f7a86",.35,.4);t.add(re(.075,.085,.17,e,0,0,0),re(.011,.016,.26,e,-.15,.03,0,{r:[0,0,.95],n:12}),re(.032,.014,.03,e,-.262,.112,0,{r:[0,0,.95]}),Bt(new Vn(.07,.008,8,24,bt),e,0,.085,0)),i.add(t),Vi(i,.42,.62,1.15);let n=[];for(let s=0;s<60;s++){let r=Bt(new Ee(.0065,8,6),at("#cfeaf5",.05,0,{transparent:!0,opacity:.8,envMapIntensity:3}),0,0,0,{c:!1});i.add(r),n.push(r)}return{ik(s,r){let a=A(-.02+.04*Math.sin(r*.8),1.02,.52);t.position.copy(a),t.rotation.set(0,bt-.25,.62+.05*Math.sin(r*1.6)),t.updateMatrixWorld();let o=t.localToWorld(A(-.275,.12,0));s.grab("R",t.localToWorld(A(0,.155,0))),s.grab("L",t.localToWorld(A(.06,-.03,-.08))),s.grip.R=.95,s.grip.L=.5,n.forEach((l,c)=>{let h=(r*1.7+It(c))%1,d=h*.42;l.position.set(o.x+(.55+.2*(It(c*3)-.5))*d,o.y+.1*d-4.9*d*d,o.z+(It(c*5)-.5)*.35*d)})},look:()=>A(.35,.55,.6)}}},violin:{clip:"idle",set:"room",legs:1,cam:[2.35,1.5,-.4,.4,1.2],build(i){let t=new wt,e=at("#9a4a1c",.22),n=new Qn;for(let r=0;r<=60;r++){let a=r/60*2*bt,o=Math.cos(a)*.175,l=Math.abs(Math.sin(a)),c=(o<0?.1:.083)-.036*Math.exp(-Math.pow((o+.005)/.045,2));n[r?"lineTo":"moveTo"](Math.sin(a)*c/Math.max(l,.01)*l,o)}t.add(Bt(new ri(n,{depth:.028,bevelEnabled:!0,bevelSize:.004,bevelThickness:.005,bevelSegments:2}),e,0,0,-.014),$t(.024,.27,.014,at("#191512",.35),0,.18,.03,{b:.004}),$t(.022,.1,.03,at("#5f2c12",.35),0,.36,.01),$t(.045,.006,.02,at("#e3c89a",.6),0,-.02,.035));for(let r=0;r<4;r++)t.add(re(7e-4,7e-4,.43,xn(),-.007+r*.0047,.14,.043,{n:5}));i.add(t);let s=new wt;return s.add(re(.0035,.0035,.7,at("#4a2412",.35),0,0,.012,{n:8}),$t(.008,.66,.0012,at("#f2ecd9",.8),0,0,-.004)),i.add(s),{ik(r,a){let o=r.wp[r.ix.head],l=r.wp[r.ix["uparm.L"]],c=A(.035,1.02,0),h=o.clone().add(A(.045,-.105,.055)),d=A(.62,-.06,.78).normalize(),u=A(-.35,.9,.25).normalize(),f=u.clone().addScaledVector(d,-u.dot(d)).normalize(),m=d.clone().cross(f);t.quaternion.setFromRotationMatrix(new ee().makeBasis(m,d,f)),t.position.copy(h).addScaledVector(d,.17).addScaledVector(f,-.03),t.updateMatrixWorld(),r.grab("L",t.localToWorld(A(0,.3,0)),1,r.wp[r.ix["uparm.L"]].clone().add(A(.1,-.6,.25))),r.grip.L=.85+.1*Math.sin(a*9);let x=Math.sin(a*2.4+Math.sin(a*.9)),p=t.localToWorld(A(0,.035,.05)),g=m.clone().multiplyScalar(-1).addScaledVector(f,.18*Math.sin(a*.8)).normalize();s.quaternion.setFromUnitVectors(A(0,1,0),g),s.position.copy(p).addScaledVector(g,.12+.22*x);let v=s.position.clone().addScaledVector(g,.32);r.grab("R",v,1,r.wp[r.ix["uparm.R"]].clone().add(A(-.6,-.15,.15))),r.grip.R=.8},look:r=>null,eyes:.5}}},piano:{clip:"piano",set:"room",seat:1,at:()=>A(0,0,.2),yaw:-.75,cam:[2.7,1.75,.62,.2,.92],build(i,t){let e=new wt,n=at("#0f1012",.12);e.add($t(1.45,.95,.32,n,0,.48,.72,{b:.02}),$t(1.45,.06,.3,n,0,.66,.47),$t(1.45,.1,.03,n,0,.72,.6));for(let o of[-1,1])e.add($t(.05,.66,.28,n,o*.69,.33,.45));let s=new bn(gs(.0225,.02,.15,.002,1),at("#f7f4ec",.2),52),r=new bn(gs(.012,.018,.09,.002,1),at("#111",.3),52);e.add(s,r,$t(.6,.05,.32,at("#241a14",.6),0,.46,-.05,{b:.02}));for(let o of[-1,1])e.add(re(.02,.02,.45,n,o*.24,.22,-.05));e.rotation.y=-.75,e.position.set(0,0,.2),i.add(e);let a=new Pe;return{ik(o,l){let c=[];for(let[h,d]of[["L",1],["R",-1]]){let u=h==="L"?1.6:3.2,f=Math.floor(l*u),m=l*u-f,x=d*(.16+.2*It(f*1.7+d)),p=d*(.16+.2*It((f-1)*1.7+d)),g=Ie(p,x,pt(m*1.8)),v=.03*Math.sin(Bn(m*1.4)*bt);o.hand(h,e.localToWorld(A(g,.765+v,.285)),1),o.grip[h]=.35+.12*Math.sin(l*11+d),m>.55&&c.push(g)}for(let h=0;h<52;h++){let d=(h-25.5)*.0265,u=c.some(f=>Math.abs(f-d)<.05&&h%2===0);a.position.set(d,.7-(u?.008:0),.43),a.updateMatrix(),s.setMatrixAt(h,a.matrix),a.position.set(d+.013,[2,6].includes(h%7)?-1:.714,.46),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}s.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0},look:()=>e.localToWorld(A(0,.7,.42))}}},guitar:{clip:"idle",set:"room",seat:1,seatH:.47,at:()=>A(0,0,.5),cam:[2.3,1.25,-.45,.35,.92],aim:"chest",build(i){Aa(i,0,.5);let t=new wt,e=at("#c98a48",.25),n=new Qn;for(let s=0;s<=60;s++){let r=s/60*2*bt,a=Math.cos(r)*.24,o=(a<0?.19:.145)*Math.sqrt(Math.max(0,1-Math.pow(a/.24,2)))*(1-.24*Math.exp(-Math.pow((a-.045)/.06,2)));n[s?"lineTo":"moveTo"](Math.sign(Math.sin(r)||1)*o,a)}t.add(Bt(new ri(n,{depth:.09,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004}),e,0,0,-.045),Bt(new Ln(.047,32),at("#1a120b",.9),0,.05,.0502),$t(.05,.42,.022,at("#3a2416",.4),0,.4,.045,{b:.006}),$t(.066,.13,.018,at("#3a2416",.4),0,.67,.035),$t(.13,.014,.012,at("#3a2416",.4),0,-.1,.054));for(let s=0;s<6;s++)t.add(re(8e-4,8e-4,.72,xn(),-.018+s*.0072,.25,.062,{n:5}));return i.add(t),{ik(s,r){t.position.set(-.09,.8,.5+.27),t.rotation.set(-.14,.1,-1.12),t.updateMatrixWorld();let a=Math.sin(r*7.4)*(.6+.4*Math.sin(r*1.85));s.hand("R",t.localToWorld(A(0+.055*a,-.02,.1)).add(A(-.07,.045,-.02)),1);let o=[.42,.5,.36,.46][Math.floor(r/2)%4],l=[.46,.42,.5,.36][Math.floor(r/2)%4],c=pt(r%2/.35);s.grab("L",t.localToWorld(A(0,Ie(l,o,c),.03))),s.grip.L=.95,s.grip.R=.5},look:s=>Math.sin(s*.4)>.3?null:t.localToWorld(A(0,.4,.05))}}},drums:{clip:"drums",set:"room",seat:1,seatH:.5,at:()=>A(0,0,.2),cam:[2.9,1.55,-.45,.4,.95],build(i){let t=[],e=(a,o,l,c,h,d)=>{let u=new wt;u.add(re(c,c,h,at(d,.25,.2),0,0,0),re(c*.985,c*.985,.006,at("#f7f4ec",.5),0,h/2+.002,0),Bt(new Vn(c,.008,8,40).rotateX(bt/2),xn(),0,h/2,0)),u.position.set(a,o,l),i.add(u),t.push(u)};e(0,.68,.72,.17,.14,"#a32c26"),e(-.4,.72,.78,.15,.2,"#a32c26"),e(.4,.72,.78,.15,.2,"#a32c26");let n=re(.28,.28,.36,at("#a32c26",.25,.2),0,.3,1.05,{r:[bt/2,0,0]});i.add(n,re(.27,.27,.005,at("#f7f4ec",.5),0,.3,1.235,{r:[bt/2,0,0]}),re(.17,.17,.45,at("#1c1c1e",.7),0,.25,.18));for(let a of[-1,1])i.add(re(.01,.01,1.15,xn(),a*.62,.57,.75,{n:8}));let s=[-1,1].map(a=>{let o=Bt(new Le(.03,.21,.022,40,1),at("#d8a93c",.22,1),a*.62,1.15,.75);return i.add(o),o}),r=[0,1].map(()=>{let a=re(.005,.0075,.36,we("plank",1),0,0,0,{n:8});return i.add(a),a});return{ik(a,o){[["L",1,0],["R",-1,.5]].forEach(([l,c,h],d)=>{let u=o*2.7+h,f=Math.floor(u),m=u-f,x=T=>{let S=It(T*2.3+d*7);return S<.5?A(c*.05,.755,.74):S<.8?A(c*.4,.825,.78):A(c*.55,1.165,.75)},p=x(f),g=x(f-1),v=Math.sin(Bn(m)*bt),y=g.lerp(p,pt(m,0,.75)).add(A(0,.2*v,0)),_=y.clone().add(A(-c*-.06,.05+.05*v,-.3));a.grab(l,_),a.grip[l]=.95,r[d].position.copy(y).lerp(_,.45),r[d].quaternion.setFromUnitVectors(A(0,1,0),y.clone().sub(_).normalize()),p.y>1&&m<.4&&(s[c>0?1:0].rotation.z=.12*Math.sin(m*30)*(1-m*2))})},look:()=>A(0,.78,.75)}}},kick:{clip:"kick",set:"park",legs:0,once:1,len:4.6,cam:[4.6,1.35,1.15,.85,.75],build(i,t,e){let n=Yl(i,0);return{time:s=>s%4.6*.82,ik(s,r){let a=r%4.6,o=2.62,l=s.wp[s.ix["toe.R"]].clone();!this.f0||Math.abs(a-o)<.02;let c=A(-.05,.11,.62),h=.11,d;if(a<o)d=c.clone();else if(xr.kick){d=A(),xs("kick",0,a-o,d,n.quaternion),d.add(A(c.x,0,c.z)),n.position.copy(d),this.p=d;return}else{let u=a-o,f=9.5,m=4.2,x=h+m*u-4.9*u*u,p=2*m/9.8;if(u>p){let g=u-p,v=m*.55;x=h+v*g-4.9*g*g,x<h&&(x=h+Math.max(0,.3*Math.sin((g-2*v/9.8)*8)*Math.exp(-(g-2*v/9.8)*3)))}d=A(c.x+.3*u,Math.max(h,x),c.z+f*(1-Math.exp(-u*.55))/.55)}n.position.copy(d),n.rotation.x=a<o?0:(a-o)*14,this.p=d},look(){return this.p}}}},dribble:{clip:"idle",set:"park",legs:.8,cam:[3.2,1.3,-.5,.4,.95],build(i,t,e){let n=Yl(i,1),s=1.55;return{ik(r,a){let o=a*s%1,l=o<.5?Ie(.95,.12,1-Math.pow(1-o*2,1)*1+0):0,c=.12+(.95-.12)*(1-Math.pow(1-2*Math.abs(o-.5)*1,2)*1),h=.12+.83*(1-Math.pow(1-Math.abs(2*o-1),2)),d=A(-.3,h,.38);n.position.copy(d),n.rotation.x=a*3;let u=Math.max(.93,Math.min(1.12,h+.12));r.hand("R",A(-.28,Math.abs(2*o-1)>.72?h+.13:.98+.06*Math.cos(o*6.28),.3),1),r.grip.R=.12},look:()=>A(-.3,.5,.4)}}},pick:{clip:"pick",set:"room",legs:0,once:1,len:6.4,at:()=>A(0,0,.4),cam:[3.3,1.3,-.5,.35,.85],build(i){let t=new wt;return t.add($t(.4,.28,.3,we("plaster",1,1,{color:"#c79a63"}),0,.14,0,{b:.006}),$t(.405,.002,.055,at("#e0c394",.5),0,.281,0)),i.add(t),{time:e=>Math.min(e,4.2),ik(e,n){let s=Math.min(n,4.7),r=e.hold("L",A()),a=e.hold("R",A()),o=r.clone().add(a).multiplyScalar(.5),l=A(0,0,.4+.42),c=A(.02,0,.4+.55),h=pt(s,2.1,2.6),d=pt(s,4.9,5.4),u=l.clone();s>=2.3&&s<5.25?(u=o.clone().add(A(0,-.16,.03)),u.y=Math.max(0,u.y)):s>=5.25&&(u=(this.e||c).clone().setY(0)),s>=2.3&&s<5.25&&(this.e=u.clone()),t.position.copy(u);let f=pt(s,1.3,2.1)*(1-pt(s,5.2,5.8));e.hand("L",u.clone().add(A(.235,.15,-.04)),f),e.hand("R",u.clone().add(A(-.235,.15,-.04)),f),e.grip.L=e.grip.R=.25},look:()=>t.position.clone().add(A(0,.2,0))}}},axe:{clip:"axe",set:"park",legs:0,cam:[3.7,1.4,-.5,.35,.95],build(i){let t=new wt;t.add(re(.013,.016,.75,we("plank",1),0,.35,0,{n:12}),$t(.03,.09,.17,at("#8a2f28",.35,.6),0,.71,.03,{b:.008}),$t(.012,.1,.03,xn(),0,.71,.125,{b:.004})),i.add(t),i.add(Bt(new Le(.24,.27,.4,28),we("bark",2,1),0,.2,.85),re(.235,.235,.01,we("plank",1),0,.402,.85));let e=[-1,1].map(n=>{let s=Bt(new Le(.085,.085,.32,20,1,!1,n>0?0:bt,bt),we("bark",1,1),0,.565,.85);return i.add(s),s});return{ik(n,s){let r=n.hold("L",A()),a=n.hold("R",A()),o=r.clone().add(a).multiplyScalar(.5),l=s%2.2/2.2,c=pt(l,.05,.55)*(1-pt(l,.62,.76)),h=A(0,Ie(.95,1.75,c),Ie(.36,.02,c)),d=A(0,Ie(-.25,.75,c),Ie(1,-.65,c)).normalize();t.position.copy(h).addScaledVector(d,-.12),t.quaternion.setFromRotationMatrix(new ee().lookAt(A(),d,A(0,1,0))).multiply(Ae(1,0,0,-bt/2)),t.quaternion.setFromUnitVectors(A(0,1,0),d),n.grab("R",h.clone().addScaledVector(d,.14)),n.grab("L",h.clone().addScaledVector(d,-.06)),n.grip.L=n.grip.R=1;let u=s%4.4,f=u>1.67?pt(u,1.67,1.95):0;e.forEach((m,x)=>{let p=x?1:-1;m.position.set(p*f*.34,.565+.12*Math.sin(f*bt)-f*.3*(f>.99?1:f),.85),m.rotation.z=-p*f*1.4})},look:()=>A(0,.6,.85)}}},wave:{clip:"idle",legs:1,cam:[2.7,1.45,-.3,.3,1.12],gaze:"cam",smile:.8,build(){return{ik(i,t){let e=i.wp[i.ix["uparm.R"]],n=pt(t,0,.7),s=e.clone().add(A(-.2+.13*Math.sin(t*7),.43,.2));i.hand("R",s,n,e.clone().add(A(-.5,-.05,.1))),i.grip.R=.03;let r=i.ix["hand.R"];i.turn(r,Ae(0,0,1,.35*Math.sin(t*7-.6)*n))}}}},clap:{clip:"idle",legs:1,cam:[2.6,1.45,-.35,.35,1.1],gaze:"cam",smile:.8,build(){return{ik(i,t){let e=t*3.1%1,n=.045+.14*Math.pow(Math.abs(Math.cos(e*bt)),1.4),s=i.wp[i.ix.spine01].clone().add(A(0,-.08+.02*Math.sin(t*3),.36));i.hand("L",s.clone().add(A(n,0,-.04)),1),i.hand("R",s.clone().add(A(-n,.01,-.04)),1),i.grip.L=i.grip.R=.05}}}},sleep:{clip:"idle",set:"bedroom",lie:1,cam:[2.7,1.75,.75,.45,.55],shut:1,build(i,t){let e=we("cloth",3,3,{color:"#8fa6bd",rough:.95});e.side=Se;let n=new xe(1.72,1.45,60,50).rotateX(-bt/2),s=n.attributes.position,r=s.array.slice(),a=Bt(n,e,t.lie.x,.57,t.lie.z+.45);return i.add(a),{ik(o,l){let c=.5+.5*Math.sin(l*1.35);for(let h=0;h<s.count;h++){let d=r[h*3],u=r[h*3+2],f=Math.exp(-Math.pow(d/.31,4))*(.255+.018*c*Math.exp(-Math.pow((u+.55)/.3,2))-.05*pt(u,-.1,.35)*(1-pt(u,.42,.6)))+Math.exp(-Math.pow(d/.2,4)-Math.pow((u-.56)/.13,2))*.12,m=Math.max(0,Math.abs(d)-.8);s.setY(h,f+.012*Math.sin(d*14+u*5)+.01*Math.sin(u*17+d*4)-m*2.2)}s.needsUpdate=!0,n.computeVertexNormals()}}}},sit:{clip:"idle",set:"room",seat:1,at:i=>i.seat?i.seat.clone().setY(0):A(0,0,.1),seatH:.55,cam:[2.7,1.3,-.35,.3,.85],build(i,t){return t.seat||(Ph(i,0,.02).position.y=(t.gy||0)+.07),{ik(e,n){for(let[s,r]of[["L",1],["R",-1]]){let a=e.wp[e.ix["shin."+s]];e.hand(s,a.clone().add(A(r*.035,.165,-.19)),1),e.grip[s]=.28}}}}},laugh:{clip:"laugh",legs:0,cam:[2.7,1.45,-.3,.35,1.12],smile:1,mouth:i=>.35+.35*Math.abs(Math.sin(i*9))},cry:{clip:"cry",legs:0,cam:[2.5,1.4,-.4,.2,1.1],sad:1,shut:.6},sad:{clip:"cry2",legs:0,cam:[2.5,1.45,-.35,.25,1.15],sad:1},angry:{clip:"angry",legs:0,cam:[2.9,1.45,-.35,.35,1.1],frown:1,talk:1},jump:{clip:"jump",legs:0,cam:[3.6,1.2,-.4,.4,.95],set:"park",smile:.6,air:1},dance:{clip:"dance2",legs:0,cam:[3.9,1.35,-.4,.45,.95],smile:.8},dance2:{clip:"dance",legs:0,cam:[3.9,1.35,-.4,.45,.95],smile:.8},stretch:{clip:"stretch",legs:0,cam:[3.8,1.3,-.35,.4,.95],set:"park"},exercise:{clip:"jacks",legs:0,cam:[3.8,1.3,-.35,.4,.95],set:"park",air:1},box:{clip:"box",legs:0,cam:[3.3,1.35,-.5,.4,.98],grip:1.15,frown:.4}},Yl=(i,t)=>{let e=gr(256,128,(s,r,a)=>{if(s.fillStyle=t?"#d9762b":"#f7f7f4",s.fillRect(0,0,r,a),t){s.strokeStyle="#2a1a10",s.lineWidth=2.5,s.beginPath(),s.moveTo(0,a/2),s.lineTo(r,a/2);for(let o=0;o<4;o++)s.moveTo(o*64,0),s.lineTo(o*64,a);s.stroke()}else{s.fillStyle="#1d1f22";for(let o=0;o<4;o++)for(let l=0;l<5;l++){s.beginPath();let c=(l+.5*(o%2))*r/5+12,h=(o+.5)*a/4,d=1/Math.max(.35,Math.sin((o+.5)/4*bt));for(let u=0;u<6;u++)s.lineTo(c+Math.cos(u*1.257)*10*d,h+Math.sin(u*1.257)*10);s.fill()}}}),n=Bt(new Ee(.115,36,24),new qe({map:e,roughness:.45}),0,.115,.6);return i.add(n),n};function Pa(i,t,e,n,s,r,a,o){return{ik(l,c){let[h,d]=e(c),u=typeof r=="function"?r(c):r,f=typeof a=="function"?-a(c):a*-Math.sin(c*2.2),m=l.gp;h.add(m),d.add(m);let x=d.clone().sub(h).normalize();if(l.turn(l.ix.spine05,Ae(1,0,0,u*.45)),l.turn(l.ix.spine03,Ae(1,0,0,u*.55)),l.turn(l.ix.spine03,Ae(0,1,0,f*.6)),l.turn(l.ix.spine01,Ae(0,1,0,f*.4)),i.position.copy(h),i.quaternion.setFromUnitVectors(A(0,1,0),x),o){let v=A(1,0,0).addScaledVector(x,-x.x).normalize();i.quaternion.setFromRotationMatrix(new ee().makeBasis(v,x,v.clone().cross(x)))}let p=h.clone().addScaledVector(x,n*l.H/1.75),g=h.clone().addScaledVector(x,s*l.H/1.75);l.grab("L",p),l.grab("R",g),l.grip.L=l.grip.R=.95,this.e=h,t&&t.forEach((v,y)=>{let _=(c*.9+It(y))%1;v.position.set(h.x+(It(y*3)-.5)*.5,.03+_*.16,h.z+(It(y*5)-.5)*.4),v.scale.setScalar(.07+_*.2),v.material.opacity=.14*Math.sin(_*bt)})},look(){return this.e||A(0,0,.8)}}}var mr=(i,t,e,n)=>re(i,i,t,e,0,0,0,{n:10,...n}),Ra=(i,t,e,n=0)=>A(n,e,t).applyQuaternion(i.wr[i.ix.head]).add(i.wp[i.ix.head]),Ca=(i,t,e,n=.5)=>{i.position.copy(t).lerp(e,n),i.quaternion.setFromUnitVectors(A(0,1,0),e.clone().sub(t).normalize())},Uh=i=>i.hold("L",A()).add(i.hold("R",A())).multiplyScalar(.5),vf=(i,t,e,n,s,r,a,o)=>({ik(l,c){let h=Math.sin(c*a),d=Ra(l,e+.004*h,n+r[1]*h,s+r[0]*h);l.grab(t,d.clone().add(A(t==="R"?-.075:.075,-.045,.03))),l.grip[t]=.85,Ca(i,l.hold(t,A()),d,.55)}}),m1=["#c9743f","#4f86b5","#d9b04a","#5f9a6a"];Object.assign(Ei,{tower:{clip:"kick",set:"park",legs:0,once:1,len:6.4,ahead:2.1,cam:[6.6,1.6,1.25,.8,.8],build(i){let t=Yl(i,0),e=Array.from({length:10},(s,r)=>{let a=$t(.3,.3,.3,at(m1[r%4],.7),0,0,0,{b:.012});return i.add(a),a}),n=2.62;return{time:s=>Math.min(s%6.4,3.7)*.82,ik(s,r){let a=r%6.4,o=A();xs("tower",0,Math.max(0,a-n),o,t.quaternion),t.position.copy(o).add(A(-.05,0,.62)),e.forEach((l,c)=>{xs("tower",c+1,Math.max(0,a-n),l.position,l.quaternion),l.position.add(A(-.05,0,.62))}),this.p=t.position.clone()},look(){return this.p}}}},bowl:{clip:"idle",set:"room",legs:.6,once:1,len:6.2,at:()=>A(-.1,0,-1.5),ahead:2.2,cam:[4.8,1.8,-.03,-.12,.35],smile:.7,build(i){let t=Bt(new Ee(.108,34,22),at("#28407e",.18,.1));i.add(t),i.add($t(1.15,.014,5.2,at("#dcb57c",.3),-.15,.014,.55,{b:.002}));let e=[[0,0],[.055,0],[.06,.06],[.045,.14],[.024,.22],[.022,.26],[.033,.31],[.03,.36],[0,.38]].map(l=>new rt(l[0],l[1])),n=new os(new ss(e.slice(1,-1)).getPoints(24),22),s=at("#fbf8f2",.25),r=at("#c3342c",.4),a=Array.from({length:10},()=>{let l=new wt;return l.add(Bt(n,s),Bt(new Le(.0235,.0245,.014,20),r,0,.235,0)),i.add(l),l}),o=1.55;return{ik(l,c){let h=c%6.2,d=l.gp,u=d.x+.02-.19,f=d.z+.62,m=pt(h,.2,.95)*(1-pt(h,1.05,1.55)),x=h<o?Ie(.25,-1,m):.55*(1-pt(h,2.1,3)),p=pt(h,.7,1.45)*(1-pt(h,1.9,2.8));l.turn(l.ix.spine05,Ae(1,0,0,.62*p)),l.turn(l.ix.spine03,Ae(1,0,0,.35*p));let g=l.wp[l.ix["uparm.R"]],v=A(u,Math.max(.2,g.y-.56*Math.cos(x)),g.z+.56*Math.sin(x));if(h<o){let _=pt(h,1.3,1.55);v.lerp(A(u,.24,f),_)}l.grab("R",v,h<2.6?1:1-pt(h,2.6,3.2)),l.grip.R=h<o?.55:.25,h<o?l.hold("R",t.position).add(A(0,-.05,.02)):(xs("bowl",0,h-o,t.position,t.quaternion),t.position.add(A(u,.022,f)));let y=Math.max(0,h-o);a.forEach((_,T)=>{xs("bowl",T+1,y,_.position,_.quaternion),_.position.add(A(u,.022,f))}),this.p=h<o?A(u,.3,f+4):t.position.clone()},look(){return this.p}}}},domino:{clip:"idle",set:"dining",legs:1,len:6,at:()=>A(.3,0,.4),cam:[2.2,1.6,-.4,.35,.98],aim:"hands",smile:.6,build(i,t){let e=t.desk,n=Array.from({length:26},(s,r)=>{let a=$t(.029,.06,.009,at(["#f4efe4","#d8463b","#3f7fb8","#e0ab35"][r%4],.35),0,0,0,{b:.0015});return i.add(a),a});return{ik(s,r){let a=r%6,o=Math.max(0,a-1.25),l=A(0,e.y,e.z-.18);n.forEach((f,m)=>{xs("domino",m,o,f.position,f.quaternion),f.position.add(l)});let c=l.clone().add(A(.66,.055,-.02)),h=pt(a,.4,1.15)*(1-pt(a,1.6,2.4)),d=A(.52,e.y+.22,e.z-.5).lerp(c,h);s.turn(s.ix.spine05,Ae(1,0,0,.2)),s.hand("L",d.add(A(.07,.03,-.05)),1),s.grip.L=.45,s.hand("R",A(.05,e.y+.04,e.z-.38),1),s.grip.R=.15;let u=0;for(;u<25&&xr.domino&&o>.3+u*.069;)u++;this.p=n[u].position.clone()},look(){return this.p},spot:A(0,e.y+.1,e.z-.15)}}},sew:{clip:"idle",set:"room",seat:1,seatH:.55,at:i=>i.seat?i.seat.clone().setY(0):A(),cam:[2.1,1.4,-.4,.35,.95],aim:"chest",build(i){let t=new xe(.34,.3,14,12),e=t.attributes.position;for(let o=0;o<e.count;o++)e.setZ(o,.02*Math.sin(e.getX(o)*22)+.015*Math.sin(e.getY(o)*31)-.35*e.getX(o)*e.getX(o));t.computeVertexNormals();let n=we("cloth",2,2,{color:"#c9566b"});n.side=Se;let s=Bt(t,n),r=mr(.0012,.05,xn()),a=Bt(new Le(9e-4,9e-4,1,6),at("#fff",.8));return i.add(s,r,a),{ik(o,l){let c=o.gp,h=A(c.x+.05,.86,c.z+.36);s.position.copy(h),s.rotation.set(-1.05,0,.1),o.grab("L",h.clone().add(A(.13,-.02,-.02)));let d=l%2.2/2.2,u=pt(d,.25,.6)*(1-pt(d,.72,.98)),f=h.clone().add(A(-.02-.26*u,.03+.17*u,.01+.03*u));o.grab("R",f.clone().add(A(-.03,.015,-.01))),o.grip.R=.9,o.grip.L=.7,r.position.copy(f),r.rotation.set(.3,0,.9);let m=h.clone().add(A(-.02,.01,0)),x=f.distanceTo(m);a.scale.y=Math.max(.01,x),Ca(a,m,f)},look:(o,l)=>A(l.gp.x+.04,.88,l.gp.z+.36)}}},shake:{clip:"idle",legs:1,cam:[2.7,1.45,-.25,.3,1.12],smile:.9,build(i,t){return{ik(e,n){let s=e.gyaw,r=pt(n,.3,1.1)*(1-pt(n%7,5.6,6.6)*(n>5?1:0)),a=e.gp.clone().add(A(Math.sin(s)*.37,1+.035*Math.sin(n*9)*pt(n,1.1,1.4)*(1-pt(n,3.4,4))*r,Math.cos(s)*.37));e.grab("R",a,r),e.grip.R=.3+.45*r}}}},dough:{clip:"stir",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2,1.68,-.45,.4,1.08],aim:"hands",build(i){let t=A(.52,.915,.55),e=at("#efdcb4",.75),n=Bt(new Ee(.12,40,26),e,t.x,t.y+.05,t.z);return i.add(n,Bt(new Ln(.27,40).rotateX(-bt/2),at("#fbf7ee",.95,0,{transparent:!0,opacity:.75}),t.x,t.y+.002,t.z,{c:!1})),{ik(s,r){let a=r*.75%1,o=Math.pow(Math.sin(a*bt),2),l=.07*Math.sin(a*2*bt);n.scale.set(1.05+.22*o,.62-.24*o,1+.28*o),n.position.set(t.x,t.y+.062-.02*o,t.z+l*.5),n.rotation.y=Math.floor(r*.75)*.8+a*.2,s.turn(s.ix.spine03,Ae(1,0,0,.1+.12*o));for(let[c,h]of[["L",1],["R",-1]])s.hand(c,A(t.x+h*.055,t.y+.15-.055*o,t.z-.12+l),1),s.grip[c]=.35},look:()=>t.clone(),spot:t.clone().add(A(0,.1,0))}}},plant:{clip:"plant",set:"garden",legs:0,cam:[3.2,1.25,-.5,.4,.62],build(i){let t=Vi(i,.02,.55,.55);return t.position.y=-.1,i.add(Bt(new Ln(.36,28).rotateX(-bt/2),we("sand",2,2,{color:"#6b4a32",rough:1,bump:4}),.02,.014,.55,{c:!1})),{ik(e,n){let s=.05*Math.sin(n*2.6);for(let[r,a]of[["L",1],["R",-1]])e.hand(r,A(.02+a*(.13+s*.6),.13+.03*Math.cos(n*2.6+a),.5+s*a),.9),e.grip[r]=.4},look:()=>A(.02,.1,.55)}}},planttree:{clip:"plant",set:"field",legs:0,cam:[3.6,1.3,-.5,.4,.72],build(i){return Wl(i,.34,.5,1.25,.17).children.forEach((e,n)=>{n>0&&n<6&&(e.visible=!1)}),i.add(Bt(new Ee(.34,24,12),we("sand",2,2,{color:"#5d4029",rough:1,bump:4}),.34,-.03,.5,{s:[1,.32,1]})),{ik(e,n){let s=.05*Math.sin(n*2.2);for(let[r,a]of[["L",1],["R",-1]])e.hand(r,A(.3+a*(.15+s*.5),.16+.03*Math.cos(n*2.2+a),.45+s*a),.9),e.grip[r]=.35},look:()=>A(.34,.2,.5)}}},hat:{clip:"hat",legs:1,once:1,cam:[2.3,1.5,-.3,.35,1.3],smile:.8,build(i){let t=we("cloth",2,2,{color:"#2f4f77"}),e=new wt,n=Bt(new Ee(.105,30,16,0,7,0,bt/2),t,0,0,0,{s:[.96,.92,1.12]}),s=Bt(new Le(.1,.1,.007,30,1,!1,-bt/2,bt),t,0,.004,.085,{s:[.92,1,1.05]});return e.add(n,s),i.add(e),{time:r=>Math.min(r,2.75),ik(r,a){let o=Ra(r,.004,.064),l=pt(a,1.2,1.75);if(a<1.75&&a>.45){let c=Uh(r).add(A(0,.02,0));e.position.copy(c).lerp(o,l)}else e.position.copy(a<=.45?Uh(r).add(A(0,.05,.05)):o);e.quaternion.copy(r.wr[r.ix.head]),r.grip.L=r.grip.R=a<2?.7:.3}}}},fish:{clip:"idle",set:"beach",legs:1,at:()=>A(0,0,-6.6),yaw:bt*.86,cam:[4.4,1.75,.75,.35,1.05],build(i){let t=Bt(new Le(.004,.013,2.3,10),we("plank",1,1,{color:"#8a5a34"})),e=Bt(new Le(.0022,.0022,1,6),at("#eef3f6",.4)),n=Bt(new Ee(.045,16,12),at("#e0392f",.35));return i.add(t,e,n),{ik(s,r){let a=s.gp,o=.22*Math.pow(Math.max(0,Math.sin(r*.8)),8),l=A(a.x+.02,1.02,a.z-.36),c=A(.16,.62+o,-1).normalize(),h=l.clone().addScaledVector(c,2.1);t.position.copy(l).addScaledVector(c,.95),t.quaternion.setFromUnitVectors(A(0,1,0),c),s.grab("R",l.clone().addScaledVector(c,.1)),s.grab("L",l.clone().addScaledVector(c,-.13)),s.grip.L=s.grip.R=.95,n.position.set(h.x+.1,.05+.025*Math.sin(r*2.3)-o*.3,h.z-3.2),e.scale.y=n.position.distanceTo(h),Ca(e,h,n.position),this.b=n.position},look(){return this.b||A(0,0,-12)}}}},film:{clip:"idle",legs:1,cam:[2.3,1.5,-.55,-.1,1.25],build(i){let t=new wt;return t.add($t(.155,.076,.01,at("#15171a",.2,.4),0,0,0,{b:.004}),re(.011,.011,.004,at("#2b3340",.05,.6),-.055,.018,.007,{r:[bt/2,0,0]})),i.add(t),{ik(e,n){let s=.35*Math.sin(n*.55);e.turn(e.ix.spine03,Ae(0,1,0,s*.5));let r=Ra(e,.36,-.02);t.position.copy(r),t.rotation.set(0,e.gyaw+s*.5,0),t.updateMatrixWorld(),e.grab("R",t.localToWorld(A(-.085,-.012,-.012))),e.grab("L",t.localToWorld(A(.085,-.012,-.012))),e.grip.L=e.grip.R=.6,this.p=r},look(){return this.p}}}},text:{clip:"idle",legs:1,cam:[1.9,1.5,-.4,.3,1.28],aim:"chest",build(i){let t=new wt;return t.add($t(.074,.152,.009,at("#15171a",.2,.4),0,0,0,{b:.004}),Bt(new xe(.066,.14),new Tn({color:"#dfeaf6"}),0,0,.0052,{c:!1,v:!1})),i.add(t),{ik(e,n){let s=e.wp[e.ix.spine01].clone().add(A(-.02,.02,.31).applyAxisAngle(A(0,1,0),e.gyaw));t.position.copy(s),t.rotation.set(-.75,e.gyaw+bt,0,"YXZ"),e.grab("L",s.clone().add(A(.03,-.035,0))),e.grab("R",s.clone().add(A(-.045+.012*Math.sin(n*9),-.01+.03*Math.sin(n*5.3),.012))),e.grip.L=.75,e.grip.R=.5,this.c=s},look(){return this.c}}}},teeth:{clip:"idle",set:"bedroom",legs:1,cam:[1.75,1.55,-.35,.3,1.42],aim:"head",build(i){let t=new wt;return t.add(mr(.005,.17,at("#3a9bd0",.35)),$t(.012,.028,.012,at("#fff",.8),.007,.075,0,{b:.003})),i.add(t),{...vf(t,"R",.118,-.032,-.005,[.02,.006],15),post(e,n){e.face[e.fi.wide]=.7,e.face[e.fi.jaw]=.09}}}},shave:{clip:"idle",set:"bedroom",legs:1,cam:[1.75,1.55,-.45,.25,1.42],aim:"head",build(i){let t=new wt;return t.add(mr(.007,.12,at("#2c3440",.3)),$t(.042,.012,.014,xn(),0,.062,0,{b:.003})),i.add(t),vf(t,"R",.082,-.055,-.062,[.006,.034],2.6)}},comb:{clip:"idle",set:"bedroom",legs:1,cam:[1.8,1.6,-.45,.3,1.42],aim:"head",smile:.5,build(i){let t=new wt;t.add($t(.012,.17,.006,at("#5a2f1c",.4),0,0,0,{b:.002}));for(let e=0;e<15;e++)t.add($t(.03,.0025,.003,at("#5a2f1c",.4),-.018,-.075+e*.0107,0,{b:.001}));return i.add(t),{ik(e,n){let s=n*.65%1,r=s<.7?s/.7:1-(s-.7)/.3,a=s<.7?0:.05*Math.sin((s-.7)/.3*bt),o=.55-r*1.75,l=Ra(e,.06-r*.16,.135-.1*r*r+a,-.05-.035*r-a);e.grab("R",l.clone().add(A(-.035,0,.015)),1,e.wp[e.ix["uparm.R"]].clone().add(A(-.6,.05,.1))),e.grip.R=.8,Ca(t,e.hold("R",A()),l,.6)}}}},archery:{clip:"idle",set:"park",legs:1,cam:[4,1.45,.95,.6,1.05],build(i){let t=we("plank",1),e=new wt,n=new js([A(0,-.72,-.18),A(0,-.45,-.03),A(0,0,0),A(0,.45,-.03),A(0,.72,-.18)]);e.add(Bt(new oa(n,40,.012,8),t)),i.add(e);let s=[0,1].map(()=>{let a=Bt(new Le(.0022,.0022,1,6),at("#f4efe2",.6));return i.add(a),a}),r=new wt;return r.add(mr(.0045,.74,t),Bt(new is(.01,.03,8),xn(),0,.385,0),$t(.028,.07,.002,at("#c9402f",.7),0,-.33,0,{b:8e-4})),i.add(r),{ik(a,o){let l=o%5,c=pt(l,.6,2.2),h=l>2.7,d=a.gp,u=A(d.x-.62,1.36,d.z+.1),f=A(-1,.02,0).normalize(),m=u.clone().addScaledVector(f,-.22-.44*c*(h?0:1)-(h?.32*(1-pt(l,3,3.8)):0));a.turn(a.ix.spine05,Ae(0,1,0,-1.05)),a.grab("R",u),a.grab("L",h?u.clone().addScaledVector(f,-.5+.25*pt(l,3,4)):m),a.grip.R=.95,a.grip.L=h?.3:.9,e.position.copy(u),e.rotation.set(0,-bt/2,0);let x=h?u.clone().addScaledVector(f,-.18):m;s.forEach((v,y)=>{let _=u.clone().add(A(.18,y?.72:-.72,0));v.scale.y=_.distanceTo(x),Ca(v,_,x)});let p=h?(l-2.7)*22:0,g=x.clone().addScaledVector(f,.35+p);r.visible=l>.35&&p<30,r.position.copy(g),r.quaternion.setFromUnitVectors(A(0,1,0),f)},look:(a,o)=>A(o.gp.x-6,1.4,o.gp.z)}}},rake:{clip:"idle",set:"garden",legs:1,cam:[4.1,1.45,-.35,.4,.82],build(i){let t=new wt,e=we("plank",1),n=at("#4e6a45",.5,.4);t.add(re(.012,.012,1.5,e,0,.79,0,{n:12}),$t(.36,.022,.022,n,0,.05,0,{b:.006}));for(let o=0;o<11;o++)t.add(re(.004,.003,.09,n,-.17+o*.034,.005,.012,{n:6}));i.add(t);let s=new bn(new Ln(.035,7),at("#c9812f",.8,0,{side:Se}),70),r=new Pe,a=new Dt;for(let o=0;o<70;o++)r.position.set((It(o)-.5)*1.5,.03+.03*It(o*2),.55+It(o*3)*.8),r.rotation.set(-1.4+It(o*5)*.8,It(o*7)*6,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix),s.setColorAt(o,a.set(["#c9812f","#a8542a","#d9a93f"][o%3]));return s.castShadow=!0,i.add(s),Pa(t,null,o=>{let l=o*.55%1,c=l<.62?pt(l,0,.62):1-pt(l,.62,1);return[A(-.03,.05+(l>.62?.12*Math.sin((l-.62)/.38*bt):0),1.25-.6*c),A(.16,1.2,.28-.05*c)]},1.18,.74,.24,.05)}},vacuum:{clip:"idle",set:"room",legs:1,at:()=>A(-.2,0,.9),cam:[4.1,1.45,-.35,.4,.82],build(i){let t=new wt,e=at("#b43a34",.3),n=at("#22252a",.4);return t.add(re(.014,.014,1.12,xn(),0,.6,0,{n:14}),$t(.3,.07,.2,n,0,.035,.02,{b:.02}),re(.06,.07,.34,e,0,.42,.05),$t(.03,.16,.03,n,0,1.17,-.02,{b:.01})),i.add(t),Pa(t,null,s=>{let r=Math.sin(s*1.7);return[A(-.05+.3*Math.sin(s*.5),0,.85+.3*r),A(.14,1.05,.3+.12*r)]},1.13,.8,.22,.05)}},iron:{clip:"idle",set:"room",legs:1,at:()=>A(0,0,.1),cam:[2.5,1.55,-.45,.35,1.02],aim:"hands",build(i){i.add($t(1.25,.035,.36,we("cloth",4,2,{color:"#d8dde4"}),0,.88,.66,{b:.015}));for(let r of[-1,1])i.add(re(.013,.013,1.12,xn(),0,.44,.66,{r:[0,0,r*.72],n:10}));let t=we("cloth",4,2,{color:"#6d9ac4"});i.add($t(.62,.012,.42,t,.02,.905,.66,{b:.005}));let e=new wt,n=new Qn;n.moveTo(-.05,-.1),n.lineTo(.05,-.1),n.quadraticCurveTo(.055,.04,0,.13),n.quadraticCurveTo(-.055,.04,-.05,-.1),e.add(Bt(new ri(n,{depth:.05,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005}).rotateX(-bt/2),at("#e6e9ee",.3)),$t(.024,.024,.13,at("#2f6fa8",.4),0,.105,.02,{b:.01}),$t(.024,.06,.02,at("#2f6fa8",.4),0,.075,.07,{b:.006})),i.add(e);let s=Hh(i,A(0,.94,.66),7,.8);return{ik(r,a){let o=.2*Math.sin(a*1.5),l=.66+.09*Math.sin(a*.75);e.position.set(o,.915,l),e.rotation.y=-bt/2+.12*Math.cos(a*.75),e.updateMatrixWorld(),r.turn(r.ix.spine03,Ae(1,0,0,.12)),r.grab("R",e.localToWorld(A(0,.108,.02))),r.hand("L",A(.27,.94,.52),1),r.grip.R=.95,r.grip.L=.15,s(a),this.p=e.position},look(){return this.p},spot:A(0,1,.62)}}},wipe:{clip:"idle",set:"dining",legs:1,at:()=>A(0,0,.44),cam:[2.5,1.55,-.45,.35,1.02],aim:"hands",build(i,t){let e=t.desk||A(0,.75,.95),n=$t(.15,.022,.12,we("cloth",2,2,{color:"#e0b83f"}),0,0,0,{b:.01});return i.add(n),{ik(s,r){let a=A(-.05+.27*Math.cos(r*2.2),e.y+.012,e.z-.17+.09*Math.sin(r*2.2)+.03*Math.sin(r*.6));n.position.copy(a),n.rotation.y=.3*Math.sin(r*2.2),s.turn(s.ix.spine05,Ae(1,0,0,.22)),s.turn(s.ix.spine03,Ae(1,0,0,.16)),s.hand("R",a.clone().add(A(0,.055,-.1)),1),s.hand("L",A(.34,e.y+.05,e.z-.33),1),s.grip.R=.25,s.grip.L=.15,this.p=a},look(){return this.p},spot:A(0,e.y+.1,e.z-.1)}}},pray:{clip:"idle",legs:1,cam:[2.2,1.48,-.35,.3,1.2],shut:.8,build(){return{ik(i,t){let e=i.wp[i.ix.spine01].clone().add(A(0,.03+.004*Math.sin(t*1.2),.27).applyAxisAngle(A(0,1,0),i.gyaw));for(let[n,s]of[["L",1],["R",-1]]){let r=A(s*.085,0,0).applyAxisAngle(A(0,1,0),i.gyaw);i.hand(n,e.clone().add(r),1,i.wp[i.ix["uparm."+n]].clone().add(A(s*.2,-.7,-.05))),i.grip[n]=.12}i.turn(i.ix.head,Ae(1,0,0,.22))}}}},umbrella:{clip:"walk",go:1,set:"street",cam:[4.1,1.45,.95,.4,1.1],travel:1,build(i){let t=new wt,e=new Ee(.62,8,8,0,7,0,1.12),n=we("cloth",3,3,{color:"#b5342f"});return n.side=Se,t.add(Bt(e,n,0,.32,0,{s:[1,.8,1]}),mr(.008,.95,at("#2a2320",.4))),t.children[1].position.y=.36,i.add(t),{ik(s,r){let a=s.gdir||0,o=s.wp[s.ix["uparm.R"]].clone().add(A(.07,-.2+.012*Math.sin(r*5.7),.3).applyAxisAngle(A(0,1,0),a));s.grab("R",o),s.grip.R=.95,t.position.copy(o),t.rotation.set(.1,0,.03*Math.sin(r*2.8))}}}},swat:{clip:"swat",legs:.8,cam:[2.7,1.5,-.4,.35,1.18],build(i){let t=Bt(new Ee(.006,8,6),at("#111",.5));return i.add(t),{ik(e,n){let s=Ra(e,.3,.02);t.position.copy(s).add(A(.2*Math.sin(n*2.9)+.05*Math.sin(n*17),.13*Math.sin(n*3.7)+.03*Math.sin(n*23),.1*Math.cos(n*2.3))),this.p=t.position},look(){return this.p}}}},baby:{clip:"idle",legs:1,cam:[2.1,1.5,-.4,.3,1.2],smile:.9,build(i){let t=new wt,e=we("cloth",3,3,{color:"#f2d9b8"});t.add(Bt(new ns(.075,.2,8,24).rotateZ(bt/2),e,.02,0,0,{s:[1,.95,1]}),Bt(new Ee(.057,26,20),at("#d9a27c",.6),-.165,.03,.012),Bt(new Ee(.0615,26,18,0,7,0,1.5),at("#e9bf8f",.9),-.172,.034,.004,{r:[0,0,.9]}));for(let n of[-1,1])t.add(Bt(new Vn(.008,.0014,6,14,bt),at("#5a3324",.8),-.168+n*.019,.034,.0675,{r:[0,0,bt],c:!1}));return i.add(t),{ik(n,s){let r=n.wp[n.ix.spine01].clone().add(A(0,-.07,.21)),a=.09*Math.sin(s*1.5);n.turn(n.ix.spine05,Ae(0,1,0,a)),t.position.copy(r).add(A(a*.4,.01*Math.sin(s*3),0)),t.rotation.set(-.35,0,-.16+a*.4),n.hand("R",t.position.clone().add(A(.07,-.075,-.02)),1,n.wp[n.ix["uparm.R"]].clone().add(A(-.3,-.6,.1))),n.hand("L",t.position.clone().add(A(-.03,-.085,.05)),1,n.wp[n.ix["uparm.L"]].clone().add(A(.35,-.6,.05))),n.grip.L=n.grip.R=.45,this.c=t.position},look(){return this.c.clone().add(A(-.15,.04,.02))}}}},throw:{clip:"throw",set:"park",legs:0,once:1,cam:[4.6,1.4,1.05,.75,.95],build(i){let t=Yl(i,1);return t.scale.setScalar(.72),Fh(t,3.4,1.5,A(-.15,.32,1),9,0,"throw")}},frisbee:{clip:"frisbee",set:"beach",legs:0,once:1,cam:[4.6,1.4,.85,.6,.95],build(i){let t=Bt(new Le(.13,.125,.022,36),at("#e2542f",.35));return i.add(t),Fh(t,4.6,1.9,A(-.1,.2,1),7,1)}},pitch:{clip:"pitch",set:"park",legs:0,once:1,cam:[4.4,1.4,1,.7,.95],build(i){let t=Bt(new Ee(.037,20,14),at("#f8f6f0",.6));return i.add(t),Fh(t,5,2.85,A(0,.1,1),16,0,"pitch")}},toss:{clip:"idle",set:"park",legs:1,cam:[2.8,1.45,-.4,.35,1.1],smile:.7,build(i){let t=Bt(new Ee(.04,22,16),at("#d8382f",.4));return i.add(t),{ik(e,n){let s=n%1.15/1.15,r=e.gp,a=A(r.x-.2,1.08,r.z+.36);e.grab("R",a.clone().add(A(0,s<.14?-.06+s*.9:s>.88?-(s-.88)*.5:0,0)));let o=Bn((s-.12)/.78);t.position.copy(a).add(A(0,.045+3*o*(1-o)*.72,0)),(s<.12||s>.9)&&t.position.copy(e.hold("R",A())).add(A(0,.04,0)),e.grip.R=.35,this.p=t.position},look(){return this.p}}}},golf:{clip:"golf",set:"park",legs:0,once:1,cam:[4,1.35,-.35,.2,.9],build(i){let t=new wt;t.add(mr(.007,.98,xn()),$t(.1,.035,.045,at("#2b2f36",.3,.6),.03,-.49,.01,{b:.01}),re(.011,.012,.24,at("#1b1b1d",.8),0,.4,0)),i.add(t);let e=Bt(new Ee(.0215,16,12),at("#fff",.4),0,.022,.55);return i.add(e),{time:n=>n%5.2*.95,ik(n,s){let r=s%5.2,a=Uh(n),o=n.wp[n.ix.spine01],l=a.clone().sub(o).normalize();l.y>-.2;let c=r*.95,h=l.clone().lerp(A(0,-1,.22),c<1.5?.65:.12).normalize();t.position.copy(a).addScaledVector(h,.32),t.quaternion.setFromUnitVectors(A(0,1,0),h.clone().negate()),n.grab("L",a.clone().addScaledVector(h,-.03)),n.grab("R",a.clone().addScaledVector(h,.06)),n.grip.L=n.grip.R=.98;let d=r-2.95;d>0?e.position.set(d*17,.022+d*9-4.9*d*d*1.2,.55):e.position.set(0,.022,.55),e.visible=e.position.y>0}}}},weights:{clip:"idle",set:"room",legs:1,at:()=>A(0,0,.5),cam:[4.3,1.4,-.35,.35,1.22],frown:.4,build(i){let t=new wt,e=at("#1d1f23",.5,.3);t.add(re(.014,.014,1.7,xn(),0,0,0,{r:[0,0,bt/2],n:14}));for(let n of[-1,1])for(let[s,r]of[[.7,.2],[.75,.16]])t.add(re(r,r,.045,e,n*s,0,0,{r:[0,0,bt/2],n:36}));return i.add(t),{ik(n,s){let r=s%3.4/3.4,a=pt(r,.08,.42)*(1-pt(r,.62,.95)),o=n.gp,l=n.H*(.83+.345*a),c=o.z+.2-.13*a;t.position.set(o.x,l+.004*Math.sin(s*30)*a,c);for(let[h,d]of[["L",1],["R",-1]])n.grab(h,A(o.x+d*.31,l,c),1,n.wp[n.ix["uparm."+h]].clone().add(A(d*.45,-.5,.2))),n.grip[h]=1.05}}}},flex:{clip:"flex",legs:0,cam:[3.3,1.4,-.35,.35,1.02],grip:1.1},scared:{clip:"scared",legs:.7,cam:[2.6,1.48,-.35,.3,1.15],scare:1},cold:{clip:"cold",legs:.7,set:"park",cam:[2.6,1.48,-.35,.3,1.15],sad:.3,build(i){return{ik(t,e){t.turn(t.ix.spine03,Ae(0,0,1,.012*Math.sin(e*48)))}}}},joy:{clip:"joy",legs:.6,cam:[3.1,1.42,-.35,.35,1.08],smile:1.3},argue:{clip:"argue",legs:.8,cam:[2.6,1.46,-.3,.3,1.15],frown:1,talk:1},hang:{clip:"idle",set:"room",legs:1,yaw:bt,at:()=>A(-.42,0,-1.95),cam:[2.9,1.6,.7,.3,1.4],build(i){let t=new wt;return t.add($t(.36,.46,.03,we("plank",1),0,0,0),Bt(new xe(.29,.39),at("#e9d9b0",.8),0,0,.018),re(.07,.07,.002,at("#cf5b3c",.8),.07,.03,.02,{r:[bt/2,0,0]})),i.add(t),{ik(e,n){let s=n%9,r=pt(s,.3,1.8),a=.09*Math.sin(s*2.6)*(1-pt(s,3.2,5.6))*r,o=A(-.36,Ie(1.25,1.62,r),Ie(-2.25,-2.55,r));t.position.copy(o),t.rotation.set(0,0,a),t.updateMatrixWorld();let l=pt(s,6.2,7.4);for(let[c,h]of[["L",-1],["R",1]])e.grab(c,t.localToWorld(A(h*.185,-.03,.02)),1-l),e.grip[c]=.5},look:()=>A(-.36,1.58,-2.55)}}},march:{clip:"march",set:"street",legs:0,cam:[3.9,1.35,-.5,.35,.95],grip:.9},yoga:{clip:"yoga",set:"park",legs:0,cam:[3.6,1.1,-.9,-.3,.5],build(i){return i.add($t(.75,.012,2.1,at("#7a5aa8",.9),0,.02,.1,{b:.005})),{ik(t){t.grip.L=t.grip.R=.05}}}},lunge:{clip:"lunge",set:"park",legs:0,cam:[3.8,1.25,-.5,.35,.85],grip:.8},taichi:{clip:"taichi",set:"park",legs:0,cam:[3.9,1.35,-.35,.4,.95],grip:.12},hop:{clip:"hop",set:"park",legs:0,cam:[3.7,1.25,-.4,.4,.9],air:1,smile:.8},traffic:{clip:"traffic",set:"street",legs:.4,cam:[3.6,1.45,-.35,.3,1.05],grip:.08}});function Fh(i,t,e,n,s,r,a){let o=null,l=null;return{time:c=>c%t,ik(c,h){let d=h%t;if(d<e){c.hold("R",i.position),i.position.y+=r?.02:.03,c.grip.R=.7;let u=c.gp;o=A(u.x-.25,(c.gy||0)+1.65,u.z+.45),e-d<.12&&i.position.lerp(o,pt(1-(e-d)/.12))}else{let u=d-e,f=n.clone().normalize(),m=o||A(-.25,1.65,.45);if(a&&xr[a]){xs(a,0,u,i.position,i.quaternion),i.position.add(A(m.x,0,m.z)),c.grip.R=.15,this.p=i.position;return}i.position.copy(m).addScaledVector(f,s*u),i.position.y-=(r?.9:4.9)*u*u,i.position.y=Math.max(i.position.y,.1),c.grip.R=.15}i.rotation.y=r?h*18:0,i.rotation.x=r?.1:h*9,this.p=i.position},look(){return this.p}}}function Mf(i,t,e,n,s){let r=/code|program|develop|software|app/.test(s||"");i.fillStyle=r?"#12161f":"#fff",i.fillRect(0,0,t,e),i.fillStyle=r?"#1d2432":"#e8ecf2",i.fillRect(0,0,t,30);let a=0,o=11,l=Math.max(0,Math.floor(n/34)-o+2);for(let c=0;c<o;c++){let h=c+l,d=20+Math.floor(It(h*3.3)*16),u=Math.min(d,n-h*34);if(u<=0)break;let f=26+(r?Math.floor(It(h)*3)*22:0);for(let m=0;m<u;m++){let x=Math.floor(m/5),p=It(h*13+x);i.fillStyle=r?["#7fd1ff","#ffb86b","#9be38a","#d7deea"][p*4|0]:"#30353d",It(h*7+m)>.13&&i.fillRect(f,52+c*31,10,r?5:4),f+=14}(c===o-1||n-h*34<d)&&(i.fillStyle=r?"#fff":"#1f5fd0",n%10<6&&i.fillRect(f+2,42+c*31,3,18))}}function Sf(i,t,e){let n=String(t||"").toLowerCase(),s=i.board,r=1650,a=640,o=[],l=(...x)=>o.push(x),c=(x,p,g,v,y=1)=>{let _=x;for(let T=0;T<v;T++){let S=[],M=22*y;for(let b=0;b<=5;b++)S.push(_+M*(b/5)*.8,p-13*y*Math.abs(Math.sin(b*1.4+T*2.3))-(It(T*3.1)>.6&&b===1?13*y:0));o.push(S),_+=M+(It(T*5)>.78?16*y:3)}},h=(x,p,g,v,y,_=g)=>{let T=[];for(let S=0;S<=28;S++){let M=v+(y-v)*S/28;T.push(x+Math.cos(M)*g,p+Math.sin(M)*_)}o.push(T)},d=[];if(/math|algebra|number|geometry|equation|calcul/.test(n)){d=[["a\xB2 + b\xB2 = c\xB2",90,120,74]],l(180,540,180,240),l(180,240,600,540),l(600,540,180,540),l(180,500,220,500,220,540),l(820,200,1200,200),l(820,540,820,170),l(780,500,1280,500);{let x=[];for(let p=0;p<=40;p++)x.push(820+p*11,500-Math.pow(p/40,2)*300);o.push(x)}d.push(["a",130,400,54],["b",380,600,54],["c",420,370,54],["y = x\xB2",1290,240,56])}else if(/scien|biolog|cell|chem|physic|plant/.test(n)){d=[["Cell",90,120,78]],h(480,350,260,0,6.283,190),h(480,350,80,0,6.283,64),h(500,356,26,0,6.283);for(let x=0;x<5;x++)h(330+x*75,240+x*97%220,30,0,6.283,15);l(570,330,860,220),l(720,470,890,500),d.push(["nucleus",880,230,54],["membrane",905,515,54]),h(1370,330,34,0,6.283);for(let x=0;x<3;x++){let p=[];for(let g=0;g<=40;g++){let v=g/40*6.283,y=Math.cos(v)*170,_=Math.sin(v)*56,T=x*1.047;p.push(1370+y*Math.cos(T)-_*Math.sin(T),330+y*Math.sin(T)+_*Math.cos(T))}o.push(p)}}else if(/english|alphabet|letter|grammar|language|bangla/.test(n))d=[["A a",110,230,150],["B b",470,230,150],["C c",830,230,150],["The cat sat on the mat.",110,470,80]],l(100,500,1e3,500),l(1200,180,1500,180,1500,420,1200,420,1200,180);else if(/histor|geograph|map|world|earth/.test(n)){d=[["The Earth",90,120,74]],h(470,370,210,0,6.283);for(let x of[.35,.7])h(470,370,210*x,0,6.283,210);l(260,370,680,370),l(290,270,650,270),l(290,470,650,470),d.push(["equator",730,385,54]),l(690,370,720,370)}else if(/code|program|comput/.test(n))d=[["for i in range(3):",100,170,72],["    print(i)",100,280,72],["0",980,170,72],["1",980,270,72],["2",980,370,72]];else{let x=String(t||"").replace(/[^\p{L}\p{N} ,.!?'-]/gu,"").trim().slice(0,26);d=[[x?x[0].toUpperCase()+x.slice(1):"Lesson 1",90,130,80]],l(90,160,90+Math.max(300,x.length*40),160),c(90,270,0,26,1.25),c(90,360,0,22,1.25),c(90,450,0,24,1.25),h(1330,320,130,0,6.283),l(1330,190,1330,320,1440,390)}let u=x=>{let p=[0,0];return s.redo(g=>{g.globalAlpha=1,g.fillStyle="#1f4037",g.fillRect(0,0,r,a);for(let y=0;y<14;y++)g.fillStyle="rgba(255,255,255,.012)",g.beginPath(),g.ellipse(It(y)*r,It(y*2)*a,260,60,It(y)*3,0,7),g.fill();g.strokeStyle=g.fillStyle="#f3f1e8",g.lineWidth=5,g.lineCap=g.lineJoin="round",o.items||(o.items=[...o.map(y=>{let _=0,T=y[0];for(let S=2;S<y.length;S+=2)_+=Math.hypot(y[S]-y[S-2],y[S+1]-y[S-1]),T=Math.min(T,y[S]);return{p:y,l:Math.max(_,1),x:T}}),...d.map(y=>({w:y,l:y[0].length*y[3]*.75,x:y[1]}))].sort((y,_)=>Math.floor(y.x/420)-Math.floor(_.x/420)||(_.w?1e6-_.w[2]:_.l)-(y.w?1e6-y.w[2]:y.l)));let v=x*o.items.reduce((y,_)=>y+_.l,0);for(let y of o.items){if(v<=0)break;if(y.w){let _=y.w,T=Math.min(_[0].length,Math.ceil(v/y.l*_[0].length));g.font=`${_[3]}px "Segoe Print","Comic Sans MS","Noto Sans Bengali",cursive`,g.fillText(_[0].slice(0,T),_[1],_[2]);let S=Math.min(1,v/y.l)*_[0].length;p=[_[1]+g.measureText(_[0].slice(0,T-1)).width+(S-T+1)*_[3]*.5,_[2]-_[3]*.3*Math.abs(Math.sin(v*.05))]}else{let _=y.p,T=Math.min(v,y.l);g.beginPath(),g.moveTo(_[0],_[1]);for(let S=2;S<_.length&&T>0;S+=2){let M=Math.hypot(_[S]-_[S-2],_[S+1]-_[S-1])||1,b=Math.min(1,T/M),I=_[S-2]+(_[S]-_[S-2])*b,C=_[S-1]+(_[S+1]-_[S-1])*b;g.lineTo(I,C),p=[I,C],T-=M}g.stroke()}v-=y.l}}),[(p[0]/r-.5)*i.bw,(.5-p[1]/a)*1.28]},f=-1,m=[0,0];return e&&u(1),x=>{let p=Math.round(x*150);return p!==f&&(f=p,m=u(p/150)),m}}var bf={day:[1,"#fff4e2",3.1,"#dfe9f5","#9b8a76",1.15,1],sunset:[1.05,"#ffb877",3.2,"#c9b6d6","#9a6f56",.95,1],night:[.92,"#ffd9a8",1.7,"#5a6d9c","#3a3440",.85,.6],storm:[1.05,"#e6edf2",1.5,"#b9c6cf","#6d6a63",1.25,.1],mist:[1,"#fff6ea",2,"#dfe6e8","#9a948a",1.3,.4]};async function g1(i){for(let[t,e]of i.cast.entries())await Rf(e.id,e.look||{},i.cast.slice(0,t).filter(n=>_r(n.id,n.look)===_r(e.id,e.look)).length);return If(i)}function If(i){Ch(i.seed||7);let t=new wt,e=new es;t.userData={};let n=Ei[i.cast[0]?.acts[0]?.a]||Ei.stand,s=i.time||"day",r=/park|garden|field|street|beach/.test(i.set);{let y=i.cast.flatMap(_=>_.acts).map(_=>Ei[_.a]).find(_=>_&&/kitchen|dining|classroom|office|bedroom/.test(_.set||"")&&_!==Ei.drink);y&&i.set!==y.set&&(i.set=y.set)}_1(i.set)(t,{time:s,night:s==="night",dusk:s==="sunset",low:i.low,...i.opt}),e.add(t);let a=t.userData,o=s==="night"&&i.set==="street"?[1.15,"#ffd2a0",3,"#7d86b8","#6b5a48",1.7,.8]:s==="night"&&r?[1.1,"#c6d4ff",2,"#6f82b8","#3d4456",1.5,.3]:bf[s]||bf.day,l=new nr(o[1],r?o[2]*1.15:o[2]*.72),c=new ca(o[3],o[4],r?o[5]*1.1:o[5]*.95),h=new nr(r?o[3]:s==="night"?"#8ea6e0":"#eaf2ff",r?.5:1.25);l.castShadow=!0,l.shadow.mapSize.set(2048,2048);let d=r?5.5:3.4;if(Object.assign(l.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:.5,far:30}),l.shadow.bias=-35e-5,l.shadow.normalBias=.012,l.shadow.radius=r?2.5:5,e.add(l,l.target,c,h,h.target),a.lamp&&!r){let y=new da("#ffc27a",s==="night"?7:2.6,7,2);y.position.copy(a.lamp),e.add(y)}let u=i.weather;if(r){let y={mist:.045,storm:.02,sunset:.008,night:.012}[s]||.0045;e.fog=new Gr(ui[s==="day"?"day":s][2],y)}let f=new cr(hn),m=new es;if(r)dr(m,null,s);else{m.background=new Dt("#8f8a82").multiplyScalar(s==="night"?.25:.75);let y=(_,T,S,M,b,I,C)=>{let L=new Je(new xe(M,b),new Tn({color:new Dt(I).multiplyScalar(C),side:Se}));L.position.set(_,T,S),L.lookAt(0,0,0),m.add(L)};y(2,2,-5,3,3,s==="night"?"#3a4a78":"#dcecff",s==="night"?1:7),y(-4,4,4,3,2,"#fff1dc",4.5),y(4,3,3,2,2,"#fff",2),y(0,-3,0,9,9,"#6b5a48",.7)}let x=f.fromScene(m,.03,.1,300);e.environment=x.texture,e.environmentIntensity=r?.62:.6,f.dispose();let p=[];for(let y of i.cast){let _=ql[_r(y.id,y.look||{},p.filter(S=>_r(S.c.id,S.c.look||{})===_r(y.id,y.look||{})).length)];if(!_)throw Error("person "+y.id);e.add(_.group);let T=[];for(let S of y.acts){let M=Ei[S.a]||Ei.stand,b=new wt;e.add(b);let I=M.build?M.build(b,a,{obj:S.obj||""}):{};T.push({D:M,b:I,pg:b,x:S})}p.push({a:_,c:y,parts:T})}let g=new mn(32,1,.08,r?400:40),v={sc:e,g:t,U:a,sun:l,rim:h,L:p,cam:g,sp:i,out:r,K:o,last:-9};return v.free=()=>{for(let y of p)y.a.group.parent===e&&e.remove(y.a.group);e.traverse(y=>{if(y.isMesh||y.isSprite){y.geometry?.dispose?.();for(let _ of[].concat(y.material||[])){if(!p.some(T=>Object.values(T.a.mats).includes(_)))for(let T of["map","bumpMap"])_[T]?.isCanvasTexture&&_[T]!==Gh&&_[T].dispose();_.dispose?.()}}}),x.dispose()},v}var _1=i=>ms[i]||ms.room,_s=ur(),Oh=ur();function wf(i,t,e,n,s){let r=e.time?e.time(n):n,a=c1(t.clip,r,{once:t.once,rate:s.rate});if(t.calm&&(Wi.idle.at(3+Math.sin(n*.4)*1.5,vs),zl(a,vs,t.calm,a)),t.legs&&h1(a,n,t.legs),t.lie){for(let o of Cf)a.q[o].identity();for(let[o,l]of[["L",1],["R",-1]])for(let c of["Arm","ForeArm","Hand"])a.q[An[o+c]].copy(Ae(0,0,1,-l*1.5))}return t.seat&&u1(a,t.seatH||.48,i.hip),a}var Xl=(i,t)=>.55*Math.sin(i*1.1+t)+.3*Math.sin(i*2.3+t*2)+.15*Math.sin(i*3.7+t*3);function x1(i,t,e,n,s={}){for(let O of i.L)O.a.group.parent!==i.sc&&i.sc.add(O.a.group);let r=n-i.last,a=r>0&&r<.2;i.last=n,Ti.t.value=n,Ti.w.value=i.sp.time==="storm"?3:1;let o=i.U,l=[],c=null,h=0;i.L.forEach((O,ht)=>{let K=O.a,Tt=O.c,yt=O.parts.findIndex(tt=>n<tt.x.t1);yt<0&&(yt=O.parts.length-1);let Ft=O.parts[yt],Ut=Ft.D,Lt=Math.max(0,n-Ft.x.t0)+(Ft.x.ph||0);O.parts.forEach((tt,lt)=>tt.pg.visible=lt===yt||lt===yt+1&&!1);let te=(Tt.at?A(...Tt.at):Ut.at?Ut.at(o):o.stand&&!Ut.go?o.stand.clone():A()).clone(),ie=(Tt.yaw??0)+(Ut.yaw||0);te.y=o.gy||0,Ut.seat&&!Tt.at&&!Ut.at&&te.copy(o.seat?o.seat.clone().setY(0):A()),K.grip.L=K.grip.R=typeof Ut.grip=="number"?Ut.grip:.28,K.face.fill(0);let et=wf(K,Ut,Ft.b,Lt,{rate:1});_s.p.copy(et.p),et.q.forEach((tt,lt)=>_s.q[lt].copy(tt));let mt=0,dt=null;if(Ut.go){let tt=Wi[Ut.clip].sp*K.hip;if(mt=tt*n,!i.out){let lt=i.sp.set==="classroom"?1.6:1.75,X=2*lt/tt,$=Math.floor(Lt/X),ut=Lt-$*X,P=-lt+ut*tt,j=$%2?-1:1,Z=.7,xt=ut<Z/2&&$?.5+ut/Z:ut>X-Z/2?(ut-X+Z/2)/Z:0,gt=i.sp.set==="kitchen"?1.75:i.sp.set==="classroom"?-.75:1.15,_t=j*bt/2;ut<Z/2&&$?_t=j*bt/2-j*bt*(1-pt(xt))*1:ut>X-Z/2&&(_t=j*bt/2-j*bt*pt(xt)),dt=[A(j*P,0,gt),_t],mt=0}}let Et=O.parts[yt-1];if(Et&&Lt<.6&&!!Et.D.seat==!!Ut.seat){let tt=wf(K,Et.D,Et.b,n-Et.x.t0,{});Oh.p.copy(tt.p),tt.q.forEach((lt,X)=>Oh.q[X].copy(lt)),zl(Oh,_s,pt(Lt/.6),_s)}O.trav=mt;let Mt=i.sp.set==="beach"&&Ut.go,Kt=Mt?bt/2:0,Nt=dt?dt[0]:te.clone().add(A(Math.sin(Kt)*mt,0,Math.cos(Kt)*mt));if(Tt.off&&Nt.add(A(...Tt.off)),Ft.b.off&&Nt.add(Ft.b.off(Lt)),ht===0&&(h=mt),Ut.lie){K.pose(_s,A(),0,{stay:1});for(let P of["L","R"]);K.group.position.set(0,0,0);let tt=Ae(1,0,0,-bt/2),lt=o.lie,X=K.wp[0].clone(),$=.5+.5*Math.sin(Lt*1.35);for(let P=0;P<K.B.length;P++)K.wr[P].premultiply(tt),K.wp[P].sub(X).applyQuaternion(tt).add(A(lt.x,lt.y+.03,lt.z+.12));let ut=K.ix.head;K.turn(K.ix.neck01,Ae(1,0,0,.28)),K.turn(ut,Ae(0,0,1,0))}else K.pose(_s,Nt,dt?dt[1]:ie+Kt,{stay:Ut.go?1:0});if(K.gy=te.y,K.gp=Nt,K.gyaw=dt?dt[1]:ie+Kt,K.gdir=K.gyaw,!Ut.lie){let tt=K.feet(te.y);if(Ut.air){let lt=i.L[ht],X=lt.lo;if(X==null){let $=Wi[Ut.clip];X=1e9;let ut=K.wp.map(P=>P.clone());for(let P=0;P<$.len;P+=.12)$.at(P,vs),K.pose(vs,Nt,ie,{}),X=Math.min(X,K.feet(te.y));lt.lo=X,K.pose(_s,Nt,ie+Kt,{})}K.lift(-X)}else Ut.seat?tt<0&&K.lift(0):K.lift(-tt)}if(Ut.seat&&!Ut.lie)for(let tt of["L","R"]){let lt=K.wp[K.ix["foot."+tt]],X=K.J[K.ix["foot."+tt]].y+te.y;if(Math.abs(lt.y-X)>.004){let $=lt.clone().setY(X);K.ik("thigh."+tt,"shin."+tt,"foot."+tt,$,1,K.wp[K.ix["shin."+tt]].clone().add(A(0,.1,.5).applyAxisAngle(A(0,1,0),ie)))}}Ft.b.ik?.(K,Lt);let fe=Et&&Lt<.35,pe=K.wp[K.ix.head],ve=i.cam.position,F=Ft.b.look?.(Lt,K);F&&ht===0&&(c=F);let ze=Tt.see!=null&&i.L[Tt.see]?.a.wp[K.ix.head],de=Ut.gaze==="cam"||Tt.talk;F?K.look(F,.75):ze?K.look(ze,.7):Ut.gaze==="cam"&&i.cp&&K.look(i.cp.clone(),.65),Ut.nod&&K.turn(K.ix.head,Ae(1,0,0,.07*Math.max(0,Math.sin(Lt*2.2))*Math.max(0,Math.sin(Lt*.5))));let Vt=K.face,it=K.fi,Oe=(n*.31+ht*.37)%1,qt=Oe>.955?Math.sin((Oe-.955)/.045*bt):0;Vt[it.blink]=Math.max(Ut.shut||0,qt);let Yt=s.mouth?.[ht]||0,R=s.vis?.[ht];if(R){let tt=.45+.75*Math.sqrt(Math.min(1,Yt));Vt[it.jaw]=Math.max(Vt[it.jaw],R.jaw*tt),Vt[it.wide]=R.wide*(.6+.4*tt),Vt[it.round]=Math.max(Vt[it.round],R.round*.9),it.press!=null&&(Vt[it.press]=R.press,Vt[it.lipin]=R.lipin),Vt[it.brow]=.25*Yt*(.5+.5*Math.sin(n*2.1))}else if(Yt>0){Vt[it.jaw]=Math.max(Vt[it.jaw],Yt*.62);let tt=.5+.5*Math.sin(n*11+ht*3);Vt[it.wide]=Yt*.5*tt,Vt[it.round]=Math.max(Vt[it.round],Yt*.55*(1-tt)),Vt[it.brow]=.25*Yt*(.5+.5*Math.sin(n*2.1))}Ut.mouth&&(Vt[it.jaw]=Ut.mouth(Lt)),Ft.b.post?.(K,Lt),Ut.scare&&(Vt[it.sad]=.5,Vt[it.brow]=.9,Vt[it.jaw]=Math.max(Vt[it.jaw],.14),Vt[it.smile]=0);let w=s.mood||Tt.mood,k=!w&&!Ut.sad&&!Ut.frown,ct=K.H<1.5;Vt[it.smile]=Math.max(Ut.smile||0,w==="happy"||w==="excited"?1.15:w==="sad"||w==="angry"||w==="scared"||Ut.sad||Ut.frown?0:ct?.95:.7),R&&(Vt[it.smile]*=1-Math.min(1,.95*R.round+.35*R.press),Vt[it.wide]-=.85*R.round,Vt[it.round]=Math.max(Vt[it.round],R.round*1.25)),(k||w==="happy"||w==="excited")&&(Vt[it.frown]=-.55,Vt[it.brow]=Math.max(Vt[it.brow],.4)),Vt[it.sad]=Math.max(Ut.sad||0,w==="sad"?.8:w==="scared"?.4:0),(Ut.frown||w==="angry")&&(Vt[it.frown]=Math.max(Ut.frown||0,w==="angry"?.9:0)),(w==="scared"||w==="surprised"||w==="excited")&&(Vt[it.brow]=Math.max(Vt[it.brow],.7)),K.wind??=A();let Q=i.out?.012*(1+Ti.w.value*.5):0;if(K.wind.set(Q*(1+Math.sin(n*1.3)),0,-Q*.4*Math.sin(n*.9)),Ut.go){let tt=Wi[Ut.clip].sp*K.hip*.012;K.wind.add(A(-Math.sin(Kt)*tt,0,-Math.cos(Kt)*tt))}K.commit(a?r:0),a||(K.sway.value.copy(K.wind),K.sv.set(0,0,0)),l.push({a:K,D:Ut,p:Ft,t:Lt,yaw:ie,pos:Nt})});let d=i.sp.set==="beach",u=d?"x":"z",f=h;i.g.children.forEach(O=>{O.userData.z0==null&&(O.userData.z0=O.position[u])});let m=o.loop||[],x=o.span;if(o.out)for(let O of i.g.children)if(m.includes(O)){if(x){let ht=O.userData.z0-f;ht=((ht+x*.7)%x+x)%x-x*.7,O.position[u]=ht+f}}else if(O.isInstancedMesh)O.position[u]=O.userData.z0+Math.round(f/32)*32,O.userData.tw||(O.userData.tw=[-1,1].map(K=>{let Tt=new bn(O.geometry,O.material,O.count);return Tt.instanceMatrix=O.instanceMatrix,Tt.instanceColor=O.instanceColor,Tt.receiveShadow=!0,Tt.userData.k=K,Tt.userData.z0=0,i.sc.add(Tt),Tt})),O.userData.tw.forEach(K=>{K.position[u]=O.position[u]+K.userData.k*22,K.visible=f>0});else if(O.geometry?.type==="SphereGeometry"||O.geometry?.type==="ShapeGeometry"||O.userData.follow)O.position[u]=O.userData.z0+f;else if(O.material?.map&&O.geometry?.type!=="BoxGeometry"){let ht=O.geometry.parameters,K=ht.radius?ht.radius*2:d?ht.width:ht.height,Tt=K/(d?O.material.map.repeat.x:O.material.map.repeat.y);O.position[u]=O.userData.z0+Math.round(f/Tt)*Tt}else O.position[u]=O.userData.z0+f;i.g.children.forEach(O=>{O.userData.near&&(O.visible=!l[0].D.go),O.userData.sway&&(O.rotation.x=.012*Math.sin(n*.9+O.userData.sway))});let p=l[Math.max(0,s.focus??0)]||l[0],g=p.D.cam||Ei.stand.cam,v=i.cam,y=t/e,_=s.p??Bn(n/(i.sp.dur||10)),T=_*_*(3-2*_)*.65+_*.35,S=O=>p.a.H/1.68*O,[M,b,I,C,L]=g;p.D.go&&!i.out&&([M,b,I,C,L]=[3.7,1.45,-.12,.12,.95]);let B=l.map(O=>O.a.wp[O.a.ix.head]),H=p.D.go&&!i.out?A(p.pos.x*.55,0,p.pos.z):p.D.lie?o.lie.clone().setY(0).add(A(0,0,-.3)):p.D.go||p.D.air?p.pos.clone():A(p.pos.x,o.gy||0,p.pos.z).lerp(p.a.wp[0].clone().setY(o.gy||0),.5),D=l.length>1&&!(s.focus>0||s.close);D&&(H.set(0,o.gy||0,0),l.forEach(O=>H.add(A(O.pos.x,0,O.pos.z).divideScalar(l.length))),M+=.55*l.length,b=1.4,L=1.12),p.D.ahead&&s.view!=="face"&&!s.close&&(H.z+=p.D.ahead),s.view==="hands"&&p.p.b.spot?(M=1.28,b=p.p.b.spot.y+.62,L=null):s.view==="face"||s.close?(M=1.55,b=1.55,L=1.47,I*=.5,C*=.5):s.view==="wide"&&(M*=1.35);let V=L==null?p.p.b.spot.clone():H.clone().add(A(0,S(L),0));p.D.aim==="board"&&o.bpos&&V.lerp(o.bpos,.24),p.D.aim==="hands"&&L!=null&&p.p.b.spot&&V.lerp(p.p.b.spot,.3+.25*T),p.D.go;let J=y<1?37:30,W=(y<1?Math.max(1,1.06/Math.sqrt(y)*.98):1)*(p.D.ahead&&y<1&&i.out?1.4:1);M*=W*(y<1&&p.D.aim==="hands"&&p.D.build&&!D?.88:1)*(s.view==="hands"?1.05:1)*(p.a.H<1.45&&!D?.86:1),p.D.aim==="hands"||p.D.build?M*=i.sp.still?1:Ie(1.08,.86,T):M*=Ie(1.05,.94,T);let ot=Ie(I,C,s.flip?1-T:T)*(p.D.go&&i.sp.set==="street"?-1:1)+(p.D.cy||0);s.close&&l.length>1&&p.yaw&&(ot+=p.yaw*.8),p.D.go&&d&&(ot=bt/2-ot),i.sp.set==="street"&&!p.D.go&&(ot=-Math.abs(ot)),v.fov=J,v.aspect=y,v.position.set(V.x+Math.sin(ot)*M,(o.gy||0)+S(b)+(p.D.lie,0),V.z+Math.cos(ot)*M);let Y=.006*(p.D.go?2.4:1);v.position.add(A(Xl(n*.8,1)*Y*1.6,Xl(n*.8,4)*Y*1.3,0)),!i.out&&o.w&&(v.position.x=Bn(v.position.x,-o.w/2+.35,o.w/2-.35),v.position.z=Math.min(v.position.z,5.2)),v.lookAt(V.x+Xl(n*.7,8)*Y,V.y+Xl(n*.7,11)*Y,V.z),v.updateProjectionMatrix(),v.updateMatrixWorld(),i.cp=v.position;let nt=ui[i.sp.time||"day"]||ui.day,st=i.out?A(...nt[4]).normalize():A(-.5,.95,.72).normalize();i.out&&(i.sp.time||"day")==="day"&&st.set(.5,.75,.6).normalize(),i.sp.set==="street"&&st.set(-.55,.8,.62).normalize(),i.sun.target.position.copy(H).setY(.8),i.sun.position.copy(i.sun.target.position).addScaledVector(st,12),i.rim.target.position.copy(H).setY(1.2),i.rim.position.copy(i.rim.target.position).add(A(1.6,2.2,-3));let Pt=Math.max(16,Math.round(t*(s.scale||1)/2)*2),Xt=Math.max(16,Math.round(e*(s.scale||1)/2)*2);return(hn.domElement.width!==Pt||hn.domElement.height!==Xt)&&hn.setSize(Pt,Xt,!1),Af.render(i.sc,v,Pt,Xt,{t:n,ex:i.K[0]*(i.out?.9:.8),warm:i.K[6],sat:i.out?.96:.97,focus:v.position.distanceTo(s.view==="hands"&&p.p.b.spot?p.p.b.spot:p.a.wp[p.a.ix.spine02]),ap:s.nodof?0:p.D.ahead?.25:i.out?1.15:.75}),hn.domElement}var Ms={load:s1,make:g1,makeNow:If,draw:x1,ACTS:Ei,get lost(){return this._l},set lost(i){this._l=i},ok(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},person:Rf},Tf={sil:{},aa:{jaw:.62,wide:.2},E:{jaw:.36,wide:.5},I:{jaw:.2,wide:.62},O:{jaw:.44,round:.62},U:{jaw:.18,round:1},PP:{press:1},FF:{lipin:1.5,jaw:.06},TH:{jaw:.2,wide:.1},DD:{jaw:.17,wide:.18},nn:{jaw:.16,wide:.15},kk:{jaw:.24,wide:.1},SS:{jaw:.07,wide:.42},CH:{jaw:.1,round:.5},RR:{jaw:.2,round:.36}},Ef=new Na,y1=[[/[পফবভমং]/,"PP",1.05],[/[সশষছঝজয]/,"SS",1.15],[/[চ]/,"CH",1],[/[টঠডঢতথদধৎ]/,"DD",1],[/[নণঙঞলঁ]/,"nn",.9],[/[\u09b0\u09dc\u09dd\u098b\u09c3]/,"RR",.9],[/[কখগঘহঃ]/,"kk",1.05],[/[আা]/,"aa",1],[/[অ]/,"O",.9],[/[ইঈিী]/,"I",.95],[/[এঐেৈ]/,"E",.95],[/[উঊুূ]/,"U",.95],[/[ওঔোৌ]/,"O",.95],[/\u09df/,"I",.6]],v1=/[\u0995-\u09b9\u09ce\u09dc-\u09df]/;function M1(i){let t=[],e=[],n=(s,r)=>{t[t.length-1]===s?e[e.length-1]+=r*.6:(t.push(s),e.push(r))};if(/[\u0980-\u09ff]/.test(i)){let s=[...i.normalize("NFC")];s.forEach((r,a)=>{let o=y1.find(l=>l[0].test(r));o&&(n(o[1],o[2]),v1.test(r)&&!/[া-্]/.test(s[a+1]||" ")&&/[ক-হ]/.test(s[a+1]||"")&&n("O",.55))})}else for(let s of Ef.preProcessText(i).split(/\s+/)){if(!s)continue;let r=Ef.wordsToVisemes(s);r.visemes.forEach((a,o)=>n(a,r.durations[o])),e.length&&(e[e.length-1]+=.12)}return{V:t,D:e,n:e.reduce((s,r)=>s+r,0)}}function S1(i,t,e){let n=String(i).split(/(?<=[.!?।,;:…])\s+|\s+[—–-]\s+/).map(M1).filter(u=>u.V.length);if(!n.length)return null;let s=t&&t.length?t.length:Math.max(1,Math.round(e*30)),r=u=>t&&t.length?t[u]:1,a=[],o=-1,l=0;for(let u=0;u<s;u++)r(u)>.05?(o<0&&(o=u),l=0,a.end=u):o>=0&&++l>=5&&(a.push([o,a.end+1]),o=-1,l=0);for(o>=0&&a.push([o,a.end+1]),a.length||(a=[[0,s]]);a.length>n.length;){let u=1e9,f=0;for(let m=1;m<a.length;m++){let x=a[m][0]-a[m-1][1];x<u&&(u=x,f=m)}a[f-1][1]=a[f][1],a.splice(f,1)}let c=[],h=[],d=(u,f)=>{let m=u.reduce((g,v)=>g+v.n,0),x=(f[1]-f[0])/30,p=f[0]/30;for(let g of u)g.V.forEach((v,y)=>{let _=g.D[y]/m*x;c.push(p),h.push(v),p+=_});c.push(p),h.push("sil")};if(a.length===n.length)n.forEach((u,f)=>d([u],a[f]));else{let u=n.reduce((x,p)=>x+p.n,0),f=a.reduce((x,p)=>x+p[1]-p[0],0),m=0;a.forEach((x,p)=>{let g=[],v=(x[1]-x[0])/f*u;for(;m<n.length&&(p===a.length-1||v>n[m].n*.5||!g.length&&n.length-m>a.length-1-p);)v-=n[m].n,g.push(n[m++]);g.length&&d(g,x)})}return{T:c,V:h}}function b1(i,t){let e={jaw:0,wide:0,round:0,press:0,lipin:0};if(!i||!i.T.length)return e;let n=0,s=i.T.length;for(;s-n>1;){let u=n+s>>1;i.T[u]<=t?n=u:s=u}let r=(u,f)=>{let m=Tf[u]||Tf.sil;for(let x in m)e[x]+=m[x]*f};if(t<i.T[0]){let u=pt(1-(i.T[0]-t)/.09);return r(i.V[0],u),e}let a=i.T[n+1]??i.T[n]+.1,o=Math.min(.055,(a-i.T[n])/2+.012),l=Bn((t-i.T[n]+o)/(2*o)),c=Bn((a-t+o)/(2*o)),h=pt(l),d=pt(c);return r(i.V[n],Math.min(h,d)),h<1&&n&&r(i.V[n-1],1-h),d<1&&i.V[n+1]&&r(i.V[n+1],1-d),e}Ms.visemes=S1;Ms.shapeAt=b1;var w1=Ms;export{Ei as ACTS,Ms as api,w1 as default,x1 as draw3,s1 as load,g1 as make,If as makeNow,b1 as shapeAt,S1 as visemes};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
