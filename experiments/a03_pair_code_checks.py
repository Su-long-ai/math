#!/usr/bin/env python3
"""Exact finite checks for the A03 nondegenerate pair code.

Checks:
  * 36 a^2 (R-R') = u+v;
  * the u=0 row graph has degree at most four;
  * u=0 weighted mass <= 4 sum m(t,h)^2;
  * v=0 weighted mass <= 2 sum nu(t,X)^2;
  * nonzero fixed (t,u,v) fibres obey the elementary divisor envelope.
"""

from collections import Counter, defaultdict
from itertools import permutations


def tau(n: int) -> int:
    n = abs(n)
    if n == 0:
        raise ValueError("tau(0)")
    ans = 1
    p = 2
    while p * p <= n:
        if n % p:
            p += 1
            continue
        e = 0
        while n % p == 0:
            n //= p
            e += 1
        ans *= e + 1
        p += 1
    if n > 1:
        ans *= 2
    return ans


def make_record(a, b, c, x, y, z, w):
    t = a * (x**3-y**3-z**3+w**3)
    t += b * (x**2-y**2-z**2+w**2)
    t += c * (x-y-z+w)
    h = x-y-z+w
    q = x*x-y*y-z*z+w*w
    R = (x-y)*(x-z)*(w-y)*(w-z)
    X = 3*a*q + 2*b*h
    C = 3*a*a*h**4 + (12*a*c-4*b*b)*h*h - 12*a*t*h
    assert 36*a*a*R == X*X + C
    return (t,h,q,R,X,C)


def run(coeffs, A):
    a,b,c = coeffs
    recs = []
    cell = Counter()
    mh = Counter()
    nx = Counter()

    for x,y,z,w in permutations(A,4):
        r = make_record(a,b,c,x,y,z,w)
        t,h,q,R,X,C = r
        if R == 0:
            continue
        recs.append(r)
        cell[(t,h,q)] += 1
        mh[(t,h)] += 1
        nx[(t,X)] += 1

    D = max(cell.values(), default=1)

    rows = defaultdict(dict)
    for t,h in mh:
        C = 3*a*a*h**4 + (12*a*c-4*b*b)*h*h - 12*a*t*h
        rows[t][h] = C
    for t, hc in rows.items():
        for h, C in hc.items():
            deg = sum(1 for hp, Cp in hc.items() if Cp == C)
            assert deg <= 4

    by_t = defaultdict(list)
    for r in recs:
        by_t[r[0]].append(r)

    u0 = 0
    v0 = 0
    code = Counter()

    for t, rs in by_t.items():
        for r1 in rs:
            _,h1,q1,R1,X1,C1 = r1
            for r2 in rs:
                _,h2,q2,R2,X2,C2 = r2
                u = C1-C2
                v = X1*X1-X2*X2
                assert 36*a*a*(R1-R2) == u+v
                if u == 0:
                    u0 += 1
                if v == 0:
                    v0 += 1
                if u != 0 and v != 0:
                    code[(t,u,v)] += 1

    mh2 = sum(z*z for z in mh.values())
    nx2 = sum(z*z for z in nx.values())
    assert u0 <= 4*mh2
    assert v0 <= 2*nx2

    for (t,u,v), count in code.items():
        # At most 2*tau(u) signed choices for d=h-h', at most 3 h
        # per d; at most 2*tau(v) signed factor pairs for X^2-X'^2.
        # Each fixed (t,h,q) endpoint cell contributes at most D.
        bound = 12*tau(u)*tau(v)*D*D
        assert count <= bound, ((t,u,v), count, bound)

    return {
        "coeffs": coeffs,
        "records": len(recs),
        "levels": len(by_t),
        "u0_pairs": u0,
        "v0_pairs": v0,
        "nondegenerate_codes": len(code),
        "max_code_fibre": max(code.values(), default=0),
    }


if __name__ == "__main__":
    A = list(range(1,7))
    for coeffs in ((1,0,0),(2,-3,5),(-1,4,2)):
        print(run(coeffs,A))
    print("A03 nondegenerate pair-code exact checks: PASS")
