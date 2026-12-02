(function(){
function abs(x){return x<0n?-x:x}
function gcd(a,b){return b?gcd(b,a%b):abs(a)}
function red(a,b){const g=gcd(a,b);if(b<0n)return[-a/g,-b/g];return[a/g,b/g]}
function isqrt(n){if(n<0n)return -1n;if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function req(ok,m){if(!ok)throw Error(m);}
let edges=0,norm_ratios=0,rational_roots=0,equal_centres=0,irreducible=0,linear=0;
for(const k of [0n,3n])for(let d=1n;d<=12n;d++)for(let c=1n;c<=12n;c++)for(let a=1n;a<=12n;a++)for(let b=1n;b<=12n;b++){
 if(new Set([a,b,c,d]).size!==4)continue;
 const f=x=>x**3n+k*x,j=a-b,r=c-d,v=a+b-2n*d,t=f(a)-f(b)-f(c)+f(d);
 if(t===0n)continue;
 const ND=(a-d)**3n-(b-d)**3n-r**3n, NC=(a-c)**3n-(b-c)**3n+(d-c)**3n;
 const B=3n*r*(j*v-r*r)-2n*ND, CJ=-ND-B+3n*r*r*(j-r);
 req(CJ===NC,"actual coefficient");
 req(NC-ND===-3n*r*j*(v-r),"actual difference");
 req((t+f(c)-f(d))%j===0n,"literal gap divisor");
 if(ND!==0n){
   const [bn,bd]=red(NC,ND);
   if(bn===bd){req(v===r&&4n*t%(j-r)===0n,"equal centre");equal_centres++}
   else{req(((bn-bd)*t**3n)%j===0n,"norm divisor");norm_ratios++}
 }
 let rr=[];
 if(ND!==0n){const delta=B*B-4n*ND*NC,w=isqrt(delta);if(w>=0n&&w*w===delta)rr=[red(-B+w,2n*ND),red(-B-w,2n*ND)];else irreducible++;}
 else if(B!==0n){rr=[red(-NC,B)];linear++}
 for(const [l,m] of rr){
   req(ND*l*l+B*l*m+NC*m*m===0n,"exact rational multiplier root");
   req(((l*l+l*m+m*m)*t**3n)%j===0n,"rational multiplier divisor");
   rational_roots++;
 }
 edges++;
}
const result={edges,norm_ratios,rational_roots,equal_centres,irreducible,linear};
if(typeof console!=="undefined")console.log(result);return result;
})()
