#!/usr/bin/env python3
"""Curvature-packet finite identities, not an asymptotic energy check."""
from collections import defaultdict, Counter
from itertools import combinations
def Q(x,y,k): return x*x+x*y+y*y+k
def C(k,p,a): return [(x,y) for x in range(p) for y in range(p) if (Q(x,y,a)-k*(y-x))%p==0]
def det(A):
    if not A:return 1
    n=len(A)
    if n==1:return A[0][0]
    return sum((-1)**i*c*det([r[:i]+r[i+1:] for r in A[1:]]) for i,c in enumerate(A[0]) if c)
def mon(x,y):return [1,x,y,x*x,x*y,y*y]
def diff(P,Q,p):return tuple((a-b)%p for a,b in zip(P,Q))
def add(P,Q,p):return tuple((a+b)%p for a,b in zip(P,Q))
def check():
    sets=differences=reflections=determinants=0
    for p in (7,11,17,23,29,41):
      for a in (-2,0,1,4):
       for k in range(1,p):
        if (k*k-a)%p==0:continue
        S=C(k,p,a);sets+=1
        R=lambda T:((-2*k-T[0])%p,(2*k-T[1])%p)
        signs=lambda T:0<(T[0]+T[1])%p<=p//2
        groups=defaultdict(list)
        sums=Counter()
        for P in S:
         assert R(P) in S
         for Z in S:
          if P==Z:continue
          d=diff(P,Z,p)
          groups[d].append((P,Z))
          if signs(P) and signs(Z):sums[add(P,Z,p)]+=1
        assert max(sums.values(),default=0)<=2
        for d,entries in groups.items():
         P,Z=entries[0];differences+=1
         assert set(entries)=={(P,Z),(R(Z),R(P))}
         assert sum(signs(x) and signs(y) for x,y in entries)<=1
         reflections+=len(entries)
        for start in range(min(2,len(S)-5)):
         # arbitrary invertible shear and offset in parameter variables
         coords=[(x-2*y-37,y+14) for x,y in S[start:start+6]]
         dd=det([mon(x,y) for x,y in coords]);assert dd%p==0
         determinants+=1
    E=(61795321,59273063,30267096,1114829)
    F=(96567969745,96565641263,4023616896,1308605)
    q=5693;D=39097;kt=lambda P:Q(*P,0)*pow(P[1]-P[0],-1,q)%q
    t=lambda e:e[0]**3-e[1]**3-e[2]**3+e[3]**3
    P=tuple(z%q for z in E[:2]);Z=tuple(z%q for z in F[:2])
    k=kt(P)
    assert t(E)==t(F)!=0 and t(E)%D==0 and kt(Z)==k and k*k%q!=0
    assert len(set(z%q for z in E+F))==8
    d=diff(P,Z,q);a,b=d
    # Q(P)-Q(P-d)=0 is a single affine line; enumerate its hits on C.
    sols=[]
    for X in range(q):
     if (a+2*b)%q:
      Y=(a*a+a*b+b*b-k*(a-b)-(2*a+b)*X)*pow(a+2*b,-1,q)%q
      if (Q(X,Y,0)-k*(Y-X))%q==0:sols.append((X,Y))
     else:raise AssertionError('fixture line orientation')
    assert set(sols)=={P,((-2*k-Z[0])%q,(2*k-Z[1])%q)}
    print('PASS',sets,'smooth conics;',differences,'nonzero raw difference fibres;',reflections,'ordered pairs;',determinants,'affine Veronese congruences; fixture q,D,k,delta,source-lifts',q,D,k,d,sols)
if __name__=='__main__':check()
