// node experiments/check_support_crossed_star_cross_high_low.js
"use strict";
const A=(yes,msg)=>{if(!yes)throw Error(msg);};
const M=[[0,0,0],[-1,0,3],[0,0,0],[-2,0,3]],
      P=[[0,0,0],[5,0,-3],[3,0,-3],[4,0,-3]],
      HP=[[0,0,0],[3,0,0],[1,0,0],[-2,0,3],[2,0,0]],
      HM=[[0,0,0],[1,0,0],[2,0,-3]];
const second=v=>[0,v[0],v[2]],eq=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]-1];
function run(){
 const table={};let finiteOpp=0,degenerate=0;
 for(const [u,C] of [["M",M],["P",P]])for(const [v,D0] of [["HP",HP],["HM",HM]]){
  const D=D0.map(second),r=[];
  for(let i=0;i<3;i++)for(let j=0;j<D.length;j++)for(let k=0;k<3;k++)for(let l=0;l<4;l++){
   const a=eq(C[i],D[j]),b=eq(D[k],C[l]);
   let z=a[0]*b[1]-a[1]*b[0];
   if(!z){
    if(a[0]*b[2]!==a[2]*b[0]||a[1]*b[2]!==a[2]*b[1]||
       a[0]===0&&a[1]===0&&a[2]!==0||b[0]===0&&b[1]===0&&b[2]!==0)continue;
    A([a,b].some(w=>w[0]===0&&w[1]===-w[2]||w[1]===0&&2*w[0]===-w[2]),"dependent system forces low size 2 or high size 1, both outside");
    degenerate++;continue;
   }
   let x=a[1]*b[2]-a[2]*b[1],y=a[2]*b[0]-a[0]*b[2];
   if(z<0){x=-x;y=-y;z=-z;}
   if(x<=z||2*x>=3*z||2*y<=3*z)continue;
   A(u==="P","no strictly moderate primitive/high solution");
   A(x+y!==3*z,"strict moderate parallel/high cannot have equal first powers");
   if(i===0&&y===2*z){
    A(v==="HP"&&3*x===4*z&&k===2&&l===2,"the sole finite-opposite row forces the moderate reference primitive at the other anchor");
    finiteOpp++;
   }
   r.push({x,y,z,i,j,k,l});
  }
  table[u+v]={rows:r.length,highTwo:r.filter(o=>o.y===2*o.z).length};
 }
 A(finiteOpp===1&&table.PHP.rows===7&&table.PHM.rows===9&&table.PHP.highTwo===2&&table.PHM.highTwo===3,"nonvacuous regression and exact menu sizes");
 return {table,finiteOpp,degenerate};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
