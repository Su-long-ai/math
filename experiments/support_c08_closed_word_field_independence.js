/* Original fixed-level physical graph word with exact four leading independent fields.
 * Run: node experiments/support_c08_closed_word_field_independence.js */
function test(){
 const ok=(x,y)=>{if(!x)throw Error(y);};
 const f=x=>x**3n, fp=x=>3n*x*x;
 const md=(x,p)=>(x%p+p)%p;
 const p=263n,t0=215397n;
 const [r,rr,s,ss,u,uu]=[
 [2n,94n,67n,68n],[3n,83n,41n,66n],[4n,61n,10n,22n],
 [4n,139n,49n,133n],[5n,60n,6n,8n],[5n,90n,12n,80n]];
 const records=[r,rr,s,ss,u,uu], A=[...new Set(records.flat())];
 const level=([a,b,c,d])=>f(a)+f(b)-f(c)-f(d);
 ok(A.length===22 && s[0]===ss[0] && u[0]===uu[0] && s[0]!==u[0],
    "six original records share only their two intended graph boundaries");
 ok(records.every(x=>level(x)===t0)&&t0===819n*p,"actual fixed original p,t0");
 ok(new Set(A.map(x=>md(f(x),p))).size===22&& new Set(A.map(x=>md(fp(x),p))).size===22
    && !A.some(x=>A.some(y=>md(f(x)+f(y),p)===0n)),"globally actual clean p-score, sign and derivative");
 const colors=records.map(([a,b,c,d])=>md(f(a)-f(c),p));
 ok(new Set(colors).size===6&&records.every(([a,b,c,d],i)=>md(f(d)-f(b),p)===colors[i]),
    "six original home colors and true p pairing");
 const Ns=colors.map(g=>A.reduce((q,x)=>q+BigInt(A.filter(y=>y!==x&&md(f(x)-f(y),p)===g).length),0n));
 ok(Ns.every(x=>x>0n),"actual original row weights");
 const denom=Ns[0]**2n*Ns[1]**2n*Ns.slice(2).reduce((a,b)=>a*b,1n);

 const tuples=[[r,s,0],[r,u,1],[rr,ss,0],[rr,uu,1]];
 const R=(x,y)=>x*x+x*y+y*y;
 function leg(n,p){const a=md(n,p);if(!a)return 0;for(let j=1n;j<p;j++)if(md(j*j,p)===a)return 1;return -1;}
 let quartics=0;
 const fields=tuples.map(([left,right,i])=>{
   const x=left[0],y=left[2+i],a=right[0],v=right[2];
   ok(new Set([...left,...right]).size===8,"each original weight belongs to an actual endpoint-disjoint atom");
   const H=y-x+a,Q=y*y-x*x+a*a,S= y**3n-x**3n+a**3n;
   const D=[9n*Q*Q-12n*S*H,12n*S,-18n*Q,12n*H,-3n];
   const j=x-y,q=a-v,t=f(x)-f(y)-f(a)+f(v);
   ok([j,q,t,j-q,a-x,v+x,(a-x)*R(v,y)-(v-y)*R(a,x),
       j*j*R(a,v)-(f(x)-f(y))*q].every(x=>md(x,p)!==0n),"live graph and physical quotient charts");
   const result=D.reduceRight((a,b)=>a*v+b,0n);
   ok(result===9n*(x*x-y*y-a*a+v*v)**2n-12n*t*(j-q),"actual leading discriminant in either sign order");
   for(const z of [0n,1n,15n,1122n]){
    const jj=y-x,bb=a-x,J=jj*bb,w=z-H;
    ok(D.reduceRight((a,b)=>a*z+b,0n)===-3n*(w**4n-12n*J*w*w-12n*J*(jj+bb)*w-12n*J*J),"exact true outer-root quartic");
    quartics++;
   }
   ok((Q-a*a)/(H-a)===x+y&&H-a===y-x,"actual first two row coefficients decode the true source chord");
   return result;
 });
 const testPrimes=[5n,11n,17n,37n];
 const rows=testPrimes.map(p=>fields.map(d=>leg(d,p)));
 const modes=Array.from({length:15},(_,i)=>i+1);
 ok(modes.every(i=>rows.some(r=>r.reduce((b,x,j)=>(i>>j&1)?b*x:b,1)===-1)),
    "four exact true leading quadratic classes independent in the same closed word");
 return {physicalRoots:A.length,exactOriginalLevel:Number(t0),oldColors:colors.map(Number),
         physicalRowCounts:Ns.map(Number),actualWordWeight:"1/"+denom,
         actualLeading:fields.map(String),probeSigns:rows,quartics};
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)
 console.log(test());
