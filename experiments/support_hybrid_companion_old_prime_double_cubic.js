'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'support_conserved_rational_cross_quartet_denominator_atlas.js'),'utf8').split('function run(H) {');
assert.equal(src.length,2);
const {old,abs,rat,int,add,sub,neg,mul,div,sq,sum,eq,str,mod,residue}=Function('require','__dirname',src[0]+'\nreturn {old,abs,rat,int,add,sub,neg,mul,div,sq,sum,eq,str,mod,residue};')(require,__dirname);
function run(H){
 const p=H.p,A=1n,B=-3n*BigInt(H.a),C=3n*BigInt(H.a)**2n+BigInt(H.kap),E=-(BigInt(H.a)**3n)-BigInt(H.kap*H.a);
 const f=x=>add(mul(add(mul(add(mul(rat(A),x),rat(B)),x),rat(C)),x),rat(E));
 const score=R=>sum(R.map(f)), central=rat(-2n*B,3n*A);
 const zz=R=>R.map(str).sort().join(';');
 const rootMap=new Map(H.A.map(x=>[mod(x,p),int(x)]));
 assert.equal(rootMap.size,H.A.length);
 assert.equal(new Set(H.A.map(x=>residue(f(int(x)),p))).size,H.A.length);
 const binary=new Map();
 for(let i=0;i<H.A.length;i++)for(let j=i+1;j<H.A.length;j++){
   const pair=[int(H.A[i]),int(H.A[j])], key=str(score(pair));
   if(!binary.has(key))binary.set(key,[]);
   binary.get(key).push(pair);
 }
 function vertex(LL,UU,c){
   const L=LL.map(int),U=UU.map(int),h=sub(sum(U),sum(L));
   if(h[0]===0n)return null;
   const D=sub(sum(U.map(sq)),sum(L.map(sq))),r=sub(neg(div(D,h)),rat(2n*B,3n*A));
   if(h[0]%BigInt(p)===0n||r[1]%BigInt(p)===0n)return null;
   if([L,U].some(R=>residue(sum(R),p)===residue(central,p)))return null;
   const X=L.map(x=>add(x,r)),Y=U.map(x=>add(x,r));
   if([X,Y].some(R=>eq(sum(R),central)))return null;
   assert(eq(sub(score(U),score(L)),c));assert(eq(sub(score(Y),score(X)),c));
   return {L,U,X,Y,r,h,u:score(L),s:score(X)};
 }
 // Reconstruct every first upper pair candidate from no more than nine (r,h) pairs.
 function read(x,m,k){
   const S=residue(add(x,m),p),J=residue(add(sq(x),sq(m)),p), u=residue(score([x,m]),p);
   const b=Number(B),cc=Number(C),ee=Number(E), inv2=(p+1)/2, corr=residue(rat(2n*B,3n*A),p);
   const K=residue(k,p), cand=new Set(), first=[];
   let second=0;
   for(let r=0;r<p;r++){
     if(mod(-2*r**3-(3*S+2*b)*r*r-(3*J+2*b*S+2*cc)*r,p)!==K)continue;
     first.push(r);let count=0;
     for(let h=0;h<p;h++){
       const s=mod(S+h,p),D=mod(J-(r+corr)*h,p);
       if(mod(inv2*(3*s*D-s**3)+b*D+cc*s+2*ee,p)!==u)continue;
       count++;second++;
       const prod=mod(inv2*(s*s-D),p);
       for(const [a,av] of rootMap){
         const m2=mod(s-a,p),bv=rootMap.get(m2);
         if(!bv||mod(a*m2,p)!==prod)continue;
         cand.add(zz([av,bv]));
       }
     }
     assert(count<=3);
   }
   assert(first.length<=3&&second<=9&&cand.size<=9);
   return {cand,first,second};
 }
 let num=0, mass=0n, private4=0, oldUnitLag=0, collisionForBothRows=0, nontrivialFirst=0, maxSecond=0, maxCandidates=0;
 const inputs=new Map(), fresh=new Map();
 for(const o of H.data){
   const c=rat(o.c),G=o.lo.map((L,i)=>vertex(L,o.up[i],c));
   if(G.some(v=>!v))continue;
   const [F,R,Y,Z]=G, k=sub(R.u,F.s);
   assert.equal(residue(c,p),0);assert.equal(residue(R.u,p),residue(F.u,p));
   if(residue(k,p)!==0)oldUnitLag++;
   if(R.r[1]>1n&&F.r[1]>1n&&abs(F.r[1])%abs(R.r[1])===0n)collisionForBothRows++;
   const x=F.L[0],m=F.L[1],dec=read(x,m,k);
   assert(dec.cand.has(zz(F.U)));assert(dec.first.includes(residue(F.r,p)));
   if(dec.first.length>1)nontrivialFirst++;
   maxSecond=Math.max(maxSecond,dec.second);maxCandidates=Math.max(maxCandidates,dec.cand.size);
   const v=add(k,F.s);
   assert(binary.get(str(v)).some(Z=>zz(Z)===zz(R.L)));
   assert(binary.get(str(add(v,c))).some(Z=>zz(Z)===zz(R.U)));
   const L=[F.X,R.L,Y.X,Z.X],U=[F.Y,R.U,Y.Y,Z.Y];
   let privat=true;
   const safe=[add(add(c,F.s),Y.s),add(add(c,F.s),Z.s),add(add(c,R.u),Y.s),add(add(c,R.u),Z.s)];
   for(const [j,[s,t]] of [[0,2],[0,3],[1,2],[1,3]].entries()){
     const m=U[s].concat(L[t]),n=L[s].concat(U[t]);
     assert(eq(score(m),safe[j])&&eq(score(n),safe[j]));
     if(new Set(m.concat(n).map(str)).size!==8)privat=false;
   }
   if(!privat)continue;
   num++;mass+=o.w;private4++;
   const rKey=zz(F.L)+':'+zz(F.U)+':'+zz(R.L)+':'+zz(R.U);
   inputs.set(rKey,{k:str(k),d1:String(F.r[1]),d2:String(R.r[1]),oldK:residue(k,p), firstRoots:dec.first.length, recoveredUpperPairs:dec.cand.size, example:safe.slice(0,3).map(str)});
   for(const q of [7,23,257,4099]){
     const b=sub(Z.s,Y.s),Vals=[k,safe[0],b];
     if(Vals.concat(safe).some(V=>V[1]%BigInt(q)===0n))continue;
     const [kq,t,bq]=Vals.map(V=>residue(V,q));
     assert.deepEqual(safe.map(V=>residue(V,q)),[t,mod(t+bq,q),mod(t+kq,q),mod(t+kq+bq,q)]);
     if(!fresh.has(q))fresh.set(q,{mass:0n,triples:new Set(),rows:new Set()});
     const d=fresh.get(q);d.mass+=o.w;d.triples.add(Vals.map(V=>residue(V,q)).join(','));d.rows.add(kq);
   }
 }
 assert(oldUnitLag>0);assert(num>0);assert(maxCandidates>0);
 return {p,retained:num,physicalFourEdgePrivacy:private4,mass:String(mass),oldUnitLag,collisionForBothRows,nontrivialFirst,maxSecond,maxCandidates,inputs:[...inputs.values()],
   fresh:[...fresh].map(([q,r])=>({q,mass:String(r.mass),support:r.triples.size,rowSupport:r.rows.size}))};
}
console.log(JSON.stringify({receipt:old.priorHash,pure:run(old.pure),nonpure:run(old.nonpure),finiteOnly:true}));
