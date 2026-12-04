// node experiments/check_support_integer_moment_conics.js
"use strict";
const A=(a,b)=>{if(!a)throw Error(b);};
function run(){
 let infinity=0,restrictions=0,flex=0,regularConics=0;
 for(const p of [5,7,11,13,19,31,43,61,73,97]){
  const m=x=>((x%p)+p)%p,q=(Y,U,V)=>[m(Y*(V-U)),m(U*(V-Y))];
  function check(Y,U,V){
   if(m(Y**3+U**3-V**3))return;
   const [q1,q2]=q(Y,U,V);A(q1||q2,"no common infinity base point of the actual moment map");infinity++;
  }
  for(let Y=0;Y<p;Y++)for(let U=0;U<p;U++)check(Y,U,1);
  for(let Y=0;Y<p;Y++)check(Y,1,0);
  check(1,0,0);
  function chart(i,k,l,w){
   switch(i){
   case 0:return [k,w,w+l];
   case 1:return [l,w,w+k];
   case 2:return [w,k,w+l];
   case 3:return [w,l,w+k];
   case 4:return [w+l,w,k];
   case 5:return [w+k,w,l];
   }
  }
  for(let i=0;i<6;i++)for(let k=0;k<p;k++)for(let l=0;l<6;l++){
   const vals=[0,1,2].map(w=>q(...chart(i,k,l,w))).map(([b,c])=>i<2?[b,c]:i<4?[c,b]:[m(b-c),b]);
   A(vals[0][0]===vals[1][0]&&vals[0][0]===vals[2][0],"vanishing direction keeps actual R constant on plane subline");
   A(m(vals[2][1]-2*vals[1][1]+vals[0][1])===m(i<4?2:-2),"complementary actual moment has the stated square coefficient");
   restrictions++;
  }
  for(const k of [0,1,-2,5])for(let C=0;C<p;C++)for(let y=0;y<p;y++){
   const f=x=>m(x*x*x+k*x);
   A(m(f(y)+f(C-y))===m(3*C*y*y-3*C*C*y+C*C*C+k*C),"exceptional Y+U flex uses actual fixed-sum cubic");
   flex++;
  }
  for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(m(a+b)){
   const B=m(-a-b),det=m(2*B*a*b);
   A(det!==0,"nonexceptional infinity plane conic is absolutely nondegenerate through its determinant");
   regularConics++;
  }
 }
 A(infinity>300&&restrictions>8000&&flex>30000&&regularConics>15000,"nonvacuous checks");
 return {infinity,restrictions,flex,regularConics};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
