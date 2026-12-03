/* Exact (C,g) polynomial-norm regression for genuine A01 completions. */
const F=(x,p)=>((x%p)+p)%p;
function ok(x,y){if(!x)throw new Error(y);}
function pow(x,k,p){let z=1;while(k){if(k&1)z=F(z*x,p);x=F(x*x,p);k>>=1;}return z;}
function det(B,p){
  let z=1,n=B.length;
  for(let i=0;i<n;i++){
    let j=i;while(j<n && !B[j][i])j++; if(j===n)return 0;
    if(j!==i){[B[i],B[j]]=[B[j],B[i]];z=F(-z,p);}
    const c=B[i][i], v=pow(c,p-2,p);z=F(z*c,p);
    for(let h=i+1;h<n;h++) if(B[h][i]){
      const k=F(B[h][i]*v,p);
      for(let l=i+1;l<n;l++) B[h][l]=F(B[h][l]-k*B[i][l],p);
      B[h][i]=0;
    }
  }
  return z;
}
function pack(x){return x[0]+3*x[1]+9*x[2]+27*x[3];}
const bases=Array.from({length:81},(_,i)=>[i%3,Math.floor(i/3)%3,Math.floor(i/9)%3,Math.floor(i/27)]);
function norm(p,[a,b,c,d],C,g,A,B,k,t){
  const values=[t,t-g,C-t+g,C-t], ia=pow(a,p-2,p);
  // At each coordinate q^3 = ((value-d)-bq²-cq)/a.
  const red=values.map(v=>{
    const r=[[[1,0,0]],[[0,1,0]],[[0,0,1]]].map(a=>a[0]);
    r.push([F((v-d)*ia,p),F(-c*ia,p),F(-b*ia,p)]);
    r.push([F(r[3][2]*r[3][0],p),F(r[3][0]+r[3][2]*r[3][1],p),F(r[3][1]+r[3][2]*r[3][2],p)]);
    return r;
  });
  const H = A=>[[A,0,0], [2*b,1,0],[3*a,2,0], [2*b,0,1],[3*a,0,2]];
  const matrix=Array.from({length:81},()=>Array(81).fill(0));
  for(let col=0;col<81;col++){
    const u=bases[col];matrix[col][col]=F(-k,p);
    for(const [v,i,j] of H(-A)) for(const [w,x,y] of H(-B)){
      const h=[i,x,y,j], z=F(v*w,p);
      if(!z)continue;
      const rr=h.map((t,i)=>red[i][u[i]+t]);
      for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)for(let l=0;l<3;l++){
        const v=F(z*rr[0][i]*rr[1][j]*rr[2][k]*rr[3][l],p);
        if(v){const r=pack([i,j,k,l]);matrix[r][col]=F(matrix[r][col]+v,p);}
      }
    }
  }
  return det(matrix,p);
}
function run(p,co,C,g,A,B){
  const [a,b,c,d]=co,P=x=>F(a*x**3+b*x*x+c*x+d,p),pot=(x,y)=>F(3*a*(x*x+y*y)+2*b*(x+y),p);
  const rs=Array.from({length:p},()=>[]);
  for(let x=0;x<p;x++)rs[P(x)].push(x);
  // Find a genuinely distinct selector completion with nonzero factors.
  let example;
  for(let t=0;t<p&&!example;t++)for(const x of rs[t])for(const y of rs[F(t-g,p)])for(const z of rs[F(C-t+g,p)])for(const w of rs[F(C-t,p)]){
    if(new Set([x,y,z,w]).size===4){
      const k=F((pot(x,w)-A)*(pot(y,z)-B),p);
      if(k){example={t,k,roots:[x,y,z,w]};}
    }
  }
  ok(example,'real selector completion');
  const e=example;
  ok(norm(p,co,C,g,A,B,e.k,e.t)===0,'actual completion roots the norm');
  const values=[];
  for(let t=0;t<=109;t++)values.push(norm(p,co,C,g,A,B,e.k,t));
  for(let j=0;j<108;j++)for(let i=0;i<109-j;i++)values[i]=F(values[i+1]-values[i],p);
  ok(values[0]!==0 && values[1]===values[0],'actual degree 108 and no 109th difference');
  return {p,...e,d108:values[0]};
}
const result=[run(127,[1,0,0,0],31,19,11,79),run(131,[2,5,3,-1],47,5,92,74)];
console.log(JSON.stringify(result));
