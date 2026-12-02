#!/usr/bin/env python3
"""Finite exact checks for the A07 complete unit matching/conductor skeleton."""

from math import gcd
from collections import defaultdict


def f(x, k):
    return x**3 + k*x


def fp(x, k):
    return 3*x*x + k


def qminus(x, y, k):
    return x*x + x*y + y*y + k


def qplus(x, y, k):
    return x*x - x*y + y*y + k


def pf(n):
    n = abs(n)
    out = []
    p = 2
    while p*p <= n:
        if n % p == 0:
            out.append(p)
            while n % p == 0:
                n //= p
        p += 1
    if n > 1:
        out.append(n)
    return out


def audit(a, b, c, d, k):
    eps = f(a,k) + f(d,k) - f(b,k) - f(c,k)
    assert abs(eps) == 1

    edges = {
        "ad": (a+d, qplus(a,d,k), a, d),
        "bc": (b+c, qplus(b,c,k), b, c),
        "ab": (b-a, qminus(a,b,k), a, b),
        "cd": (d-c, qminus(c,d,k), c, d),
        "ac": (c-a, qminus(a,c,k), a, c),
        "bd": (d-b, qminus(b,d,k), b, d),
    }

    assert edges["ad"][0]*edges["ad"][1] - edges["bc"][0]*edges["bc"][1] == eps
    assert edges["cd"][0]*edges["cd"][1] - edges["ab"][0]*edges["ab"][1] == eps
    assert edges["bd"][0]*edges["bd"][1] - edges["ac"][0]*edges["ac"][1] == eps

    C = {}
    for e,(L,Q,x,y) in edges.items():
        C[e] = gcd(abs(L),abs(Q))
        assert C[e] == gcd(abs(L),abs(fp(x,k)))
        assert C[e] == gcd(abs(L),abs(fp(y,k)))

    complementary = [("ad","bc"),("ab","cd"),("ac","bd")]
    for e1,e2 in complementary:
        assert gcd(C[e1],C[e2]) == 1

    # Symmetric gap/resultant norm identity.
    p = b-a
    q = c-b
    r = d-c
    h = r-p
    u = p+q
    X = p+r
    Y = 2*u+h
    sq = a*a-b*b-c*c+d*d
    lhs = 3*(Y*Y-h*h)*X*X - 12*sq*sq
    rhs = h*(3*h*Y*Y + h**3 + 16*k*h - 16*eps)
    assert lhs == rhs

    # Prime conductor support is intersecting.  Any odd triangle prime divides k.
    allp = set()
    for v in C.values():
        allp.update(pf(v))
    edge_vertices = {
        "ab": frozenset("ab"), "ac": frozenset("ac"), "ad": frozenset("ad"),
        "bc": frozenset("bc"), "bd": frozenset("bd"), "cd": frozenset("cd"),
    }
    for ell in allp:
        E = [e for e,v in C.items() if v % ell == 0]
        for i,e in enumerate(E):
            for ee in E[i+1:]:
                assert edge_vertices[e] & edge_vertices[ee]
        if len(E) >= 3:
            common = set(edge_vertices[E[0]])
            for e in E[1:]:
                common &= set(edge_vertices[e])
            if not common:
                assert ell == 2 or k % ell == 0
                if ell != 2:
                    tri = set()
                    for e in E:
                        tri |= set(edge_vertices[e])
                    vals = {"a":a,"b":b,"c":c,"d":d}
                    # A triangle contains exactly three vertices.
                    assert len(tri) == 3
                    assert all(vals[v] % ell == 0 for v in tri)

    return C


def main():
    total = 0
    triangle = 0
    for k in (-8,-6,-2,0,4,6,10):
        vals = list(range(1,66))
        for ia,a in enumerate(vals):
            for ib in range(ia+1,len(vals)):
                b = vals[ib]
                for ic in range(ib+1,len(vals)):
                    c = vals[ic]
                    for idd in range(ic+1,len(vals)):
                        d = vals[idd]
                        eps = f(a,k)+f(d,k)-f(b,k)-f(c,k)
                        if abs(eps) != 1:
                            continue
                        C = audit(a,b,c,d,k)
                        total += 1
                        primes = set()
                        for v in C.values():
                            primes.update(pf(v))
                        for ell in primes:
                            if sum(v % ell == 0 for v in C.values()) >= 3:
                                triangle += 1
                        if total >= 180:
                            print("complete unit matching checks: PASS", total,
                                  "records; conductor triangle instances", triangle)
                            return
    print("complete unit matching checks: PASS", total,
          "records; conductor triangle instances", triangle)


if __name__ == "__main__":
    main()
