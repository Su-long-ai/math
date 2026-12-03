#!/usr/bin/env python3
"""Exact separated score-chord controls for the fourth-scale powerclass erasure."""
from collections import defaultdict
from itertools import product

def cube_core(m):
    m=abs(m); out=1; p=2
    while p*p<=m:
        j=0
        while m%p==0:m//=p;j+=1
        out*=p**(j%3);p+=1
    return out*m

def score(pair):
    x,y=pair
    return x**3-y**3

# An alias across the two ORIGINAL rows, neither of which is itself monochromatic.
orig=(((2,1),(4,9)),((6,3),(13,12)))
g=[list(map(score,R)) for R in orig]
assert g==[[7,-665],[189,469]]
assert sum(g[0])==-sum(g[1])==-658
assert len({x for R in orig for C in R for x in C})==8
assert all(len({cube_core(a) for a in R})==2 for R in g)
assert cube_core(g[0][0])==cube_core(g[1][0])==7
assert g[0][0]+g[1][0]==196 and sum([g[0][1],g[1][1]])==-196

# Genuine independent t'=0 recut, with all eight physical endpoints distinct.
r0=((12,9),(1,10))
r1=((94,84),(23,63))
assert sum(map(score,r0))==sum(map(score,r1))==0
assert len(set(sum(r0+r1,())))==8
assert score(r0[0])+score(r1[0])!=0

# Check the exact d|t', cube-factor completion table on a small arbitrary sparse A.
A=[1,2,3,4,6,8,9,10,12,13,17,20,23,29]
chords=defaultdict(set)
for x,y in product(A,repeat=2):
    if x!=y:chords[x**3-y**3].add((x,y))
classes={z:cube_core(z) for z in chords}
observed=defaultdict(set)
for a,b in product(chords,repeat=2):
    if classes[a]==classes[b]:
        observed[a+b].add((a,b))
divisors=lambda s:{d for d in classes.values() if s%d==0}
for t,vals in observed.items():
    if t==0:
        assert all(a==-b for a,b in vals)
        continue
    sols=set()
    for d in divisors(t):
        for a in chords:
            if d!=classes[a] or t-a not in chords or classes[t-a]!=d:continue
            u=next(i for i in range(1,max(A)+1) if d*i**3==abs(a))
            b=t-a
            v=next(i for i in range(1,max(A)+1) if d*i**3==abs(b))
            eps=1 if a*b>0 else -1
            assert (u+eps*v)!=0 and (t//d)%(u+eps*v)==0
            sols.add((a,b))
    assert sols==vals

# Fixed auxiliary class 7: the specialization is an equation y^3+7z^3=x^3.
single=[(x,y,g) for g,P in chords.items() if cube_core(g)==7 for x,y in P]
assert single and {(2,1,7),(6,3,189)}.issubset(single)
for x,y,g in single:
    z=next(i for i in range(1,max(A)+1) if 7*i**3==abs(g))
    assert y**3+7*(z if g>0 else -z)**3==x**3
print('Exact cross-row alias, zero recut, auxiliary class 7 and nonzero divisor completion table verified.')
