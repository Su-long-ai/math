"use strict";function check(){
 const A=[1,2,3,5,8,10],P=x=>x**3+2*x,sg=[1,1,-1,-1],ok=(v,s)=>{if(!v)throw Error(s)},inc=(M,x,k=1)=>M.set(x,(M.get(x)||0)+k);const RR=new Map,H=new Map,r=new Map;for(const a of A)for(const b of A)inc(r,P(a)-P(b));for(const[v,i]of r)for(const[w,j]of r)inc(H,v+w,i*j);for(const a of A)for(const b of A)for(const c of A)for(const d of A){const h=[a,b,c,d].map((x,i)=>sg[i]*P(x)),t=h.reduce((v,y)=>v+y);if(!RR.has(t))RR.set(t,[]);RR.get(t).push(h)}
 let checked=0,eq=0,binChecks=0,mass=0,worst=0;
 for(const m of [2,3,4,5,6,7,8,9,10,12,15,16,25]){
 let rhs=0;for(const [v,av]of r)if(v%m===0)for(const [w,aw]of r)if(w%m===0)rhs+=av*aw*(H.get(-v-w)||0);
 for(let I=1;I<15;I++){let lhs=0,V2=0,B2=0,target=0;for(const[t,h]of RR)if(t%m===0){let bins=new Map;const mod=x=>(x%m+m)%m;for(const v of h)inc(bins,mod(v.reduce((s,z,i)=>s+((I>>i)&1)*z,0)));lhs+=[...bins.values()].reduce((a,x)=>a+x*x,0);
 if(t!==0){V2+=h.length*h.length;B2+=Math.max(...bins.values())**2;for(const v of h)target+=(bins.get(mod(v[0]+2*v[1]+3*v[2]-v[3]+t/m))||0);}
 }ok(lhs<=rhs,'unimodular complete averages on all raw slots');ok(target*target<=V2*B2,'arbitrary actual first-block predicted residues');
 checked++;eq+=Number(lhs===rhs);binChecks++;mass+=target;worst=Math.max(worst,lhs/rhs)
 }}return {sourceRoots:A.length,allPhysicalFourTuples:A.length**4,properSubsets:14,compositeAndPrimeModuli:13,orthogonalityEnvelopes:checked,adaptiveBesselChecks:binChecks,exactEquality: eq,worstRatio:worst,actualMenuMass:mass};
}if(typeof module!=='undefined'&&require.main===module)console.log(check());