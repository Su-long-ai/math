'use strict';
function test(){
const cases=[{x:[2,3,4,30],y:[29,13,1,8],base:[39,32,27,26],t:15255,p:113},
{x:[9,17,6,20],y:[5,12,14,21],base:[19,22,7,10],t:7120,p:89},
{x:[15,34,21,32],y:[36,27,14,25],base:[29,9,65,67],t:-293517,p:1553}];
const ck=(a,m)=>{if(!a)throw Error(m)},res=[];
for(const c of cases){const P=x=>x**3, all=[...c.x,...c.y,...c.base],S=all.map(P),ss=new Set(S);
const [X0,X1,Y0,Y1]=c.base.map(P),v=[0,X1-X0,c.t-X0+Y0,c.t-X0+Y1],es=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2]];
const sets=es.map(([i,j])=>S.map(s=>v[i]-s).filter(b=>ss.has(v[j]-b)));
const negative=es.map(([i,j])=>S.map(s=>v[i]+s).filter(b=>ss.has(b-v[j])));
for(const sh of [sets,negative]){for(let i=0;i<6;i++){ck(sh[i].length>0,'actual block');for(let j=0;j<i;j++)ck(sh[i].every(b=>!sh[j].includes(b)),'no translate triangle')}} 
const offs=es.map(([i,j],k)=>k===0?-X0:k===1?c.t-X0:sets[k][0]);
ck(offs.every((b,k)=>sets[k].includes(b)),'actual edge certificate');
const atoms=offs.flatMap((b,k)=>es[k].map(i=>v[i]-b));ck(new Set(atoms).size===12,'private');
let r=new Map();for(const x of S)for(const y of S)if(x!==y)r.set(x-y,1+(r.get(x-y)||0));
function R(t){let a=0;for(const [x,j] of r)a+=j*(r.get(t-x)||0);return a}
const levels=[],mass=[];let crossScore=0;
for(let k=0;k<6;k+=2){const [i,j]=es[k],[a,b]=es[k+1],t=offs[k+1]-offs[k];const L=[i,j].map(vv=>v[vv]-offs[k]),Z=[a,b].map(vv=>v[vv]-offs[k+1]);
ck(t!==0,'nonzero companion');for(const iv of [0,1])for(const jv of [0,1]){const d=t-L[iv]+Z[jv];ck(d===v[[a,b][jv]]-v[[i,j][iv]]&&L[iv]!==Z[jv]&&r.has(d),'original companion edge');crossScore++} levels.push(t);mass.push(R(t))}
for(let i=0;i<6;i++)for(let j=0;j<i;j++){const vtx=es[i].find(z=>es[j].includes(z));if(vtx!==undefined){ck(r.has(offs[i]-offs[j]),'dual octahedron shares genuine vertex');ck((offs[i]-offs[j])%c.p!==0,'clean incident port');}}
ck(levels[0]===c.t&&levels[0]%c.p===0,'original prime');res.push({t:c.t,p:c.p,levels,counts:mass,inherited:levels.map(q=>q%c.p===0),crossScore});
}
ck(res.some(q=>!q.inherited[1]&&!q.inherited[2]),'old prime charge may be lost');return res;
}
if(typeof module!=='undefined'&&module.exports){module.exports=test;if(require.main===module)console.log(JSON.stringify(test(),null,2));}
