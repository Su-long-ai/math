// Standalone finite arithmetic fixtures for eight true native ghost cubics.
function cert(k,X,Y,p) {
 const f=x=>x*x*x+k*x,sg=[1,-1,-1,1],score=Q=>Q.reduce((z,x,i)=>z+sg[i]*f(x),0),t=score(X);
 if(t!==score(Y)||!t||t%p)throw Error('not a true exact/native shared lag');
 const facts=a=>{let n=Math.abs(a),r=[];for(let q=2;q*q<=n;q+=q===2?1:2){let u=0;while(n%q===0){u++;n/=q;}if(u)r.push([q,u]);}if(n>1)r.push([n,1]);return r};
 const N=[X,Y].flatMap(Q=>Q.map((x,i)=>f(x)-sg[i]*t));if([X,Y].flat().some((x,i)=>(f(x)-N[i])%p))throw Error('wrong physical root');const dual=N.map(n=>-4*k*k*k-27*n*n);
 const irr=N.map(n=>{let max=1+Math.ceil(Math.cbrt(Math.abs(n))+Math.abs(k)+2);for(let j=-max;j<=max;j++)if(f(j)===n)return false;return true;});const disc=dual.map(n=>Math.sign(n)*facts(n).reduce((s,[p,a])=>s*(a%2?p:1),1));
 const cub=N.map(n=>new Map(facts(n).map(([p,e])=>[p,e%3]).filter(([,a])=>a)));
 const cols=[...new Set(cub.flatMap(z=>[...z.keys()]))],mat=cub.map(z=>cols.map(q=>z.get(q)||0));
 let i=0;for(let j=0;j<cols.length&&i<mat.length;j++){let v=i;while(v<mat.length&&!mat[v][j])v++;if(v===mat.length)continue;[mat[i],mat[v]]=[mat[v],mat[i]];if(mat[i][j]===2)mat[i]=mat[i].map(w=>2*w%3);for(let u=0;u<mat.length;u++)if(u!==i){let h=mat[u][j];mat[u]=mat[u].map((w,c)=>(w-h*mat[i][c]+6)%3);}i++;}
 return {k,X,Y,t,p,N,disc,irr,cuberank:i};}
const inputs=[
 [0,[75,60,5,2],[77,63,9,1],71],
 [0,[41,38,5,4],[37,33,9,1],269],
 [-1,[39,68,6,4],[27,65,7,2],103],
 [-1,[12,31,6,4],[30,38,7,2],127]];
// These fixed sizes keep every input, discriminant and arithmetic intermediate below 2^53.
const result=inputs.map(i=>cert(...i));for(const a of result){
 if(!a.irr.every(Boolean)||a.k===0&&(!a.disc.every(x=>x===-3)||a.cuberank!==8)||a.k!==0&&new Set(a.disc).size!==8)throw Error('ghost independence fixture failed');
}
// Positive rank-seven exception on a true live p=181 octet. Integer numerator/denominator test via BigInt.
const W=cert(0,[12,10,14,13],[3,5,4,7],181),[a,y,b,v,A,Y,Z,V]=[12,10,14,13,3,5,4,7],p=181;
const mod=x=>(x%p+p)%p,raw=[a,y,b,v,A,Y,Z,V],T=a**3-A**3-b**3+Z**3,den=(a-b-A+Z)*(y-v-Y+V),num=(b-a)*(v-y)-(Z-A)*(V-Y),j=a-y,r=A-Y,k=b-v,s=Z-V,C=a**3-y**3-A**3+Y**3;
if(W.cuberank!==7||W.t!==p||!W.irr.every(Boolean)||W.N.join()!=='1547,1181,2925,2016,-154,306,245,162'||[x=>x,x=>x**3].some(f=>new Set(raw.flatMap(u=>[mod(f(u)),mod(-f(u))])).size!==16)||mod(T*num-66*den)!==0||mod(den)===0||mod(C*(j-r)*k*s*(k-s)*(j*k-r*s))!==36)throw Error('true rank-seven native chart');
if(1547n*2016n*45n**3n!==2925n*306n*245n*162n*2n**3n)throw Error('cube witness');
for(const n of W.N)if(Array.from({length:p},(_,q)=>q).filter(q=>mod(q**3-n)===0).length!==3)throw Error('not completely split at p');
result.push(W);if(typeof console!=='undefined') console.log(JSON.stringify(result));result;