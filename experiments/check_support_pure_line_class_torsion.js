// Actual lower-column finite regression for Evertse--Silverman root-ratio hypotheses.
function run(){
 const check=(v,m)=>{if(!v)throw Error(m)},cube=(x)=>x*x*x;
 const xs=[5n,4n,10n],ys=[41n,43n,31n],zs=[22n,1n,37n],ss=[0n,-1n,5n],a=1n,b=-2n,x=xs[0],y=ys[0];
 const G=(s)=>cube(x+a*s)-cube(y+b*s);
 const [A,B,C,D]=[cube(a)-cube(b),3n*(x*a*a-y*b*b),3n*(x*x*a-y*y*b),cube(zs[0])];
 const poly=(s)=>((A*s+B)*s+C)*s+D;
 const disc=B*B*C*C-4n*A*C*C*C-4n*B*B*B*D-27n*A*A*D*D+18n*A*B*C*D;
 check(disc!==0n,'distinct geometric roots');for(let i=0;i<ss.length;i++){check(poly(ss[i])===cube(zs[i])&&poly(ss[i])===G(ss[i])+79444n,'actual plane')}
 // Primitive direction (1,4), origin (438,219), orientation minus.
 const Gs=s=>-cube(438n+s)+cube(219n+4n*s)+cube(438n)-cube(219n);
 for(let s=-20n;s<=20n;s++)check(Gs(s)===63n*s*s*(s+146n),'singular level, two rational roots');
 check(Gs(1n)===cube(21n),'genuine nonzero cube on singular column');
 let hits=0,tests=0;
 const powers=new Set;for(let z=-3500n;z<=3500n;z++)powers.add(String(cube(z)));
 for(let s=-400n;s<=400n;s++){const z3=Gs(s);if(!z3||!powers.has(String(z3)))continue;hits++;
    const f1=s,f2=s+146n;for(let p of [5n,11n,13n,17n,19n,23n,29n,31n,37n,41n]){
      const ord=t=>{let k=0;while(t%p===0n){t/=p;k++}return k};
      const e1=ord(f1),e2=ord(f2),ez=e1-e2;
      check(e1%3===0 && e2%3===0 && ez%3===0,'cube ideal');
      check(ord(146n)-e2===Math.min(0,ez),'1-ratio local gcd');tests++}}
 check(hits>0&&tests>0,'finite regression nonempty');
 return {disc:String(disc),actualSmooth:[...zs].map(String),singularHits:hits,localChecks:tests}
}
if(typeof module!=='undefined'&&require.main===module)console.log(run());
