// Finite-field certification for generic triple-image obstruction.
function run(p,E,b,c,verbose=false){
const mod=x=>((x%p)+p)%p,inv=x=>{x=mod(x);if(!x)throw Error('division by zero');let a=x,e=p-2,z=1;for(;e;e>>=1,a=mod(a*a))if(e&1)z=mod(z*a);return z};
const f=x=>mod(x*x*x+c*x),[a,y,A,Y]=E,j=mod(a-y),r=mod(A-Y),G=mod(f(a)-f(y)),L=mod(f(A)-f(Y)),C=mod(G-L);
let ks=[];for(let k=0;k<p;k++)if(mod(f(b)-f(b-k)-G)===0)ks.push(k);if(ks.length!==3||!r||!j||!C||!L||!G||j===r)return null;
const trim=x=>{while(x.length&&!x[x.length-1])x.pop();return x},add=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0)))),
sc=(a,x)=>trim(a.map(v=>mod(v*x))),sub=(a,b)=>add(a,sc(b,-1)),mul=(a,b)=>{let v=Array(Math.max(0,a.length+b.length-1)).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>v[i+j]=mod(v[i+j]+x*y)));return trim(v)};
function rem(a,b){let v=a.slice(),iv=inv(b.at(-1));while(v.length>=b.length){let z=mod(v.at(-1)*iv),d=v.length-b.length;for(let i=0;i<b.length;i++)v[d+i]=mod(v[d+i]-b[i]*z);trim(v)}return v}
function res(a,b,n=6,m=6){// numerical degree drops need homogenized Sylvester determinant
const d=n+m,M=Array.from({length:d},(_,u)=>Array.from({length:d},(_,v)=>u<m?(a[n-(v-u)]||0):(b[m-(v-u+m)]||0)));let det=1;
for(let q=0;q<d;q++){let k=q;while(k<d&&!M[k][q])k++;if(k===d)return 0;if(k!==q){[M[k],M[q]]=[M[q],M[k]];det=-det;}let piv=M[q][q];det=mod(det*piv);let iv=inv(piv);for(let l=q+1;l<d;l++){let t=mod(M[l][q]*iv);if(t)for(let h=q;h<d;h++)M[l][h]=mod(M[l][h]-t*M[q][h]);}}return det;}
function interp(v,x0=0){let out=[],base=[1],factorial=1;for(let k=0;v.length;k++){out=add(out,sc(base,mod(v[0]*inv(factorial))));base=mul(base,[mod(-x0-k),1]);factorial=mod(factorial*(k+1));v=v.slice(1).map((x,i)=>mod(x-v[i]));}return out;}
const one=[1],svar=[0,1],threeInv=inv(3),half=inv(2);
function Rh(k,i){const c0=mod(C*(j-r)),a3=mod(c0*k*r),a2=mod(-c0*k*k*(r+j)),a1=mod(c0*j*k*k*k),P=[mod(-i*inv(a3)),mod(a1*inv(a3)),mod(a2*inv(a3)),1],m=(a,b)=>rem(mul(a,b),P);
 const cinv=sc([P[1],P[2],1],-inv(P[0])),W=sc(m(sub(sub([mod(4*L)],m(m(svar,svar),svar)),sc(svar,4*c)),cinv),threeInv);
 const mm=(a,b)=>[add(m(a[0],b[0]),m(W,m(a[1],b[1]))),add(m(a[0],b[1]),m(a[1],b[0]))],ma=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],ms=(a,b)=>[sub(a[0],b[0]),sub(a[1],b[1])],ca=x=>[[mod(x)],[]],Z=[sc(svar,half),[half]],V=[sc(svar,-half),[half]];
 const D=mm(ma(ca(a-b-A),Z),ma(ca(y-b+k-Y),V)),N=ms(ca((b-a)*(b-k-y)),mm(ms(Z,ca(A)),ms(V,ca(Y))));
 const T=ma(ca(f(a)-f(A)-f(b)),ma(mm(mm(Z,Z),Z),mm(ca(c),Z))),TN=mm(T,N);
 function norm(q){const a=q,b=m(a,svar),c=m(b,svar);return mod((a[0]||0)*mod((b[1]||0)*(c[2]||0)-(b[2]||0)*(c[1]||0))-(a[1]||0)*mod((b[0]||0)*(c[2]||0)-(b[2]||0)*(c[0]||0))+(a[2]||0)*mod((b[0]||0)*(c[1]||0)-(b[1]||0)*(c[0]||0)));}
 return interp(Array.from({length:7},(_,h)=>{const u=ms(mm(ca(h),D),TN),q=sub(m(u[0],u[0]),m(W,m(u[1],u[1])));return mod(mod(mod(i*i)*mod(i*i))*i%p*norm(q));}));}
// Second independent sheet evaluator: two ordinary Sylvester determinants in raw Z and gap s.
function direct(k){
 const D0=mod(C*(j-r)), ac=mod(D0*k*r),bb=mod(-D0*k*k*(r+j)),cc=mod(D0*j*k*k*k),ia=inv(ac);
 function pw(a,n){let v=1;for(let t=0;t<n;t++)v=mod(v*a);return v;}const conv=mod(pw(3,15)*pw(ia,5));
 const FH=Array.from({length:7},(_,h)=>{const zvalues=Array.from({length:16},(_,s)=>{
 const lower=[mod(s*s*s+c*s-L),mod(-3*s*s),mod(3*s)];
 const den=mul([mod(a-b-A),1],[mod(y-b+k-Y-s),1]);
 const num=sub([mod((b-a)*(b-k-y))],mul([mod(-A),1],[mod(-s-Y),1]));
 const T=[mod(f(a)-f(A)-f(b)),mod(c),0,1];
 return res(lower,sub(sc(den,h),mul(num,T)),2,5);
 });return interp(zvalues);});
 return Array.from({length:146},(_,ii)=>{const ix=ii+1,Sp=[mod(-ix*ia),mod(cc*ia),mod(bb*ia),1];const hs=FH.map(M=>mod(res(Sp,M,3,15)*inv(conv)));return interp(hs);});}
 const cases=[[0,1],[0,2],[1,2]],rs=cases.map(()=>[]),RhTable=ks.map(()=>[]);for(let i=1;i<=146;i++){const pol=ks.map(k=>Rh(k,i));for(let z=0;z<3;z++)RhTable[z].push(pol[z]);for(let u=0;u<3;u++){let [a,b]=cases[u];rs[u].push(res(pol[a],pol[b]));}}
 for(let sh=0;sh<3;sh++){
 const raw=direct(ks[sh]);for(let z=0;z<146;z++)if(JSON.stringify(raw[z])!==JSON.stringify(RhTable[sh][z]))throw Error('raw determinants differ from cubic midpoint norm '+[sh,z,raw[z],RhTable[sh][z]]);
 }
 const RR=rs.map(v=>interp(v,1));if(RR.some(P=>P.length>145))throw Error('predicted degree 144 violated');const polys=RhTable.map(row=>Array.from({length:7},(_,h)=>interp(row.slice(0,18).map(p=>p[h]||0),1)));
 for(const row of polys)for(let h=0;h<=6;h++)if(row[h].length>16-h)throw Error('sheet degree bounds fail');
 function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a.length?sc(a,inv(a.at(-1))):[];}
 const ax0=polys.map(R=>trim(R.map(P=>P[0]||0)));const i0cert=ax0.map((Q,j)=>[Q.length-1,gcd(Q,add(ax0[(j+1)%3],ax0[(j+2)%3])).length-1]);
 const deriv=a=>a.slice(1).map((x,i)=>mod(x*(i+1)));let labels=[1,2,3,4,5,6,7,8,9,10].map(i=>{const v=RhTable.map(row=>row[i-1]).reduce(mul,[1]);return [i,v.length-1,gcd(v,deriv(v)).length-1]});let content=polys.map(R=>R.reduce(gcd).length-1);let sym=cases.map(()=>[]),Dh=ks.map(()=>[]),Di=ks.map(()=>[]);for(let I=1;I<=146;I++)for(let sh=0;sh<3;sh++){let z=RhTable[sh][I-1];Di[sh].push(res(z,deriv(z),6,5));}
 for(let H0=0;H0<180;H0++){let HP=polys.map(R=>{let zz=[],x=1;for(let t=0;t<R.length;t++){zz=add(zz,sc(R[t],x));x=mod(x*H0);}return zz;}); for(let sh=0;sh<3;sh++){let z=HP[sh];Dh[sh].push(res(z,deriv(z),15,14));} for(let z=0;z<3;z++)sym[z].push(res(HP[cases[z][0]],HP[cases[z][1]],15,15));}
 const sr=sym.map(v=>interp(v,0));const sg=sr.reduce(gcd);
 let syc=[];for(let q=0;q<3;q++){const y=sr[(q+1)%3],z=sr[(q+2)%3];syc.push(gcd(sr[q],add(mul(y,y),mul(z,z))).length-1);}
 const DH=Dh.map(v=>interp(v,0)),DI=Di.map(v=>interp(v,1));const sat=DI.map(x=>x.slice(6));
 const hSG=DH.map((x,z)=>gcd(x,add(DH[(z+1)%3],DH[(z+2)%3])).length-1);
 const iSG=sat.map((x,z)=>gcd(x,add(sat[(z+1)%3],sat[(z+2)%3])).length-1);
 const gg=RR.reduce(gcd); const rr=RR.map(x=>x.slice(6));const lambdas=[];for(let z=1;z<=6;z++){const hits=[];for(let a=0;a<3;a++)for(let c=0;c<3;c++)if(a!==c){const b=3-a-c;hits.push(gcd(rr[a],add(rr[b],sc(rr[c],z))).length-1);}if(hits.every(x=>x===0))lambdas.push(z);}const leadingAtZero=polys.map(z=>z[4][0]);return {p,E,b,c,ks,labels,content,i0cert,hSG,iSG,DH:DH.map(P=>[P.length-1,P.findIndex(x=>x)]),DI:DI.map(P=>[P.length-1,P.findIndex(x=>x)]),HDg:DH.reduce(gcd),IDg:DI.reduce(gcd),sg,syc,srdeg:sr.map(v=>v.length-1),sheetDegree:polys.map(R=>R.map(x=>x.length-1)),lambdas,leadingAtZero,pairDegree:RR.map(v=>v.length-1),pairOrder:RR.map(v=>v.findIndex(x=>x!==0)),gcd:gg,coeff:verbose?RR:undefined};}


const Adual=[-3,-3,-4,-5,-5,-5,-5,-5,-5,-5,-4,-3,-2,-1,0], Bdual=[7,7,8,9,9,10,11,11,11,11,11,11,11,11,11,11,11,11,11,10,9,8,7,6,5,4,3,2,1,0], W=[4,4,5,6,6,6,6,6,6,6,5,4,3,2,1,0];
if(2*Adual.reduce((a,b)=>a+b)+Bdual.reduce((a,b)=>a+b)!==138||!Adual.every((a,s)=>W.every((w,d)=>w<=a+Bdual[s+d])))throw Error('h-axis degree dual');
const output=[];
for(const [p,E,b,c] of [[1009,[3,15,33,34],43,0],[1009,[3,15,33,34],41,1],[1033,[7,2,11,4],46,0],[1033,[7,2,11,4],48,-1]]){
 const v=run(p,E,b,c),all=(x,t)=>x.every(z=>z===t);
 if(!v||!v.i0cert.every(x=>x.join()==='4,0')||!all(v.hSG,0)||!all(v.iSG,0)||!all(v.syc,0)||!all(v.srdeg,138)||!all(v.content,0)||!v.leadingAtZero.every(Boolean)||!v.DH.every(x=>x.join()==='130,0')||!v.DI.every(x=>x.join()==='125,6')||!v.lambdas.includes(1)||!all(v.pairDegree,144)||!all(v.pairOrder,6)||v.labels[0].join()!=='1,18,0')throw Error('failed full degree/open test '+JSON.stringify(v));
 output.push({p,E,b,c,sheets:v.ks,hBetween:v.srdeg,hWithin:v.DH,iWithin:v.DI,squarefreeAtUnit:v.labels[0],hExtraGCD:v.hSG,iExtraGCD:v.iSG});
}
const intFixtures=[
 [0,[75,60,77,63],5,2,[[9,1],[12,10]],71,205758,-611,[[10,50],[10,16]]],
 [0,[41,38,37,33],5,4,[[9,1],[12,10]],269,13988,-667,[[54,214],[228,214]]],
 [-1,[39,68,27,65],6,4,[[7,2],[11,10]],103,-255234,-180,[[62,51],[62,13]]],
 [-1,[12,31,30,38],6,4,[[7,2],[11,10]],127,-28194,-180,[[86,72],[37,72]]]];
for(const [c,E,b,v,LL,p,t0,C0,expected] of intFixtures){
 const [a,y,A,Y]=E,f=x=>x*x*x+c*x,mod=x=>(x%p+p)%p,raw=[...E,b,v,...LL.flat()],k=b-v,j=a-y,r=A-Y,G=f(a)-f(y),L=f(A)-f(Y),C=G-L,t=G-f(b)+f(v);
 if(t!==t0||C!==C0||!t||t%p||new Set(raw).size!==10||[x=>x,f].some(fn=>new Set(raw.flatMap(x=>[mod(fn(x)),mod(-fn(x))])).size!==20))throw Error('native bank');
 const vv=LL.map(([Z,V])=>{if(f(b)-f(v)-f(Z)+f(V)!==C)throw Error('wrong level');
 const s=Z-V,d=mod((a-b-A+Z)*(y-v-Y+V)),N=mod((b-a)*(v-y)-(Z-A)*(V-Y)),T=mod(f(a)-f(A)-f(b)+f(Z));if(!d)throw Error('pole');let e=1;while(mod(d*e)!==1)e++;
 return [mod(T*N*e),mod(mod(C*(j-r)*k*s)*(k-s)*(j*k-r*s))];});
 if(JSON.stringify(vv)!==JSON.stringify(expected))throw Error('readings '+JSON.stringify(vv));}
if(typeof console!=='undefined')console.log(JSON.stringify(output));output;