'use strict';function test(){
const mod=(x,p)=>(x%p+p)%p,ck=(v,s)=>{if(!v)throw Error(s)},stats=[];let nH=0,live=0,maxD=0,maxWhole=0;
for(let p of [17,23,29,31,41,43])for(let k of [0,-1,2]){const I=Array(p).fill(0);for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a*b%p===1)I[a]=b;const f=x=>mod(x*x*x+k*x,p),cube=x=>mod(x**3,p),R=(a,b)=>mod(a*a+a*b+b*b+k,p),sy=x=>Math.min(mod(x,p),mod(-x,p));
 const cards=Array.from({length:p},()=>[]);for(let x=0;x<p;x++)for(let y=0;y<p;y++){let G=mod(f(x)-f(y),p);if(G&&x!==y&&x&&y)cards[G].push([x,y]);}
 function port(x,y,a,b){const j=mod(x-y,p),q=mod(a-b,p),G=mod(f(x)-f(y),p),D=mod(f(a)-f(b),p),U=mod(f(a)-f(x),p),V=mod(f(b)-f(y),p),r=mod(a-x,p),s=mod(b-y,p),h=mod(j-q,p);
 let raw=mod(r*R(b,y)-s*R(a,x),p),nn=mod(mod(j*j,p)*R(a,b)-G*q,p),theta=mod(U*nn*I[mod(j*G*raw,p)],p);
 return r*s*h*G*D*U*V*raw*nn?{D,G,U,V,z:mod(r*I[h],p),theta}:null;}
 let done=0;cand:for(let G=1;G<p;G++)for(const [x,y] of cards[G])for(const [v,u] of cards[G]){
 const src=[x,y,v,u];if(new Set(src.map(sy)).size!==4||new Set(src.map(z=>sy(f(z)))).size!==4||src.some(z=>!f(z)))continue;
 if([v,u].some(z=>[x,y].some(w=>sy(cube(z))===sy(cube(w)))))continue;
 let whole=new Map;for(let D=1;D<p;D++)if(D!==G){const layers=new Map;for(const [a,b] of cards[D]){let top=port(x,y,a,b);if(!top)continue;for(const [B,W] of cards[D]){let bot=port(v,u,B,W),fw=port(u,v,W,B);if(!bot||!fw)continue;
 let H=mod((G-D)*(1+top.z+fw.z),p),Q=mod(G*I[D]*fw.V*I[fw.U]*top.theta*fw.theta,p);
 ck(H===mod((G-D)*(top.z-bot.z),p)&&Q===mod(-G*I[D]*top.theta*bot.theta,p),'literal slopes and Q orientation');nH++;
 let key=H*p+Q;layers.set(key,(layers.get(key)||0)+1);whole.set(key,(whole.get(key)||0)+1);live++;
 }}for(let t of layers.values())maxD=Math.max(maxD,t);}for(let t of whole.values())maxWhole=Math.max(maxWhole,t);
 if(++done===4)break cand;}stats.push([p,k,done]);}
return {actualOriginalHAndQChecks:nH,liveTests:live,maxSingleDFibre:maxD,maxPooledFibre:maxWhole,testedSourceCases:stats};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(test()));