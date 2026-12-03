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
  let found=[],tested=0,paired=0;
  for(let [a,b,c] of [[1,0,0],[2,1,-3]]){
    let byT=new Map(),ans;
    outer:for(let i=1;i<=27;i++)for(let j=i+1;j<=27;j++)for(let k=1;k<=27;k++)for(let l=k+1;l<=27;l++){
      let x=[i,j,k,l];if(new Set(x).size!==4)continue;let v=bare(x,a,b,c);tested++;if(!v.t||!v.nonCM)continue;
      let pr=primes.filter(p=>p<=31&&!mod(v.t,p)&&mod(v.K,p));if(!pr.length)continue;
      let old=byT.get(v.t)||[];
      for(let w of old){if(new Set([...x,...w.x]).size!==8||w.K===v.K||w.jn*v.dn===v.jn*w.dn)continue;
        let p=pr.find(p=>mod(w.K,p));if(!p)continue;for(let q of primes){if(q<17||q===p||!mod(v.t,q)||!mod(v.K,q)||mod(v.K-w.K,q)||v.dn%BigInt(q)===0n)continue;
          paired++;let o1=ord(v,q),o2=ord(w,q);if(o1<=12||o2<=12)continue;
          let ell=primes.find(h=>h!==p&&h!==q&&trace(v,h)!==null&&trace(w,h)!==null&&Math.abs(trace(v,h))!==Math.abs(trace(w,h)));
          if(!ell)continue;ans={P:[a,b,c],x:v.x,y:w.x,t:v.t,K:[v.K,w.K],p,q,marked_orders:[o1,o2],nonisogeny_prime:ell,good_traces:[trace(v,ell),trace(w,ell)]};break outer}
      } old.push(v);byT.set(v.t,old);
    }
    if(!ans)throw Error('no two actual rank/isogeny certified diagrams');found.push(ans);
  }return {tested_raw_quartets:tested,matched_smooth_quartic_pairs:paired,fixtures:found}
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));