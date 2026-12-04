'use strict';
const assert=(b,msg)=>{if(!b)throw new Error(msg||'failed');};
const mod=(a,p)=>((a%p)+p)%p;
function pow(a,n,p){let r=1;for(a=mod(a,p);n;n>>=1,a=mod(a*a,p))if(n&1)r=mod(r*a,p);return r;}
const inv=(a,p)=>{assert(mod(a,p)!==0,'true unit inverse');return pow(a,p-2,p);};
function F(j,k,r,s,p){
 return mod(j*r+mod(k*(j*j-r*r),p)*inv(k-s,p),p);
}
function profileTest(){
 let count=0,regular=0,affine=0,reciprocal=0,constant=0,anchorChecks=0;
 for(const p of [11,13,17])for(const [j0,k0] of [[2,3],[1,p-1]]){
  for(let A=0;A<p;A++)for(let B=0;B<p;B++)for(let C=0;C<p;C++){
   const R=s=>mod(A*s+B+C*inv(s,p),p);
   for(let j=1;j<p;j++)for(let k=1;k<p;k++){
    if(j===j0||k===k0)continue;
    let anchor=null,flat=true;
    for(let s=1;s<p;s++)if(s!==k&&s!==k0){
      const rr=R(s),value=mod(F(j,k,rr,s,p)-F(j0,k0,rr,s,p),p);
      if(anchor===null)anchor=value;else if(value!==anchor){flat=false;break;}
    }
    count++;
    if(!flat)continue;
    assert(R(k)===j||R(k)===mod(-j,p));
    assert(R(k0)===j0||R(k0)===mod(-j0,p));
    if(A&&C){assert(mod(A*k*k0-C,p)===0&&mod(j-j0+A*(k-k0),p)===0);regular++;}
    else if(A){
      assert(mod(j-j0+A*(k-k0),p)===0);
      if(R(k)===mod(-j,p)){assert(B===mod(-j0-A*k0,p));affine++;}
      else regular++;
    }else if(C){
      const want=mod(j0-C*inv(k0,p),p);
      assert(mod(j-want-C*inv(k,p),p)===0);
      if(R(k)===j){assert(B===want);reciprocal++;}
      else regular++;
    }else {assert(j===mod(-j0,p));constant++;}
   }
  }
  for(const [parameter,D] of [[2,1],[p-1,3]]) for(const kind of ['affine','reciprocal']){
   const J=k=>kind==='affine'?mod(D-parameter*k,p):mod(D+parameter*inv(k,p),p);
   const U=k=>kind==='affine'?mod(parameter*parameter*k*k-parameter*D*k,p):mod(D*J(k),p);
   const source=k0,J0=J(k0);
   for(let s=1;s<p;s++)if(s!==source)for(let r=1;r<p;r++){
     const right=kind==='affine'?mod(-J(s),p):J(s);
     let hits=0,eligible=0;
     for(let k=1;k<p;k++)if(k!==s&&J(k)){
       eligible++;
       if(mod(F(J(k),k,r,s,p)-U(k)-F(J0,source,r,s,p)+U(source),p)===0)hits++;
     }
     assert(r===right?hits===eligible:hits<=(kind==='affine'?3:2),'fixed actual first target condition');
     anchorChecks++;
   }
  }
 }
 assert(count>1_000_000&&affine>100&&reciprocal>100&&constant>0&&regular>0&&anchorChecks>1000);
 return {count,regular,affine,reciprocal,constant,anchorChecks};
}
const f=x=>x*x*x;
const Q=(x,y)=>x*x+x*y+y*y;
const g=([x,y])=>f(x)-f(y);
const gap=([x,y])=>x-y;
const N=([x,y],[z,w])=>(x-y)*Q(z,w)-(z-w)*Q(x,y);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
const phi=(a,b,p)=>ord(f(b[0])-f(a[0]),p)+ord(N(a,b),p)-ord(D(a,b),p);
function ord(x,p){assert(x!==0n);let s=0;while(x%p===0n){x/=p;s++;}return s;}
const valV=(e,i,c,d,p)=>phi(e,c,p)+phi(i,d,p)-phi(e,i,p)-phi(c,d,p);
const nmod=(a,p)=>Number(((a%BigInt(p))+BigInt(p))%BigInt(p));
function isPrime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
const isolated=(raw,p,h)=>raw.every(r=>nmod(h(r),p)!==0)&&
 new Set(raw.flatMap(r=>[nmod(h(r),p),nmod(-h(r),p)])).size===2*raw.length;
const K=(e,q)=>mod(nmod(Q(...e),q)*inv(nmod(gap(e),q),q),q);
function checkExact({rows,t,a,own,kind,H0}){
 const q=47,R=rows.map(row=>row.map(c=>c.map(BigInt))),raw=R.flat(2);
 assert(new Set(raw).size===16&&t!==0);
 for(const p of [q,...own]){assert(isPrime(p)&&isolated(raw,p,x=>x)&&isolated(raw,p,f));assert(t%p!==0);}
 for(const [m,[e,i]] of R.entries()){
   assert(K(e,q)===a&&g(e)-g(i)===BigInt(t)&&phi(e,i,BigInt(q))===0);
   assert(phi(e,i,BigInt(own[m]))>0);
   for(const p of own.filter(x=>x!==own[m]))assert(phi(e,i,BigInt(p))===0);
 }
 const got=[],horizontal=[];
 for(let i=0;i<2;i++)for(let j=2;j<4;j++){
   const [x,y]=R[i],[z,w]=R[j],G=g(x),I=g(y),H=g(z),J=g(w),delta=G-H;
   const [u,v,r,s]=[x,y,z,w].map(e=>nmod(gap(e),q));
   if(kind==='affine')assert(mod(u+v-2,q)===0&&mod(r-s+2,q)===0);
   else assert(mod(u-23-5*inv(v,q),q)===0&&mod(r-23-5*inv(s,q),q)===0);
   assert(delta===I-J&&nmod(delta,q)!==0&&mod(u*v-r*s,q)!==0);
   assert(phi(x,z,BigInt(q))>0&&phi(y,w,BigInt(q))===0);
   for(const p of [own[i],own[j]])assert(phi(x,z,BigInt(p))===0&&phi(y,w,BigInt(p))===0&&valV(x,y,z,w,BigInt(p))<0);
   const horiz=mod(nmod(delta,q)*(u*v-r*s)*inv((u-r)*(v-s),q),q);
   const vert=mod(mod(t,q)*(v*s-u*r)*inv((v-u)*(s-r),q),q);
   const exact=mod(horiz+vert,q);
   assert(horiz!==0&&exact!==0&&exact===mod(a*(F(u,v,r,s,q)+r*r)+vert,q));
   got.push(exact);horizontal.push(horiz);
 }
 assert(got.join(',')===H0.join(',')&&mod(got[0]+got[3]-got[1]-got[2],q)===0);
 return {kind,q,a,t,own,H:got,horizontal};
}
function main(){
 const profiles=profileTest();
 const fixtures=[
   checkExact({kind:'reciprocal',rows:[[[10,89],[109,92]],[[18,14],[147,125]],[[24,102],[101,95]],[[69,90],[107,74]]],t:-1220310,a:5,own:[60737,439,18481,4919],H0:[45,4,27,33]}),
   checkExact({kind:'affine',rows:[[[10,113],[17,53]],[[120,146],[29,48]],[[62,116],[38,43]],[[82,110],[101,80]]],t:-1297933,a:6,own:[30689,63823,263,3797],H0:[3,37,5,39]})
 ];
 return {profiles,fixtures,pass:true};
}
if(typeof module!=='undefined'){module.exports={main};if(require.main===module)process.stdout.write(JSON.stringify(main())+'\n');}
