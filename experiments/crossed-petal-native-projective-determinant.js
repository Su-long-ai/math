
const Z=[24,33,51,19,10], R=[[15,54,6,-151389,89],[39,52,34,-95445,101],[58,23,36,40348,131],[64,66,73,107380,59]], F=160623, f=x=>x**3, mod=(x,p)=>((x%p)+p)%p,chk=(x,s)=>{if(!x)throw Error(s)},[a,b,x,c,d]=Z;
const vec=[],Ms=[];for(const [y,u,v,t,p] of R){chk(f(y)+f(u)-f(v)===F&&f(a)-f(b)-f(x)+f(y)===t&&f(c)-f(d)-f(u)+f(v)===t&&t%p===0,'true');
let roots=[a,b,x,c,d,y,u,v];for(const raw of [roots,roots.map(f)])chk(new Set(raw.map(z=>Math.min(mod(z,p),p-mod(z,p)))).size===8&&!raw.some(z=>z%p===0),'signed');
vec.push([(x-y)*(u-v),(x-u)*(y-v),y+u-v]);const A=BigInt(f(y)),B=BigInt(f(u));Ms.push([A*B,A,B,1n])}
const det=(m)=>m.length===1?m[0][0]:m[0].reduce((s,v,i)=>s+(i%2?-1n:1n)*v*det(m.slice(1).map(r=>r.filter((_,j)=>j!==i))),0n);
let d4=det(Ms);chk(d4!==0n,'nonprojective four actual recipients');let det3=[];for(let j=0;j<4;j++){let ps=vec.filter((v,i)=>i!==j).map(z=>[BigInt(z[0]),BigInt(z[1]),1n]);det3.push(String(det(ps)))}
let cols=0;for(let [,,,t,p] of R)for(let j=0;j<R.length;j++)for(let k=0;k<R.length;k++){if(j===k)continue;cols+=Number(vec[j][0]%p===vec[k][0]%p)}
console.log(JSON.stringify({F,physicalRoots:new Set([...Z,...R.flatMap(a=>a.slice(0,3))]).size,pivots:R.map(r=>r[4]),integerProductCoordinates:vec,threeProductDets:det3,pureScoreMobiusDet:String(d4),nativeTwinOffDiagonalCount:cols}))
