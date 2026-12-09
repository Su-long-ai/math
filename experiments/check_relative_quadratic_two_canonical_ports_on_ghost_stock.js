// Literal four-sign completion and transpose calibration, not a test of arbitrary physical weights.
const boards=[
  {
    "p": 541,
    "q": 757,
    "Q": 5,
    "y": 12,
    "old": {
      "h": 0,
      "v": 0,
      "l": 1,
      "k": 1,
      "real": 1
    },
    "rows": [
      {
        "F": [
          139,
          40,
          179,
          261
        ],
        "E": [
          [
            248,
            12,
            86,
            37
          ],
          [
            118,
            12,
            66,
            237
          ]
        ],
        "z": 2623347,
        "C": 14665861
      },
      {
        "F": [
          347,
          275,
          288,
          240
        ],
        "E": [
          [
            146,
            12,
            93,
            205
          ],
          [
            316,
            12,
            298,
            180
          ]
        ],
        "z": 20986776,
        "C": 10921176
      }
    ]
  },
  {
    "p": 571,
    "q": 997,
    "Q": 5,
    "y": 15,
    "old": {
      "h": 2,
      "v": 3,
      "l": 1,
      "k": 1,
      "real": 0.587785252292474
    },
    "rows": [
      {
        "F": [
          157,
          159,
          126,
          59
        ],
        "E": [
          [
            189,
            15,
            341,
            314
          ],
          [
            129,
            15,
            161,
            44
          ]
        ],
        "z": -146411,
        "C": -1944783
      },
      {
        "F": [
          233,
          240,
          50,
          124
        ],
        "E": [
          [
            103,
            15,
            79,
            22
          ],
          [
            73,
            15,
            86,
            95
          ]
        ],
        "z": -1171288,
        "C": 606961
      }
    ]
  }
];
const f=x=>x*x*x, g=([x,y])=>f(x)-f(y), lev=E=>g(E)-g(E.slice(2)), mod=(x,p)=>(x%p+p)%p;
function pow(x,e,p){let v=1;x=mod(x,p);while(e){if(e&1)v=v*x%p;x=x*x%p;e>>=1;}return v;}
function check(t,m){if(!t)throw Error(m);}
function port(E,F,p){
 const [a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V,C=lev(E);
 const D=(a-b-A+B)*(y-v-Y+V), N=(b-a)*(v-y)-(B-A)*(V-Y),T=f(a)-f(A)-f(b)+f(B);
 const i=[C,j-r,k,s,k-s,j*k-r*s].reduce((a,b)=>a*mod(b,p)%p,1);
 check(mod(D,p)&&i,'literal live chart');
 const h=mod(mod(N,p)*mod(T,p)*pow(D,p-2,p),p);check(h,'zero crossed h');
 return [h,i];
}

function hc(E,F,p){const [a,y,A,Y]=E,[b,v,Z,V]=F,j=a-y,r=A-Y,k=b-v,s=Z-V,C=lev(E);check(mod((j-r)*(k-s),p)!==0,"Hc live");return mod(mod(C,p)*mod(j*k-r*s,p)*pow(mod((j-r)*(k-s),p),p-2,p),p);}
function valid(E,F,p){
 const [a,y,A,Y]=E,[b,v,Z,V]=F;const j=a-y,B=b-a,u=v-y,L=g(F.slice(2));
 const G2=[mod(j**3-L,p),mod(-3*j*j,p),mod(3*j,p)];
 let flag=[];
 let M=[mod(-B+Z,p),mod(V+j-u,p)];
 for(let X=0;X<p;X++){
  const rr=mod(G2[0]+G2[1]*X+G2[2]*X*X,p);
  if(rr===0) {const D=Z-X,w=V-X+j;const parts=[D-B,w-u,f(Z)-f(X)-f(b)+f(a),B*u-D*w];flag.push({X,parts:parts.map(a=>mod(a,p))});}
 }
 return {flags:flag,discr:mod(G2[1]*G2[1]-4*G2[0]*G2[2],p),m:M};
}
function read(E,F,p){const a=port(E,F,p), b=hc(E,F,p);return {p,native:a,Hc:b,quad:pow(a[0]*b,(p-1)/2,p),G:valid(E,F,p)}}

const leg=(z,p)=>{const v=pow(z,(p-1)/2,p);return v===p-1?-1:v;};
function live(E,F,p){
 const [a,y,A,Y]=E,[b,v,Z,V]=F, j=a-y,k=b-v,r=A-Y,s=Z-V;
 if(!mod((j-r)*(k-s)*k*s,p))return null;
 try{
  const [h,i]=port(E,F,p), Hc=hc(E,F,p);
  check(leg(i,p)===leg(Hc*k*s,p),'canonical reading quadratic relation');
  return {h,i,Hc,sign:leg(h*Hc,p),split:[leg(h,p),leg(Hc,p)]};
 }catch(e){if(e.message==='literal live chart'||e.message==='zero crossed h')return null;throw e;}
}
const E=[129,118,91,63], F=[5,17,40,41], p=199,Q=5;
const [a,y,A,Y]=E,[b,v,Z,V]=F; const B=b-a,u=v-y,L=g(F.slice(2)), A0=Z-B;
check(g(E)!==g(F)&&mod(g(E)-g(F),p)===0,'true physical native p');
check(mod(L,p)!==0&&mod(g(E)-L,p)!==0,'good lower and C units');
const gp=valid(E,F,p);
check(gp.discr!==0&&gp.flags.length===2&&gp.flags.every(o=>o.parts.every(Boolean)),'both geometric r=j branches and their Hprime units');
const diag=[mod(-27*mod(f(A0)-L,p)**2,p),mod(f(V-u)-f(A0)+L,p),mod(f(Z)-f(A0)-f(b)+f(a),p)];
check(diag.every(Boolean),'private Hprime vertical poles');
let all=0;
const tab={"1,1":0,"1,-1":0,"-1,1":0,"-1,-1":0};
for(let A=0;A<p;A++)for(let Y=0;Y<p;Y++){
 if(mod(f(A)-f(Y)-L,p))continue; all++;
 const u=live([a,y,A,Y],F,p); if(u)tab[u.split.join()]++;
}
const a0=live(E,F,p),a1=live(F,E,p);
check(mod(a0.h+a1.h,p)===0&&a0.Hc===a1.Hc&&a1.sign===-a0.sign,'actual transpose is odd on relative sign at same p');
const old0=port(E,F,Q),old1=port(F,E,Q);
check(mod(old0[0]+old1[0],Q)===0&&leg((E[0]-E[1])*(E[2]-E[3])*old0[1],Q)===leg((F[0]-F[1])*(F[2]-F[3])*old1[1],Q),'actual quadratic old gauge is Hermitian');
const sw=([a,y,A,Y])=>[y,a,Y,A];
const ES=sw(E), FS=sw(F), as=live(ES,FS,p), os=port(ES,FS,Q);
check(lev(ES)===-lev(E)&&g(ES)-g(FS)===-(g(E)-g(F)),'whole actual chord swap reverses C and t but not prime');
check(as.h===a0.h&&mod(as.Hc+a0.Hc,p)===0&&mod(as.i+a0.i,p)===0&&as.sign===-a0.sign,'same physical p, old literal Hprime preserved and relative sign flips');
check(os[0]===old0[0]&&mod(os[1]+old0[1],Q)===0,'same old additive channel and one fixed character times its input-independent chi(-1)');
const ell=x=>[1,2,4,3].indexOf(x);
check(mod(ell(os[1])-ell(old0[1]),Q-1)===ell(Q-1),'arbitrary fully active old Mellin exponent uses the same one global gauge scalar');
check(f(a)-(g(E)-g(F))===f(ES[1])+(g(ES)-g(FS)),'identical exact source ghost under physical slot swap');

const pos=(E,F)=>{const [a,y,A,Y]=E,[b,v,Z,V]=F;return [[v,y,V,Y],[b,a,Z,A]];};
const neg=(E,F)=>{const [a,y,A,Y]=E,[b,v,Z,V]=F;return [[a,b,A,Z],[y,v,Y,V]];};
const upperLower=([a,y,A,Y])=>[A,Y,a,y];
for(const [E1,F1,sgn] of [[...pos(E,F),-1],[...neg(E,F),1]]){
 const c=live(E1,F1,p);
 check(g(E1)-g(F1)===g(E)-g(F),'within-exact-lag positive or negative slot switch');
 check(mod(c.h-sgn*a0.Hc,p)===0&&mod(c.Hc-sgn*a0.h,p)===0&&c.sign===a0.sign,'two actual same-t additive charts exchange Hprime and Hc');
}
check(live(upperLower(E),upperLower(F),p).sign===a0.sign,'relative sign symmetric in the two original lag shores');
const signs=[];
for(const x of boards){
 check(x.rows[1].z===8*x.rows[0].z,'actual same rational cube class, not merely congruence');
 const raw=x.rows.flatMap(R=>[...R.F,...R.E[0],R.E[1][0],...R.E[1].slice(2)]);
 check(raw.length===22&&new Set(raw).size===21&&raw.filter(t=>t===x.y).length===2,'physical whole-board privacy except the single shared y');
 for(let i=0;i<2;i++){const native=i?x.q:x.p;const roots=[...new Set(x.rows.flatMap(R=>[...R.F,...R.E[i]]))];for(const fn of [a=>a,f])check(roots.every(t=>mod(fn(t),native))&&new Set(roots.flatMap(t=>[mod(fn(t),native),mod(-fn(t),native)])).size===2*roots.length,'actual signed input dictionary');}
 const oq=x.rows.map(R=>R.E.map(E=>{check(lev(E)===R.C&&lev(R.F)===R.C&&E[1]===x.y&&R.z===f(x.y)+g(R.F)&&g(E)!==g(R.F)&&mod(g(E)-g(R.F),x.Q)===0,'exact level and original old test');return port(E,R.F,x.Q);}));
 const cl=x=>[1,2,4,3].indexOf(x);
 const h=mod(oq[0][0][0]-oq[0][1][0]-oq[1][0][0]+oq[1][1][0],x.Q),v=mod(cl(oq[0][0][1])-cl(oq[0][1][1])-cl(oq[1][0][1])+cl(oq[1][1][1]),x.Q-1);
 check(h===x.old.h&&v===x.old.v&&Math.cos(2*Math.PI*(h/x.Q+v/(x.Q-1)))>0,'real old fully nonprincipal board contribution');
 const sv=x.rows.map(R=>R.E.map((V,i)=>{const p=i?x.q:x.p;check(mod(g(V)-g(R.F),p)===0,'own assigned bank prime on ghost board');return live(V,R.F,p).sign;}));
 signs.push({p:x.p,q:x.q,old:x.old,signs:sv,relativePlaquette:sv.flat().reduce((a,b)=>a*b,1)});
}
check(signs[0].relativePlaquette===-1&&signs[1].relativePlaquette===1,'both relative signs on actual old-positive same-class ghost boards');
console.log(JSON.stringify({certificate:{p,Q,E,F,quadraticRoots:gp.flags,verticalNonzero:diag},completedAffineCurve:all,liveJointSigns:tab,oldSignBoards:signs}));
