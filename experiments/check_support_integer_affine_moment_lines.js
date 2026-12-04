// node experiments/check_support_integer_affine_moment_lines.js
"use strict";
const A=(v,m)=>{if(!v)throw Error(m);};

const ps=[5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127];
const gcdInt=(a,b)=>b?gcdInt(b,a%b):Math.abs(a);
function H(a,b){let c=[b*b*b,3*a*b*b,3*a*a*b,a*a*a],h=[...c,0,0,0];for(let i=0;i<=3;i++)h[i+3]+=c[i];h[3]-=(a+b)**3;return h;}
function local(a,b,p){
 const m=x=>((x%p)+p)%p,trim=a=>{let i=a.length;while(i&&!a[i-1])i--;return a.slice(0,i);};
 const inv=new Map;for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(m(i*j)===1){inv.set(i,j);break;}
 const F=trim(H(a,b).map(m));if(F.length!==7)return false;
 const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j]);return trim(c);}
 const rem=(a,b)=>{let c=[...a],l=b.length-1,w=inv.get(b[l]);for(let i=c.length-1;i>=l;i--)if(c[i]){const v=m(c[i]*w);for(let j=0;j<=l;j++)c[i-l+j]=m(c[i-l+j]-v*b[j]);}return trim(c);};
 const gcd=(a,b)=>b.length?gcd(b,rem(a,b)):a;
 if(gcd(F,trim(F.slice(1).map((x,i)=>m(x*(i+1))))).length!==1)return false;
 const power=(a,t)=>{let q=[1];while(t){if(t%2)q=rem(mul(q,a),F);a=rem(mul(a,a),F);t=Math.floor(t/2);}return q;};
 let x=[0,1], D=[];
 for(let k=1;k<=3;k++){x=power(x,p);let y=[...x];y[1]=m((y[1]||0)-1); y[0]=y[0]||0;D.push(gcd(F,trim(y)).length-1);}
 const d1=D[0],d2=(D[1]-d1)/2,d3=(D[2]-d1)/3;
 return d3===0&&d1<3&&!(d1&&d2);
}

function run(){
 let certified=0,formChecks=0,homogeneous=0;
 for(let a=1;a<=60;a++)for(let b=-60;b<=-1;b++)if(a+b&&gcdInt(a,b)===1){
   A(ps.some(p=>local(a,b,p)),"opposite sampled slope has modular certificate ruling out degree three factor");
   certified++;
 }
 for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++)if(a&&b&&a+b){
  for(let y=-6;y<=6;y++)for(let u=-6;u<=6;u++)if(y&&u&&y!==u&&gcdInt(y,u)===1){
   const l=a*y+b*u,n=(a+b)*y*u;if(!l)continue;
   const r=[l*y,l*u,n], d=gcdInt(l,n),Y=r[0]/d,U=r[1]/d,V=r[2]/d;
   A(d&&Math.abs(a*b*(a+b))%d===0,"homogeneous denominator divides fixed slope product");
   A(Number.isInteger(Y)&&Number.isInteger(U)&&Number.isInteger(V)&&gcdInt(gcdInt(Y,U),V)===1,"primitive true integer homogeneous lift");
   A(a*Y*(V-U)+b*U*(V-Y)===(a*Y+b*U)*V-(a+b)*Y*U,"literal affine relation");
   A(Y*(V-U)-U*(V-Y)===V*(Y-U),"opposite-slope exact product");
   A(((l*y)**3+(l*u)**3-n**3)===H(a,b).reduce((s,c,i)=>s+c*y**i*u**(6-i),0),"actual homogeneous sextic pullback");
   A((Y**3+U**3-V**3)*d**3===(l*y)**3+(l*u)**3-n**3,"primitive lift homogeneous rescaling");
   if(Y!==0&&U!==0&&V!==0)A(Y**3+U**3!==V**3,"sampled private sextic level nonzero");
   formChecks++;homogeneous++;
  }
 }
 const x=11,kappa=7,f=t=>t**3+kappa*t;
 let pts=[],roots=new Set([x]);
 for(const [y,u,v] of [[2,12,9],[1,19,18]]){
   roots.add(y);roots.add(u);roots.add(v);
   const Y=x-y,U=x-u,V=x-v,g=t=>t**3-3*x*t*t+(3*x*x+kappa)*t;
   const D=f(x)-f(y)-f(u)+f(v),q1=Y*(V-U),q2=U*(V-Y);
   A(D===366&&g(Y)+g(U)-g(V)===D&&129*q1+17*q2===3602,"fully private actual two-triple moment-line witness");
   pts.push([q1,q2]);
 }
 A(roots.size===7&&f(x)-366===1042&&f(9)<1042&&1042<f(10),"true non-rational-root Picard sector fixture");
 A(formChecks>3000&&certified>2000,"nonvacuous finite regression");
 return {formChecks,homogeneous,certified,fixture:pts};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
