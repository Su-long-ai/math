// Split-prime residue regression for the density-one physical lift. All modular products below
// are bounded by p^2 (<2^53). Do not confuse finite checks with the rational-lift existence proof.
function test(p){
 const m=x=>(x%p+p)%p,cube=x=>(x*x%p)*x%p;
 const sq=new Int32Array(p),iv=new Int32Array(p);iv[1]=1;for(let i=1;i<p;i++){sq[i*i%p]=i;if(i>1)iv[i]=m(-Math.floor(p/i)*iv[p%i]);}
 const ch=x=>{x=m(x);return x===0?0:sq[x]?1:-1;};const pow=(x,n)=>{let r=1;for(;n;n=Math.floor(n/2),x=x*x%p)if(n%2)r=r*x%p;return r;};
 let N=p+1;for(let u=0;u<p;u++)N+=ch(cube(u)-432);let fac=[],k=N;for(let j=2;j*j<=k;j++)if(k%j===0){fac.push(j);while(k%j===0)k/=j;}if(k>1)fac.push(k);
 function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q,s;if(x===u){if(m(y+v)===0)return null;s=m((3*(x*x%p)%p)*iv[m(2*y)]);}else s=m((v-y)*iv[m(u-x)]);let z=m(s*s-x-u);return [z,m(s*(x-z)-y)];}
 function mul(P,k){let R=null;for(;k;k=Math.floor(k/2),P=add(P,P))if(k%2)R=add(R,P);return R;}
 let P=null,ord=0,found=0;for(let i=0;found<64&&i<p;i++){let x=(1021*i+37)%p,r=m(cube(x)-432);if(!sq[r])continue;found++;let Q=[x,sq[r]],s=N;for(let q of fac)while(s%q===0&&!mul(Q,s/q))s/=q;if(s>ord){ord=s;P=Q;}}
 let w=1;for(let v=2;w===1;v++)w=pow(v,(p-1)/3);let ww=w*w%p,U=[],V=[],Z=new Set();
 function mark(x){return ch(x-33)===1&&ch(w*x%p-33)===-1&&ch(ww*x%p-33)===-1;}
 const orient=z=>ch(z-20)===1&&ch(-z-20)===-1;
 let R=P;for(let i=1;i<ord;i++,R=add(R,P)){if(!R||!R[0])continue;let [u,v]=R,d=iv[6*u%p],x=m((v+36)*d),y=m((v-36)*d),z=cube(x);
 if(!orient(z)||!orient(z-1)||ch(z+1-20)!==-1||ch(z-2-20)!==-1)continue;
 let ls=[3,7,4,8].map(j=>ch(z-j)).join();if(ls!=='1,1,1,-1'&&ls!=='-1,1,-1,-1')continue;
 if(!mark(x)||!mark(y))continue;if(cube(y)!==m(z-1)||Z.has(z)||Z.has(m(z-1)))throw Error('selector failed');Z.add(z);Z.add(m(z-1));(ls==='1,1,1,-1'?U:V).push([x,y]);}
 if([...Z].some(z=>Z.has(m(-z)))||[...Z].filter(z=>Z.has(m(z-1))).length!==U.length+V.length)throw Error('signed inducedness');
 if(Math.min(U.length,V.length)<2)return {p,N,ord,upper:U.length,lower:V.length};
 let [a,y]=U.pop(),j=m(a-y),h=V.findIndex(([Y,A])=>m(A-Y)!==j),[Y,A]=V.splice(h,1)[0],r=m(A-Y),bits=[{W:0,s:0},{W:0,s:0}],nonexcluded=0,anyPoleFail=0;
 for(let [b,v] of U){let B=m(b-a),u=m(v-y),k=m(b-v),g=m(cube(b)-cube(a)),B0=m(A+B),z0=m(cube(B0)+1),bad=[0,1,20,-20,21,-19,19,22,3,7,4,8,cube(33),m(cube(33)+1)].some(t=>m(z0-t)===0);
 let c1=m(Y+v-y),c2=m(A+v-a),c3=m(B0-(j*iv[r]%p)*k);if(!bad){let cands=new Set([c1,c2,c3].filter(z=>cube(z)===z0));if(cands.size===3){if(m(c1+c2+c3))throw Error('no linear exceptional line');anyPoleFail++;}else nonexcluded++;}
 for(let [W,Z] of V){let D=m(Z-A),z=m(W-Y),sh=m(Z-W),den=m((D-B)*(z-u)),H=m(m((cube(Z)-cube(A)-g)*m(B*u-D*z))*iv[den]),I=m(m(m(2*(j-r))*m(k-sh))*m(j*k-r*sh)%p*m(k*sh));
 if(!den||!H||!I)continue;let c=ch(k*sh)>0?1:0;bits[c].W++;bits[c].s+=ch(H*I);}}
 return {p,N,ord,index:N/ord,upper:U.length,lower:V.length,nonexcluded,anyPoleFail,bits};
}
const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;};
const result=[];for(let [lo,res] of [[1500000,1],[2700000,7],[4000000,13]]){let p=lo;while(p%36!==res||!prime(p))p++;result.push(test(p));}
if(typeof console!=='undefined')console.log(JSON.stringify(result));result;