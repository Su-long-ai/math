#!/usr/bin/env python3
"""Finite checks of the actual score digit/raw-gap distinction."""
from collections import Counter
from itertools import product, combinations
from math import comb
from random import Random


def eval_poly(word, p):
    v = 0
    for c in reversed(word):
        v = v * p + c
    return v


def base_p(x, p, k):
    v = []
    for _ in range(k):
        v.append(x % p)
        x //= p
    assert x == 0
    return tuple(v)


def probe(f, derivative, p, d):
    rng = Random(711 + p)
    words = []
    for u in product(range(p), repeat=d):
        a, b = u[:2]
        if derivative(a) % p == 0:
            continue
        c = f(a) % p
        d1 = (f(a) // p + derivative(a) * b) % p
        word = u + (c, d1) + tuple(rng.randrange(p) for _ in range(d-2))
        x = eval_poly(word, p)
        assert f(x) % (p*p) == c + p*d1
        words.append(word)
    n = len(words)
    assert n > p**d//2
    xs = tuple(eval_poly(u,p) for u in words)
    assert len(set(xs)) == n
    # A finite exact Hermite check, with actual (not proxy) top words.
    def datum(w, l, e):
        return sum(comb(j,e)*w[j]*l**(j-e)
                   for j in range(e,len(w))) % p

    for t, jets in (
        (0, tuple((i,0) for i in range(d))),
        (0, tuple((1,i) for i in range(d))),
        (0, tuple((1+i//2,i%2) for i in range(d))),
        (0, ((0,0),)+tuple((1,i) for i in range(d-1))),
        (1, tuple((1,i) for i in range(d-1))),
        (d-2, ((1,0),(2,0))),
        (d-1, ((1,0),)),
        (d-1, ((0,0),)),
        (d, ()),
    ):
        c = Counter(tuple(datum(w,l,e) for l,e in jets)
                    +(w[-t:] if t else ()) for w in words)
        e = sum(z*z for z in c.values())
        assert e <= 12*n, (p,d,t,jets,e,n)

    gaps, marked = Counter(), Counter()
    buckets = {}
    for w,x in zip(words,xs):
        buckets.setdefault(w[0],[]).append((w,x))
    for i,x in enumerate(xs):
        for y in xs[:i]:
            h = abs(y-x)
            gaps[h] += 1
    for b in buckets.values():
        for (w,x),(v,y) in combinations(b,2):
            h = abs(y-x)
            assert h % p == 0 and w[d] == v[d]
            marked[h] += 1
    assert all(gaps[h] == c for h,c in marked.items())
    assert all((y % p) == 0 for y in marked)
    assert len(marked) <= (2*p-1)**(2*d-2)
    # Distinct integer gap bins and orthogonality on the reduced digit cube.
    count = sum(marked.values())
    sq = 2*sum(v*v for v in marked.values())
    assert sq * len(marked) >= 2*count*count
    raw_energy = n*n + 2*sum(v*v for v in gaps.values())
    assert raw_energy <= 16*n*n
    print(p,d,"roots",n,"pair count",2*count,"physical gap support",
          len(marked),"nonzero p-grid energy",sq,"total raw energy",raw_energy)


def axis_divisibility():
    for A in (2,3,7,11):
        for ks in (tuple(range(1,7)),(1,3,4,5,8,10)):
            for i in range(len(ks)):
                w = [3,-2,5]
                for j,c in enumerate(ks):
                    if i == j:
                        continue
                    out = [0]*(len(w)+1)
                    for a,v in enumerate(w):
                        out[a] -= A*c*v
                        out[a+1] += v
                    w = out
                assert all(eval_poly(w,A*c)==0 for j,c in enumerate(ks) if i!=j)
                assert w[0] % (A**(len(ks)-1))==0


def poly_mul(a,b,p):
    v=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            v[i+j]=(v[i+j]+x*y)%p
    return tuple(v)


def modular_rank(rows,p):
    rows=[list(r) for r in rows]
    rank=0
    for j in range(len(rows[0])):
        i=next((i for i in range(rank,len(rows)) if rows[i][j]%p),None)
        if i is None:
            continue
        rows[i],rows[rank]=rows[rank],rows[i]
        norm=pow(rows[rank][j]%p,-1,p)
        rows[rank]=[norm*x%p for x in rows[rank]]
        for i in range(rank+1,len(rows)):
            scale=rows[i][j]%p
            rows[i]=[(x-scale*y)%p for x,y in zip(rows[i],rows[rank])]
        rank+=1
        if rank==len(rows):
            break
    return rank


def rank_gate_calibrations():
    p,k=71,6
    # For these W0 rows divisibility by T and four generic roots
    # annihilates the entire subspace. Thus h S in W0 implies S=0.
    W0={0,2,3,4,5}
    other=set(range(2*k-1))-W0
    rng=Random(3890)
    cases=0
    for roots in (rng.sample(range(1,p),k-2) for _ in range(85)):
        h=(0,1)
        for a in roots:
            h=poly_mul(h,(-a,1),p)
        rows=[[h[r-j] if 0<=r-j<len(h) else 0 for j in range(k)]
              for r in sorted(other)]
        assert modular_rank(rows,p)==k
        square=poly_mul(h,h,p)
        j=next(x for x in sorted(other) if square[x])
        s=tuple(rng.randrange(p) for _ in range(k))
        for scale in (0,2,3,5):
            y=tuple((a+scale*b)*pow(2,-1,p)%p for a,b in zip(s,h))
            z=tuple((a-scale*b)*pow(2,-1,p)%p for a,b in zip(s,h))
            y2,z2 = poly_mul(y,y,p),poly_mul(z,z,p)
            s2=poly_mul(s,s,p)
            lhs = (2*(y2[j]+z2[j])-s2[j])%p
            assert lhs==(scale*scale*square[j])%p
        cases+=1
    # Non-power polynomial coefficient ranks decrease exactly by j each
    # time j jet conditions are imposed at a generic available point.
    d=3
    for j in (3,4,5):
        m=j*d-2
        points=tuple(range(1,d+1))
        rows=[[comb(e,b)*pow(a,e-b,p)%p if e>=b else 0
               for e in range(m)] for a in points for b in range(j)]
        assert modular_rank(rows,p)==m
    print("finite coefficient/ray identities",cases)


def mixed_modulus_axis_calibration():
    f=lambda x:2*x**3-5*x*x+4*x+7
    for p,q in ((101,97),(127,125),(131,128)):
        for j in (1,2,3,4,5):
            H=lambda x:sum((d+1)*x**d for d in range(1,j+1))
            word=[(f(a)%q,H(a)%p) for a in range(q)]
            distribution=Counter(((u+s)%q,(v+t)%p)
                    for u,v in word for s,t in word)
            energy=sum(z*z for z in distribution.values())
            assert energy<=45*p*p
        print("finite mixed-modulus graph",p,q)


if __name__=="__main__":
    probe(lambda x:x**3,lambda x:3*x*x,5,4)
    probe(lambda x:2*x**3-5*x*x+4*x+7,lambda x:6*x*x-10*x+4,7,4)
    probe(lambda x:2*x**3-5*x*x+4*x+7,lambda x:6*x*x-10*x+4,11,3)
    axis_divisibility()
    rank_gate_calibrations()
    mixed_modulus_axis_calibration()
