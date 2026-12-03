'use strict';
function run(){
  const mod=(v,p)=>(v%p+p)%p;
  const primes=[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83];
  function inv(x,p){x=mod(x,p);for(let i=1;i<p;i++)if(i*x%p===1)return i;throw Error('bad inverse')}
  function bare(x,a,b,c){
    let [i,j,k,l]=x,L=i+j-k-l,U=i*i+j*j-k*k-l*l,V=i**3+j**3-k**3-l**3,t=a*V+b*U+c*L,K=(i-k)*(i-l)*(j-k)*(j-l),Y=3*a*U+2*b*L;
    if(12*K!==L**4+3*U**2-4*L*V)throw Error('raw resultant');
    let A=-3*a*a,C=4*b*b-12*a*c,D=12*a*t,E=36*a*a*K;
    if(Y**2!==A*L**4+C*L**2+D*L+E)throw Error('quartic mark');
    let [aa,cc,dd,ee]=[A,C,D,E].map(BigInt),I=12n*aa*ee+cc**2n,J=72n*aa*cc*ee-27n*aa*dd**2n-2n*cc**3n;
    let dn=4n*I**3n-J**2n,jn=6912n*I**3n;
    return {x,L,U,V,t,K,Y,A,C,D,E,I,J,dn,jn,nonCM:!!dn&&jn%dn!==0n};
  }
  function red(v,p){let f=mod(Number(v.I%BigInt(p)),p),g=mod(Number(v.J%BigInt(p)),p);
    return [mod(-27*f,p),mod(-27*g,p)]}
  function trace(v,p){if(v.dn%BigInt(p)===0n)return null;
    let [A,B]=red(v,p),sq={};for(let i=0;i<p;i++)sq[i*i%p]=(sq[i*i%p]||0)+1;let pts=1;
    for(let x=0;x<p;x++)pts+=sq[mod(x**3+A*x+B,p)]||0;return p+1-pts;}
  function ord(v,p){let {A,C,D,E,L,Y}=v;let X=mod(L,p),[a,c,d,e]=[A,C,D,E].map(z=>mod(z,p));
    if(v.dn%BigInt(p)===0n||!mod(Y,p))return 0;
    let h=mod((-8*a*c)*X**4+(-24*a*d)*X**3+2*(2*c*c-24*a*e)*X**2+4*c*d*X+3*d*d-8*c*e,p);
    let z=mod(3*h*inv(4*mod(Y,p)**2,p),p),[wa,wb]=red(v,p),val=mod(z**3+wa*z+wb,p);
    let y=0;while(y<p&&y*y%p!==val)y++;if(y===p)throw Error('physical Hessian not on Jacobian');
    let S=[z,y],T=S;for(let m=1;m<2*p+5;m++){if(!T)return m;
      let [u,w]=T;if(u===z&&mod(w+y,p)===0){T=null;continue}
      let slope=u===z?mod((3*u*u+wa)*inv(2*w,p),p):mod((y-w)*inv(z-u,p),p);
      let nx=mod(slope*slope-z-u,p);T=[nx,mod(slope*(u-nx)-w,p)];}
    throw Error('group order');
  }
  let found=[];
  for (let [a,b,c] of [[1,0,0],[2,1,-3]]){
    let rows = new Map(), best=null; let P=x=>a*x**3+b*x*x+c*x;
    outer:for(let j=2;j<=38;j++)for(let i=1;i<j;i++)for(let k=1;k<=38;k++)for(let l=k+1;l<=38;l++){
      let z=[i,j,k,l];if(new Set(z).size!==4)continue;
      let S=P(i)+P(j),t=S-P(k)-P(l);if(!t)continue;
      let pset=primes.filter(p=>p>=17&&t%p===0);if(!pset.length)continue;
      let K=(i-k)*(i-l)*(j-k)*(j-l),bucket=rows.get(t)||[];
      for(let other of bucket){let [w,S0,K0]=other;let H=S-S0,DK=K-K0;if(!H||!DK)continue;
        let small=primes.filter(r=>r<=31&&DK%r===0&&K%r!==0&&t%r!==0);if(small.length<2)continue;
        let all=[...z,...w];if(new Set(all).size!==8)continue;
        let separated=h=>new Set(all.map(k=>mod(k,h))).size===8;
        let p=pset.find(p=>H%p!==0&&separated(p)), q=primes.find(q=>q>=19&&H%q===0&&t%q!==0&&!small.includes(q)&&separated(q));if(!p||!q)continue;
        let x=bare(z,a,b,c),y=bare(w,a,b,c);if(!x.nonCM||!y.nonCM)continue;
        let marks=small.map(r=>[r,ord(x,r),ord(y,r)]).filter(k=>k[1]>2&&k[2]>2);
        if(marks.length<2)continue;
        let rank=primes.map(r=>[r,ord(x,r),ord(y,r)]).find(k=>k[1]>12&&k[2]>12);
        let sep=primes.find(r=>trace(x,r)!==null&&trace(y,r)!==null&&Math.abs(trace(x,r))!==Math.abs(trace(y,r)));if(!rank||!sep)continue;
        best={P:[a,b,c],x:z,y:w,t,H,actual_K:[K,K0],Kdiff:DK,p,q,physical_small_prime_order_pairs:marks,positive_rank_prime_orders:rank,nonisogeny_prime_and_traces:[sep,trace(x,sep),trace(y,sep)]};break outer;
      } bucket.push([z,S,K]);rows.set(t,bucket);
    }
    if(!best)throw Error('no smooth two-prime actual witness');found.push(best);
  }return found;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));