/* node experiments/two-gap-modulus-cut.js : exact positive-integer arithmetic */
function doit(A,P,D0) {
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), add=(m,k)=>m.set(k,1+(m.get(k)||0));
  const Emap=new Map, U=new Map, pieces={}, cs=(a,b)=>a*a<=b;
  for(let x of A) for(let y of A) for(let u of A) for(let v of A) {
    const t=P(x)-P(y)-P(u)+P(v);add(Emap,t);
    if(t && P(x)!==P(y) && P(u)!==P(v) && gcd(Math.abs(x-y),Math.abs(u-v))>=D0)add(U,t);
  }
  const M=Math.max(...A)-Math.min(...A), E=[...Emap.values()].reduce((a,v)=>a+v*v,0);
  let sum=0,e2=0,s1=0,weighted=0,otherraw=0,union=0,matched=0;
  for(let [k,v] of U)union+=v*Emap.get(k);
  for(let D=D0;D<=M;D++) {
    let A1=[];for(let x of A)for(let y of A)if((x-y)%D===0&&P(x)!==P(y))A1.push([x,y,P(x)-P(y),(x-y)/D]);
    let S=A1.length;if(!S)continue;s1+=S;
    const R=new Map, C0=new Map, distinct=new Map;
    for(let [x,y,d,i] of A1)for(let [u,v,e,j] of A1){
      let t=d-e;add(R,t);if(i===j)add(C0,t);if(t && (x-u)%D!==0)add(distinct,t);
    }
    let e=0,f=0;for(let [k,v] of R){
      e+=v*v; f+=v*(C0.get(k)||0);
      if(k){sum+=v*Emap.get(k);e2+=v*v;weighted+=Emap.get(k)**2;matched+=v*v;
        if(!pieces[k])pieces[k]=new Set;pieces[k].add(D);}
    }
    for(let [k,v] of distinct)otherraw+=v*Emap.get(k);
    if(e>(4*Math.floor(M/D)+1)*f || C0.get(0)>2*S)throw Error('foliation');
  }
  if(!cs(sum,e2*weighted)||union>sum||otherraw<=0)throw Error('aggregate');
  let tw=0;for(let [a,x] of Object.entries(pieces))tw+=x.size*Emap.get(+a)**2;
  let s=0;for(let x of A)for(let y of A)if(P(x)!==P(y))for(let k=D0;k<=Math.abs(x-y);k++)if((x-y)%k===0)s++;
  if(tw!==weighted||s!==s1)throw Error('labels');
  return [A.length,D0,E,union,sum,otherraw,e2,s1];
}
let ans=[
  [[0,2,4,6,8,10,12,14,1,5,11],x=>x**3,4],
  [[-16,-11,-6,-1,4,9,14,0,2,7,12],x=>2*x**3+3*x*x-5*x+9,5],
  [[3,52,101,150,199,248,297,1,2,4,8,16],x=>x**3-3*x,49]
].map(a=>doit(...a));
console.log(JSON.stringify(ans));