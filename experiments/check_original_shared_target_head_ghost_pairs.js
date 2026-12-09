// Actual eleven-root, two-true-prime examples sharing exactly the same ghost cubic.
const fixtures=[
  {
    "C": 126,
    "F": [
      1,
      30,
      40,
      45
    ],
    "y": 69,
    "N": 301510,
    "e": {
      "E": [
        27,
        69,
        128,
        134
      ],
      "p": 163,
      "t": -281827
    },
    "a": {
      "E": [
        75,
        69,
        46,
        16
      ],
      "p": 181,
      "t": 120365
    },
    "Q": 19,
    "old": [
      [
        17,
        2
      ],
      [
        1,
        12
      ]
    ],
    "outp": [
      155,
      131
    ],
    "outq": [
      138,
      24
    ]
  },
  {
    "C": 126,
    "F": [
      6,
      47,
      19,
      48
    ],
    "y": 4,
    "N": -103543,
    "e": {
      "E": [
        12,
        4,
        17,
        15
      ],
      "p": 199,
      "t": 105271
    },
    "a": {
      "E": [
        127,
        4,
        134,
        71
      ],
      "p": 163,
      "t": 2151926
    },
    "Q": 23,
    "old": [
      [
        14,
        6
      ],
      [
        17,
        17
      ]
    ],
    "outp": [
      55,
      56
    ],
    "outq": [
      120,
      155
    ]
  },
  {
    "C": 126,
    "F": [
      37,
      15,
      39,
      23
    ],
    "y": 97,
    "N": 959951,
    "e": {
      "E": [
        31,
        97,
        12,
        96
      ],
      "p": 151,
      "t": -930160
    },
    "a": {
      "E": [
        76,
        97,
        9,
        78
      ],
      "p": 229,
      "t": -520975
    },
    "Q": 5,
    "old": [
      [
        4,
        2
      ],
      [
        3,
        2
      ]
    ],
    "outp": [
      66,
      44
    ],
    "outq": [
      43,
      217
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
for(const {C,F,y,N,e,a,Q,old,outp,outq} of fixtures){
 const E=e.E,E1=a.E,p=e.p,q=a.p,t=e.t,t1=a.t,ss=[...E,...F,E1[0],...E1.slice(2)];
 check(C===lev(E)&&C===lev(E1)&&C===lev(F)&&E[1]===y&&E1[1]===y&&new Set(ss).size===11,'raw level/shared head');
 check([p,q].every(s=>s%3===1)&&p!==q,'split distinct true native primes');
 for(const s of [p,q])for(const h of [x=>x,f])
  check(new Set(ss.flatMap(x=>[mod(h(x),s),mod(-h(x),s)])).size===22&&ss.every(x=>mod(h(x),s)!==0),'signed raw/score injection');
 check(t&&t1&&t===g(E)-g(F)&&t1===g(E1)-g(F)&&t%p===0&&t1%q===0&&t%q!==0&&t1%p!==0,'original/nontransverse lags');
 check(t%Q===0&&t1%Q===0&&port(E,F,Q).join()===old[0].join()&&port(E1,F,Q).join()===old[1].join(),'live actual old Q');
 check(port(E,F,p).join()===outp.join()&&port(E1,F,q).join()===outq.join(),'true native H/I');
 check(N===f(E[0])-t&&N===f(E1[0])-t1&&N===f(y)+g(F),'shared exact cubic');
 const rr=Math.round(Math.cbrt(N));check(rr**3!==N,'shared cubic is not irreducible');
 check(pow(N,(p-1)/3,p)===1&&pow(N,(q-1)/3,q)===1,'transverse nonprincipal cubes');
 check(mod(f(E[0])-N,p)===0&&mod(f(E1[0])-N,q)===0&&mod(f(E[0])-N,q)!==0&&mod(f(E1[0])-N,p)!==0,'wrong crossed ghost witness');
 console.log(JSON.stringify({C,y,N,p,q,Q,t,t1,native:[outp,outq],ghostOrders:[1,1]}));
}