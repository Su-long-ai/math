'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const get=(m,k)=>m.get(k)||0;
const inc=(m,k,v=1)=>m.set(k,get(m,k)+v);
function cross(a,b){const c=new Map();for(const [g,k] of a)for(const [h,j] of b)inc(c,g-h,k*j);return c;}
function dot(a,b){let z=0;for(const [g,k] of a)z+=k*get(b,g);return z;}
function score(u,k){return u*u*u+k*u;}
function N(a,b){return a*a+a*b+b*b;}
function ratio(u,v){const e=gcd(u,v)*Math.sign(v);return [u/e,v/e];}
const fixtures=[[-19,[-13,-8,-7,-5,-3,-2,-1,0,1,2,3,4,5,7,8,9,13]],[-7,Array.from({length:49},(_,i)=>i-24)],[-1,Array.from({length:42},(_,i)=>i-20)], [0,Array.from({length:39},(_,i)=>i-19)],[11,Array.from({length:41},(_,i)=>i-20)]];
const x=[-14,-11,-9,-8,-5,-4,-1,0,1,2,3,4,5,7,9,10,12,14];
const [a,b,c,d]=[2,-3,1,9],k=9*a*c-3*b*b;
for(const v of x)assert.equal(27*a*a*(a*v**3+b*v**2+c*v+d),score(3*a*v+b,k)+2*b**3-9*a*b*c+27*a*a*d);
fixtures.push([k,x.map(y=>3*a*y+b)]);
// At a=4,b=-9 the true source (79,109) has both null directions: t=-2 and t=-26.
fixtures.push([11,[79,109,61,101,-155,5,-3,3,-2,2,0]]);
let pairs=0,checkedRatio=0,checkedProduct=0,fiberRatio=0,fiberProduct=0,zeroScoreNonEqual=0,energyEquality=0;
const detail=[];
for(const [kap,raw] of fixtures){
  const U=[...new Set(raw.filter(Boolean))],n=U.length;
  const modes=[new Map(), new Map()],all=new Map(), rs=new Map(), ps=new Map();
  for(const u of U)for(const v of U){
    const [A,B]=ratio(u,v),rr=A+':'+B,pp=u*v,s=score(u,kap)-score(v,kap);
    pairs++;if(u!==v&&s===0)zeroScoreNonEqual++;
    inc(all,s);inc(rs,rr);inc(ps,pp);
    for(const [i,key] of [[0,rr],[1,pp]]){
      if(!modes[i].has(key))modes[i].set(key,[]);
      modes[i].get(key).push([u,v,s]);
    }
  }
  const E_mult=_=>[..._.values()].reduce((v,w)=>v+w*w,0);
  assert.equal(E_mult(rs),E_mult(ps));energyEquality++;
  const H4=cross(all,all),T4=get(H4,0),T8=dot(H4,H4);
  assert.equal([...H4.values()].reduce((v,w)=>v+w,0),n**4);
  for(let i=0;i<2;i++){
    const totalFiber=new Map();let trace=0;
    for(const list of modes[i].values()){
      const layer=new Map(), nested=new Map();
      for(const [u,v,s] of list)inc(layer,s);
      const expected=cross(layer,layer);trace+=dot(H4,expected);
      for(const [u,v,g] of list)for(const [U,V,G] of list){
        const s=g-G;inc(totalFiber,s);inc(nested,s);
        if(i===0){
          const [A,B]=ratio(u,v),t=u/A,w=U/A;
          assert.equal(v,B*t);assert.equal(V,B*w);
          assert.equal(s===0?0:s,(A-B)*(t-w)*(N(A,B)*N(t,w)+kap)||0);
          if(s){
            assert((A-B)*(t-w));assert.equal(s%(A-B)||0,0);assert.equal(s%(t-w)||0,0);
            assert(N(A,B)*N(t,w)>0);
            checkedRatio++;
          }
        }else{
          const r=gcd(u,U),A=u/r,B=U/r,t=r,w=v/B;
          assert.equal(v,B*w);assert.equal(V,A*w);
          assert.equal(s===0?0:s,(A-B)*(t+w)*(N(A,B)*N(t,-w)+kap)||0);
          if(s){
            assert((A-B)*(t+w));assert.equal(s%(A-B)||0,0);assert.equal(s%(t+w)||0,0);
            assert(N(A,B)*N(t,-w)>0);
            checkedProduct++;
          }
        }
      }
      assert.equal(nested.size,expected.size);
      for(const [j,k] of nested)assert.equal(k,get(expected,j));
    }
    assert(get(totalFiber,0)<=T4);
    const off=Math.max(...[...totalFiber].filter(([s])=>s!==0).map(([,c])=>c));
    const pointwise=[...totalFiber].reduce((v,[s,k])=>v+k*get(H4,s),0);
    assert.equal(pointwise,trace);
    assert(pointwise<=T4*T4+off*n**4);
    assert(T8<=modes[i].size*trace);
    if(i===0)fiberRatio=Math.max(fiberRatio,off);else fiberProduct=Math.max(fiberProduct,off);
    detail.push({kap,n,mode:i===0?'ratio':'product',labels:modes[i].size,T4,T8,trace,off});
  }
}
assert(checkedRatio&&checkedProduct&&zeroScoreNonEqual&&energyEquality===fixtures.length);
console.log(JSON.stringify({pairs,checkedRatio,checkedProduct,fiberRatio,fiberProduct,zeroScoreNonEqual,energyEquality,detail}));

let linearPairs=0,splitZero=0,nonsplitZero=0,degPairMaximum=0,linearFiber=0;
for(const [kap,raw] of fixtures){
  const U=[...new Set(raw)],n=U.length;
  const r=new Map();for(const u of U)for(const v of U) inc(r,score(u,kap)-score(v,kap));
  const W4=cross(r,r),T4=get(W4,0),T8=dot(W4,W4);
  for(const [a,b] of [[1,1],[1,-1],[1,2],[4,-9],[2,-3],[-9,4]]){
    assert.equal(gcd(a,b),1);
    const co=new Map(), good=new Map(), deg=new Map(), pairNames=new Map();
    let trace=0,total0=0;
    for(const u of U)for(const v of U){
      const k=a*u+b*v;
      if(!co.has(k))co.set(k,[]);
      co.get(k).push([u,v,score(u,kap)-score(v,kap)]);
    }
    const split=a*b<0&&Number.isInteger(Math.sqrt(-a*b));
    for(const list of co.values()){
      const B=new Map();for(const [u,v,g] of list)inc(B,g);
      trace+=dot(W4,cross(B,B));
      for(const [u,v,g] of list)for(const [U,V,G] of list){
        const s=g-G;if(!s){total0++;continue;}
        linearPairs++;
        const t=(u-U)/b,X=u+U,Y=v+V;
        assert(t&&Number.isInteger(t));assert.equal(v-V,-a*t);
        assert.equal(s%t||0,0);
        assert.equal(4*s/t,3*(b*X*X+a*Y*Y)+(a**3+b**3)*t*t+4*kap*(a+b));
        if(b*X*X+a*Y*Y===0){
          if(split){
            assert(a+b!==0);
            splitZero++;
            const key=u+':'+v;inc(pairNames,key);inc(deg,s);
          }else{
            nonsplitZero++;
            assert.equal(X,0);assert.equal(Y,0);inc(good,s);
          }
        }else inc(good,s);
      }
    }
    assert(total0<=T4);
    const cand=Math.max(0,...pairNames.values());assert(cand<=2);degPairMaximum=Math.max(degPairMaximum,cand);
    assert([...deg.values()].reduce((x,y)=>x+y,0)<=2*n*n);
    linearFiber=Math.max(linearFiber,0,...good.values());
    assert.equal(trace,total0*T4+dot(W4,good)+dot(W4,deg));
    assert(T8<=co.size*trace);
  }
}
console.log(JSON.stringify({linearPairs,splitZero,nonsplitZero,degPairMaximum,linearFiber}));
assert(linearPairs&&splitZero&&nonsplitZero&&degPairMaximum===2);
