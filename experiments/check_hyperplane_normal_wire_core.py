#!/usr/bin/env python3
"""True signed cubic-score wire fixture and translated-cubic incidence identities."""
from collections import defaultdict
from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
from random import Random

@dataclass(frozen=True)
class Row:
    a: tuple
    raws: tuple
    C: int
    b: int
    w: Fraction

    @property
    def P(self):
        return self.raws[1:]

    @property
    def K(self):
        return sum(t**3 for t in self.P)

    @property
    def B(self):
        return sum(t*c for t, c in zip(self.P, self.a[1:]))

def make():
    out = []
    for r in range(1,5):
        # One conic of full signed directions; off-head projection is not constant.
        a = (r*r, r, 3*r-1, -1)
        for x in range(51,58 if r<4 else 57):
            for ind,P in enumerate(((1,30,-29),(7,28,-27))):
                if x==57 and ind==1:
                    continue
                # Different actual levels for each direction. Only these two
                # ordered physical triples, not the ambient full product, are marked.
                raw = tuple((500**(r-1))*u for u in (x,*P))
                assert len(set(map(abs,raw)))==4
                w = Fraction(1,3) if r==4 and ind else Fraction(1)
                out.append(Row(a,raw,sum(t**3 for t in raw),sum(t*h for t,h in zip(raw,a)),w))
    return out

def peel(rows, seed):
    live = set(rows)
    d, mu = Fraction(7,2), Fraction(5,4)
    wire_deleted, group_deleted = defaultdict(Fraction), defaultdict(Fraction)
    random = Random(seed)
    while True:
        f, g = defaultdict(Fraction), defaultdict(Fraction)
        for r in live:
            f[r.P,r.a] += r.w
            g[r.C,r.a] += r.w
        ops = [('g', k) for k in g if g[k]<mu]
        ops += [('w',r) for r in live if f[r.P,r.a]<d]
        if not ops:
            break
        kind,value = random.choice(ops)
        if kind=='g':
            bad = {r for r in live if (r.C,r.a)==value}
            group_deleted[value] += sum(r.w for r in bad)
            live -= bad
        else:
            wire_deleted[value.P,value.a] += value.w
            live.remove(value)
    assert all(v<d for v in wire_deleted.values())
    assert all(v<mu for v in group_deleted.values())
    assert len(live)==36
    assert {v.a[1] for v in live}=={1,2,3}
    return live

rows=make()
assert len(rows)==51
for seed in range(32):
    live=peel(rows,seed)
graphs=defaultdict(dict)
contexts=defaultdict(set)
for r in live:
    assert r.b==r.a[0]*r.raws[0]+r.B
    assert r.C==Fraction(r.b-r.B,r.a[0])**3+r.K
    if r.C in graphs[r.a]:
        assert graphs[r.a][r.C]==r.b
    graphs[r.a][r.C]=r.b
    contexts[r.a,r.K,r.B].add(r.P)
assert all(len(g)==6 for g in graphs.values())
assert len(contexts)==3 and all(len(p)==2 for p in contexts.values())

# Algebraic degree-of-freedom check using exact rational polynomial arithmetic.
from sympy import Poly, symbols
X=symbols("X")
for a in [1,4,9,16]:
    for kappa in [0,1,-3,7]:
        curves=[]
        for B in range(-2,3):
            for K in range(-2,3):
                curves.append(Poly(((X-B)/a)**3+kappa*(X-B)/a+K,X))
        for g,h in combinations(curves,2):
            assert (g-h).degree() in {0,2}
        for b,b1 in combinations(range(-2,3),2):
            for C,C1 in [(0,99),(1,1),(-7,19)]:
                cross=Poly(((b1-X)/a)**3-((b-X)/a)**3+Fraction(kappa*(b1-b),a)-(C1-C),X)
                assert cross.degree()==2
print("PASS: 51 genuine rows, 32 dynamic deletions, 36 core rows and exact cubic graph polynomials")
