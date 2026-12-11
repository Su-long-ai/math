import assert from 'node:assert/strict';
const cube=x=>x*x*x;
const evalPoly=(x,p)=>p[0]*cube(x)+p[1]*x*x+p[2]*x+p[3];
const ceil=(x,y)=>(x+y-1n)/y;
function positiveWords(A,k,fn){
  const go=(u,j)=>{if(u.length===k){fn(u);return;}for(let i=j;i<A.length;i++)go([...u,A[i]],i);};go([],0);
}
const triple=U=>[U.reduce((s,x)=>s+x,0n),U.reduce((s,x)=>s+x*x,0n),U.reduce((s,x)=>s+cube(x),0n)];
function checkCarry(N,H,P,tStride=1){
  const A=Array.from({length:Math.floor(H/tStride)+1},(_,i)=>BigInt(i*tStride)), h=BigInt(H);
  const [a,b,c,d]=P, C0=evalPoly(N,P);
  const wide0=(a<0n?-a:a)*h**3n+(b<0n?-b:b)*h*h+(c<0n?-c:c)*h+ (d<0n?-d:d);
  const a1=3n*a*N*N+2n*b*N+c, a2=3n*a*N+b, a3=a;
  const abs=x=>x<0n?-x:x;
  const h6=new Map(), h4=new Map();
  for(const [k,table] of [[4,h4],[6,h6]]){
    positiveWords(A,k,U=>{
      const [u,v,w]=triple(U), S=U.reduce((s,x)=>s+evalPoly(N+x,P),0n), small=U.reduce((s,x)=>s+evalPoly(x,P),0n);
      const q=BigInt(k);
      assert.equal(S,q*C0+a1*u+a2*v+a3*w);
      assert.equal(S-small,N*(3n*a*v+(3n*a*N+2n*b)*u+q*(a*N*N+b*N+c)));
      assert.equal((S-small)%N,0n);
      if(!table.has(S))table.set(S,new Map());
      table.get(S).set([u,v,w].join(','),[u,v,w,small]);
    });
    const boundEll=1n+ceil(2n*BigInt(k)*wide0,abs(N));
    const boundU=1n+ceil(3n*abs(a)*BigInt(k)*h*h,abs(3n*a*N+2n*b));
    let rows=0,maxFibre=0,maxEll=0,maxGivenEll=0,maxD1=0n,maxD3_Hom=0n,neqCarry=0;
    for(const group of table.values()){
      rows+=group.size;maxFibre=Math.max(maxFibre,group.size);
      const A=[...group.values()];
      const byEll=new Map();
      for(const [u,v,w,ell] of A){
        if(!byEll.has(ell))byEll.set(ell,new Set());
        assert.ok(!byEll.get(ell).has(u),"a true score, local subscore and linear moment fix remaining moments");
        byEll.get(ell).add(u);
      }
      for(const S of byEll.values())maxGivenEll=Math.max(maxGivenEll,S.size);
      maxEll=Math.max(maxEll,byEll.size);
      assert.ok(BigInt(byEll.size)<=boundEll);
      for(const S of byEll.values())assert.ok(BigInt(S.size)<=boundU);
      for(const [U,V,W] of A)for(const [u,v,w] of A){
        const D1=U-u,D2=V-v,D3=W-w;
        assert.equal(a1*D1+a2*D2+a3*D3,0n);
        if(abs(D1)>maxD1)maxD1=abs(D1);
        if(D1===0n && D2!==0n) {neqCarry++;if(abs(D3)>maxD3_Hom)maxD3_Hom=abs(D3);}
        if(D1===0n)assert.equal(a2*D2+a*D3,0n);
      }
    }
    console.log(JSON.stringify({N:String(N),H,k,tStride,actualMomentTriples:rows,scoreNames:table.size,maxFibre,maxEll,maxGivenEll,boundK:String(boundEll*boundU),maxD1:String(maxD1),maxD3_Hom:String(maxD3_Hom),neqCarry}));
  }
}
checkCarry(121n,11,[1n,0n,0n,0n]);
checkCarry(-169n,13,[2n,3n,-5n,7n]);
checkCarry(289n,17,[1n,0n,-3n,5n]);
checkCarry(200n,16,[1n,1n,0n,0n],2);
for(const h of [2n,3n,10n,100n,1000n]){
  const N=2n*h*h-2n, plus=[4n*h+3n,2n*h+3n,2n*h+1n,1n],minus=[4n*h+2n,2n*h+4n,2n*h+2n,0n];
  const d=triple(plus).map((v,i)=>v-triple(minus)[i]);
  assert.deepEqual(d,[0n,-4n,12n*N]);
  assert.equal(new Set(plus.concat(minus)).size,8);
  const f=x=>x**3n-3n*x+5n;
  assert.equal(plus.reduce((q,t)=>q+f(N+t),0n),minus.reduce((q,t)=>q+f(N+t),0n));
  console.log(JSON.stringify({properEight:true,N:String(N),H:String(4n*h+3n),exactMomentDefects:d.map(String)}));
}

function add(A,B){const C=new Map(A);for(const [x,n] of B)C.set(x,(C.get(x)||0n)+n);return C;}
function conv(A,B){const C=new Map();for(const [a,w] of A)for(const [b,z] of B)C.set(a+b,(C.get(a+b)||0n)+w*z);return C;}
function fourth(A){const p=conv(A,A);return conv(p,p);}
function bands(mode){
  const f=x=>x**3n-3n*x+5n;
  const Ns=mode==='clustered'?[2003n,2012n,2021n,2030n]:[2003n,2040n,2212n,2305n];
  const groups=Ns.map((N,i)=>Array.from({length:4},(_,j)=>f(N+BigInt(([0,1,4,7][j]+i)%8))));
  const groupMaps=groups.map(A=>A.reduce((m,u)=>add(m,new Map([[u,1n]])),new Map()));
  const events=new Map(), overlap=new Map();
  let pairSquare=0n;
  for(let a=0;a<Ns.length;a++)for(let b=0;b<Ns.length;b++)for(let c=0;c<Ns.length;c++)for(let d=0;d<Ns.length;d++){
    const S=conv(conv(groupMaps[a],groupMaps[b]),conv(groupMaps[c],groupMaps[d]));
    for(const [u,n] of S){pairSquare+=n*n;overlap.set(u,(overlap.get(u)||0)+1);}
    const lo=f(Ns[a])+f(Ns[b])+f(Ns[c])+f(Ns[d]);
    const hi=f(Ns[a]+7n)+f(Ns[b]+7n)+f(Ns[c]+7n)+f(Ns[d]+7n);
    events.set(lo,(events.get(lo)||0)+1);events.set(hi+1n,(events.get(hi+1n)||0)-1);
  }
  const T=[...fourth(groupMaps.reduce(add,new Map())).values()].reduce((u,v)=>u+v*v,0n);
  let r=0,R=0;
  for(const [x,n] of [...events].sort(([a],[b])=>a<b?-1:a>b?1:0)){r+=n;R=Math.max(R,r);}
  assert.equal(r,0);
  const trueR=Math.max(...overlap.values());
  assert.ok(T<=BigInt(trueR)*pairSquare);
  assert.ok(trueR<=R);
  console.log(JSON.stringify({mode,groups:Ns.length,T:String(T),pairSquare:String(pairSquare),trueOverlap:trueR,intervalOverlap:R}));
}
bands('clustered');bands('wide');
console.log('PASS exact high-shell carries and window support orthogonality');
