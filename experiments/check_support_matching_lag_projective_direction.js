// Run: node experiments/check_support_matching_lag_projective_direction.js
"use strict";
function ok(z,msg){if(!z)throw Error(msg);}
function gcd(a,b){return b===0?a:gcd(b,a%b);}
function f(x,k){return x*x*x+k*x;}
let tested=0,zeros=0,divisors=0;
const examples=[];
function verify(x,y,x1,y1,k){
 const u=x-x1,v=y-y1,A=x+x1,B=y+y1,t=f(x,k)+f(y,k)-f(x1,k)-f(y1,k);
 if(u===0||v===0||t===0)return;
 const C=4*t-u**3-v**3-4*k*(u+v);
 ok(3*u*A*A+3*v*B*B===C,"true complete scalar norm coefficient");
 const g0=gcd(Math.abs(u),Math.abs(v));
 ok(t%g0===0,"primitive common displacement divides true t");
 if(C===0){
  const g=u>0?g0:-g0,p=Math.sqrt(u/g),q=Math.sqrt(-v/g),h=p+q;
  ok(Number.isInteger(p)&&Number.isInteger(q)&&p*A===q*B,"positive zero conic gives primitive slope ratio square");
  const num=2*(p*x-q*y),Q=3*p*p-3*h*p+h*h;
  ok(g*(p**3+q**3)===num,"actual fixed-source factor identity");
  ok(2*(x+y)%h===0&&num%Q===0,"actual primitive divisor pair");
  ok(4*h*h*(x*x-x*y+y*y)%Q===0,"actual quadratic/linear resultant value");
  zeros++;divisors++;
  if(examples.length<3)examples.push([x,y,x1,y1,t]);
 }
 tested++;
}
verify(29,10,27,18,0);
verify(29,10,27,18,7);
for(const k of [0,7,-3])for(let x=3;x<=17;x++)for(let y=3;y<=17;y++)for(let xx=3;xx<=17;xx++)for(let yy=3;yy<=17;yy++){
 if(new Set([x,y,xx,yy]).size===4)verify(x,y,xx,yy,k);
}
ok(zeros>2,"actual nontrivial vanished norm cases");
console.log("OK",JSON.stringify({tested,zeros,divisors,examples}));
