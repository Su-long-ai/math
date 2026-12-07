// Genuine one-head-sharing square. Geometry/assignment regression, not an asymptotic old witness.
const f=x=>x*x*x+x,mod=(x,p)=>(x%p+p)%p;
const P=[];for(let p=29;p<305;p++)if(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(x=>p%x===0))P.push(p);
const Q=13,n=140,G=new Map;for(let u=1;u<=n;u++)for(let v=1;v<u;v++){let t=f(u)-f(v);if(!G.has(t))G.set(t,[]);G.get(t).push([u,v])}
function edge(E,F,C){let [x,y,X,Y]=E,[u,v,U,V]=F,j=x-y,r=X-Y,k=u-v,s=U-V,a=x-u,b=y-v,c=X-U,d=Y-V,lag=f(x)-f(y)-f(u)+f(v);
if(!lag||[C,f(x)-f(y),f(X)-f(Y),j-r,k,s,k-s,j*k-r*s,(a-c)*(b-d),a*b-c*d,f(x)-f(u)-f(X)+f(U)].some(z=>z%Q===0))return;for(let p of P){if(lag%p||[C,f(x)-f(y),f(X)-f(Y),j-r,k,s,k-s,j*k-r*s,(a-c)*(b-d),a*b-c*d,f(x)-f(u)-f(X)+f(U)].some(z=>z%p===0))continue;
let ids=[...E,...F].map(t=>Math.min(mod(t,p),mod(-t,p)));if(ids.includes(0)||new Set(ids).size<8)continue;return p}}
function go(){for(let C=2;C<4000;C+=2){let by=new Map;for(let [a,cc] of G){let dd=G.get(a-C);if(!dd)continue;for(let t of cc)for(let s of dd){let v=[...t,...s];if(new Set(v).size!==4)continue;
let b=a%Q;if(!by.has(b))by.set(b,[]);by.get(b).push(v)}}
for(let rs of by.values()){let n=rs.length,M=new Map;for(let i=0;i<n;i++){let u=rs[i][0];if(!M.has(u))M.set(u,[]);M.get(u).push(i)}let du=[...M.values()].filter(B=>B.length>1);
if(du.length<2)continue;let cs=rs.map(E=>{let m=new Map;for(let B of du)for(let j of B){let p=edge(E,rs[j],C);if(p)m.set(j,p)}return m});
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let E=rs[i],T=rs[j];if(new Set([...E,...T]).size!==8)continue;let prev=[];
for(let B of du){let add=[];for(let l of B)if(cs[i].has(l))for(let m of B)if(cs[j].has(m)){let F=rs[l],H=rs[m],p=cs[i].get(l),q=cs[j].get(m);if(p===q||new Set([...E,...T,...F,...H]).size!==15)continue;
for(let [A,Bb,a,b] of prev){if(new Set([a,b,p,q]).size===4&&new Set([...E,...T,...A,...Bb,...F,...H]).size===22)return {trueC:C,oldScoreModulus:Q,oldScoreResidue:(f(E[0])-f(E[1]))%Q,sources:[E,T],targets:[A,Bb,H,F],assignedPrimeNames:[a,b,q,p],sharedTargetHeads:[A[0],F[0]],distinctPhysicalRoots:22}}
add.push([F,H,p,q])}prev.push(...add)}}}}
throw Error("no fixture")}
let z=go();
function ports(E,F,p){let [x,y,X,Y]=E,[u,v,U,V]=F,j=x-y,r=X-Y,k=u-v,s=U-V,a=x-u,b=y-v,c=X-U,d=Y-V;
let den=mod((a-c)*(b-d),p),num=mod(mod(a*b-c*d,p)*mod(f(x)-f(u)-f(X)+f(U),p),p),ii=[z.trueC,j-r,k,s,k-s,j*k-r*s].reduce((n,v)=>mod(n*mod(v,p),p),1),inv=1;while(inv*den%p!==1)inv++;return [num*inv%p,ii]}
let log=new Map;for(let i=0,u=1;i<12;i++,u=2*u%13)log.set(u,i);
let ix=[0,1,1,0],ps=z.targets.map((F,i)=>ports(z.sources[ix[i]],F,Q));
let sgn=[1,-1,1,-1],choice=null;
for(let a=1;a<13;a++)for(let b of [1,5,7,11]){let phase=ps.reduce((n,p,i)=>n+sgn[i]*(a*p[0]/Q+b*log.get(p[1])/12),0),re=Math.cos(2*Math.PI*phase);if(re>0.01&&!choice)choice={oldCommonAdditive:a,oldCommonMellin:b,oldRealCurl:re}}
if(!choice||new Set(z.assignedPrimeNames).size!==4)throw Error("missing positive old curl");
console.log(JSON.stringify({...z,oldPorts:ps,...choice,note:"finite old active witness, not the asymptotic excess or the 361-order old screen"}));