#!/usr/bin/env node
const assert=require('node:assert/strict');
const p=11, p2=p*p, p3=p*p*p;
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);const g=gcd(a,b)*(b>0n?1n:-1n);return [a/g,b/g];};
const add=([a,b],[c,d])=>F(a*d+b*c,b*d), mul=([a,b],[c,d])=>F(a*c,b*d);
const sub=(a,b)=>add(a,[-b[0],b[1]]), div=([a,b],[c,d])=>F(a*d,b*c);
const cub=a=>mul(mul(a,a),a), mod=(x,m)=>((x%m)+m)%m;
const inverse=(n,m)=>{for(let j=1;j<m;j++)if(mod(n*j,m)===1)return j;throw Error('not a unit');};
const rem=([a,b],m=p)=>mod(Number(a%BigInt(m))*inverse(Number(b%BigInt(m)),m),m);
const zkey=z=>z.join(':'), rkey=a=>a.join('/');
const seed=[8,7,5,1].map(x=>F(x)), seeds=[1,2,27];
const score=(E,i,j)=>sub(cub(E[i]),cub(E[j]));
const C=E=>sub(score(E,0,1),score(E,2,3));
const cross=E=>sub(E[0],E[2]), lower=E=>sub(E[1],E[3]);
const H=(E,V)=>{
  const S=add(E[0],V[1]), T=add(E[1],V[0]);
  const G=add(cross(E),lower(V)), L=add(lower(E),cross(V));
  return mul(sub(add(score(E,0,2),score(V,0,2)),C(E)),
             sub(add(div(S,G),div(T,L)),F(1)));
};
function row(j,h,l){
  const k=mul(j,mul(h,h)), FF=div(add(sub(F(180),cub(j)),cub(k)),mul(F(3),j));
  const S=div(add(l,div(FF,l)),F(2)), T=div(sub(l,div(FF,l)),mul(F(2),h));
  return [add(S,j),sub(S,j),add(T,k),sub(T,k)].map(z=>div(z,F(2)));
}
const [A,B,DX,DY]=seed.map(z=>mod(3*rem(z)**2,p));
const a=inverse(A-DX,p),b=inverse(B-DY,p),mu=mod(DX*a,p),nu=mod(DY*b,p);
const g=rem(add(cross(seed),lower(seed))), n=rem(add(seed[0],seed[1])), l=rem(sub(add(score(seed,0,2),score(seed,0,2)),C(seed)));
const iG=inverse(g,p);
const ss=mod(2*(a+b)*iG,p), sa=mod(-mu*iG-(n+l*b)*iG**2,p), sb=mod(-nu*iG-(n+l*a)*iG**2,p), ab=mod(l*((mu+nu)*iG**2+2*n*iG**3),p);
const M=[[ss,sa,sb],[sa,0,ab],[sb,ab,0]], det=mod(ab*(2*sa*sb-ss*ab),p);
assert.ok(det);
const dot=(x,y)=>mod(x.reduce((t,a,i)=>t+a*y[i],0),p);
const mulM=x=>M.map(y=>dot(y,x));
const chart=E=>{
  const z=E.map((t,i)=>rem(div(sub(t,seed[i]),F(p))));
  const s=mod(A*z[0]-DX*z[2],p);
  assert.equal(s,mod(B*z[1]-DY*z[3],p));
  return [s,mod(z[0]-z[2],p),mod(z[1]-z[3],p)];
};
const rows=[], raw=new Set(), cells=new Set(); let pseudo=123645;
const jump=()=>{pseudo=(Math.imul(1664525,pseudo)+1013904223)>>>0;return pseudo%127-63;};
const Q=(1<<24);
for(let j=0;j<p;j++)for(let h=0;h<p;h++)for(let l=0;l<p;l++){
  let E;
  for(let it=0;it<30;it++){
    E=j+h+l===0?seed:row(...[j,h,l].map((d,i)=>{
      const u=seeds[i], r=u+d*p, candidate=u*Q+mod(r*Q-u*Q,p2)+p2*jump();
      return F(candidate,Q);
    }));
    if(E.every(z=>!raw.has(rkey(z))))break;
  }
  assert.equal(new Set(E.map(rkey)).size,4);
  E.forEach((z,i)=>{
    assert.ok(z[0]>0n&& !raw.has(rkey(z)));
    assert.equal(rem(z),rem(seed[i])); raw.add(rkey(z));
  });
  assert.equal(rkey(C(E)),'45/1');
  const top=chart(E); assert.ok(!cells.has(zkey(top))); cells.add(zkey(top));
  rows.push({E,top});
}
assert.equal(cells.size,p3);
const one=rows[0].E, H00=H(one,one);
let literal=0, evenPairs=0;
for(let j=1;j<rows.length;j+=3){
  const k=(j*541+79)%rows.length;
  if(k===j)continue;
  const {E,top:x}=rows[j], {E:V,top:y}=rows[k];
  assert.equal(rem(sub(sub(add(H(E,V),H00),H(E,one)),H(one,V)),p3),p2*dot(x,mulM(y))); literal++;
  const difference=x.map((t,i)=>mod(t-y[i],p)), inv2=inverse(2,p);
  const test=mod(dot(x,mulM(y))-inv2*(dot(x,mulM(x))+dot(y,mulM(y))),p);
  assert.equal(test,mod(-inv2*dot(difference,mulM(difference)),p));
}
let real=0,imag=0,R=0,RR=0;
for(const {top:x} of rows){
  const phase=-2*Math.PI*inverse(2,p)*dot(x,mulM(x))/p;
  real+=Math.cos(phase); imag+=Math.sin(phase);
  if(x[1]&&x[2]){
    const k=mod(x[0]**2*(a*inverse(x[1],p)+b*inverse(x[2],p)),p);
    R+=Math.cos(2*Math.PI*k/p);RR+=Math.sin(2*Math.PI*k/p);evenPairs++;
  }
}
assert.ok(Math.abs(Math.hypot(real,imag)-p**1.5)<1e-8);
assert.ok(Math.abs(R-p*(p-1))+Math.abs(RR)<1e-8);
console.log(JSON.stringify({prime:p,rows:rows.length,privateRawRoots:raw.size,literal,det,liveDifferenceTypes:evenPairs}));

