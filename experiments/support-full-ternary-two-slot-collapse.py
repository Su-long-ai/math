"""Exact gates in the padded real ternary test."""
from collections import Counter
from fractions import Fraction
from itertools import product
from math import isqrt

m=102+606*300
assert m%6==0 and m%101==1
h=m**4;L=h//72;S=h**3
E=(9*h//16,L,12*L,15*h//16);b=10*L
assert 72*L==h
wmin=(51*m+99)//100; wmax=53*m//100
start=wmin+(1-wmin)%101
params=list(range(start,wmax+1,101))
roots=[(9*w**4,9*m*w**3-h,3*m**3*w-9*w**4) for w in params]
known=(*E,b);active=set(known)
level=lambda r:r[0]**3-r[1]**3-r[2]**3+r[3]**3
assert level(E)==S-b**3
for X,C,Z in roots:
    assert X**3-C**3+Z**3==S
    assert level((X,b,C,Z))==level(E)
    assert len({X,C,Z})==3 and all(k>0 and k not in active for k in [X,C,Z])
    active.update((X,C,Z))
score_types={x**3%101 for x in active}
assert score_types=={22,7,87,4,61,65,26,97}
for ii in product(score_types|{0},repeat=3):
    if 0 in ii: assert (ii[0]-ii[1]+ii[2])%101!=1
pad0=int(101*((3*h+100)//101))
for j in (1,m*m):
    p=pad0+101*j
    assert p>3*h and p%101==0
summary=[]
for q in (5,7,11,13):
    if m%q==0:continue
    assert len(params)>=2*q
    p2=Counter((x%q,c%q) for x,c,_ in roots)
    p3=Counter(tuple(x%q for x in row) for row in roots)
    assert p2==Counter({(x,c):v for (x,c,z),v in p3.items()})
    assert len(p2)==len(p3)==q
    collisions=Fraction(sum(a*a for a in p2.values()),len(params)**2)
    assert collisions>=Fraction(1,q) and collisions-Fraction(1,q)<=Fraction(q,len(params)**2)
    summary.append((q,str(collisions)))
print("true signed private petals, padding exclusion, actual folded collisions:",len(roots),summary)
