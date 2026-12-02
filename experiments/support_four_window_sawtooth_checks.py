#!/usr/bin/env python3
"""Verify real four-window nonmonotone modular/conic fixtures exactly."""

from fractions import Fraction as Q
from itertools import combinations, combinations_with_replacement
from math import gcd, isqrt, prod

C = (1, 2, 3, 4)
M = (
    (21, 18, 9),
    (22686937, -28578, 9),
    (8757, -18, 9),
)


def root_forms(z):
    """Positive roots after dividing out p*H, in x1,y1,x2,y2,... order."""
    z = Q(z)
    d = Q(4760, 3)
    u = ((z + 1) / 2, (d - z + 1) / 2, (z - 1) / 2, (d - z - 1) / 2)
    return [(uj / cj + sign * cj**2) / 2 for cj, uj in zip(C, u) for sign in (1, -1)]


def matvec(matrix, v):
    return tuple(sum(a*b for a, b in zip(row, v)) for row in matrix)


def adj3(matrix):
    def minor(i, j):
        a, b = [r for r in range(3) if r != i]
        c, d = [s for s in range(3) if s != j]
        return matrix[a][c]*matrix[b][d] - matrix[a][d]*matrix[b][c]
    return tuple(tuple((-1)**(i+j)*minor(j, i) for j in range(3)) for i in range(3))


def verify_conic_polynomials():
    adj = adj3(M)
    det = sum(a*b for a, b in zip(M[0], [adj[i][0] for i in range(3)]))
    assert det == -5102228880
    for z in [Q(0), Q(1), Q(-1), Q(728, 3), Q(230)]:
        rr = root_forms(z)
        fs = [4*(rr[2*j]**3 - rr[2*j+1]**3) for j in range(4)]
        assert fs[0]+fs[1] == fs[2]+fs[3]
        assert matvec(M, (1, z, z*z)) == tuple(12*f for f in fs[:3])
    # Explicitly verify the conic does not contain the plane k1-k3=0.
    l0, l1, l2 = matvec(adj, (1, 0, 1))
    assert l0*l2 != l1*l1
    return adj


def prime_test(p):
    return p >= 2 and all(p % d for d in range(2, isqrt(p)+1))


def ordered_rows(p, count):
    """One free Y-row parameter v, using 4 physical p-rows each."""
    used = set()
    for v in range(1, p):
        rows = {(12*v) % p, (-6*v) % p, (4*v) % p, (-3*v) % p}
        assert len(rows) == 4
        if rows & used:
            continue
        used.update(rows)
        yield v
        count -= 1
        if not count:
            return
    raise AssertionError("insufficient matching rows")


def fixture(p, marks, R, adj):
    assert prime_test(p) and all(p != q and prime_test(q) for q, _ in marks)
    m = prod(q**e for q, e in marks)
    # Here H=144*d, Y=48*V; K is the first normalized chord-score target.
    base, end = (p+143)//144, ((100001*p)//100000)//144
    step = 10**8*p**4
    center_K = 160087*p**5//16
    rows = ordered_rows(p, R*R)
    seen, rroles = set(), [[] for _ in range(8)]
    samples = []

    def k1(d, V):
        h = 144*d
        u1 = 24*(V+3*p*d)
        return h*(3*u1*u1+p*p*h*h)//4

    for i in range(R*R):
        letter = i % R
        dlo = base + (end-base)*(4*letter+1)//(4*R)
        dhi = base + (end-base)*(4*letter+3)//(4*R)
        target = center_K + step*i
        v = next(rows)
        shift = m*((v*pow(m, -1, p)) % p)

        def V_of(d, j):
            return 728*p*d + shift + p*m*j

        def ceiling_for_j(d):
            h = 144*d
            top = isqrt((4*target - p*p*h**3)//(1728*h))-3*p*d
            return (top - 728*p*d - shift)//(p*m)

        j0 = ceiling_for_j(dlo)-1
        j = next(j for j in range(j0, j0-len(marks)-1, -1)
                 if all((shift//m+p*j) % q for q, _ in marks))
        assert ceiling_for_j(dhi) < j
        a, b = dlo, dhi
        while a+1 < b:
            mid = (a+b)//2
            if k1(mid, V_of(mid, j)) <= target:
                a = mid
            else:
                b = mid
        while gcd(a, m) != 1:
            a -= 1
        assert dlo <= a < dhi
        H, Y = 144*a, 48*V_of(a, j)
        assert Q(728, 3)*p*H % m == Y % m
        X = p*H
        W = 4760*X//3-Y
        U = ((Y+X)//2, (W+X)//2, (Y-X)//2, (W-X)//2)
        gaps = [H*c*c for c in C]
        roots, ks = [], []
        for c, u, h in zip(C, U, gaps):
            assert u % c == 0 and (u//c-p*h) % 2 == 0
            x, y = (u//c+p*h)//2, (u//c-p*h)//2
            assert 0 < y < x < 250*p*p
            assert x-y == p*h and gcd(x-y, m) == 1
            roots += [x, y]
            k, rem = divmod(x**3-y**3, p)
            assert rem == 0 and 4*k == H*(3*u*u+p*p*H*H*c**6)
            ks.append(k)
        assert len(set(roots)) == 8 and set(roots).isdisjoint(seen)
        seen.update(roots)
        for j, x in enumerate(roots):
            rroles[j].append(x)
        assert ks[0]+ks[1] == ks[2]+ks[3]
        t, u = ks[0]-ks[2], ks[0]-ks[3]
        assert t != 0
        for q, e in marks:
            assert len(set(x%q for x in roots)) == 8
            assert len(set(pow(x, 3, q) for x in roots)) == 8
            derivs = {3*x*x % q for x in roots}
            assert len(derivs) == 8 and 0 not in derivs
            assert u % q != 0 and t % q**e == 0 and t % q**(e+1) != 0
            assert all(k % q != 0 for k in ks)
        l0, l1, l2 = matvec(adj, ks[:3])
        assert l0*l2 == l1*l1 and l0 != 0
        assert target - step < ks[0] <= target
        for pw in (1, 2, 3):
            rr = [x**pw for x in roots]
            for J, K in combinations(list(combinations(range(8), 2)), 2):
                if set(J).isdisjoint(K):
                    assert sum(rr[j] for j in J) != sum(rr[k] for k in K)
        for pw in (1, 2):
            ss = [roots[2*j]**pw-roots[2*j+1]**pw for j in range(4)]
            assert ss[0]+ss[1] != ss[2]+ss[3] and ss[0] != ss[2] and ss[1] != ss[3]
        samples.append((H, ks[0]))

    # There is no 3-positive-cube/one-cube equality even across the full A.
    bounds = [(min(ys)**3, max(ys)**3) for ys in rroles]
    for J in combinations_with_replacement(range(8), 3):
        a, b = sum(bounds[j][0] for j in J), sum(bounds[j][1] for j in J)
        assert all(b < c or d < a for c, d in bounds)
    p_rows = {}
    for x in seen:
        p_rows[x % p] = p_rows.get(x % p, 0)+1
    assert set(p_rows.values()) == {2} and len(p_rows) == 4*R*R
    hh, kk = zip(*samples)
    assert all(a < b for a, b in zip(kk, kk[1:]))

    def longest(sign):
        lengths = []
        for j, h in enumerate(hh):
            lengths.append(1+max((lengths[i] for i in range(j)
                                  if sign*hh[i] <= sign*h), default=0))
        return max(lengths)

    assert longest(1) <= 2*R-1 and longest(-1) <= R
    tv = sum(abs(a-b) for a, b in zip(hh, hh[1:]))
    assert tv > (R-1)*(144*(end-base)//2)
    print(f"m={m}: {R*R} true quartets, {4*R*R} prime rows, longest monotone "
          f"paths {longest(1)}/{longest(-1)}, gap variation {tv}")


if __name__ == "__main__":
    adj = verify_conic_polynomials()
    fixture(1000000000039, [(1009, 1)], 13, adj)
    fixture(1000000000039, [(47, 2), (53, 1)], 4, adj)
    print("PASS: fixed conic, true native congruence, physical matching, frozen cuts, nonmonotone gap order")
