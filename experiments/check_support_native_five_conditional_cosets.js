"use strict";
const FIX=[{"p":43,"k":7,"t":15738,"E":[[1,2,3,25],[9,18,31,37]]},{"p":53,"k":0,"t":1378,"E":[[1,2,7,12],[4,14,25,27]]},{"p":61,"k":0,"t":10614,"E":[[1,2,3,22],[9,20,32,37]]},{"p":71,"k":7,"t":4970,"E":[[1,2,3,17],[5,10,24,27]]},{"p":101,"k":0,"t":15554,"E":[[1,2,4,25],[7,12,14,27]]}];

const ck=(q,m)=>{if(!q)throw Error(m)};
let levels=0,hTotal=0,liftsTotal=0,live=0,privateH1=0,privateH234=[0,0,0],privateV=0,checkedH1=0,checkedH234=[0,0,0],checkedV=0,sqCosets=0,cuCosets=0,maxSQDev=0,maxBsd=0;
for(const {p,k,t,E}of FIX){
 const m=x=>((x%p)+p)%p,f=x=>x*x*x+k*x,Q=(a,b)=>m(a*a+a*b+b*b+k);
 const power=(a,b)=>{let c=1;while(b){if(b&1)c=m(c*a);a=m(a*a);b>>=1;}return c;};
 const I=Array.from({length:p},(_,x)=>x?power(x,p-2):0),inv=x=>I[m(x)];
 const rec=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]].map(([a,b,c,d])=>({J:m(a-b),K:m(c-d),G:m(f(a)-f(b)),P:m((a-b)*(c-d))}));
 const [A,B]=E.map(rec), Z=A.concat(B), [O,P]=[A[0],B[0]];
 const s0=m(-(O.J-P.J)*O.K*P.K*inv(O.K-P.K));
 ck(p>3&&m(t)===0&&t!==0&&E.every(([x,y,u,v])=>f(x)-f(y)-f(u)+f(v)===t),"native true equal exact level");
 ck(Z.every(z=>z.J&&z.K&&z.P!==s0)&&new Set(Z.map(z=>z.J)).size===8,"private gap and product gates");
 ck(Z.slice(1).every(z=>z.G!==O.G)&&[O,P].every(z=>z.G),"private score gates");
 ck(A.slice(1).every(z=>z.J!==m(-2*O.J)&&z.J!==m(-2*P.J))&&O.K!==P.K,"cofactor leading gates");
 const hid=(z,r,s,g)=>z.J===r||z.K===s?null:m((g-z.G)*(r*s-z.P)*inv(r-z.J)*inv(s-z.K));
 const port=([a,b],[c,d])=>[m(f(c)-f(a)),m((a-b)*Q(c,d)-(c-d)*Q(a,b)),m((c-a)*Q(d,b)-(d-b)*Q(c,a))];
 const pval=([s,N,D])=>s&&N&&D?m(s*N*inv(D)):0;
 const cache=Array.from({length:4},(_,i)=>Array.from({length:p},(_,x)=>Array.from({length:p},(_,y)=>port(E[i>>1].slice((i&1)*2,(i&1)*2+2),[x,y]))));
 const cacheV=cache.map(w=>w.map(row=>row.map(pval)));
 const lifts=Array.from({length:p},()=>Array.from({length:p},()=>[]));
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)lifts[m(a-b)][m(f(a)-f(b))].push([a,b]);
 const size2=32,size3=243,sq=Array.from({length:p},()=>new Int32Array(size2)),cu=Array.from({length:p},()=>new Int32Array(size3));
 const sqi=Array.from({length:p},(_,z)=>power(z,(p-1)/2)===1?0:1), cui=new Int32Array(p);
 if(p%3===1){let a=2;while(power(a,(p-1)/3)===1)a++;a=power(a,(p-1)/3);for(let i=1;i<p;i++){let r=power(i,(p-1)/3);cui[i]=r===1?0:r===a?1:2;}}
 const mark1=new Set(),markV=new Set(), marks=[new Set(),new Set(),new Set()];
 for(let r=1;r<p;r++)for(let s=1;s<p;s++){
   if(r===O.J||r===P.J||s===O.K||s===P.K)continue;
   let special=A.findIndex((z,i)=>i>0&&z.J===r),badj=Z.findIndex(z=>z.J===r), badk=Z.some(z=>z.K===s);
   if(badk||badj>=0&&special<0)continue;
   for(let g=0;g<p;g++){
    let U=Z.map(z=>hid(z,r,s,g)),h=m(U[0]-U[4]);if(!h)continue; 
    const liveH=U.every(v=>v), ownZero=!U[0]&&U[0]===0&&U.slice(1).every(v=>v)&&g===O.G;
    const ownPole=special>=1&&U.every((v,i)=>i===special||v);
    if(!liveH&&!ownZero&&!ownPole)continue;
    if(ownZero){ck(U[4]===m(-h),"true first simple zero relative label");}
    if(ownPole){const q=A[special];if(!m((g-q.G)*(r*s-q.P)))continue;}
    for(const [x,y]of lifts[r][g])for(const [u,v]of lifts[s][g]){
      const vv=[cacheV[0][x][y],cacheV[1][u][v],cacheV[2][x][y],cacheV[3][u][v]];
      ck(m(f(x)-f(y)-f(u)+f(v))===0,"actual raw target level");
      liftsTotal++;
      if(vv.every(z=>z)){
        if(ownZero){privateH1++;mark1.add(h);}
        if(ownPole){privateH234[special-1]++;marks[special-1].add(h);}
        if(liveH){
          const w=[0,1,2,3].map(i=>m(U[i]*inv(U[i+4]))).concat(m(vv[0]*vv[1]*inv(vv[2])*inv(vv[3])));
          ck(w.every(z=>z),"literal simultaneous words");
          const d=w.reduce((a,b)=>a*2+sqi[b],0);sq[h][d]++;live++;
          if(p%3===1)cu[h][w.reduce((a,b)=>a*3+cui[b],0)]++;
        }
      }else if(liveH&&x===m(E[0][0])&&vv.slice(1).every(z=>z)){
        const [z,N,D]=cache[0][x][y];ck(z===0,"literal unique V factor");
        if(N&&D){privateV++;markV.add(h);}
      }
    }
   }
 }
 levels++;hTotal+=p-1; checkedH1+=mark1.size;checkedV+=markV.size;for(let i=0;i<3;i++)checkedH234[i]+=marks[i].size;
 for(let h=1;h<p;h++){sqCosets+=sq[h].filter(x=>x).length;if(p%3===1)cuCosets+=cu[h].filter(x=>x).length;const tot=sq[h].reduce((a,b)=>a+b,0);maxSQDev=Math.max(maxSQDev,...sq[h].map(x=>Math.abs(x-tot/size2))); }
 const flat=sq.slice(1).flatMap(z=>[...z]),mean=flat.reduce((a,b)=>a+b,0)/flat.length;
 const Bsd=flat.reduce((a,b)=>a+(b-mean)**2,0)/flat.length/mean**2;maxBsd=Math.max(maxBsd,Bsd);
}
ck(levels>=5&&privateH1&&privateH234.every(z=>z)&&privateV&&sqCosets>8000&&cuCosets>10000,"all literal conditional private tests");
console.log(JSON.stringify({levels,hTotal,liftsTotal,live,privateH1,privateH234,privateV,checkedH1,checkedH234,checkedV,sqCosets,cuCosets,maxSQDev:+maxSQDev.toFixed(3),maxBsd:+maxBsd.toFixed(3),status:"PASS"}));