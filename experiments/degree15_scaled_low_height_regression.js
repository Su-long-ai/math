/* Test the genuine scaled low-height degree-fifteen carrier. Run with Node. */
const ck=(u,m)=>{if(!u)throw Error(m);};
const t=8575n,G0=504n;
const F=(j,k,g)=>j*(g-t)*(g-503n)+k*g+j*k*(-1194n+j+k+j*k);
const dkCoeffs=[-7n,-2n*1193n+8n*(t+503n),1193n**2n-8n*t*503n];
ck(dkCoeffs[1]**2n-4n*dkCoeffs[0]*dkCoeffs[2]!==0n,"simple roots of specialized K-discriminant");
let b=0,scaled=0;
for(let g=-29n;g<=29n;g++)for(let j=-11n;j<=11n;j++){
 ck(F(j,0n,t)===0n&&F(0n,j,0n)===0n,"two exact boundaries");
 ck(F(j+1n,0n,g)-F(j,0n,g)===(g-t)*(g-503n),"true slope on K=0");
 ck(F(0n,j+1n,g)-F(0n,j,g)===g,"true slope on J=0");b++;
}
for(let L=1n;L<=105n;L++){
 const x=8n*L,y=2n*L,u=16n*L,v=23n*L,j=x-y,k=u-v,g=x**3n-y**3n,newt=g-u**3n+v**3n;
 const raw=L**7n;
 const evalWeighted= j*(g-newt)*(g-503n*L**3n)+ L**3n*k*g
          -1194n*L**5n*j*k+L**4n*j*j*k+L**4n*j*k*k+L**3n*j*j*k*k;
 ck(newt===t*L**3n&&g===G0*L**3n&&evalWeighted===raw*F(j/L,k/L,g/L**3n)&&evalWeighted===0n,"true scaled carrier membership");
 scaled++;
}
ck(F(6n,-7n,504n)===0n,"native four roots");
console.log(JSON.stringify({status:"pass",actualScales:scaled,boundaryChecks:b}));
