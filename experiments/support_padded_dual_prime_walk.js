// node experiments/support_padded_dual_prime_walk.js
"use strict";
function test(){
 const eq=(b,s)=>{if(!b)throw Error(s)},mod=(a,h)=>(a%h+h)%h,p=41,q=47,m=p*q,P=x=>x**3;
 const witness=[35,63,27,87],Xbase=[35,27],Ybase=[63,87];
 // A finite forced choice in the support of independent selectors: first pin the witnessed
 // slots, then fill other occupied buckets deterministically. This is not a simulation of excess.
 const A=Array.from({length:155},(_,i)=>i+1),seeds=[];for(const h of [p,q]){
 let choices=new Map;for(const [u,role] of [...Xbase.map(x=>[x,1]),...Ybase.map(y=>[y,2])]){const s=mod(P(u),h),g=Math.min(s,h-s);eq(s!==0&&!choices.has(g),"witness sign/role buckets");choices.set(g,[s,mod(u,h),role]);}
 for(const u of A){const s=mod(P(u),h),g=Math.min(s,h-s);if(s&&!choices.has(g))choices.set(g,[s,u%h,1+(u%2)]);}seeds.push(choices);}
 const A0=[],occupied=new Set;for(const u of [...witness,...A]){const s=mod(P(u),m);if(!occupied.has(s)){occupied.add(s);A0.push(u)}}
 const roles=[[],[]];for(const u of A0){const rr=[p,q].map((h,i)=>{const s=mod(P(u),h),v=seeds[i].get(Math.min(s,h-s));return v&&v[0]===s&&v[1]===mod(u,h)?v[2]:0;});if(rr[0]&&rr[0]===rr[1])roles[rr[0]-1].push(u)}
 const n=A.length,C=[];for(const x of roles[0])for(const y of roles[1])C.push({x,y,V:P(x)-P(y)});
 const ord=[...C.filter(c=>c.x===35&&c.y===63||c.x===27&&c.y===87),...C],mm=new Map;
 const f=(c,h)=>[Math.min(mod(c.x-c.y,h),mod(c.y-c.x,h)),mod(c.x+c.y,h),mod(c.x*c.x-c.y*c.y,h)];
 function pred(c){let good=true;for(const h of [p,q]){const g=mod(c.V,h),pair=(c.x%h)+','+(c.y%h);for(const [i,v]of f(c,h).entries()){const k=[h,g,i,v].join(':');if(!mm.has(k))mm.set(k,pair);else if(mm.get(k)!==pair)good=false;}}return good;}
 const pool=new Map;for(const c of ord){if(pred(c))pool.set(c.x+','+c.y,c);}
 const rows=new Map;for(const c of C){const g=mod(c.V,m);if(!rows.has(g))rows.set(g,[]);rows.get(g).push(c);}
 const Astar=Math.ceil(n*n/m),w=new Map,al=new Map;let good=0,bad=0,zero=0,diag=0,raw=0,found=false;const gr=[];
 for(const[g,CC]of rows){const allow=CC.filter(c=>pool.has(c.x+','+c.y)),den=n*n*Math.max(Astar,CC.length);gr.push([allow,den]);
 for(const a of allow)for(const b of allow){const t=a.V-b.V;if(!t){zero++;diag+=1/den;continue;}raw++;eq(t%m===0,"two actual primes");let flags=[p,q].map(h=>{const alias=(a.x-b.x)%h===0&&(a.y-b.y)%h===0;const sf=f(a,h),ss=f(b,h);
 eq(alias||sf.every((v,i)=>v!==ss[i]),"flag equality is now exactly a physical matched alias");
 const scores=[a.x,a.y,b.x,b.y].map(x=>mod(P(x),h)),drv=[a.x,a.y,b.x,b.y].map(x=>mod(3*x*x,h));eq(alias||new Set(scores).size===4&&new Set(drv).size===4,"full within-component regularity");return alias;});
 eq(!flags.every(Boolean),"no double physical alias at nonzero carry");const target=flags.some(Boolean)?al:w;target.set(t,(target.get(t)||0)+1/den);
 if(flags.some(Boolean))bad++;else good++;if(a.x===35&&a.y===63&&b.x===27&&b.y===87)found=true;}}
 eq(found&&good>0,"surviving signed true fixture");const divCap=Math.max(1,...Array.from(C.reduce((z,c)=>z.set(c.V,(z.get(c.V)||0)+1),new Map).values()));
 eq(diag<=m*divCap/(n*n)+1e-14,"padded diagonal cap");
 let err=0;for(const ph of [0,.125,1/773,0.002851]){let full=0;for(const[allow,den]of gr){let re=0,im=0;for(const c of allow){re+=Math.cos(2*Math.PI*ph*c.V);im+=Math.sin(2*Math.PI*ph*c.V);}full+=(re*re+im*im)/den;}
 let rs=0;for(const bank of [w,al])for(const[t,v]of bank)rs+=v*Math.cos(2*Math.PI*ph*t);err=Math.max(err,Math.abs(full-diag-rs));}eq(err<1e-9,"padded signed reconstruction");
 const A9=Array.from({length:80},(_,i)=>i+1);let actual=[];for(const h of [5,7,11]){let H=[];for(const a of A9)for(const c of A9)if(a!==c&&(a-c)%h===0)H.push(P(a)-P(c));const hmap=H.reduce((z,v)=>z.set(v,(z.get(v)||0)+1),new Map),D=Math.max(...hmap.values()),lev=new Map;for(const [a,ma]of hmap)for(const [c,mc]of hmap){if(a===c)continue;lev.set(a-c,(lev.get(a-c)||0)+ma*mc)}let en=0;for(const v of lev.values())en+=v*v;eq(en<=D*H.length**3,"one-prime physical alias energy");actual.push([h,H.length,D,en]);}
 return {p,q,padded_row_floor:Astar,working_roles:roles.map(r=>r.length),first_chords:C.length,selected_chords:pool.size,zero,nonzero:raw,generic:good,alias:bad,tested_true_stride_energies:actual,max_reconstruction_error:err};
}
if(typeof module!=="undefined"&&require.main===module)console.log(test());