#!/usr/bin/env python3
"""True signed hyperplane and four independent cubic puncture fields."""
import itertools
from math import prod
from sympy import symbols, expand, discriminant, factorint, Poly, QQ, resultant, gcd
from sympy.ntheory.modular import crt

x,A,B,D,T=symbols("x A B D T")
delta=lambda a,b,d:a**6+b**6+d**6-2*(a**3*b**3+a**3*d**3+b**3*d**3)
assert expand(discriminant(D**3*(x**3+1)-(A*x+B)**3,x)+27*D**6*delta(A,B,D))==0
h=(1,2,3,5)
z=(9,-1,-6,5)
assert sum(a*b for a,b in zip(h,z))==14
assert len({abs(a) for a in z})==4 and sum(a**3 for a in z)==637
for kap in (0,2,-3,19):
    C=sum(a**3+kap*a for a in z)
    assert C==637+7*kap and C!=0 and 4*kap**3+27*C*C!=0
triples=list(itertools.combinations(h,3))
classes=[-3*delta(*tri) for tri in triples]
assert classes==[-876,-40272,-27903,-21708]
for j,((a,b,d),p) in enumerate(zip(triples,(73,839,71,67))):
    cubic=Poly(d**3*(x**3+1)-(a*x+b)**3,x,domain=QQ)
    assert cubic.is_irreducible and cubic.galois_group()[0].order()==6
    assert factorint(classes[j])[p]%2==1
    assert all(c%p for i,c in enumerate(classes) if i!=j)

P=[Poly(expand(delta(*[T+c for c in tri])),T) for tri in triples]
assert all(p.degree()==6 and p.discriminant()!=0 and gcd(p,p.diff()).degree()==0 for p in P)
assert all(resultant(a,b)!=0 for a,b in itertools.combinations(P,2))
# The first concrete CRT packet in the new varying direction family.
mods,res,claimed=[],[],[]
for i,c in enumerate(P):
    for p in (7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251):
        if c.discriminant()%p==0 or any(p*p==q for q in mods):
            continue
        good=[r for r in range(p) if c.eval(r)%p==0 and all(d.eval(r)%p for j,d in enumerate(P) if j!=i)]
        if good:
            r=good[0]
            assert c.diff().eval(r)%p
            s=next(r+j*p for j in range(p) if c.eval(r+j*p)%(p*p))
            mods.append(p*p)
            res.append(s)
            claimed.append(p)
            break
assert len(mods)==4
t=int(crt(mods,res)[0])+prod(mods)
assert sum((t+a)*b for a,b in zip(h,z))==7*t+14
for i,p in enumerate(claimed):
    assert P[i].eval(t)%p==0 and P[i].eval(t)%(p*p)!=0
    assert all(c.eval(t)%p for j,c in enumerate(P) if j!=i)
print(f"PASS: 4 independent S3 boundary fields; growing T={t} true CRT private primes {claimed}, all sextic resultants")
