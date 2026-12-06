/* Exact genuine crossed-residual head quotient, good-prime torsion check. */
const ck=(t,m)=>{if(!t)throw Error(m);};
const f=(x,k)=>x*x*x+k*x;
const a=8,b=-2,c=-16,d=23,k=-4,A=0,B=-1195,t=8523;
const h=a+b+c+d,U=(3*(a*a+b*b+c*c+d*d)-h*h)/2;
ck(f(a,k)+f(b,k)+f(c,k)+f(d,k)===t&&U+A*h+B===0,"actual four roots and symmetric condition");
const r=a-A,C=a*a+A*a+B;
const l=(2*r*r+C-k)/3,m=-(r**3)-2*r*C/3+r*k+(t-f(a,k))/3,K=C+3*r*r;
const x=b+r,y=c+r,z=d+r,S=x+y+z;
ck(x*y*z===l*S+m&&3*(x*y+x*z+y*z)===S*S-r*S+K,"actual shifted cubic coordinates");
const F=(s,x,w)=>x*s*s-3*x*x*s+3*x**3-r*x*s*w+K*x*w*w-3*l*s*w*w-3*m*w**3;
ck(F(S,x,1)===0,"actual quotient point");
const D=[9*l*l,6*r*l+12*m,r*r+18*l-4*K,6*r,-3];
const rows=[];
for(const [p,want] of [[5,7],[7,9],[11,15]]){
 const mod=x=>((x%p)+p)%p;
 const inv=x=>Array.from({length:p-1},(_,i)=>i+1).find(i=>mod(i*x)===1);
 const trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a;};
 function rem(a,b){const c=a.slice();while(c.length>=b.length){let h=mod(c.at(-1)*inv(b.at(-1))),j=c.length-b.length;for(let i=0;i<b.length;i++)c[j+i]=mod(c[j+i]-h*b[i]);trim(c);}return c;}
 let q=D.map(mod),rD=D.slice(1).map((a,i)=>mod(a*(i+1)));
 while(rD.length){const n=rem(q,rD);[q,rD]=[rD,n];}
 ck(q.length===1&&q[0]!==0&&mod(3*l)!==0,"geometric smoothness via squarefree quartic");
 let count=0;
 for(let s=0;s<p;s++)for(let x=0;x<p;x++)if(mod(F(s,x,1))===0)count++;
 for(let x=0;x<p;x++)if(mod(F(1,x,0))===0)count++;
 if(mod(F(0,1,0))===0)count++;
 ck(count===want,"complete projective finite count");
 rows.push({p,count,gcd:q[0]});
}
console.log(JSON.stringify({status:"pass",rows}));
