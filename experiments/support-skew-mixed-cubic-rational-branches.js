'use strict';
const ok=(z,m)=>{if(!z)throw Error(m);}, F=x=>x**3n;
const row=(x,y,u,v)=>{
 const j=x-y,k=u-v,G=F(x)-F(y),I=F(u)-F(v),t=G-I,S=u+v;
 ok(j!==0n&&k!==0n&&G%j===0n&&I%k===0n&&I*G*t!==0n,'actual nonzero gaps and scores');
 const U=G/j,V=I/k,R=j*U-t;
 ok(R===k*V&&4n*V===k*k+3n*S*S,'true unique quotient and norm');
 return {x,y,u,v,j,k,U,V,G,I,t,S,R};
};
const fixture=row(4n,2n,11n,8n);
{
 const {j,k,U,V,G,I,t,R}=fixture, nu=V+I, omega=V+G;
 const A=U*(V-nu),B=-V*(V-omega);
 ok(j*A+k*B===0n&&(j*U-R)*V+(-j*U*nu+R*omega)===0n,'split polynomial');
 ok(V+G===omega&&R/V===k,'rational product branch restores actual gap');
}
let n=0;
for(let a=2n;a<=100n;a+=2n){
 const y=3n*a*a, S=3n*a**3n,k=-4n;
 const {x,j,U,V,t,R}=row(7n,y,(S+k)/2n,(S-k)/2n);
 const A=4n*U*V,B=t*V-4n*V*V;
 ok(t===359n&&j*A+k*B===0n&&4n*(F(x)-t)===k**3n,'one-pole actual critical branch');
 ok(R/k===V&&4n*R/k-k*k===3n*S*S,'critical lower norm, all positive roots');
 ok(new Set([x,y,(S+k)/2n,(S-k)/2n]).size===4,'four distinct');
 n++;
}
const allowed=[];
for(const d of [1,2,4])for(let k=0;k<=3*d;k+=3){
 const v=3*d-k;
 if(v%6===0&&v>=2*k)allowed.push([d,k,v]);
}
ok(JSON.stringify(allowed)===JSON.stringify([[2,0,6],[4,0,12]]),'only constant k in one-pole degree ledger');
console.log(JSON.stringify({actualSplit:[fixture.t,fixture.U,fixture.V,fixture.k].map(String),actualOnePole:n,allowed}));
