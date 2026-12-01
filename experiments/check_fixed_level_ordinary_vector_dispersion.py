#!/usr/bin/env python3
"""True shift-invariance and line/difference-set witnesses for fixed levels."""
from collections import defaultdict,Counter
from itertools import product
from math import gcd,prod
from random import Random


def diffset(B):
    return {tuple(x-y for x,y in zip(a,b)) for a in B for b in B}


def linecap(B):
    K=1
    for a in B:
        counts=Counter()
        for b in B:
            v=tuple(x-y for x,y in zip(a,b))
            if not any(v):
                continue
            d=gcd(*v)
            d*=1 if next(x for x in v if x)>0 else -1
            counts[tuple(x//d for x in v)]+=1
        K=max(K,1+max(counts.values(),default=0))
    return K


def det4(A):
    from check_adaptive_triple_moment_selector import determinant
    return determinant(A)


def main():
    rng=Random(46991)
    rc=rt=0
    max_size=0
    for _ in range(15):
        slopes=rng.sample(range(-20,20),4)
        assert det4([[1,-3*x,3*x*x,-x**3] for x in slopes])
        A=tuple(sorted(rng.sample(range(1,23),rng.randint(5,9))))
        k=rng.randint(-10,10)
        f=lambda x:x**3+k*x
        groups=defaultdict(list)
        rows=defaultdict(list)
        for W in product(A,repeat=4):
            L=f(W[0])+f(W[1])-f(W[2])-f(W[3])
            if L:groups[L].append(W)
        for x,y,z in product(A,repeat=3):
            if x not in (y,z):rows[f(x)-f(y)-f(z)].append((x,y,z))
        for B in groups.values():
            b=len(B)
            if b<2:continue
            m=linecap(B)
            D=len(diffset(B))
            assert 50*D>=min(b*b/m,b**(4/3)/m**(1/3),b**(8/7))
            rc+=1
            max_size=max(max_size,b)
        for B in rows.values():
            b=len(B)
            if b<2:continue
            assert linecap(B)<=3 and 50*len(diffset(B))>=b**(4/3)
            rt+=1
    assert rc and rt and max_size>=4
    print(f"{rc} true nonzero fixed levels and {rt} actual 3-root rows: PASS")

if __name__=='__main__':main()
