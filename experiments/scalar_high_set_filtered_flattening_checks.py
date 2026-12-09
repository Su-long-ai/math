#!/usr/bin/env python3
from cmath import exp, pi
from math import sqrt

N = 521
ROOTS = [1, 2, 3, 4, 5]
P = [x**3-x for x in ROOTS]
n = len(P)


def circle(alpha, weights):
    return abs(sum(w*exp(2j*pi*alpha*t) for t,w in zip(P,weights)))


def conv(f, g):
    return [sum(f[u]*g[(v-u)%N] for u in range(N))/N for v in range(N)]


def norm2(f):
    return sqrt(sum(x*x for x in f)/N)


def compression_fixture():
    from itertools import product
    A = {(x,y): 1 for x,y in product(range(5), repeat=2)
         if (x*y+x+3*y)%7 not in {0,1}}
    A = set(A)
    k = 3

    def sums(S):
        out = {(0,0)}
        for _ in range(k):
            out = {(x+a,y+b) for x,y in out for a,b in S}
        return out

    for i in [0,1]:
        counts = {t: sum(x[1-i]==t for x in A) for t in range(5)}
        B = {(j,t) if i==0 else (t,j) for t,m in counts.items()
             for j in range(m)}
        assert len(B)==len(A) and len(sums(B))<=len(sums(A))
        A = B
    interior = {(x,y) for x,y in A if min(x,y)>=1}
    boxes = {(k*x-u,k*y-v) for x,y in interior
             for u,v in product(range(k), repeat=2)}
    assert len(boxes)==len(interior)*k*k and boxes<=sums(A)


def run(weights):
    beta = 3/1277
    a = .7
    F = [circle(u/N, weights) for u in range(N)]
    S = [u for u in range(N) if circle(beta+u/N, weights) >= a*n]
    assert len(S)>1
    f = [N/len(S) if u in S else 0. for u in range(N)]
    bound = max(f)
    for j in range(3):
        g = conv(f, [f[-u%N] for u in range(N)])
        assert abs(sum(g)/N-1)<1e-10
        assert sum(v*h*h for v,h in zip(g,F))/N >= a**4*n*n-1e-9
        a = a*a/2
        g = [v if h>=a*n else 0. for v,h in zip(g,F)]
        mass = sum(g)/N
        assert mass >= 3*a*a-1e-9
        bound /= mass
        f = [v/mass for v in g]
        assert max(f) <= bound+1e-10
    # Exact counting normalization and torsion-free rectification.
    integer = [0]*(2*N-1)
    modular = [0]*N
    for u in S:
        for v in S:
            integer[u+v] += 1
            modular[(u+v)%N] += 1
    e1 = sum(v*v for v in integer)
    e2 = sum(v*v for v in modular)
    assert e1 <= e2 <= 2*e1
    g = conv([float(u in S) for u in range(N)],
             [float((-u%N) in S) for u in range(N)])
    assert abs(norm2(g)**2 * N**3 - e2) < 1e-7
def main():
    run([1]*n)
    run([1,.97,.85,.93,.9])
    compression_fixture()
    print("native scalar high-set filtered flattening checks PASS")


if __name__ == "__main__":
    main()
