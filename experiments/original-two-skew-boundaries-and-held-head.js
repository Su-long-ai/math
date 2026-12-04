// Degree-two boundary geometry and exact special-curve identities. Node.js; no dependencies.
'use strict';
const ck=(x,s)=>{if(!x)throw Error(s)};
let quadrics=0,aliases=0,thin=0,frac=0;
for(const t of [-17,-1,1,13])for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){
 const P=(j,k,G)=>a*G*(G-t)+b*j*(G-t)+c*k*G+d*j*k;
 for(let v=-6;v<=6;v++){ck(P(v,0,t)===0&&P(0,v,0)===0,'boundary');}
 for(let j=-5;j<=5;j++)if(j)for(let k=-4;k<=4;k++)if(k)for(let G=-18;G<=18;G++)if(G%j===0&&(G-t)%k===0) {
  const X=G/j,Y=(G-t)/k;
  ck(P(j,k,G)===j*k*(a*X*Y+b*Y+c*X+d),'bihomogeneous');quadrics++;
 }
}
const Fs=(x,c)=>x**3+c*x;
for(const c of [-7,0,5])for(let x=1;x<=10;x++)for(let y=1;y<=10;y++)if(x!==y)
for(let u=1;u<=10;u++)for(let v=1;v<=10;v++)if(u!==v) {
 const j=x-y,k=u-v,G=Fs(x,c)-Fs(y,c),I=Fs(u,c)-Fs(v,c),t=G-I;
 if(!t||!I||!G)continue;
 const X=G/j,Y=I/k;ck(Number.isInteger(X)&&Number.isInteger(Y),'true integral tags');
 // Nontrivial exceptional j-fibre: upper head equals lower raw gap.
 if(x===k){ck((Fs(y,c)+t)%k===0,'second anchoring');aliases++}
 // F0=X+1, F1=Y, D=X*F0+Y*F1. Test multiplication identities on an actual
 // arbitrary row, then choose an integral level coefficient so its surface passes.
 const A0=k, A1=-j, D=X*A0+Y*A1;
 ck(k*A0+j*A1===k*k-j*j,'raw identity');
 const B0=j, B1=-k, E=X*B0+Y*B1;
 ck(k*B0+j*B1===0&&E===t&&j*E===t*B0&&k*E===-t*B1,'rank-one word');frac++;
 // Any true width-one surface F0+vF1 can be tested without dividing residues.
 for(const m of [-2,-1,1,2]) {const F0=j*m,F1=-k*m,D=X*F0+Y*F1;ck(j*D===t*F0&&k*D===-t*F1,'Cramer');thin++}
}
console.log(JSON.stringify({quadricEvaluations:quadrics,secondAnchorFixtures:aliases,trueQuartets:frac,widthOneIdentities:thin}));