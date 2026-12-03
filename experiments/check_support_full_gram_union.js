// Compile complete F_p states and compare the all-delta count with both Mellin coordinates.
// No module dependencies. All arithmetic except the last mass bound uses integers.
function run(){
const ck=(b,m)=>{if(!b)throw Error(m)};let results=[];
for(const cfg of [[29,1,2,5,[0,1,2,4,8,10,14,18,24,28]],[17,1,0,0,[0,1,2,3,4,5,8,12,13,14,15,16]],[19,1,0,7,[0,1,2,3,4,5,7,9,12,17]]]){
 const [p,aa,bb,cc,A]=cfg,n=A.length,m=x=>((x%p)+p)%p,P=x=>m(aa*x**3+bb*x*x+cc*x),ph=x=>m(3*aa*x*x+2*bb*x),inv=x=>{for(let y=1;y<p;y++)if(m(x*y)===1)return y};
 const rows=Array.from({length:p},()=>[]);for(const x of A)for(const y of A)rows[m(P(x)-P(y))].push([x,y]);
 const groups=new Map, zeros=new Map, states=[];for(let g=0;g<p;g++)for(const [x,y] of rows[g])for(const [xx,yy] of rows[g]){
  const C=m(P(x)+P(yy)),U=m(ph(x)+ph(yy)),V=m(ph(y)+ph(xx)),K=m(U*V),key=C+','+K;
  ck(C===m(P(y)+P(xx)),'same-score');let st={C,U,V,K,g,key,wt:1/(n*n*rows[g].length)};states.push(st);let ar=groups.get(key)||[];ar.push(st);groups.set(key,ar);
  if(U===0&&V===0)zeros.set(C,1+(zeros.get(C)||0));
 }
 let mx=0,md=0,zterms=0,sm=0,zm=0,all=0;for(const e of states){
   let deg=0,ds=new Set;const candidates=groups.get(e.key);
   for(const f of candidates){
    // Our stored U',V' convention reuses input roles; the original output swaps
    // both alternate pairs if desired. Equations U=lambda*U', V'=lambda*V.
    let mult;if(e.U===0&&e.V===0&&f.U===0&&f.V===0)mult=p-1;
    else if(e.U!==0&&f.U!==0)mult=(m(e.U*inv(f.U)*e.V)===f.V?1:0);
    else if(e.V!==0&&f.V!==0)mult=(m(f.V*inv(e.V)*f.U)===e.U?1:0);
    else mult=0;
    let literal=0;for(let l=1;l<p;l++)if(e.U===m(l*f.U)&&f.V===m(l*e.V))literal++;
    ck(literal===mult,'lambda multiplicity');if(!mult)continue;
    deg++;ds.add(m(e.g-f.g));all++;let wt=e.wt*f.wt;
    if(e.U===0&&e.V===0){zm+=mult*wt;zterms+=mult}else sm+=mult*wt;
   }
   ck(candidates.length<=(e.K===0?36:18)*n,'all h K bound');mx=Math.max(mx,deg);md=Math.max(md,ds.size)
 }
 ck(zeros.size<=2*n&&[...zeros.values()].every(v=>v<=36),'double zero geometry');
 ck(zm<=2592*p/(n**3)+1e-8,'double-zero weighted budget');ck(sm<=36/n+1e-8,'regular mass');
 ck(Math.abs(states.reduce((t,e)=>t+e.wt,0)-1)<1e-10,'real row normalization');
 results.push({p,n,states:states.length,maxDegree:mx,maxCrossedRows:md,doubleZeroLevels:zeros.size,
              allSupportedPairs:all,doubleZeroWeightedTriples:zterms,regularMass:+sm.toFixed(6),zeroMass:+zm.toFixed(6)});
}return results;
}
if(typeof module!=='undefined'&&require.main===module)console.log(run());
