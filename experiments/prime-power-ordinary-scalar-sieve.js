// node experiments/prime-power-ordinary-scalar-sieve.js; all arithmetic exact.
const mod=(a,q)=>(a%q+q)%q;
function powers(M,D0){let d=[];for(let p=5;p<=4*M;p++)if(!Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,i)=>i+2).some(i=>p%i===0)){for(let q=p;q<=4*M;q*=p)if(q>=D0)d.push([p,q]);}return d}
function certify(A,k,D0){let R=new Map,U=new Map,bins=Array(6).fill(0),witness={};const f=x=>x**3+k*x,add=(m,k)=>m.set(k,(m.get(k)||0)+1),M=Math.max(...A.map(Math.abs)),P=powers(M,D0);
 for(let x of A)for(let y of A)for(let u of A)for(let v of A){let z=f(x)+f(y)-f(u)-f(v),h=x+y-u-v;add(R,z);if(!z||!h)continue;let good=false;
  for(let [p,q]of P){if(h%q||z%q)continue;good=true;let a=x-u,b=x-v,c=x+y;
    if(mod(z-3*c*a*b,q)!==0)throw 'Taylor factor';let pvals=[a,b,c].filter(t=>!mod(t,p)).length;
    let cl,tuple;if(!mod(a,q)){cl=0;if(mod(y-v,q))throw 'mate'}else if(!mod(b,q)){cl=1;if(mod(y-u,q))throw 'mate'}else if(!mod(c,q)){cl=2;if(mod(u+v,q))throw 'reflected mate'}else{
      if(pvals<2)throw 'bad p-adic sort';
      if(!mod(a,p)&&!mod(b,p)){cl=3;tuple=[x,y,u,v]}else if(!mod(a,p)){cl=4;tuple=[x,-v,u,-y]}else{cl=5;tuple=[x,-u,v,-y]}
      if(new Set(tuple.map(j=>mod(j,p))).size!==1)throw 'not clustered';
      const [i,j,l,m]=tuple;if(i+j-l-m!==h||f(i)+f(j)-f(l)-f(m)!==z)throw 're-sign';}
    bins[cl]++;witness[cl]??=[p,q,x,y,u,v,h,z];
  }if(good)add(U,z)}
 const e=[...R.values()].reduce((s,x)=>s+x*x,0),cross=[...U].reduce((s,[t,x])=>s+x*R.get(t),0),both=[...U.values()].reduce((s,x)=>s+x*x,0);return [k,A.length,e,cross,both,bins,witness];
}
let result=[certify([-2,1,2,3,6,7,11,16,23,28,41,53],0,25),certify([-38,-20,-15,-2,1,2,3,6,7,11,16,23,28,41,53],-3,25)];console.log(JSON.stringify(result));