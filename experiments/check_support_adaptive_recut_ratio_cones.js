
'use strict';
function test(){
 const p=101,n=39,cube=x=>x*x*x,mod=(x,q=p)=>(x%q+q)%q,A=(a,m)=>{if(!a)throw Error(m||'assert');};
 const inv=[0,1];for(let b=2;b<p;b++)inv[b]=mod(-Math.floor(p/b)*inv[p%b]);
 const chords=[];for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)if(x!==y)chords.push([x,y,cube(x)-cube(y)]);
 const cases=new Map();
 for(const [x,y,g] of chords)for(const [u,v,d] of chords)
  if(g>d&&(g-d)%p===0&&x!==u&&x!==v&&y!==u&&y!==v){
    const t=g-d;if(!cases.has(t))cases.set(t,[]);cases.get(t).push([x,y,u,v]);
  }
 let t,U=[];
 for(const [z,B] of cases)if(B.length>U.length){t=z;U=B;}
 const shape=([x,y,u,v])=>[x-y,y-u,u-v].map(z=>mod(z));
 const sm=new Map();
 for(const E of U){const key=shape(E).join(',');sm.set(key,(sm.get(key)||0)+1);}
 const shapeMultiplicity=Math.max(...sm.values());A(shapeMultiplicity<=2);
 const D=(E,F)=>{
   const [a,b,c]=shape(E).map((z,i)=>mod(z-shape(F)[i]));
   return [mod(a*c),mod((a+b)*(b+c)),a,b,c];
 };
 const J=2,menu=U.map(([x,y,u,v])=>new Set([mod(x+2*y),mod(2*u+v)].filter(z=>z&&z!==1)));
 const cones=[];let marked=0,lives=0;
 for(let i=0;i<U.length;i++){
   const M=new Map([...menu[i]].map(z=>[z,new Set()]));
   for(let j=0;j<U.length;j++)if(i!==j){
     const [a,b,u,v,w]=D(U[i],U[j]);if(!a||!b)continue;
     if(new Set(U[i].concat(U[j])).size<8)continue;
     const l=mod(b*inv[a]);lives++;
     for(const k of menu[i]){
       const X=u+w,Y=u-w,Z=u+w+2*v;
       const q=mod(Z*Z-k*X*X-(1-k)*Y*Y);
       A((q===0)===(mod(b-k*a)===0),'cone ratio identity');
     }
     if(M.has(l)){M.get(l).add(j);marked++;}
   }
   for(const [value,F] of M)cones.push({center:[...shape(U[i])],value,F});
 }
 let maximumCommon=0,tests=0;
 for(let i=0;i<cones.length;i++)for(let j=0;j<i;j++){
  if(cones[i].center.join(',')===cones[j].center.join(',')&&cones[i].value===cones[j].value)continue;
  const size=[...cones[i].F].filter(x=>cones[j].F.has(x)).length;maximumCommon=Math.max(maximumCommon,size);tests++;
 }
 const k=3,pp=BigInt(p),R=pp**16n,M=BigInt(n),H=16n*M*M;
 A(R>2n*H**BigInt(2*k),'height injectivity');
 const ig=(a,R)=>{let b=R,c=1n,d=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[c,d]=[d,c-q*d];}A(a===1n);return (c%R+R)%R;};
 const pow=(a,e,m)=>{let r=1n;for(;e>0n;e>>=1n,a=a*a%m)if(e&1n)r=r*a%m;return r;};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a>0n?a:-a;};
 let maxDistinctRatio=0,checkedCosets=0;
 for(const E of U){const groups=new Map();
   for(const F of U)if(new Set(E.concat(F)).size===8){
      const [A0,B0,C0,D0]=E.map((x,i)=>BigInt(x-F[i]));
      let a=(A0-B0)*(C0-D0),b=(A0-C0)*(B0-D0);
      if(!a||!b||a%pp===0n||b%pp===0n)continue;
      const g=gcd(a,b);a/=g;b/=g;if(a<0n){a=-a;b=-b;}
      const ratio=(b%R+R)%R*ig(a%R,R)%R,tag=pow(ratio,2n*(pp-1n),R).toString();
      if(!groups.has(tag))groups.set(tag,new Set());groups.get(tag).add(b.toString()+'/'+a.toString());
   }
   for(const S of groups.values()){checkedCosets++;maxDistinctRatio=Math.max(maxDistinctRatio,S.size);}
 }
 return {p,n,t,actualRows:U.length,shapeMultiplicity,adaptiveMenu:J,lives,marked,translatedConePairs:tests,maximumCommon,deepModulusDigits:String(R).length,checkedCosets,maxDistinctRatio};
}
console.log(JSON.stringify(test(),null,2));
