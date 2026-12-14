"""Exact finite mixed-address/real-jet checks, not exponent inference."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations_with_replacement, product
from math import gcd, isqrt


def sub(x, y):
    return tuple(a-b for a, b in zip(x, y))


def sums(Y, t):
    return {tuple(sum(x**j for x in w) for j in (1, 2, 3))
            for w in combinations_with_replacement(Y, t)}


def true_rows(q, R, a, b, c):
    # Whole dense toy: exercise signed jets/aliases, not the model assumption.
    M = 2*q*q*R*R
    W = M//(q*R*R)
    centres = [(2*i+1)*M//(2*R) for i in range(-R, R)]
    bank = defaultdict(set)
    width = M//R
    full = Counter()
    for l in centres:
        for r in range(q):
            y0 = (l-r)//q
            Y = [y0+j for j in (-2*q, -q, -1, 0, 1, q, 2*q)]
            assert all(2*abs(r+q*y-l) <= width for y in Y)
            P = sums(Y, 2)
            D = {sub(x, y) for x, y in product(P, repeat=2)}
            restricted = {d for d in D if d[0] % q == 0 and abs(d[0]) <= W}
            fibres = defaultdict(set)
            for s in P:
                fibres[s[0] % q, s[0]//W].add(s)
            for cell in fibres.values():
                base = min(cell)
                assert {sub(x, base) for x in cell} <= restricted
            assert len(P) <= len(fibres)*len(restricted)
            for h, p, z in restricted:
                k = h//q
                raw = q*h
                square = 2*r*q*h+q*q*p
                cube = 3*r*r*q*h+3*r*q*q*p+q**3*z
                score = a*cube+b*square+c*raw
                u, v = square//q**2, score//q**2
                assert (raw, square, score) == (q*q*k, q*q*u, q*q*v)
                assert (v-(3*a*r+b)*u-(c-3*a*r*r)*k) % q == 0
                assert p == u-2*r*k
                assert a*q*z == v-(3*a*r*r+2*b*r+c)*k-(3*a*r+b)*p
                remainder = cube-3*l*square+3*l*l*raw
                assert a*remainder == score-(3*a*l+b)*square-(c-3*a*l*l)*raw
                assert 2*abs(remainder) <= width**3
                K = F(raw*R**2, M)
                U = F(square*R**2, M**2)
                V = F((score-b*square-c*raw)*R**2, 3*a*M**3)
                xi = F(l, M)
                assert abs(K) <= 1
                assert V-xi*U+xi**2*K == F(R**2*remainder, 3*M**3)
                assert abs(V-xi*U+xi**2*K) <= F(1, 6*R)
                typ = "regular" if k % q or u % q or v % q else "alias"
                full[typ] += 1
                bank[typ, k, u, v].add((r, l))
    assert full["alias"] and full["regular"]
    assert len(bank["alias", 0, 0, 0]) == q*len(centres)
    for (typ, k, u, v), rows in bank.items():
        if typ == "regular":
            assert len({r for r, l in rows}) <= (2 if k % q else 1)
    assert sum(map(len, bank.values())) == sum(full.values())
    return q, R, dict(full), len(bank)


def real_test(s):
    # R is a square. Include K=0, 1/R, nearly double roots and actual roots.
    R = s*s
    bank = set()
    for K, j in product([F(0), F(1, R), F(1, s), F(-1, 2), F(1)],
                        range(-R, R+1, s)):
        xi = F(j, R)
        for E in [F(0), F(1, R), F(1, s), F(-2, s), F(1)]:
            U = 2*K*xi+E
            for off in [F(0), F(-1, R), F(1, R)]:
                bank.add((K, U, xi*U-K*xi**2+off))
    max_counts = Counter()
    for K, U, V in bank:
        bands = Counter()
        for j in range(-R, R+1):
            x = F(j, R)
            if abs(V-x*U+x*x*K) > F(1, R):
                continue
            d = abs(2*K*x-U)
            D = F(1, s)
            if d < D:
                key = 0
            else:
                while 2*D <= d:
                    D *= 2
                key = D
            assert abs(U-2*K*x) <= 2*D
            assert abs(V-K*x*x) <= 3*D
            bands[key] += 1
        for D, count in bands.items():
            if D:
                assert count <= 2+4/D
                max_counts["simple"] = max(count, max_counts["simple"])
            else:
                assert count <= 2*R+1
                assert max(0, count-2)**2*abs(K) <= 16*R
                max_counts["flat"] = max(count, max_counts["flat"])
    assert max_counts["flat"] == 2*R+1
    assert max_counts["simple"] >= s
    return R, len(bank), dict(max_counts)


def mixed_hash():
    q, W = 11, 23
    Y = [0, 1, 3, 5, 7, 11, 15, 23, 28, 72, 159, 232, 301, 375]
    P = sums(Y, 2)
    D = {sub(x, y) for x, y in product(P, repeat=2)
         if (x[0]-y[0]) % q == 0 and abs(x[0]-y[0]) <= W and x != y}
    assert any(d[0] for d in D) and any(not d[0] for d in D)
    for ell in range(2, 20000):
        if ell != q and all(ell % i for i in range(2, isqrt(ell)+1)):
            if all(gcd(*d) % ell for d in D):
                break
    else:
        raise AssertionError
    rows = defaultdict(list)
    for y in Y:
        rows[y % ell].append(y)
    for row in rows.values():
        P = sums(row, 2)
        for x, y in product(P, repeat=2):
            if (x[0]-y[0]) % q == 0 and abs(x[0]-y[0]) <= W:
                assert x == y
    # Mixed address does NOT imply unrestricted modular lift.
    assert 3*q > W and (3*q) % q == 0
    return len(D), ell, max(map(len, rows.values()))


def lever():
    # Exact rational endpoint arithmetic.
    for d, rho in [(F(4, 5), F(2, 5)), (F(6, 7), F(2, 7)),
                   (F(6, 7), F(2, 5)), (F(3, 4), F(1, 4))]:
        beta = d-rho
        assert 2*beta+5*rho/2 <= 2 <= 3*beta+2*rho
        assert 5*rho/2 <= 1
        assert 2-2*d <= beta
        assert 4-4*d+2-2*d-d == 6-7*d
        assert 6*(1-d)-max(0, 4-5*d) == min(2-d, 6-6*d)
        assert 6*(1-d)-(6-7*d) == d


def fifth(n):
    def moment(mult):
        A = [mult*i for i in range(1, n+1)]
        C = Counter(sum(x**3 for x in w) for w in product(A, repeat=4))
        return sum(c*c for c in C.values())
    T = moment(1)
    assert T == moment(n) and 4*T >= n**5
    return n, T


if __name__ == "__main__":
    print("PASS true signed mixed jets", [true_rows(q, R, *abc)
          for q, R in [(5, 3), (7, 4)] for abc in [(1, 0, 0), (-2, 3, -5)]])
    print("PASS real derivative bands and double roots", [real_test(s) for s in (4, 8)])
    print("PASS mixed exact hash", mixed_hash())
    lever()
    print("PASS threshold arithmetic and true fifth", fifth(15))
