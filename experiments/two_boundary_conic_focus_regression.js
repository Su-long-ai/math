/* Exact focus/elliptic discriminant regression. Run with Node. */
function ok(a,m){if(!a)throw Error(m);}
let e=0,c=0,r=0;
for(let j=1n;j<=15n;j++) for(let k=-15n;k<=15n;k++) for(let a=-9n;a<=9n;a++){
 let R=3n*j*j+4n*k,m=R-4n*k*a,C=9n*j*j;
 let B=12n*m-2n*C,D=4n*m*(1n-a**3n)-C;
 let disc=B*B+4n*C*D;
 let rhs=144n*m*(1n-a)*(j*j*(a*a+a+1n)+4n*k);
 ok(disc===rhs,"quartic discriminant");e++;
}
for(let A=-6n;A<=6n;A++)for(let B=-7n;B<=7n;B++)for(let Cc=-4n;Cc<=4n;Cc++)for(let k=-3n;k<=3n;k++){
 const l=A*(A*A+3n*B*B),m=6n*A*B*Cc,r=A*(3n*Cc*Cc+4n*k);
 ok((l-A**3n)*(r-4n*k*A)*4n===m*m,"true linear-gap cubic coefficients");c++;
}
for(let j=1n;j<=30n;j++)for(let k=-30n;k<=30n;k++)if(k!==0n){
 // Collision of the first linear and final quadratic factors would mean
 // r^3+3 r^2+9 r+9=0 with r=4 k/j^2.
 const n=4n*k,d=j*j;
 ok(n**3n+3n*n*n*d+9n*n*d*d+9n*d**3n!==0n,"no rational collision");
 r++;
}
console.log(JSON.stringify({status:"pass",ellipticDiscriminants:e,exactCubicCoefficientChecks:c,collisionChecks:r}));
