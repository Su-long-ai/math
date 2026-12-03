// Tests the bounded-interaction combinatorial ledger used in the actual B09 high moments.
// The physical source/target divisor calculations are tested in the fixed-score module.
function run(){
  let cases=0,tuples=0,bad=0,minBlock=10,maxComponents=0;
  for(let n=3;n<=8;n++)for(const radius of [1,2]){
    const edge=(i,j)=>Math.min(Math.abs(i-j),n-Math.abs(i-j))<=radius;
    const d=Math.max(...Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(edge(i,j))).reduce((a,b)=>a+b,0)));
    for(let k=1;k<=3;k++){
      const a=Array(2*k).fill(0), u=Array.from({length:n},(_,i)=>1+i/n);
      let num=0, mass=0;
      function rec(q){
        if(q<a.length){for(let i=0;i<n;i++){a[q]=i;rec(q+1);}return;}
        tuples++;
        if(a.some((x,i)=>!a.some((y,j)=>i!==j&&edge(x,y))))return;
        bad++;num++;mass+=a.reduce((m,x)=>m*u[x],1);
        let c=0, used=new Set();
        for(let j=0;j<a.length;j++)if(!used.has(j)){
          c++; const stack=[j];used.add(j);let size=0;
          while(stack.length){const x=stack.pop();size++;for(let z=0;z<a.length;z++)if(!used.has(z)&&edge(a[x],a[z])){used.add(z);stack.push(z);}}
          minBlock=Math.min(minBlock,size);
        }
        if(c>k)throw Error("too many nontrivial connected components");
        maxComponents=Math.max(maxComponents,c);
      }
      rec(0);
      // k-dependent forest coefficient is very crude; the proof does not use its exact value.
      let sum=0,weightSum=0;const L2=u.reduce((a,x)=>a+x*x,0), Max=Math.max(...u);
      for(let c=1;c<=k;c++){
        sum+=n**c*d**(2*k-c);weightSum+=L2**c*d**(2*k-c)*Max**(2*k-2*c);
      }
      const forests=(2*k)**(2*k);
      if(num>forests*sum||mass>forests*weightSum*(1+1e-10))throw Error("forest count");
      cases++;
    }
  }
  return {cases,tuples,bad,minBlock,maxComponents};
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
