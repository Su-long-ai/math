'use strict';
// Small actual one-prime mixed-curl/orthogonality fixture, not a check of an asymptotic angular rate.
const assert=require('node:assert/strict'),p=101,f=x=>x*x*x,mod=(x,q)=>(x%q+q)%q;const [pre,last,first,final]=[[[33,29,12,64],[78,36,52,73],[78,29,52,73]],[33,36,12,64],[[[49,35,31,61],[1,39]],[[81,43,53,72],[60,78]],[[23,44,32,93],[16,30]]],[[[19,70,83,105],[98,88]],[[46,67,59,87],[77,43]],[[86,63,56,34],[68,37]]]];
const mo=(x,p)=>(x%p+p)%p;
function pw(x,k,p){let v=mo(x,p),r=1;for(;k;k=Math.floor(k/2),v=v*v%p)if(k%2)r=r*v%p;return r;}
function mixed(E,F,p){const[a,y,h,i]=E,[b,z,j,k]=F,gg=a-y,rr=h-i,kk=b-z,ss=j-k,c=f(a)-f(y)-f(h)+f(i),
num=mod((a-b)*(y-z)-(h-j)*(i-k),p),den=mod((a-b-h+j)*(y-z-i+k),p),cp=mod(f(a)-f(h)-f(b)+f(j),p),H=mod(cp*num*pw(den,p-2,p),p),I=[c,gg-rr,kk,ss,kk-ss,gg*kk-rr*ss].reduce((r,u)=>r*mod(u,p)%p,1);
return den&&H&&I?[H,I]:null;}
const row=(E,F)=>{const [a,y,h,i]=E,[b,z,j,k]=F,U=f(a)-f(y),V=f(b)-f(z),L=f(h)-f(i),R=f(j)-f(k);assert.equal(U-L,V-R);assert(U!==V);assert.equal(mod(U-V,p),0);return [V,R];};const seen=new Set([...pre.flat(),...last]);assert.equal(seen.size,8);const a0=pre.map((E,i)=>row(E,first[i][0]));const old=pre.map((E,i)=>mixed(E,first[i][0],p));for(let i=0;i<3;i++)assert.deepEqual(old[i],first[i][1]);const curls=[];
for(const [F,pair] of final){const parts=[...first.map(x=>x[0]),F],S=new Set([...seen,...parts.flat()]);assert.equal(S.size,24);let [V,R]=row(last,F);
const v=a0[0][0]+a0[1][0]-a0[2][0]-V,r=a0[0][1]+a0[1][1]-a0[2][1]-R;assert.equal(v,r);assert.equal(mod(v,p),0);const q=mixed(last,F,p);assert.deepEqual(q,pair);
const x=mod(old[0][0]+old[1][0]-old[2][0]-q[0],p),y=mod(old[0][1]*old[1][1]*pw(old[2][1]*q[1],p-2,p),p);curls.push([x,y]);}
const gen=2,logs=new Map();for(let b=0;b<p-1;b++)logs.set(pw(gen,b,p),b);assert.equal(logs.size,p-1);
for(const m of [1,2,4,5,10]){let coll=0,ave=0;for(const [x,y] of curls)for(const [u,v] of curls)if(mod(m*(x-u),p)===0&&pw(y,m,p)===pw(v,m,p))coll++;
for(let a=0;a<p;a++)for(let b=0;b<p-1;b++){let re=0,im=0;for(const[x,y]of curls){const t=2*Math.PI*m*(a*x/p+b*logs.get(y)/(p-1));re+=Math.cos(t);im+=Math.sin(t);}ave+=re*re+im*im;}
assert(Math.abs(ave/(p*(p-1))-coll)<1e-8);}
console.log(JSON.stringify({physical_prime:p,old_row_readings:old,last_live_readings:final.map(x=>x[1]),all_fully_private:24,conditional_actual_curls:curls,five_character_moments:true}));