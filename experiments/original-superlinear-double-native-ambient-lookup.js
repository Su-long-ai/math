// Genuine scalar ring with two primes comparable neither to the cubic score height nor to each other.
const A=[15,54,6,39,52,34,58,23,36,64,66,73,106,156,169,225,447,465,249,327,369,276,214,313,24,33,51,19,10],C=[[15,39],[6,327],[36,369],[249,465]],p=6841,Q=947,mod=(s,d)=>(s%d+d)%d,P=x=>x*x*x,chk=(n,s)=>{if(!n)throw Error(s)};
let D=C.map(([a,b])=>P(a)-P(b));let [G,I,H,J]=D,t=G-I,h=G-H;
chk(t===H-J&&h===I-J&&t%p===0&&h%Q===0&&h%p!==0&&t%Q!==0,'actual distinct native axes');
for(let q of [p,Q]) for(let r of C.flat())for(let K of [x=>x,P]){chk(mod(K(r),q)!==0,'unit');for(let w of A)if(w!==r)chk(mod(K(r)-K(w),q)&&mod(K(r)+K(w),q),'ambient root/score alias')}
let B=[];for(let a of A)for(let b of A)if(a!==b)B.push([P(a)-P(b),a,b]);
for(let g of D){chk(B.every(([v])=>v===g||mod(v-g,p*Q)!==0),'global score alias')}
let cross=(g,z)=>[...new Set(B.filter(([v])=>!mod(v-g,p)&&!mod(v-z,Q)).map(([v])=>v))];
let recover=[cross(G,J),cross(J,G)];chk(recover[0].length===1&&recover[0][0]===I&&recover[1].length===1&&recover[1][0]===H,'diagonal CRT dictionary');
console.log(JSON.stringify({n:A.length,p,Q,t,h,actualScores:D,modulus:p*Q,largestActualScore:Math.max(...D.map(Math.abs)),fromTwoDiagonalScores:recover,trueBinaryLiftMultiplicities:D.map(g=>B.filter(t=>t[0]===g).length)}));