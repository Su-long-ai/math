"""Finite arithmetic regression only; no asymptotic assertion is tested here."""

from collections import Counter
from itertools import combinations, combinations_with_replacement, product
from math import isqrt, prod
from random import Random


def prime(p):
    return p > 1 and all(p % i for i in range(2, isqrt(p) + 1))


def cubic(a, b, c):
    return lambda x: ((a * x + b) * x + c) * x - 11


def true_kernel():
    p = 1_000_003
    assert prime(p)
    for a, b, c in [(1, 0, 0), (-2, 5, -9)]:
        f = cubic(a, b, c)
        r = 123_456
        br = (3 * a * r + b) % p
        slope = ((3 * a * r + 2 * b) * r + c) % p
        assert br
        roots = [r + p * t for t in range(1, 8)]
        rows = []
        for tup in combinations_with_replacement(roots, 4):
            t = [(x - r) // p for x in tup]
            rows.append((sum(t), sum(i*i for i in t), sum(map(f, tup)), tup))
        K, zero, shifted = set(), set(), []
        for v, w in product(rows, repeat=2):
            z = v[2] - w[2]
            if z % p**2 == 0:
                K.add(z // p**2)
            if z and z % p**3 == 0:
                zero.add(z)
            if (v[0] - w[0]) % p == 0 and abs(v[1]-w[1]) <= 1:
                shifted.append((v, w))
        assert all((slope * j + br * d) % p not in {k % p for k in K}
                   for j, d in product(range(-9, 10), range(-1, 2)) if (j, d) != (0, 0))
        assert zero and any(v[2] != w[2] for v, w in shifted)
        s = next(s for s in range(2, 200) if prime(s) and all(z % s for z in zero))
        for v, w in shifted:
            assert v[:2] == w[:2] and (v[2] - w[2]) % p**3 == 0
            if len({x % s for x in v[3] + w[3]}) == 1:
                assert v[2] == w[2]
        print("kernel (a,b,c),size,p^3 nonzero,extra prime:", (a,b,c),len(K),len(zero),s)


def coeffs():
    rng = Random(44035)
    trials = 0
    for p, a, b, c, r in [(11, 1, 0, 0, 1), (17, -2, 5, -9, 2), (13, 3, -1, -1, -5)]:
        br = 3*a*r + b
        assert br % p
        f = cubic(a,b,c)
        for j in range(120):
            V = range(5)
            A = [rng.choice([-1,1]) * (1 if j%7 == 0 else rng.randrange(1,p)) for _ in V]
            C = {(i,k):rng.randrange(-5*p,5*p) for i,k in combinations(V,2)}
            if j%2 == 0:
                C = {(i,k):(-a*A[i]*A[k]*pow(br,-1,p)) % p for i,k in C}
            x0 = rng.randrange(-6,7)
            X = {key:val*pow(A[key[0]]*A[key[1]],-1,p)%p for key,val in C.items()}
            def value(I):
                t = x0 + sum(A[i] for i in I) + p*sum(C[q] for q in combinations(I,2))
                return f(r+p*t)
            for k in (3,4):
                for I in combinations(V,k):
                    exact = sum((-1)**(k-h) * value(S) for h in range(k+1) for S in combinations(I,h))
                    norm = prod(A[i] for i in I)
                    sums = sum(X[e] for e in combinations(I,2))
                    if k==3:
                        pred = 2*norm*(br*sums+3*a)
                    else:
                        pairs = sum(X[e]*X[tuple(sorted(set(I)-set(e)))] for e in combinations(I,2) if I[0] in e)
                        pred = norm*(2*br*pairs + 6*a*sums)
                    assert exact % p**k == 0 and (exact//p**k-pred) % p == 0
                    if j%2 == 0:
                        assert (pred%p==0)==(k==3)
                        if k==4:
                            assert (pred*br + 30*a*a*norm)%p == 0
                    trials += 1
    print("Boolean coefficients checked:", trials)


def P(u,v,w):
    t=u+v+w
    return (t*t+16*u*v-16*w*(u+v))**2 - (8*t-32*w)**2*u*v


def resultant():
    exact=0
    for triple in product(range(-28,29),repeat=3):
        u,v,w = triple
        assert P(u,v,w)==P(v,w,u)
        if sum(triple) and not P(u,v,w):
            u,v,w=sorted(triple,key=abs)
            assert u==v and w==2*u and u
            exact += 1
    assert exact == 84
    for p in (7,11,13,17,19,23,29,31):
        points=0
        for x,y,z in product(range(p),repeat=3):
            if (x+y+z)%p==0 or (x*x+y*y+z*z-2*(x+y+z)**2)%p:
                continue
            for h in (1,2,3):
                u,v,w=[(h*j*j)%p for j in (x,y,z)]
                assert P(u,v,w)%p==0
                if pow(2,(p-1)//2,p)==p-1:
                    assert P(u,v,w)!=0
            points+=1
        assert points
    print("resultant signed integral zero triples:", exact)


def fifth_scale():
    for n in (8,17,31):
        X=[(n*i)**3 for i in range(1,n+1)]
        pair=Counter(i+j for i,j in product(X,repeat=2))
        four=Counter()
        for x,v in pair.items():
            for y,w in pair.items():
                four[x+y] += v*w
        T8=sum(v*v for v in four.values())
        assert 4*T8>=n**5 and sum(four.values())==n**4
        print("true dilated fifth-scale control:", n,T8)


if __name__=="__main__":
    true_kernel()
    coeffs()
    resultant()
    fifth_scale()
