"use strict";
function req(x, label) { if(!x) throw Error(label); }
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function Q(a,b=1n){req(b!==0n,"den");if(b<0n)[a,b]=[-a,-b];const d=gcd(a,b);return [a/d,b/d];}
const add=([a,b],[c,d])=>Q(a*d+c*b,b*d);
const sub=([a,b],[c,d])=>Q(a*d-c*b,b*d);
const evalF=(x,k)=>x*x*x+k*x;
const Z=(D,a)=>D*a*(a-D);
function exact(D,a,c) {
 const b=a-D, e=c-D, r=D-c, t=a-c, s=a+e;
 const I=Z(D,a)-Z(D,r);
 req(I===D*t*s,"true three axes");
 req((D+t+s)/2n===a&&(t+s-D)/2n===b&&(D+s-t)/2n===c&&(s-t-D)/2n===e,"chord readback");
 const pairs=[
   [D,s,t,a+b],[t,D,s,a+c],[s,D,t,a-e],
   [s,D,-t,c-b],[t,-D,s,b+e],[D,-t,s,c+e]
 ];
 for(const [i,[axis,x,y,h]] of pairs.entries()){
   req(axis!==0n||I===0n,"gate");
   req(x+y===h,"anchor two-linear-factor relation "+i);
   req(h===0n||h%gcd(x,y)===0n,"fixed gcd support");
 }
 return {I,t,s,r};
}
let count=0, nondegenerate=0; 
for(let D=-17n;D<=17n;D++)for(let a=-20n;a<=20n;a++)for(let c=-20n;c<=20n;c++){
 let x=exact(D,a,c);count++;if(x.I!==0n)nondegenerate++;
}
function primes(x){
 x=abs(x);req(x>0n,"factor zero");const rs=[];for(let p=2n;p*p<=x;p++)if(x%p===0n){rs.push(p);while(x%p===0n)x/=p;}
 if(x>1n)rs.push(x);return rs;
}
const menu=[];for(let h=-10n;h<=9n;h++)menu.push(h);
const D=44n,a=-19n,c=-875n;
const {I,t,s,r}=exact(D,a,c);
req(t===856n&&s===-938n&&r===919n&&I===D*856n*(-938n),"actual 8-root fixture");
for(const [k,ch] of [[0n,[2n,3n,1n,4n]],[0n,[5n,10n,17n,18n]]]){
 const [u,v,x,y]=ch;req(evalF(u,k)-evalF(v,k)-evalF(x,k)+evalF(y,k)===D,"actual common displacement");
}
function rs(x){return menu.map(h=>x+h*D);}
const top=rs(a),bot=rs(r);
let W=Q(0n);for(const L of top)W=add(W,Q(D*D,L));for(const L of bot)W=sub(W,Q(D*D,L));
let countPrivate=0, products=[];
for(const [self,other] of [[top,bot],[bot,top]]){
 let prod=1n;
 for(const L of self)for(const p of primes(L))if(D%p!==0n&&other.every(Y=>Y%p!==0n)&&self.filter(Y=>Y%p===0n).length===1){
   req(W[1]%p===0n,"private true denominator");
   req((D*t*s)%p!==0n,"private to all three literal axes");
   req(prod%p!==0n,"disjoint within shore");prod*=p;countPrivate++;
 }
 products.push(prod);
}
req(countPrivate>0&&gcd(products[0],products[1])===1n,"disjoint between shores");
console.log(JSON.stringify({pass:true,integerCases:count,nondegenerate,fixture:{D:String(D),t:String(t),s:String(s),I:String(I),privatePrimes:countPrivate,privateProducts:products.map(String)}}));