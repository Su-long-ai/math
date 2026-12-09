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
}if(typeof console!=='undefined') console.log(JSON.stringify(result));result;