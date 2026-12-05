'use strict';
// Complete finite residue levels, not integer lifts and not an upper for E8.
for(const q of [11,13,17]) {
 const mod=x=>(x%q+q)%q, g=x=>mod(x*x*x), IV=Array.from({length:q},(_,x)=>{for(let y=1;y<q;y++)if(x*y%q===1)return y;return 0});
 const t=126%q; let rows=[], src=[];
 for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++)for(let d=0;d<q;d++){
 if(mod(g(a)-g(b)-g(c)+g(d))!==t)continue;
 if(new Set([a,b,c,d]).size!==4)continue;
 function rd(x,y,u,v){let j=mod(x-y),k=mod(u-v),G=mod(g(x)-g(y));return [j,k,G,j*k%q]}
 let rs=[rd(a,b,c,d),rd(a,c,b,d),rd(d,c,b,a),rd(d,b,c,a)], [R,S]=rs;
 if(!R[0]||!R[1]||!S[0]||!S[1]||R[0]===R[1]||R[0]===mod(-R[1])||S[0]===mod(-S[1])||R[3]===S[3])continue;
 rows.push(R);src.push(rs);
 }
 const N=rows.length,N4=q**4, counts=new Int32Array(N4);
 function code(i,j){const b=rows[j];let k=0;for(const a of src[i]){let d=mod((b[0]-a[0])*(b[1]-a[1])),n=mod((b[2]-a[2])*(b[3]-a[3]));if(!n||!d)return -1;k=k*q+n*IV[d]%q}return k}
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){let k=code(i,j);if(k>=0)counts[k]++}
 let h=-1,dist=Array.from(counts).filter(x=>x>0).sort((x,y)=>x-y);let choice=dist[Math.floor(3*dist.length/4)];
 for(let k=0;k<N4;k++)if(counts[k]===choice){h=k;break}
 if(h<0)throw Error('no full hit');
 let E=new Set,F=new Set;for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(code(i,j)===h){E.add(i);F.add(j)}
 let zero=0,scaled=0,hit=0;for(let i of E)for(let j of F){let z=code(i,j);if(z<0)continue;zero++;hit+=+(z===h);let u=z,v=h,T=1;for(let k=0;k<4;k++){T*=u%q===v%q?q-1:-1;u=Math.floor(u/q);v=Math.floor(v/q)}scaled+=T}
 if(hit!==choice||scaled<=0||!zero)throw Error('wrong finite peak');
 console.log(JSON.stringify({q,exactLevel:126,N,populatedForecasts:dist.length,hCode:h,nE:E.size,nF:F.size,hit,zero,centered:scaled/N4,ratioTimesQ2:q*q*scaled/N4/zero}));
}
