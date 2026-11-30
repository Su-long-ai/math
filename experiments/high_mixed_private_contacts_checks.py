"""Regression for good finite rows, ridge bound and real two-direction witnesses."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from math import gcd, prod
from sympy import Poly, factorint, symbols

X=symbols('X')
def channels(h,x,k,d):
    return 3*h*x*x-3*h*h*x+h**3+k*h-d, d*d+h*(h*(h*h+3*x*x+4*k)*(h*h+3*h*x+3*x*x+k)-d*(2*h*h+3*h*x-3*x*x-4*k))
def J(h,k,d):
    w=F(h**3+k*h-d,3*h)
    return w*((w-k)**2+k*h*h)
def mod(t,p):return t.numerator*pow(t.denominator,-1,p)%p

stats=Counter()
for p,k,d in [(11,0,3),(13,-3,4),(17,2,-3),(19,-3,4),(23,0,2)]:
    rows={};counts=Counter()
    for h in range(1,p):
        a,b=channels(h,X,k,d)
        vals=[Poly(q,X,modulus=p) for q in (a,b,a*b)]
        if any(v.gcd(v.diff()).degree()!=0 for v in vals):continue
        j=mod(J(h,k,d),p);counts[j]+=1;rows[h]=(j,vals)
    assert max(counts.values(),default=0)<=9
    for h,t in combinations(rows,2):
        j,fs=rows[h];jj,gs=rows[t]
        if j==jj:continue
        for f,g in zip(fs,gs):
            assert f.gcd(g).degree()==0
            stats['unlike J disjoint polynomial roots']+=1

first=(9,402,-317,-249);second=(13,261,-46,-23)
d=sum(x**3 for x in first)
assert d==sum(x**3 for x in second)
for src,dst in [(first,second),(second,first)]:
    h=sum(src);j=J(h,0,d)
    scores=tuple(x**3 for x in dst)
    mask=3*h*d*prod((a-b)*(a+b) for a,b in combinations(scores,2))
    allvals={ (x,c):v for x in dst for c,v in zip('AB',channels(h,x,0,d))}
    new=[]
    for key,v in allvals.items():
        candidates=[p for p,e in factorint(abs(v)).items() if e%2 and mask%p!=0
                    and all(w%p for tag,w in allvals.items() if tag!=key)]
        assert candidates
        new.append(max(candidates))
    assert len(set(new))==8
    print(h,'-->',dst,'privates:',new)
print(dict(stats))
