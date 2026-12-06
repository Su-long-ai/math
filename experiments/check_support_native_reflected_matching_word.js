// Run: node experiments/check_support_native_reflected_matching_word.js
function ck(b,m){if(!b)throw Error(m);}
const mod=(x,p)=>(x%p+p)%p;
function inv(x,p){let e=p-2,r=1;x=mod(x,p);ck(x!==0,"unit inverse");for(;e;e>>=1,x=mod(x*x,p))if(e&1)r=mod(r*x,p);return r;}
function phi(P,Q,p){
 const [a,b]=[P[0],-P[1]],[c,d]=[Q[0],-Q[1]],f=x=>mod(x**3,p),C=(x,y)=>mod(x*x+x*y+y*y,p);
 const j=mod(a-b,p),k=mod(c-d,p),g=mod(f(a)-f(b),p);
 const U=mod(f(c)-f(a),p),N=mod(j*C(c,d)-k*C(a,b),p),D=mod((c-a)*C(d,b)-(d-b)*C(c,a),p);
 if(!U||!N||!D)return null;
 const truePhi=mod(U*N*inv(D,p),p);
 ck(truePhi===mod(-g*(j+k)*(c-a)*(d-b)*inv(j*k*(c-a+d-b),p),p),"literal reflected identity");
 return truePhi;
}
function quadraticWitness(P,P1,p){
 const [x,y]=P,[a,b]=P1;
 const Q=[[x,0],[0,y]];
 const add=([a,b],[c,d])=>[mod(a+c,p),mod(b+d,p)];
 const neg=([a,b])=>[mod(-a,p),mod(-b,p)];
 const nz=([a,b])=>a!==0||b!==0;
 const L=add(Q[0],Q[1]),C=add(Q[0],neg(Q[1]));
 const factors=([X,Y])=>[add(Q[0],neg([X,0])),add(Q[1],neg([Y,0])),add(C,neg([mod(X-Y,p),0])),add(L,[mod(X+Y,p),0]),L];
 ck(!nz(factors(P)[0])&&factors(P).slice(1).every(nz)&&mod(3*y*y,p)!==0,"private simple geometric zero on x map");
 ck(factors(P1).every(nz),"distinct rational anchor has all factors units at private zero");
}
let checks=0,pairings=0,geometric=0;
for(const p of [23,47,59,71])for(const s of [1,2,3]){
 const E=[];
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(mod(x**3+y**3,p)===s)E.push([x,y]);
 const list=[];
 for(let i=0;i<E.length;i++){
  const [x,y]=E[i],k=mod(x+y,p),C=mod(x-y,p);
  if(list.every(P=>P.k!==k&&P.k!==mod(-k,p)&&P.C!==C))list.push({i,k,C});
  for(let j=0;j<E.length;j++)if(i!==j){phi(E[i],E[j],p);quadraticWitness(E[i],E[j],p);geometric++;}
 }
 for(const A of list)for(const B of list)if(A.i!==B.i){ck(phi(E[A.i],E[B.i],p)!==null,"early keys give every strict native port");checks++;}
 for(let j=0;j<1000;j++){
  const a=list[j%list.length].i,b=list[(3*j+1)%list.length].i,c=list[(5*j+1)%list.length].i,d=list[(7*j+2)%list.length].i;
  if(a===b||c===d)continue;
  ck((phi(E[a],E[c],p)!==null&&phi(E[b],E[d],p)!==null)||(phi(E[a],E[d],p)!==null&&phi(E[b],E[c],p)!==null),"one horizontal assignment avoids partial matching of aliases");
  pairings++;
 }
}
const p=23,A=[[15,37],[9,48],[10,18],[5,40]],scores=A.map(([x,y])=>x**3+y**3);
ck(scores[0]-scores[1]===scores[2]-scores[3]&&scores[0]-scores[1]===-57293&&scores.every(v=>mod(v,p)===1),"native reflected true eight roots");
for(const [i,j] of [[0,1],[2,3],[0,2],[1,3],[0,3],[1,2]])ck(phi(A[i],A[j],p)!==null,"six strict reflected ports on genuine chart");
console.log("PASS "+checks+" selected strict ports, "+pairings+" tested horizontal bijections, "+geometric+" private geometric zero checks, exact eight-root fixture");
