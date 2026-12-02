// node experiments/support_recut_prime_synchronization.js
"use strict";
function test(){
 const P=x=>x**3, mod=(v,p)=>(v%p+p)%p, X=[93,82,45,32],Y=[63,16,39,20],rootplus=[93,16,39,32],rootminus=[63,82,45,20],C=X.map((x,i)=>[x,Y[i]]),p=17,q=59,T=([x,y])=>P(x)+P(y),V=([x,y])=>P(x)-P(y),scores=C.map(V),assert=(v,s)=>{if(!v)throw Error(s)};
 const [a,b,c,d]=scores,t=a-b,u=a-c;assert(t===c-d&&u===b-d&&t===7038&&u===522504,'rectangle');
 const native=[[0,1],[2,3]],recut=[[0,2],[1,3]],partners=(i,h)=>X.flatMap(x=>Y.map(y=>[x,y])).filter(k=>mod(V(k)-scores[i],h)===0).length;
 const rows=(edges,h)=>edges.map(([i,j])=>{const [x,y]=C[i],[z,w]=C[j],v=[x,y,z,w];assert(mod(scores[i]-scores[j],h)===0,'row label');assert([x-y-z+w,x-y+z-w,x+y-z-w,x*x-y*y-z*z+w*w].every(v=>mod(v,h)!==0),'generic features');assert(new Set(v.map(a=>mod(3*a*a,h))).size===4&&v.every(a=>a%h!==0),'local derivatives');let gs=v.map(a=>mod(P(a),h));assert(new Set(gs).size===4,'score disjoint in block');return [mod(scores[i],h),partners(i,h)]});
 const old=rows(native,p),fresh=rows(recut,q);assert([...old,...fresh].every(x=>x[1]===2),'actual row occupancies');
 const F=rootplus.map(P).reduce((a,b)=>a+b);assert(F===rootminus.map(P).reduce((a,b)=>a+b),'true collision');
 const pairs=(S,f)=>S.flatMap((x,i)=>S.slice(i+1).map(y=>f(x)+f(y)));for(const f of [x=>x,x=>x*x,P]){const L=new Set(pairs(rootplus,f));assert(!pairs(rootminus,f).some(v=>L.has(v)),'no sub-pair')};
 const sum=S=>S.reduce((a,b)=>a+b);assert(sum(rootplus)!==sum(rootminus),'ordinary different');for(const B of [rootplus,rootminus])for(const x of B){let y=F-P(x);assert(P(Math.round(Math.cbrt(y)))!==y,'no represented triple')};
 const U=[[93,39],[32,16]],V0=[[63,45],[20,82]],s=U.map((v,i)=>T(v)-T(V0[i]));assert(s[0]===u&&s[1]===-u&&u%p!==0&&t%q!==0&&u%q===0,'distinct synchronization');
 return {scores,native:{p,t,rows:old},switched:{q,u,rows:fresh},native_prime_residue_of_switched:mod(u,p),outer_inner_differences:s,full_sum:F};
}
if(typeof module!=="undefined"&&require.main===module)console.log(test());