"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const ck=(b,s)=>{if(!b)throw Error(s)};
const mod=(x,p)=>(x%p+p)%p;
function inv(a,p){let r0=p,r1=mod(a,p),t0=0n,t1=1n;while(r1){const k=r0/r1;[r0,r1]=[r1,r0-k*r1];[t0,t1]=[t1,t0-k*t1];}ck(r0===1n,"inverse nonunit");return mod(t0,p);}
function sqrt(x){ck(x>=0n,"negative sqrt");let a=0n,b=x+1n;while(a+1n<b){const c=(a+b)/2n;if(c*c<=x)a=c;else b=c;}ck(a*a===x,"noninteger exact square root");return a;}
function solve(M){
 for(let i=0;i<3;i++){
  let p=i;while(p<3&&!M[p][i][0])p++;ck(p<3,"singular interpolation");
  [M[i],M[p]]=[M[p],M[i]];const q=M[i][i];M[i]=M[i].map(t=>div(t,q));
  for(let j=0;j<3;j++)if(i!==j){const t=M[j][i];M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}
 }return M.map(x=>x[3]);
}
function rt(x,R,A,B){
 let r0=R,r1=x,t0=0n,t1=1n;
 while(r1>A){const k=r0/r1;[r0,r1]=[r1,r0-k*r1];[t0,t1]=[t1,t0-k*t1];}
 ck(r1&&t1&&abs(t1)<=B&&gcd(r1,t1)===1n,"small rational not found");return f(r1,t1);
}
function test(){
 const C=[1001n,1002n,1003n],D=44n,u=f(-3,2),wt=f(-5,4);
 const vals=C.map(c=>sub(div(f(D),sub(u,f(c))),div(f(D),sub(wt,f(c)))));
 const A=vals.reduce((a,v)=>abs(v[0])>a?abs(v[0]):a,1n),B=vals.reduce((a,v)=>v[1]>a?v[1]:a,1n), qs=[];
 for(let p=41;p<2000;p++){let d=2;while(d*d<=p&&p%d)d++;if(d*d>p&&856%p&&44%p)qs.push(BigInt(p));}
 let marks=0;
 const packets=vals.map(v=>{
  let R=1n,r=0n;
  for(const q of qs){if(v[1]%q===0n)continue;const h=mod(v[0]*inv(v[1],q),q);if(!h||h>36n)continue;r+=R*mod((h-r)*inv(R,q),q);R*=q;marks++;if(R>2n*A*B)break;}
  ck(R>2n*A*B,"toy reciprocal CRT product too small");return [R,rt(r,R,A,B)];
 });
 const [N,a,b]=solve(C.map((c,i)=>{const h=packets[i][1];return [f(1),neg(mul(h,f(c))),neg(h),mul(h,f(c*c))]}));
 const d=sub(mul(a,a),mul(f(4),b)),delta=f(sqrt(d[0]),sqrt(d[1]));let xr=div(sub(neg(a),delta),f(2)),xt=div(add(neg(a),delta),f(2));
 if(N[0]<0n)[xr,xt]=[xt,xr]; const Dr=div(N,sub(xt,xr));ck(eq(Dr,f(D))&&eq(xr,u)&&eq(xt,wt),"decode exact D and actual two reciprocal ratio labels");
 function row(s){
 const hits=[],C=x=>x*x*x;
 for(let x=1;x<=18;x++)for(let y=1;y<=18;y++)for(let v=1;v<=18;v++)for(let w=1;w<=18;w++){
  if(new Set([x,y,v,w]).size!==4||x-y===v-w||C(x)-C(y)-C(v)+C(w)!==Number(Dr[0]))continue;
  if(eq(f(v-w,(x-y)-(v-w)),s))hits.push([x,y,v,w]);
 }return hits;
 }
 const R=row(xr),S=row(sub(f(-1),xt));
 ck(R.some(p=>String(p)==="2,3,1,4")&&S.some(p=>String(p)==="5,10,17,18"),"both true physical chord pairs in exact candidate fibre");
 let fejer=0;
 for(const q of [11,17,29])for(const L of [2,3,4]){
  const x=Array.from({length:q},(_,i)=>(i*i+3*i+2)%q),sum=x.reduce((a,b)=>a+b,0);
  let tot=0;s:for(let h=-L;h<=L;h++)for(let a=0;a<q;a++)tot+=(L+1-Math.abs(h))*x[a]*x[(a+h+q)%q];
  ck(tot*q>=(L+1)**2*sum*sum,"exact cyclic Fejer Cauchy");fejer++;
 }
 return {marks,moduli:packets.map(p=>String(p[0])),decodedD:String(Dr[0]),trueUpper:R.length,trueLower:S.length,fejer};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
