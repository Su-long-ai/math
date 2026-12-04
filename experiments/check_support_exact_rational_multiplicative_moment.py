#!/usr/bin/env python3
"""Finite exact test of the sign mask and independent-prime product collision."""
from collections import defaultdict
from fractions import Fraction as Q
from itertools import product

weights={Q(1):2,Q(2,3):3,Q(-3,5):2,Q(7,9):1,Q(5,6):4,
         Q(-6,5):1,Q(1,14):2,Q(15,14):3}
ps=[2,3,5,7]

def exponents(x):
    a,b=abs(x.numerator),x.denominator
    out={}
    for p in ps:
        e=0
        while a%p==0: a//=p; e+=1
        while b%p==0: b//=p; e-=1
        if e: out[p]=e
    assert a==b==1
    return out
factors={x:exponents(x) for x in weights}

restore=defaultdict(Q)
for mask in product([-1,1],repeat=len(ps)):
    gate=dict(zip(ps,mask))
    seen=set()
    for x,v in factors.items():
        if any(gate[p]*e<0 for p,e in v.items()):continue
        label=x.numerator*x.denominator
        assert label not in seen
        seen.add(label)
        restore[x]+=Q((1<<len(v))*weights[x],1<<len(ps))
assert restore==weights

def energy(f):
    by=defaultdict(int)
    for x,y in product(weights,repeat=2):
        by[f(x*y)]+=weights[x]*weights[y]
    return sum(z*z for z in by.values())
exact=energy(lambda x:x)
probes=[17,19,23,29,31,37,41,43,47,53,59,61]
false=0
for v in product(weights,repeat=4):
    x,y,z,w=v
    d=x*y-z*w
    if not d:continue
    attachments=sum(d.numerator%p==0 for p in probes)
    a,b,c,d0=[weights[u] for u in v]
    false+=a*b*c*d0*attachments
pooled=sum(energy(lambda x:x.numerator*pow(x.denominator,-1,p)%p) for p in probes)
assert pooled==len(probes)*exact+false
assert false>0
print(f"exact={exact}, kept={len(weights)}, masks={1<<len(ps)}, "
      f"native pooled={pooled}, false-divisor contribution={false}")
