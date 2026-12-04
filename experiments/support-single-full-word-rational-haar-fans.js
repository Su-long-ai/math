// Standalone Node.js, no dependencies. Integer computations here are exact (<2^53).
const assert=(b,msg)=>{if(!b)throw Error(msg);};
const stock={"t":30088,"p":3761,"groups":[[46,[[45,8,29],[8,45,29],[60,5,53],[5,60,53],[64,6,58],[6,64,58],[122,82,132],[82,122,132]]],[18,[[5,2,29],[2,5,29],[20,8,32],[8,20,32],[50,33,57],[33,50,57],[104,48,108],[48,104,108]]],[22,[[6,3,27],[3,6,27],[18,12,30],[12,18,30],[28,21,37],[21,28,37],[54,48,66],[48,54,66]]]],"base":[[4,74,34,78],[7,17,75,77],[9,47,83,89]]}, loc={"p":41,"T":5,"Xs":[3,7],"c":1,"d":2,"gs":[[[3,22,1,2],[3,34,7,11],[3,10,11,15],[3,15,16,26],[3,8,20,27],[3,19,22,11],[3,23,26,16],[3,13,29,16]],[[7,28,1,2],[7,25,11,15],[7,1,16,26],[7,2,20,27],[7,35,24,3],[7,11,26,16],[7,19,29,16],[7,39,30,25]]]};
const mod=(a,p)=>(a%p+p)%p,Q=(a,b)=>a*a+a*b+b*b,F=a=>a**3;
const N=(a,b,x,y)=>(a-b)*Q(x,y)-(x-y)*Q(a,b);
const D=(a,b,x,y)=>(x-a)*Q(y,b)-(y-b)*Q(x,a);
const level=([x,y,z,w])=>F(x)-F(y)-F(z)+F(w);
function prime(p){for(let d=2;d*d<=p;d++)if(!(p%d))return false;return p>1;}
function inv(a,p){for(let i=1;i<p;i++)if(mod(a*i,p)===1)return i;throw Error('inv');}
function unit(a,b,x,y){return [(a-b)-(x-y),F(x)-F(a),N(a,b,x,y),D(a,b,x,y)].every(v=>mod(v,stock.p)!==0);}
function edge(E,T){return new Set([...E,...T]).size===8&&unit(...E)&&unit(...T)&&unit(...E.slice(0,2),...T.slice(0,2))&&unit(...E.slice(2),...T.slice(2));}
const ts=[]; for(const [x,g] of stock.groups){let y=new Set,z=new Set,cur=[];for(const [a,b,c] of g){const T=[x,a,b,c];assert(level(T)===stock.t,'exact signed level');assert(new Set(T).size===4,'row privacy');assert(!y.has(a)&&!z.has(F(b)),'separation');y.add(a);z.add(F(b));let A=Q(b,c),B=b-c;assert(cur.every(([a,b])=>A*b!==B*a),'exact curvature alias');cur.push([A,B]);ts.push(T);}}
const {base,p,t}=stock;assert(prime(p)&&t%p===0&&p%3===2,'native prime');let ecount=0;
for(let E of base){assert(level(E)===t,'base level');for(const g of ts){assert(edge(E,g),'real native horizontal or vertical nonunit');ecount++;}}
for(let i=0;i<base.length;i++)for(let j=i+1;j<base.length;j++)assert(edge(base[i],base[j]),'base chart');
const all=[...new Set([...ts.flat(),...base.flat()])];assert(new Set(all.flatMap(x=>[x,mod(-x,p)])).size===2*all.length,'signed privacy');assert(new Set(all.flatMap(x=>[mod(F(x),p),mod(-F(x),p)])).size===2*all.length,'signed score privacy');
// Native residues only: separately exercise the local D-intersection decoder with
// genuine mod-r level and forced nonvacuous D contacts. No integer-lift claim here.
const r=loc.p,m=v=>mod(v,r),a=loc.Xs[0];assert(prime(r)&&r>3,'r');
for(const G of loc.gs){const keys=G.map(([x,y,z,w])=>[y,m(F(z)),m(Q(z,w)*inv(m(z-w),r))]);assert(G.every(T=>m(level(T))===loc.T&&T.every(v=>v!==0)),'native true level or derivative');for(let i=0;i<3;i++)assert(new Set(keys.map(k=>k[i])).size===8,'fan separation');}
let possible=new Set(),maxInt=0;for(const G of loc.gs)for(let i=0;i<G.length;i++)for(let j=0;j<i;j++){let n=0;for(let c=0;c<r;c++)for(let d=0;d<r;d++)if(!m(D(c,d,...G[i].slice(2)))&&!m(D(c,d,...G[j].slice(2)))){possible.add(c*r+d);n++;}assert(n<=9,'Bezout');maxInt=Math.max(n,maxInt);}
let covered=0,noncrit=0,levelled=0;for(let b=0;b<r;b++)for(let c=0;c<r;c++)for(let d=0;d<r;d++){let any=false;for(const G of loc.gs){let nh=0,dh=0,us=0,nl=0,dl=0,allcovered=true;for(const [x,y,z,w] of G){const I=[N(a,b,x,y),D(a,b,x,y),F(z)-F(c),N(c,d,z,w),D(c,d,z,w)].map(v=>!m(v));nh+=+I[0];dh+=+I[1];us+=+I[2];nl+=+I[3];dl+=+I[4];allcovered&&=I.some(Boolean);}assert(nh<=2&&dh<=2&&us<=1,'upper cover');if(c!==d||c!==0)assert(nl<=1,'lower N cover');if(!allcovered)continue;if(c!==d||c!==0)assert(dl>=2&&possible.has(c*r+d),'finite receiver missed');any=true;}if(any){covered++;noncrit+=+(c!==0||d!==0);levelled+=+(m(level([a,b,c,d]))===loc.T);}}
assert(noncrit>0&&levelled>0,'vacuous probe');console.log(JSON.stringify({integer_targets:ts.length,native_old_edges:ecount,old_p:p,exact_t:t,local_r:r,local_covered:covered,noncritical:noncrit,also_same_local_level:levelled,max_pair_intersection:maxInt}));
