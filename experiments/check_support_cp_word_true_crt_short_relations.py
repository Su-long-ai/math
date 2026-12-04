#!/usr/bin/env python3
from math import gcd
from sympy import isprime, divisor_count

p,q,h,C=101,4500029,18000116,16
rows=[(84,260,33,51),(154,279,94,187),(246,518,205,503),(29,567,172,542)]
assert isprime(p) and isprime(q) and h%q==0
sy=[x**3+w**3 for x,w,y,z in rows]
assert all(s%p==C for s in sy)
assert all(s-y**3-z**3==h for s,(x,w,y,z) in zip(sy,rows))
assert len(set(s%q for s in sy))==4
def sig(x,m):return min(x%m,-x%m)
for modulus in (p,q):
    raw=[sig(x,modulus) for r in rows for x in r]
    cub=[sig(x**3,modulus) for r in rows for x in r]
    assert len(set(raw))==len(set(cub))==16
Z=[(s-C)//p for s in sy]
assert max(Z)-min(Z)==1625148 and 2*(max(Z)-min(Z))<q
# Two distinct target menus for the two independent real leaves: no endpoints
# within each 'word' are identified, and the actual normalized shifts are nonzero.
U=[Z[1]-Z[0],Z[2]-Z[0]]
V=[Z[0]-Z[1],Z[3]-Z[1]]
assert all(U) and all(V) and len(set(U))==len(set(V))==2
assert len({(u%q,v%q) for u in U for v in V})==4
assert U[0]*V[1]-U[1]*V[0] != 0
for X in range(1,45):
    Ys=[Y for Y in range(-70,71) if Y and max(abs(X),abs(Y))//gcd(X,Y)<=5]
    assert len(Ys)<=2*divisor_count(X)*5
    S={Y for a in range(-4,5) if a for b in range(-4,5) if b
       for Y in range(-70,71) if Y and abs(a*X-b*Y)<=2}
    T={Y for a in range(-4,5) if a for c in range(-2,3) if a*X!=c
       for b in range(-4,5) if b and (a*X-c)%b==0
       for Y in [(a*X-c)//b] if -70<=Y<=70 and Y}
    assert S==T
print("two-prime genuine no-wrap score records and exact short-relation divisor ledger verified")
