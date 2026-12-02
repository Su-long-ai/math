(function(){
function abs(a){return a<0n?-a:a}
function gcd(a,b){return b===0n?abs(a):gcd(b,a%b)}
function R(n,d=1n){if(d<0n){n=-n;d=-d}let q=gcd(n,d);return[n/q,d/q]}
function add(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function mul(a,b){return R(a[0]*b[0],a[1]*b[1])}
function neg(a){return[-a[0],a[1]]}
function pole(a,p){if(!a[0])return -Infinity;let n=a[0],d=a[1],v=0;while(n%p===0n){n/=p;v--};while(d%p===0n){d/=p;v++};return v}
const req=(x,msg)=>{if(!x)throw Error(msg)},iv={A:"a",a:"A",B:"b",b:"B"};
function wordtrace(a,b,c) {
 const memo=new Map([["",R(2n)],["A",a],["B",b]]);
 function tr(w){
  if(memo.has(w))return memo.get(w);
  let k=Array.from(w).findIndex(s=>s==="a"||s==="b"),v;
  if(k>=0){
    const C=w[k]==="a"?a:b,G=w[k].toUpperCase(),p=w.slice(0,k),q=w.slice(k+1);
    v=add(mul(C,tr(p+q)),neg(tr(p+G+q)));
  }else{
    k=Array.from(w).findIndex((s,i)=>i+1<w.length&&s===w[i+1]);
    if(k>=0){
      const g=w[k],C=g==="A"?a:b,p=w.slice(0,k),q=w.slice(k+2);
      v=add(mul(C,tr(p+g+q)),neg(tr(p+q)));
    }else if(w[0]===w.at(-1)){v=tr(w.at(-1)+w.slice(0,-1));}
    else {
      let v0=R(2n),v1=c;
      for(let i=1;i<w.length/2;i++)[v0,v1]=[v1,add(mul(c,v1),neg(v0))];
      v=v1;
    }
  }
  memo.set(w,v);return v;
 }
 return tr;
}
let tested=0,merged_words=0,largest_tokens=0;
for(const {x,p} of [{x:[1n,10n,2n,4n],p:5n},{x:[1n,11n,2n,3n],p:7n},{x:[1n,30n,2n,4n],p:5n}]){
 const [a,b,c,d]=x,h=a+b-c-d,t=a**3n+b**3n-c**3n-d**3n,e=pole(R(1n,h),p);
 req(h!==0n&&t%p!==0n&&e>0,"actual bad ordinary prime");
 const T=[a+b+c+d,a-b+c-d,a-b-c+d].map(u=>R(-2n*u,h)),tr=wordtrace(...T);
 function rec(w,n){
   if(w&&w[0]!==iv[w.at(-1)]){
     let m=w.length;
     for(let j=0;j<w.length;j++)if(["AB","ba"].includes(w[j]+w[(j+1)%w.length]))m--;
     const z=tr(w);req(pole(z,p)===m*e,"exact pole "+w+" "+z+" at "+p);
     req(pole(z,11n)<=0,"other integral prime");
     tested++;if(m<w.length)merged_words++;largest_tokens=Math.max(largest_tokens,m);
   }
   if(n>0)for(const g of "AaBb")if(!w||iv[w.at(-1)]!==g)rec(w+g,n-1);
 }
 rec("",7);
}
const result={tested,merged_words,largest_tokens,physical_prime_exponents:[1,1,2]};
if(typeof console!=="undefined")console.log(result);return result;
})()
