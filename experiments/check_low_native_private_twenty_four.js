// Exact true private 24-root layouts for the equal and inverse literal readouts.
const fixtures = [
  {
    "C": 126,
    "orientation": 0,
    "E": [
      55,
      24,
      57,
      32
    ],
    "E1": [
      89,
      76,
      116,
      109
    ],
    "pair": [
      [
        {
          "p": 149,
          "F": [
            75,
            67,
            143,
            141
          ],
          "t": 31439,
          "z": [
            130,
            41
          ]
        },
        {
          "p": 149,
          "F": [
            197,
            272,
            127,
            244
          ],
          "t": 12744268,
          "z": [
            130,
            41
          ]
        }
      ],
      [
        {
          "p": 137,
          "F": [
            47,
            9,
            132,
            130
          ],
          "t": 49457,
          "z": [
            54,
            91
          ]
        },
        {
          "p": 137,
          "F": [
            93,
            85,
            179,
            177
          ],
          "t": 75761,
          "z": [
            54,
            91
          ]
        }
      ]
    ]
  },
  {
    "C": 126,
    "orientation": 1,
    "E": [
      71,
      44,
      76,
      55
    ],
    "E1": [
      154,
      146,
      301,
      299
    ],
    "pair": [
      [
        {
          "p": 263,
          "F": [
            114,
            23,
            268,
            261
          ],
          "t": -1196650,
          "z": [
            180,
            26
          ]
        },
        {
          "p": 263,
          "F": [
            183,
            241,
            72,
            202
          ],
          "t": 8409162,
          "z": [
            83,
            172
          ]
        }
      ],
      [
        {
          "p": 163,
          "F": [
            97,
            45,
            99,
            53
          ],
          "t": -548821,
          "z": [
            101,
            111
          ]
        },
        {
          "p": 163,
          "F": [
            171,
            196,
            77,
            144
          ],
          "t": 3069453,
          "z": [
            62,
            47
          ]
        }
      ]
    ]
  }
];
const f=x=>x*x*x, mod=(x,p)=>((x%p)+p)%p;
function pow(x,e,p){let r=1;x=mod(x,p);while(e){if(e&1)r=r*x%p;x=x*x%p;e>>=1;}return r;}
const sc=([x,y])=>f(x)-f(y), lev=E=>sc(E)-sc(E.slice(2));
function test(ok,msg){if(!ok)throw Error(msg);}
function port(E,F,p){
 const [a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V,C=lev(E);
 const D=(a-b-A+B)*(y-v-Y+V), N=(a-b)*(y-v)-(A-B)*(Y-V), Cp=f(a)-f(A)-f(b)+f(B);
 const I=[C,j-r,k,s,k-s,j*k-r*s].reduce((x,y)=>x*mod(y,p)%p,1);
 const h=mod(Cp,p)*mod(N,p)%p*pow(mod(D,p),p-2,p)%p;
 test(mod(D,p)&&I&&h&&mod(C,p)&&mod(sc(E),p)&&mod(sc(E)-C,p),'ordinary live gates');
 return [h,I];
}
function generator(p) {
 for(let a=2;a<p;a++){const A=new Set();for(let n=0;n<p-1;n++)A.add(pow(a,n,p));if(A.size===p-1)return a;}
 throw Error('no generator');
}
for(const cfg of fixtures){
 const {C, orientation, E, E1, pair}=cfg, all=[...E,...E1,...pair.flatMap(T=>T.flatMap(x=>x.F))];
 test(all.length===24&&new Set(all).size===24&&lev(E)===C&&lev(E1)===C,'true distinct same-level arrays');
 const local=[];
 for(const [e,f] of pair){
  const p=e.p;tcheck(e,E,p);tcheck(f,E1,p);
  test(f.p===p,'different actual prime substituted');
  const z=port(E,e.F,p), w=port(E1,f.F,p);
  test(z.join()===e.z.join()&&w.join()===f.z.join(),'literal phase');
  if(orientation) test((z[0]+w[0])%p===0&&z[1]*w[1]%p===1,'inverse match');
  else test(z.join()===w.join(),'equal match');
  test(new Set(all.flatMap(x=>[mod(x,p),mod(-x,p)])).size===48,'whole physical palette signed-injective');
  const g=generator(p),log=new Map(Array.from({length:p-1},(_,b)=>[pow(g,b,p),b]));
  local.push({p,h:z[0],j:w[0],b:log.get(z[1])/(p-1),d:log.get(w[1])/(p-1)});
  function tcheck(e,U,p){test(e.t!==0&&e.t%p===0&&sc(U)-sc(e.F)===e.t&&lev(e.F)===C,'no true lag');}
 }
 const [P,Q]=local;test(P.p!==Q.p,'same-prime leaked into different-prime pair');
 let sum=0, total=0;
 for(let A=0;A<P.p;A++)for(let B=0;B<Q.p;B++){
  const x=Math.cos(2*Math.PI*(A*P.h/P.p-B*Q.h/Q.p+P.b-Q.b));
  const y=Math.cos(2*Math.PI*(A*P.j/P.p-B*Q.j/Q.p+P.d-Q.d));
  sum+=x*y;total++;
 }
 test(Math.abs(sum/total-.5)<2e-12,'24-private covariance absent');
 console.log(JSON.stringify({C,orientation,primes:[P.p,Q.p],rawRoots:all.length,activeTameFixedIndex:1,ordinaryAdditivePeriods:total,covariance:sum/total}));
}