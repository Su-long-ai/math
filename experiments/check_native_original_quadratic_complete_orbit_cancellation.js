// Same-t parity-orbit test of the original h=0 quadratic diagnostic. No statistical inference.
// For the entire 16-element orbit permute the positive and negative pair independently in each row.
// HC=H(sigma x,sigma y) and chi(H I)=chi(H HC)chi(k_x k_y); every reported orbit has H,HC,I units.
// node experiments/check_native_original_quadratic_complete_orbit_cancellation.js
function probe(p,n){const m=z=>(z%p+p)%p, f=x=>x**3,inv=Array(p).fill(0),leg=Array(p).fill(-1);leg[0]=0;for(let j=1;j<p;j++){leg[j*j%p]=1;let l=1;while(j*l%p!==1)l++;inv[j]=l;}
 if(new Set(Array.from({length:n},(_,i)=>[m(f(i+1)),m(-f(i+1))]).flat()).size!==2*n)throw Error('signed score injection');const D=new Map();for(let a=1;a<=n;a++)for(let v=a+1;v<=n;v++)for(let y=1;y<=n;y++)for(let b=y+1;b<=n;b++){let t=f(a)+f(v)-f(y)-f(b);if(!t||t%p||new Set([a,y,b,v]).size!==4)continue;if(!D.has(t))D.set(t,[]);D.get(t).push([a,y,b,v]);}
 function ori(x){let [a,y,b,v]=x;return [[a,y,b,v],[a,b,y,v],[v,y,b,a],[v,b,y,a]];}
 function R([a,y,b,v]){return {B:m(b-a),u:m(v-y),g:m(f(b)-f(a)),j:m(a-y),k:m(b-v),G:m(f(a)-f(y))};}
 function H(x,y){let d=m((x.B-y.B)*(x.u-y.u));if(!d)return 0;return m(m(y.g-x.g)*m(x.B*x.u-y.B*y.u)*inv[d]);}
 let hist={},wit=null,sums={};for(let [t,z] of D){for(let i=0;i<z.length;i++)for(let j=i+1;j<z.length;j++){
 let x=z[i],y=z[j];if(new Set([...x,...y]).size!==8)continue;let a=ori(x).map(R),b=ori(y).map(R),vals=[],trueVals=[];
 for(let u=0;u<4;u++)for(let v=0;v<4;v++){let h=H(a[u],b[v]),hc=H(a[u^1],b[v^1]);vals.push(leg[m(h*hc)]);trueVals.push(leg[m(h*hc)]*leg[m(a[u].k*b[v].k)]);}
 if(vals.includes(0))continue;let score=vals.reduce((a,b)=>a+b,0),orig=trueVals.reduce((a,b)=>a+b,0);hist[score]=(hist[score]||0)+1;sums[orig]=(sums[orig]||0)+1;if(!wit&&score===0&&orig===0)wit={t,x,y,vals,trueVals};
 }}return {p,n,hist,sums,wit};} const out=[probe(47,17),probe(53,19),probe(59,19)];for(const a of out)if(!a.wit||a.wit.vals.length!==16||a.wit.trueVals.some(z=>!z)||a.wit.vals.reduce((s,z)=>s+z,0)||a.wit.trueVals.reduce((s,z)=>s+z,0))throw Error('no exact balanced genuine orbit');if(typeof console!=='undefined')console.log(JSON.stringify(out));out;