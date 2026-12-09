'use strict';
// Run: node experiments/check_mixed_lag_hilbert_symbols.js
(function(out){
 const ok=(b,m)=>{if(!b)throw Error(m);};
 const m=(x,p)=>((x%p)+p)%p,inv=(x,p)=>{for(let u=1n;u<p;++u)if(m(x*u,p)===1n)return u;throw Error('nonunit');};
 const leg=(x,p)=>{x=m(x,p);if(!x)return 0;for(let u=1n;u<p;++u)if(m(u*u,p)===x)return 1;return -1;};
 const f=x=>x**3n,E=[2n,5n,17n,31n],F=[1n,12n,8n,30n],[a,y,A,Y]=E,[b,v,B,V]=F;
 const j=a-y,r=A-Y,k=b-v,s=B-V,G=f(a)-f(y),L=f(A)-f(Y),Gf=f(b)-f(v),C=G-L,t=G-Gf,K=j*k-r*s;
 ok(new Set([...E,...F]).size===8 && C===Gf-f(B)+f(V) && t===1610n,'whole original integer record');
 const p=23n,q=5n,rp=13n,Delta=-27n*(f(b)-G)**2n;
 const poly=x=>x**3n-3n*b*x*x+3n*b*b*x-G;
 for(let x=0n;x<19n;++x)ok(poly(x)%19n!==0n,'actual arithmetic upper irreducible');
 ok(-poly(k)===t,'true norm of virtual/physical gap difference');
 const R=[4n*L*r**3n-j**3n*G,j**3n*3n*b*b,-(j**3n)*3n*b];
 const step=([x,y,z])=>[z*G,x-z*3n*b*b,y+z*3n*b],U=step(R),T=step(U);
 const N=R[0]*(U[1]*T[2]-U[2]*T[1])-U[0]*(R[1]*T[2]-R[2]*T[1])+T[0]*(R[1]*U[2]-R[2]*U[1]);
 const Vocab=6n*j*r*G*Delta*N;
 const W=prime=>{const z=m(j*k*inv(r,prime),prime);return m((4n*L-z**3n)*inv(3n*z,prime),prime);};
 const I=C*(j-r)*k*s*(k-s)*K;
 ok(t%q===0n && t%p===0n && K%q===0n && K%p!==0n && Vocab%q!==0n && Vocab%p!==0n,'main true old and mixed fresh marked primes');
 ok(W(q)===m((B+V)**2n,q) && leg(W(q),q)===1,'actual local square at mixed leg');
 ok(leg(W(p),p)===-1 && leg(I,p)===1,'virtual Hilbert old leg is not literal canonical Mellin leg');
 ok((G/j)%rp===0n&&(G/j)%(rp*rp)!==0n&&j%rp!==0n&&r%rp!==0n&&Delta%rp!==0n&&N%rp!==0n&&L%rp!==0n&&t%rp!==0n,'private singleton unramified upper and odd lower branch');
 ok(leg(-k,rp)===-1,'off-lag private tame Hilbert factor');
 ok(Vocab%2n===0n&&Vocab%7n===0n&&2n*5n*7n*23n===t,'all other genuine lag factors are known bad flags in the fixture');
 out(JSON.stringify({result:'PASS',t:String(t),C:String(C),actual:{old:Number(p),virtualLegendre:leg(W(p),p),literalI:leg(I,p),fresh:Number(q),freshSquare:leg(W(q),q),offLag:Number(rp),offLagSign:leg(-k,rp)}}));
})(typeof text==="function"?text:console.log);
