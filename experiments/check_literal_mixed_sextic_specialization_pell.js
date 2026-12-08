// Exact characteristic-zero cubic norm and Pell completion for the pure mixed packet.
// Division-free determinant in Z[k]/(k^3-3bk^2+3b^2k-G). No polynomial fitting.
function normNumerator(b,G,L,j,r){
 const red=w=>{w=w.slice();for(let m=w.length-1;m>=3;m--){w[m-1]+=3n*b*w[m];w[m-2]-=3n*b*b*w[m];w[m-3]+=G*w[m];}return w.slice(0,3)};
 const t=red([4n*L*r**3n,0n,0n,-(j**3n)]), d=[t,red([0n,...t]),red([0n,0n,...t])];
 return d[0][0]*(d[1][1]*d[2][2]-d[1][2]*d[2][1])-d[0][1]*(d[1][0]*d[2][2]-d[1][2]*d[2][0])+d[0][2]*(d[1][0]*d[2][1]-d[1][1]*d[2][0]);}
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a),abs=x=>x<0n?-x:x;
function sq(x){if(x<0n)return null;if(x<2n)return x;let s=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){const t=(s+x/s)>>1n;if(t>=s)return s*s===x?s:null;s=t;}}
const stats={identities:0,exactSquareNorms:0,nonresonantSquareNorms:0,exceptionalHeads:0,nonresonantIrrCubicSquareNorms:0,actualSources:0,firstIrred:null};
const ss=[[3,15,33,34],[46,8,48,24],[4,3,6,1],[2,1,7,2],[9,5,3,10],[10,3,9,5],[6,9,2,12]];
for(let a=1;a<8;a++)for(let y=1;y<5;y++)for(let A=2;A<9;A++)for(let Y=1;Y<5;Y++)if(new Set([a,y,A,Y]).size===4)ss.push([a,y,A,Y]);
for(const raw of ss){const [a,y,A,Y]=raw.map(BigInt), j=a-y,r=A-Y,G=a**3n-y**3n,L=A**3n-Y**3n;if(!j||!r||!G||!L||G===L)continue;stats.actualSources++;for(let b=-13n;b<=23n;b++){
 const X=b**3n, c=j**3n*G, l=r**3n*L, den=27n*j**3n*r**6n*G, aa=108n*j**6n*l, bb=-aa*G, cc=(4n*l-c)**3n;
 const res=normNumerator(b,G,L,j,r),delta=bb*bb-4n*aa*cc;
 if(res!==aa*X*X+bb*X+cc||delta!==4n*aa*(c-l)*(c+8n*l)**2n)throw Error('cubic norm / discriminant identity');
 stats.identities++;const sqroot=sq(res*den);if(sqroot===null)continue;stats.exactSquareNorms++;const U=den*(2n*aa*X+bb), Y0=sqroot;
 if(U*U-4n*den*aa*Y0*Y0!==den*den*delta)throw Error('inexact Pell reconstruction');
 if(!delta)continue;stats.nonresonantSquareNorms++;let rational=false;const bv=b**3n-G, m=BigInt(Math.round(Math.cbrt(Number(bv))));if(m**3n===bv)rational=true;
 if(rational)stats.exceptionalHeads++;else{stats.nonresonantIrrCubicSquareNorms++;if(!stats.firstIrred)stats.firstIrred={raw,b:String(b),G:String(G),L:String(L),squareNumerator:String(sqroot),denominator:String(den)};}
 }}
if(!stats.identities||!stats.nonresonantSquareNorms||!stats.nonresonantIrrCubicSquareNorms)throw Error('requested nontrivial tests were empty');if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;