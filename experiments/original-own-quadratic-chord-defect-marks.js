// Integer checks of the quadratic-zero decoder and a genuinely different-mark pair.
const ck=(x,s)=>{if(!x)throw Error(s);},P=(a,k)=>a**3+k*a;
let identities=0,zero=0,lifts=0;for(const k of [0,3,-2])for(const l of [0,1,11])for(let a=1;a<=23;a++)for(let v=1;v<=23;v++)for(let b=1;b<=23;b++)for(let u=1;u<=23;u++){
const t=P(a,k)+P(v,k)-P(b,k)-P(u,k),D=a+v-b-u,Q=a*a+v*v-b*b-u*u,m=Q+l*D;
ck(4*t===D**3+4*k*D-3*D*(2*a-D)*(2*v-D)+6*(b+u)*Q,'all-row exact identity');identities++;
if(!m&&t){const [A,V,B,U]=[a,v,b,u].map(x=>2*x+l),d=A+V-B-U,K=3*l*l+4*k,T=8*t;
ck(d!==0&&2*T%d===0,'first divisor');let prod=d**3+4*K*d-4*T;ck(prod!==0&&prod===3*d*(2*A-d)*(2*V-d),'second divisor');let w=2*A-d;ck(w&&Number.isInteger(prod/(3*d*w))&&(d+prod/(3*d*w))/2===V,'expose partner');ck(A*A+V*V===B*B+U*U,'equal shifted squares');const ss=A+V-d,pp=(ss*ss-A*A-V*V)/2;ck(ss===B+U&&pp===B*U,'last pair');zero++;lifts++;}}
const R=[[4,45,7,43],[6,118,61,112]],h=11339;
for(const [a,v,b,u] of R){ck(P(a,0)+P(v,0)-P(b,0)-P(u,0)===h,'true level');}
const M=R.map(([a,v,b,u])=>a*a+v*v-b*b-u*u);const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(!(x%d))return false;return true;};const pf=x=>{let v=[];for(let d=2;d<=Math.abs(x);d++)if(x%d===0&&prime(d))v.push(d);return v;};const names=M.map(pf);
ck(names[0].some(v=>!names[1].includes(v))&&names[1].some(v=>!names[0].includes(v)),'independent names');ck(zero>30,'empty');console.log(JSON.stringify({exact_identities:identities,nonzero_level_zero_quadratic_rows:zero,decoded:true,real_level:h,real_second_defects:M,actual_available_prime_marks:names}));

const ls=[1,6,12],banks=[[71,137,131],[107,113,263]],Xs=R.flat(),mod=(z,p)=>(z%p+p)%p;
let native=0;
for(let i=0;i<2;i++)for(let k=0;k<ls.length;k++){
 const [a,v,b,u]=R[i],l=ls[k],p=banks[i][k],d0=a+v-b-u,Q=a*a+v*v-b*b-u*u;
 ck((Q+l*d0)%p===0&&d0%p&&h%p,'actual row prime');
 for(const vals of [Xs,Xs.map(z=>z**3)])for(let j=0;j<8;j++){ck(vals[j]%p,'zero');for(let z=0;z<j;z++)ck((vals[j]-vals[z])%p&&(vals[j]+vals[z])%p,'ambient alias');}
 const [A,V,B,U]=[a,v,b,u].map(z=>2*z+l),d=2*d0,K=3*l*l;
 ck(d%p&&(2*A-d)%p&&(2*V-d)%p,'native nonzero factors');
 ck(mod(3*d*(2*A-d)*(2*V-d),p)===mod(d**3+4*K*d-32*h,p),'native hyperbola');native++;
}
console.log(JSON.stringify({same_original_eight:Xs,level:h,fixed_projections:ls,actual_own_mark_names:banks,signed_ambient_checks:true,native_hyperbolas:native}));