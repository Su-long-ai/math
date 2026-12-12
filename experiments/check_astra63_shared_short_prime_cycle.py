"""A true repeated-prime guarded cycle and its mixed positive receiver identities."""
from collections import defaultdict
from cmath import exp
from itertools import product
from math import isclose, pi, sqrt

X = (1, 4, 8, 9, 15, 16, 20, 26)
QS, RS = (3, 5, 7), (5, 7, 11)
f = lambda x: x**3+2*x

def allowed(x,q,r):
    return q!=r and all(x==y or (x-y)%(q*r)!=0 for y in X)

def k(q,x,y):
    return sum(r for r in RS
      if allowed(x,q,r) and allowed(y,q,r) and (x-y)%r==0)/len(RS)

def four(q,x,y,z,w):
    if x==y or z==w or (x-y)%q or (z-w)%q or x%q==z%q:
        return 0
    return q*q*k(q,y,z)*k(q,w,x)

assert four(3,1,4,9,15)>0
for q in QS:
    for x,y in product(X,repeat=2):
        if x!=y and (x-y)%q==0:
            assert k(q,x,y)==0
    coeff=defaultdict(float)
    for x,y,z,w in product(X,repeat=4):
        wt=four(q,x,y,z,w)
        if wt:
            v=f(x)-f(y)+f(z)-f(w)
            assert v%q==0
            coeff[v]+=wt
    for d in range(13):
        z = {x:exp(2j*pi*f(x)*d/607) for x in X}
        C=sum(v*exp(2j*pi*l*d/607) for l,v in coeff.items()).real
        leading=mixed=constant=0.
        for j,j2 in product(range(q),repeat=2):
            if j==j2: continue
            J=[x for x in X if x%q==j]
            J2=[x for x in X if x%q==j2]
            leading+=abs(sum(z[x]*z[y].conjugate()*k(q,x,y) for x,y in product(J,J2)))**2
            mixed+=sum(abs(sum(z[x]*k(q,x,y) for x in J))**2 for y in J2)
            constant+=sum(k(q,x,y)**2 for x,y in product(J,J2))
        assert isclose(C,q*q*(leading-2*mixed+constant),abs_tol=1e-8)
        fb=sum(z[x]*sum(allowed(x,q,r) for r in RS)/len(RS) for x in X)
        baseline=max(0,abs(fb)**2-sum(k(q,x,x) for x in X))**2
        assert q*q*leading>=baseline-1e-8
    print("literal q reuse",q,"nonzero labels",len(coeff),"raw-range",min(coeff,default=0),max(coeff,default=0))
