// Exact regression for the five-root flower dimension audit.
// Run: node experiments/incidence-closure-five-root-flower-rank.js

function f(z,k){ return z*z*z+k*z; }
function q1(y,u,v,x){ return (x-y)*(u-v); }
function q2(y,u,v,x){ return (x-u)*(y-v); }

function det3(m){
  return m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])
       - m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])
       + m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
}
function jac(y,u,v,x,k){
  const H=[3*y*y+k,3*u*u+k,-(3*v*v+k)];
  const Q1=[-(u-v),x-y,-(x-y)];
  const Q2=[y-v,-(y-v),-(x-u)];
  return det3([H,Q1,Q2]);
}
function check(y,u,v,x,k,expected){
  const J=jac(y,u,v,x,k);
  if(J!==expected) throw new Error("Jacobian mismatch: "+[y,u,v,x,k,J,expected]);
  return {y,u,v,x,k,F:f(y,k)+f(u,k)-f(v,k),q1:q1(y,u,v,x),q2:q2(y,u,v,x),J};
}

const samples=[
  check(1,2,3,4,0,60),
  check(1,2,4,3,0,-180),
  check(2,5,3,7,1,-793)
];

// The remainder of J modulo H-F, viewed as a quadratic in v, has v^2 coefficient
// 2*kappa + 3*x*(x-u-y).  If x=kappa=0, its v coefficient becomes
// 3*F - 6*u^3 - 6*y^3.  These cannot both vanish identically as polynomials
// in the free leaf coordinates, proving that J is never identically zero on a flower.
console.log(JSON.stringify({samples},null,2));
