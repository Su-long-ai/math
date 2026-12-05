/* Exact native regression of sloped Fourier-marginal viability.
 * A count >6 on a sloped forecast line forces a pole-cancellation menu
 * and then a zero intercept or one of a finite exceptional profiles. */
'use strict';
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const P=x=>x*x*x;
const pack=([x,y,u,v])=>[x-y,u-v,P(x)-P(y),(x-y)*(u-v),P(x)-P(y)-P(u)+P(v)];
const [x,y,u,v]=[19,21,6,14], raw=[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]].map(pack);
check(raw.every(R=>R[4]===126),"one actual scalar level");
let slopes=0, projected=0, genuineLines=0, clean=0, finiteProfiles=0, menuCells=0, exceptionalCells=0;
for(const q of [19,23,31,37,41,43,47,53,59,61,71,79,89,101]){
 const m=z=>(z%q+q)%q, iv=Array(q).fill(0);
 for(let i=1;i<q;i++)for(let j=1;j<q;j++)if(m(i*j)===1){iv[i]=j;break;}
 const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a;};
 const gcd=(a,b)=>{a=trim(a.map(m));b=trim(b.map(m));while(b.length){let c=a.slice();while(c.length>=b.length){const f=m(c.at(-1)*iv[b.at(-1)]),d=c.length-b.length;for(let j=0;j<b.length;j++)c[j+d]=m(c[j+d]-f*b[j]);trim(c);}a=b;b=c;}return a;};
 const [a,b,g,p]=raw[0].map(m),[c,d,k,P2]=raw[1].map(m),e=m(raw[3][2]-raw[1][2]);
 if(!a||!b||!c||!d||!m(a*a-b*b)||!m(c*c-d*d)||!m(p-P2)||!e||!m(P2+a*a)||!m(P2+b*b))continue;
 const U=(r,s,j,k)=>m((r-j)*(s-k));
 const scalarPhase=(r,s,w)=>{
   const h=[];for(const [j,k,g,p] of raw){
      const z=U(r,s,j,k),t=m((w-g)*(r*s-p));if(!z||!t)return null;
      h.push(m(t*iv[z]));
   }return h;
 };
 const groups=Array.from({length:q*q},()=>[]);
 for(let r=1;r<q;r++)for(let s=1;s<q;s++)for(let w=0;w<q;w++){
   const h=scalarPhase(r,s,w);if(h)groups[h[1]*q+h[3]].push({h,r,s,w});
 }
 for(const rh0 of [1,-1,2,-2,3,5]){
   const rh=m(rh0);if(!rh)continue;slopes++;
   // On rs=P2, multiply U_A-rho V_A by r.
   const pole=[m(-(a+rh*b)*P2),m((1-rh)*(p+P2)),m(-b-rh*a)];
   for(let al=1;al<q;al++)for(let be=1;be<q;be++){
     const rows=groups[al*q+be];if(!rows.length)continue;
     const lam=m(al*iv[be]), L=m(al-be-e), R=m(-al*d-be*c), S=m(-al*c-be*d), W=m(P2*(al-be+e));
     const poleD=[m(S*P2),m(L*P2+W),R];
     let gg=gcd(pole,poleD);while(gg.length&&!gg[0])gg.shift();
     const inMenu=gg.length>1;
     // Any split component whose pole-cancellation r/s lies in the finite
     // candidate menu is harmless here; q-rational split lines suffice.
     let exceptional=false;
     if(!m(L*W-R*S)&&L){
       const r0=m(-S*iv[L]),s0=m(-R*iv[L]);
       const evalp=r=>m(pole[0]+pole[1]*r+pole[2]*r*r);
       if((r0&&evalp(r0)===0)||(s0&&evalp(m(P2*iv[s0]))===0))exceptional=true;
     }
     for(const rr of [a,m(-b)]){
        const ss=m(p*iv[rr]);if(m(L*p+R*rr+S*ss+W)===0)exceptional=true;
     }
     if((!R||!S)&&m(L*p+W)===0)exceptional=true;
     if(inMenu)menuCells++; if(exceptional)exceptionalCells++;
     const mass=new Map();
     for(const {h,r,s} of rows){
       check(m(L*r*s+R*r+S*s+W)===0,"literal two-reversal elimination");
       const intercept=m(h[2]-rh*h[0]);
       if(!mass.has(intercept))mass.set(intercept,new Set());
       mass.get(intercept).add(h[0]);projected++;
     }
     for(const [intercept,values] of mass){
       if(values.size<=6){clean++;continue;}
       genuineLines++;
       check(inMenu,"large sloped residual line forces a genuine pole-cancellation ratio");
       check(!intercept||exceptional,"large sloped residual line forces zero intercept or a finite exceptional profile");
       if(exceptional)finiteProfiles++;
     }
   }
 }
}
check(slopes>50&&projected>10000&&clean>1000&&menuCells>0&&exceptionalCells>0,"substantive exact tests");
globalThis.console?.log?.(JSON.stringify({slopes,projected,genuineLines,clean,finiteProfiles,menuCells,exceptionalCells}));