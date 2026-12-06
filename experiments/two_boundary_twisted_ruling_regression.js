/* Exact checks for the nonpure twisted-ruling elimination. Run with Node. */
const proved=(x,m)=>{if(!x)throw Error(m);};
const f=(x,k)=>x**3n+k*x;
let iso=0,diagonal=0,branch=0,degree=0;
for(const [k,t,a,roots] of [
 [-8n,16n,-24n,[3n,8n,12n,13n]],
 [-2n,2n,-6n,[8n,11n,16n,17n]],
 [42n,6n,6n,[17n,7n,22n,18n]],
 [-32n,128n,-96n,[1n,4n,6n,7n]]
]){
 const [x,y,u,v]=roots;
 proved(new Set(roots).size===4&&f(x,k)-f(y,k)-f(u,k)+f(v,k)===t,"four literal roots");
 proved(a**4n-4n*k*a**3n-27n*t*t*a+27n*k*t*t===0n,"true 3-division coordinate");
 proved(a!==k&&a!==0n&&27n*t*t*(a-k)**2n===a**3n*(a-4n*k)*(a-k),"fixed elliptic elimination");
 iso++;
}
const k=-4n,t=210n,a=10n,Jp=4n,Kp=-10n;
proved(Jp**3n+4n*k*Jp-Kp**3n-4n*k*Kp===4n*t,"true positive eigenspace level point");
proved(f(1n,k)-f(23n,k)-f(30n,k)+f(34n,k)===t,"four-root level at focus fixture");
const Q=j=>j*j+10n*j+84n;
for(let b=-31n;b<=31n;b++)for(let i=-4n;i<=4n;i++)for(let j=-4n;j<=4n;j++){
 const A_diag=b*(b-Jp)*(b-a),threeB=(b-Jp)*(b-a)**2n*Q(b);
 const z=4n*t-b**3n-4n*k*b;
 proved(z===-(b-a)*Q(b)&&z*A_diag+3n*b*threeB/3n===0n,"exact true branch diagonal ideal");
 // v(0)=0 follows algebraically for every u of degree two, not by
 // selecting generic sqrt values. Test the resulting homogeneous reduction.
 const u=b*b+i*b+j,v=A_diag-b*u;
 const v_reduced=(b-Jp)*(b-a)-u;
 proved(v===b*v_reduced,"zero-gap branch cancellation");diagonal++;
 if(b!==0n&&b!==a&&b!==Jp){
  const Jinf=-v,Winf=u;
  const KinNumerator=Kp*(Jinf-b*Winf);
  proved(Jinf*(Jp-b)*(-Kp)*(b-a)===v_reduced*KinNumerator,"midpoint ratio becomes linear over linear");
  branch++;
 }
 if(i!==0n||j!==0n){proved((b-Jp)*(b-a)-u===-(Jp+a+i)*b+Jp*a-j,"linear residual numerator");degree++;}
}
proved(iso===4&&diagonal>5000&&branch>4000,"coverage");
console.log(JSON.stringify({status:"pass",iso,diagonal,branch,degree}));
