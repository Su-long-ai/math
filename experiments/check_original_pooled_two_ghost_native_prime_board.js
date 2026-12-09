// Exact four-edge two-ghost native board. There is no unmeasured corner.
const src={
  "F": [
    5,
    17,
    40,
    41
  ],
  "y": 118,
  "C": 133,
  "Q": 5,
  "N": 1638244,
  "a": {
    "E": [
      104,
      118,
      80,
      101
    ],
    "p": 193,
    "Q": 5,
    "t": -513380
  },
  "b": {
    "E": [
      129,
      118,
      91,
      63
    ],
    "p": 199,
    "Q": 5,
    "t": 508445
  }
};
const dst={
  "F": [
    20,
    24,
    31,
    33
  ],
  "y": 109,
  "C": 322,
  "Q": 5,
  "N": 1289205,
  "a": {
    "E": [
      125,
      109,
      87,
      9
    ],
    "p": 193,
    "Q": 5,
    "t": 663920
  },
  "b": {
    "E": [
      95,
      109,
      10,
      76
    ],
    "p": 199,
    "Q": 5,
    "t": -431830
  }
};
const f=x=>x*x*x, g=([x,y])=>f(x)-f(y), lev=E=>g(E)-g(E.slice(2)), mod=(x,p)=>(x%p+p)%p;
function pow(x,e,p){let v=1;x=mod(x,p);while(e){if(e&1)v=v*x%p;x=x*x%p;e>>=1;}return v;}
function check(t,m){if(!t)throw Error(m);}
function port(E,F,p){
 const [a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V,C=lev(E);
 const D=(a-b-A+B)*(y-v-Y+V), N=(b-a)*(v-y)-(B-A)*(V-Y),T=f(a)-f(A)-f(b)+f(B);
 const i=[C,j-r,k,s,k-s,j*k-r*s].reduce((a,b)=>a*mod(b,p)%p,1);
 check(mod(D,p)&&i,'literal live chart');
 const h=mod(mod(N,p)*mod(T,p)*pow(D,p-2,p),p);check(h,'zero crossed h');
 return [h,i];
}

function prime(p){if(p<2)return false;for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true;}
function cls(z){const ans=new Map;let d=Math.abs(z);for(let p=2;p*p<=d;p++){let e=0;while(d%p===0)d/=p,e++;if(e%3)ans.set(p,e%3);}if(d>1)ans.set(d,1);return ans;}
function inj(A,p){for(const u of [x=>x,f]){const R=A.flatMap(x=>[mod(u(x),p),mod(-u(x),p)]);check(new Set(R).size===2*A.length&&!R.includes(0),'global signed raw/score palette');}}
function log2(x){for(let r=0;r<4;r++)if(pow(2,r,5)===x)return r;throw Error('old unit');}
const p=193,q=199,Q=5,old=[],native=[],all=[];
check([p,q].every(l=>prime(l)&&l%3===1)&&p!==q&&q<2*p,'same split dyad');
for(const R of [src,dst]){
 const {a,b,F,C,y,N}=R;
 const elf=[...F,...a.E,b.E[0],...b.E.slice(2)];
 check(new Set(elf).size===11&&a.E[1]===y&&b.E[1]===y&&g(F)+f(y)===N,'true shared five-prefix');
 check(lev(F)===C&&lev(a.E)===C&&lev(b.E)===C,'fixed exact original level separately per row');
 all.push(...elf);
 const ol=[],na=[];
 for(const [a0,s,S] of [[a,p,q],[b,q,p]]){
  check(a0.p===s&&a0.t===g(a0.E)-g(F)&&a0.t&&a0.t%Q===0&&a0.t%s===0&&a0.t%S!==0,'own true lag and cross-lag exclusion');
  check(pow(N,(s-1)/3,s)===1&&mod(f(a0.E[0])-N,s)===0,'nonprincipal split ghost with actual original root');
  ol.push(port(a0.E,F,Q));na.push(port(a0.E,F,s));
 }
 old.push(ol);native.push(na);
}
check(new Set(all).size===22,'optional globally disjoint rows');
inj([...src.F,...src.a.E,...dst.F,...dst.a.E],p);
inj([...src.F,...src.b.E,...dst.F,...dst.b.E],q);
const c=cls(src.N),d=cls(dst.N);
check([...c].some(([v,k])=>!d.get(v))&&[...d].some(([v,k])=>!c.get(v)),'independent rational cube class lines');
const h=mod(old[0][0][0]-old[0][1][0]-old[1][0][0]+old[1][1][0],Q);
const i=mod(log2(old[0][0][1])-log2(old[0][1][1])-log2(old[1][0][1])+log2(old[1][1][1]),Q-1);
check(h===3&&i===2,'literal old nonprincipal curl');
console.log(JSON.stringify({primePair:[p,q],native,old,cubeClass:[Array.from(c),Array.from(d)],oldCurl:[h,i],real:Math.cos(Math.PI/5),allActualRoots:22}));
