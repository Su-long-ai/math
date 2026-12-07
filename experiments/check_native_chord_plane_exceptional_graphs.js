// Check the classification behind the two-plane bound over finite fields, among all affine graph planes on small ordinary score pairs.
const mod=(a,p)=>(a%p+p)%p;
let cases=0,planes=0,proportional=0,unpaid=0,trueHits=0,mx=0;
for(const [p,k,a,d] of [[7,0,1,6],[7,0,1,2],[7,1,1,2],[11,0,1,2],[11,1,1,2]]){let f=x=>mod(x**3+k*x,p),pts=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(f(x)-f(y)-a,p)===0)pts.push([x,y]);let cubes=x=>mod(x**3,p);
for(let A=0;A<p;A++)for(let B=0;B<p;B++)for(let D=0;D<p;D++)for(let F=0;F<p;F++)if(mod(A*F-B*D,p)!==0)for(let b=0;b<p;b++)for(let g=0;g<p;g++){planes++;
let m=mod(A**3-D**3,p);let prop=m!==0&&mod(B**3-F**3+m,p)===0&&mod(A*A*B-D*D*F,p)===0&&mod(A*B*B-D*F*F,p)===0&&mod(3*(b*A*A-g*D*D),p)===0&&mod(3*(b*B*B-g*F*F),p)===0&&mod(6*(b*A*B-g*D*F),p)===0&&mod((3*b*b+k)*A-(3*g*g+k)*D-m*k,p)===0&&mod((3*b*b+k)*B-(3*g*g+k)*F+m*k,p)===0&&mod(f(b)-f(g)-d+m*a,p)===0;
if(prop)proportional++;if(p===7){let hits=0;for(let [x,y] of pts){let X=mod(A*x+B*y+b,p),Y=mod(D*x+F*y+g,p);if(mod(f(X)-f(Y)-d,p))continue;if(k===0&&(cubes(X*y)===cubes(Y*x)||cubes(X*x)===cubes(Y*y)))continue;if(d===a||d===mod(-a,p))continue;hits++;}if(hits>9)throw Error("nine Bezout isolated points");trueHits+=hits;mx=Math.max(mx,hits);}
if(prop&&d!==a&&d!==mod(-a,p)){if(k!==0||b||g||!((!B&&!D&&cubes(A)===cubes(F))||(!A&&!F&&cubes(B)===cubes(D)))){unpaid++;throw Error("unclassified plane");}}}cases++;}
console.log(JSON.stringify({cases,graphPlanes:planes,proportional,unclassified:unpaid,smallFieldHits:trueHits,maxFilteredSmallField:mx}));
