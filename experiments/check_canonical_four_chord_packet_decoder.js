'use strict';
// node experiments/check_headless_three_chord_packet_decoder.js
const abs=Math.abs,mod=(a,n)=>(a%n+n)%n,gcd=(a,b)=>b?gcd(b,a%b):abs(a),assert=(x,l)=>{if(!x)throw Error(l);};
function factors(n){let r=[],m=abs(n);for(let p=2;p*p<=m;p++){if(m%p)continue;let q=1;do{q*=p;m/=p}while(m%p===0);r.push([p,q]);}if(m>1)r.push([m,m]);return r;}
const perms=a=>a.length?a.flatMap(x=>perms(a.filter(y=>y!==x)).map(b=>[x,...b])):[[]];
let fourrows=0, matchingPairTests=0, anyTwoViews=0, exclusive=0;let norms=0,octets=0,chords=0,hiddenCritical=0,radicalChecks=0,coprimeChecks=0,terminal=0,nonempty=0,multiple=0;
for(const [A,B,D] of [[1,0,0],[1,0,1],[2,3,-1],[3,-5,2],[5,2,3]]){
 const F=x=>A*x**3+B*x*x+D*x, r=x=>3*A*x*x+2*B*x+D, s=x=>3*A*A*x*x+2*A*B*x+4*A*D-B*B;
 const Q=(x,y)=>A*(x*x+x*y+y*y)+B*(x+y)+D;
 const byQ=new Map,byGap=new Map,rows=new Map;
 for(let x=1;x<=25;x++)for(let y=1;y<=25;y++)if(x!==y){
  const q=Q(x,y),u=3*A*x+B,v=3*A*y+B;
  assert(9*A*q+3*(B*B-3*A*D)===u*u+u*v+v*v,'norm');norms++;
  if(!byQ.has(q))byQ.set(q,[]);byQ.get(q).push([x,y]);
  const d=F(x)-F(y);if(!byGap.has(d))byGap.set(d,[]);byGap.get(d).push([x,y]);
 }
 for(let a=1;a<=25;a++)for(let b=a+1;b<=25;b++)for(let c=b+1;c<=25;c++)for(let d=c+1;d<=25;d++){
  const t=F(a)+F(b)+F(c)+F(d);if(!rows.has(t))rows.set(t,[]);rows.get(t).push([a,b,c,d]);}
 let run=0;for(const stack of rows.values())for(let i=0;i<stack.length;i++)for(let j=0;j<i;j++){
  if(run>=75)break;
  let X=stack[i],Y=stack[j];if(X.some(x=>Y.includes(x))||[...X,...Y].some(x=>!r(x)||!s(x)))continue;
  const perm=perms([0,1,2,3])[run%24];Y=perm.map(i=>Y[i]);octets++;run++;
  const packet=[];const V=X.map((x,i)=>F(x)-F(Y[i]));const QQ=X.map((x,i)=>Q(x,Y[i]));const WW=QQ.map((q,i)=>factors(q).reduce((a,[p,d])=>a*(V.some((v,j)=>i!==j&&v%p===0)?1:d),1));let allViews=true;
  for(let i=0;i<4;i++){const others=[0,1,2,3].filter(x=>x!==i);for(let r=0;r<3;r++)for(let s=r+1;s<3;s++){const c=V[others[r]],d=V[others[s]];if(c+d===0){allViews=false;continue;}const visible=QQ[i]&&factors(QQ[i]).reduce((a,[p,pp])=>a*((c%p===0||d%p===0||(c+d)%p===0)?1:pp),1);assert(visible===WW[i],'any two visible signed differences yield identical private chord label');anyTwoViews++;}
    for(let j=0;j<i;j++){assert(gcd(WW[i],WW[j])===1,'four matching disjoint');matchingPairTests++;}if(WW[i]>1)exclusive++;}
  if(allViews)fourrows++;
  for(let k=0;k<3;k++){let h=X[k],z=Y[k], E=[0,1,2].filter(l=>l!==k).flatMap(l=>[X[l],Y[l]]);
   const early=[6*A,...E.flatMap((a,i)=>E.slice(i+1).map(b=>F(a)-F(b)))];
   const q=Q(h,z),g1=gcd(r(h),r(z)*s(z)),g2=gcd(r(z),r(h)*s(h));
   let retained=1,paid=1,R=1;for(const [p,pw] of factors(q)){
    const known=early.some(t=>mod(t,p)===0), critical=mod(r(h),p)===0||mod(s(h),p)===0;
    if(!known&&!critical){retained*=pw;assert(mod(r(z),p)!==0,'smooth second endpoint');}
    else{paid*=pw;if(!known){hiddenCritical++;assert(g1%p===0||g2%p===0,'small radical pays');R*=p;}}
   }
   assert(q===paid*retained,'entire norm quotient');assert(g1*g2%R===0,'radical product');radicalChecks++;
   if(retained>1)nonempty++;packet.push(retained);
   const candidates=byQ.get(retained*paid);assert(candidates.some(([a,b])=>a===h&&b===z),'own pair read without head');if(candidates.length>2)multiple++;
   const level=E.reduce((v,x,i)=>v+(i%2?1:-1)*F(x),0);
   assert(byGap.get(level-F(h)+F(z)).some(([a,b])=>a===X[3]&&b===Y[3]),'last true chord');terminal++;chords++;
  }
  for(let a=0;a<3;a++)for(let b=0;b<a;b++){assert(gcd(packet[a],packet[b])===1,'disjoint packets');coprimeChecks++;}
 }
}assert(nonempty*2>chords,'nonvacuous');const report={fourrows,matchingPairTests,anyTwoViews,exclusive,norms,octets,chords,hiddenCritical,radicalChecks,coprimeChecks,terminal,nonempty,multiple};if(typeof console!=='undefined')console.log(JSON.stringify(report));report;