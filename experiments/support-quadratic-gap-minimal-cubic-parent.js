'use strict';
const ok=(b,l)=>{if(!b)throw Error(l)};
let weights=0,involution=0,defects=0;
for(const p of [31,101,103]){
 const m=x=>(x%p+p)%p;
 const inv=x=>{let a=1,e=p-2,b=m(x);ok(b!==0,"inv");while(e){if(e&1)a=m(a*b);b=m(b*b);e>>=1}return a};
 for(let i=0;i<7000;i++){
  const J=m(17*i+1),z=m(7*i+3),t=m(11*i+3),k=m(13*i+1),kap=m(37*i+7);
  const L=(u)=>m(-3*u*J+3*u*u+kap);
  ok(L(z)===L(m(J-z)),"signed head involution");
  involution++;
  if(!J)continue;
  const W=m(J*J+L(z)),g=m(J*W),h=m(g-t);
  let a=m(23*i+1),c=m(31*i+7),d=m(5*i+2),e=m(19*i+3),f=m(29*i+13),H0=m(17*i+9);
  if(!f)continue;
  const P=m(c+H0*J),Q=m(a*J-d-f*W),Y=m(Q-2*e*P*J*inv(f));
  const R=m(4*e*P*inv(f)*(a*J*J-d*J-f*t-e*P*J*J*inv(f)));
  ok(m(Q*Q+4*e*P*h)===m(Y*Y+R),"extended head-independent quadratic completion");
  // Direct cofactor substitution of the minimal biquadratic.
  const S=m(9*i+2),t2=m(g-k*S);
  const value=m((H0*J*k+a*J+c*k-d)*J*k-f*g*k-e*(g-t2)*J);
  ok(value===m(J*k*(H0*J*k+a*J+c*k-d-f*W-e*S)),"six parameter physical cofactor equality");
  defects++;
 }
 for(let cut=0;cut<=7;cut++)for(let i=0;i<=3;i++)for(let a=0;a<=cut+4;a++)for(let b=0;b<=cut+4;b++){
  if(a+b<cut || a+2*b>cut+i)continue;
  const ea=a+b-cut;
  ok(ea>=0&&ea+b<=i,"normalized J,L total degree");
  for(const J of [1,2,4,7]){
   const L=m(11*J+3), H=m(J*L), lhs=m((J**a)*(H**b)*inv(m(J**cut)));
   ok(lhs===m((J**ea)*(L**b)),"normalized monomial evaluation");
  }
  if(i<=2&&cut>=3)ok(cut+ea-b>0,"forced parent coordinate factor");
  weights++;
 }
}
ok(weights&&defects,"actual regression active");
console.log(JSON.stringify({weights,involution,defects}));
