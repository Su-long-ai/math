
const mod=(x,p)=>((x%p)+p)%p;
const inv=(x,p)=>{let a=mod(x,p);if(!a)throw Error('den0');let y=1;for(let i=0;i<p-2;i++)y=y*a%p;return y};
function phi_num(u,v,p,kappa=0){
 const [x,y]=u,[a,b]=v, f=z=>mod(z*z*z+kappa*z,p),q=(z,t)=>mod(z*z+z*t+t*t+kappa,p); 
 return [mod((f(a)-f(x))*mod((x-y)*q(a,b)-(a-b)*q(x,y),p),p),mod((a-x)*q(b,y)-(b-y)*q(a,x),p)]
}
function elimin(X,p){
 const [x,y,i,z,q]=X,a=[x,y],c=[z,q],f=t=>mod(t*t*t,p),
 j=mod(x-y,p),r=mod(z-q,p),g=mod(f(x)-f(y),p),h=mod(f(z)-f(q),p),A=mod(g-h,p);
 if([j,r,A,mod(j-r,p),g,h].includes(0))return;
 const [nac,bac]=phi_num(a,c,p);if(!nac||!bac)return;
 const ws=Array.from({length:p},(_,i)=>i).filter(w=>mod(f(i)-f(w)-g,p)===0);if(ws.length!==3)return;
 let roots=[];
 for(const w of ws){const b=[i,w],k=mod(i-w,p),s=mod(j*k*inv(r,p),p);
 if(!k||!s||s===k)return;const [nab,bab]=phi_num(a,b,p);
 if(!nab||!bab)return;
 const ds=Array.from({length:p},(_,i)=>i).map(v=>[mod(v+s,p),v]).filter(([u,v])=>mod(f(u)-f(v)-h,p)===0);
 if(ds.length!==2)return;
 for(const d of ds){const [nbd,bbd]=phi_num(b,d,p),[ncd,bcd]=phi_num(c,d,p);
 let den=mod(mod(nab*ncd,p)*mod(bac*bbd,p),p),num=mod(mod(nac*nbd,p)*mod(bab*bcd,p),p);if(!den)return;roots.push(mod(num*inv(den,p),p))}
 }return roots;
}

const cert={"0,4":{"p":31,"fixtures":[[[0,14,14,14,0],[1,20,1,11,28,1]],[[0,26,8,28,0],[17,18,12,7,7,12]]]},"1,3":{"p":31,"fixtures":[[[26,0,23,0,28],[15,5,15,7,18,21]],[[5,0,9,0,13],[0,0,0,0,0,0]]]},"2,3":{"p":31,"fixtures":[[[2,12,0,0,26],[20,0,13,30,15,19]],[[21,13,0,0,15],[16,23,0,20,20,28]],[[29,19,0,0,22],[0,17,25,5,10,17]],[[7,24,0,0,14],[22,8,26,3,21,23]]]},"2,4":{"p":31,"fixtures":[[[15,27,0,25,0],[2,17,4,19,0,13]],[[25,6,0,29,0],[8,1,6,16,20,6]]]}};
function ok(b){if(!b)throw Error('assertion failed')}
for(const [key,{p,fixtures}] of Object.entries(cert)){
 let common;for(const [X,want] of fixtures){for(const j of key.split(',').map(Number))ok(X[j]===0);
 const got=elimin(X,p);ok(JSON.stringify(got)===JSON.stringify(want));common=common?common.filter(v=>got.includes(v)):got}ok(!common.length)
}
const a=[24,58],c=[34,16],rows=[[68,110,88,114,53,20,12],[68,108,6,90,131,12,104],[44,14,78,56,53,50,50],[44,32,70,42,131,82,24]];
for(const [x,y,u,v,p,H0,V0] of rows){const b=[x,y],d=[u,v],D=([x,y])=>x**3-y**3, G=D(a),R=D(c),t=G-D(b);
 ok(t===R-D(d)&&t%p===0&&t!==0);const [j,k,r,s]=[a,b,c,d].map(([x,y])=>x-y);
 const H=mod(mod(G-R,p)*mod(j*k-r*s,p)*inv((j-r)*(k-s),p),p);
 const [ac,bd,ab,cd]=[[a,c],[b,d],[a,b],[c,d]].map(([u,v])=>{const [m,n]=phi_num(u,v,p);ok(m&&n);return mod(m*inv(n,p),p)});
 ok(H===H0&&mod(ac*bd*inv(ab*cd,p),p)===V0)
}
console.log('PASS: four two-slot homogeneous certificates, full split degree-six elimination; four labelled true original eight-root pairs')
