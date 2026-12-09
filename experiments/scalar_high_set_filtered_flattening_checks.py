#!/usr/bin/env python3
from cmath import exp, pi
from math import sqrt

N = 521
ROOTS = [1, 2, 3, 4, 5]
P = [x**3-x for x in ROOTS]
n = len(P)


def circle(alpha):
    return abs(sum(exp(2j*pi*alpha*t) for t in P))


def conv(f, g):
    return [sum(f[u]*g[(v-u)%N] for u in range(N))/N for v in range(N)]


def norm2(f):
    return sqrt(sum(x*x for x in f)/N)


def main():
    beta = 3/1277
    a = .7
    F = [circle(u/N) for u in range(N)]
    S = [u for u in range(N) if circle(beta+u/N) >= a*n]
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
    print("native scalar high-set filtered flattening checks PASS")


if __name__ == "__main__":
    main()
