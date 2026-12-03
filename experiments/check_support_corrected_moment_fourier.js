'use strict';
function audit(){
 let stats={cells:0,trueEdges:0,unequalScores:0,coefficients:0,maxNormOverQ:0,rawShiftedSignDifferences:0};
 for(const q of [5,7,11,13,17,19,23,29,31]){let mod=x=>(x%q+q)%q,qr=new Set(Array.from({length:q},(_,i)=>mod(i*i))),chi=x=>!mod(x)?0:qr.has(mod(x))?1:-1;
 let e=Array.from({length:q},(_,i)=>[Math.cos(2*Math.PI*i/q),Math.sin(2*Math.PI*i/q)]),inv=x=>{for(let j=1;j<q;j++)if(mod(x*j)===1)return j;throw Error('inverse')};
 for(const k of [0,-1,1]){const f=x=>mod(x**3+k*x);
  for(const c of new Set([mod(4*k*k),mod(16*k*k*inv(3))])){stats.cells++;
   const vals=Array.from({length:q},(_,x)=>Array.from({length:q},(_,y)=>chi((x*x+2*k)**2+3*y*y-c)));
   for(let xi=0;xi<q;xi++)for(let eta=0;eta<q;eta++){
    let re=0,im=0,ga=0,gb=0;
    for(let x=0;x<q;x++){const g=mod((x*x+2*k)**2-c);
     for(let y=0;y<q;y++){const [er,ei]=e[mod(xi*x+eta*y)];re+=vals[x][y]*er;im+=vals[x][y]*ei}
     for(let v=1;v<q;v++){const [er,ei]=e[mod(v*g+xi*x-eta*eta*inv(mod(12*v)))];ga+=chi(3)*er;gb+=chi(3)*ei}
    }
    if(Math.hypot(re-ga,im-gb)>1e-7)throw Error('Gauss Fourier');
    const r=Math.hypot(re,im)/q;if(r>9.000001)throw Error('Newton polygon bound');
    stats.maxNormOverQ=Math.max(r,stats.maxNormOverQ);stats.coefficients++;
   }
   const pairs=[];for(let a=0;a<q;a++)for(let b=a+1;b<q;b++)pairs.push([a,b]);
   for(const [x,u] of pairs)for(const [a,b] of pairs){const S=mod(x+u),A=mod(x*x+u*u),t=mod(a+b),D=mod(f(a)+f(b));if(!t||!D)continue;
    const L=mod(S-t),U=mod(A-a*a-b*b),H=mod(f(x)+f(u)-D),K=mod((x-a)*(x-b)*(u-a)*(u-b)),lambda=mod((L*L+2*k)**2+3*U*U);
    if(mod(lambda-4*k*k-12*K-4*H*L)!==0)throw Error('literal raw correction');
    const poly=mod(3*t*t*((S-t)**2+2*k)**2-3*c*t*t+(t**3-(3*A+2*k)*t+2*D)**2);
    if(poly!==mod(3*t*t*(lambda-c)))throw Error('corrected row polynomial');
    stats.trueEdges++;if(H){stats.unequalScores++;if(c===mod(4*k*k)&&chi(-3*(lambda-c))!==chi(-36*K))stats.rawShiftedSignDifferences++}
   }
  }
 }}return stats;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(audit()));
