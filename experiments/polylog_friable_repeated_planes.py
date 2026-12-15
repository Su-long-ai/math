#!/usr/bin/env python3
"""Finite true-cofactor, Smith projection, and sixth-minor regressions."""
from itertools import combinations, product
from math import gcd, log
from random import Random

PAIRS = tuple(combinations(range(4), 2))


def minors(u, v):
    return tuple(u[i] * v[j] - u[j] * v[i] for i, j in PAIRS)


def smooth(n, y):
    if n < 1:
        return False
    for p in range(2, y + 1):
        while n % p == 0:
            n //= p
        if n == 1:
            return True
    return n == 1


def exercise(u, v, check_projection):
    a = minors(u, v)
    L = max(map(abs, a))
    if not L:
        return 0, 0, 0
    h = max(range(6), key=lambda m: abs(a[m]))
    i, j = PAIRS[h]
    k, ell = (p for p in range(4) if p not in (i, j))
    d = gcd(*a)
    B = L // d
    assert d > 0 and 1 <= B <= L
    gp = gcd(d, u[i], u[j])
    P = d // gp
    rk, rl = v[k] % P, v[ell] % P
    c0 = u[k] * rl - u[ell] * rk
    assert c0 % P == 0 and gcd(gp, u[k], u[ell]) == 1
    strict = 0
    for dk, dl in product(range(-2, 3), repeat=2):
        w = list(v)
        w[k] += dk * P
        w[ell] += dl * P
        mm = minors(u, w)
        assert all(m % d == 0 for p, m in zip(PAIRS, mm)
                   if p != (k, ell))
        zk, zl = (w[k] - rk) // P, (w[ell] - rl) // P
        cross = (u[k] * zl - u[ell] * zk + c0 // P) % gp == 0
        assert cross == all(m % d == 0 for m in mm)
        strict += not cross
    if check_projection and L <= 70:
        hits = 0
        for qk, ql in product(range(L), repeat=2):
            su = u[k] * qk + u[ell] * ql
            sv = v[k] * qk + v[ell] * ql
            qi_num = -su * v[j] + u[j] * sv
            qj_num = -u[i] * sv + su * v[i]
            hits += qi_num % L == qj_num % L == 0
        assert hits * B == L * L, (u, v, hits, B, L)
        return 1, strict, 1
    return 1, strict, 0


def true_fibre(q):
    T = 7 * max(q)
    # A common exact power-of-two dilation supplies the original cutoff.
    # Its literal removal leaves the primitive finite marked stock at T.
    lift = 1 << 1000
    y = int(log(lift * T) ** 1.5)
    if gcd(*q) != 1 or len(set(q)) != 4 or not all(smooth(v, y) for v in q):
        return ()
    words = []
    for u in product(range(4, 8), repeat=4):
        if gcd(*u) != 1:
            continue
        x = tuple(qi * ui for qi, ui in zip(q, u))
        if min(x) * 2 <= T or x[0] + x[1] != x[2] + x[3]:
            continue
        assert all(smooth(v, y) for v in x)
        if gcd(*x) == 1 and len(set(x)) == 4:
            original = tuple(lift * v for v in x)
            assert gcd(*original) == lift
            assert all((lift * T) // 2 < v <= lift * T for v in original)
            assert all(smooth(v, y) for v in original)
            words.append(u)
    return words


def main():
    rng = Random(20151215)
    count = strict = projections = 0
    known = ((4, 8, 5, 5), (8, 4, 5, 5))
    for i in range(401):
        if i == 0:
            u, v = known
        else:
            bank = [4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16]
            u = tuple(rng.choice(bank) for _ in range(4))
            v = tuple(rng.choice(bank) for _ in range(4))
            if gcd(*u) != 1 or gcd(*v) != 1:
                continue
            assert all(smooth(n, 7) for n in u + v)
        a, b, c = exercise(u, v, True)
        count += a
        strict += b
        projections += c
    assert count > 120 and strict > 0 and projections > 30
    q_repeat = (3001, 3007, 3003, 3005)
    repeated = true_fibre(q_repeat)
    assert (5, 6, 4, 7) in repeated and (6, 5, 7, 4) in repeated
    assert min(q_repeat) > 6 * 7 ** 3
    exercise(repeated[0], repeated[-1], True)
    q_single = (3001, 3009, 3005, 3007)
    singleton = true_fibre(q_single)
    assert singleton == [(4, 7, 5, 6)], singleton
    print(f"sixth_minor: {count} true independent pairs; "
          f"{strict} strict six-minus-five decisions; "
          f"{projections} exact projected lattice indices")
    print(f"genuine finite primitive fibres: repeated={repeated}, "
          f"singleton={singleton}; literal cofactor stock [4,7] after a physical smooth dilation")


def carrier_stability():
    from fractions import Fraction
    from math import factorial, prod

    rng = Random(29139)
    palettes = [(2, 17, 19, 23), (3, 7, 43, 47), (5, 13, 59, 67),
                (11, 29, 31, 37)]
    primes = [p for ps in palettes for p in ps]
    small = list(map(Fraction, ("1", "-7/2", "3/5", "53/4", "-3/37", "1/25")))
    common = small + [Fraction(614, 91), Fraction(91, 614)]
    incidence = rescale = reciprocity = zeros = drifts = 0
    for T in (360, 400, 440, 500):
        bank = [[n for bits in product((0, 1), repeat=4)
                 if T < 2*(n := prod(p for p, b in zip(ps, bits) if b)) <= 2*T]
                for ps in palettes]
        words = [Fraction(a+d-b-c, a*b*c*d) for a, b, c, d in product(*bank)]
        nz = [w for w in words if w]
        for mul in small:
            assert sum(not mul*w for w in words) == len(words) - len(nz)
            zeros += len(words) - len(nz)
        for _ in range(110):
            ws = rng.choices(nz, k=4)
            ls = rng.choices(small, k=4)
            S = sum(((-1)**j * l * w for j, (l, w) in
                     enumerate(zip(ls, ws))), Fraction())
            short = prod(abs(l.numerator)*l.denominator for l in ls)
            for p in primes:
                if short % p and sum(w.denominator % p == 0 for w in ws) == 1:
                    assert S and S.denominator % p == 0
                    incidence += 1
            if not S:
                continue
            for l in common:
                r = l*S
                A, D = r.numerator, r.denominator
                assert S.denominator <= D*abs(l.numerator)
                assert D <= S.denominator*l.denominator
                rescale += 1
                for q in (503, 1009):
                    if gcd(D, q) == 1:
                        B = Fraction(A*pow(D, -1, q), q)
                        E = Fraction(-A*pow(q, -1, D), D) + Fraction(A, D*q)
                        assert (B-E).denominator == 1
                        reciprocity += 1
    for s in range(1, 7):
        for _ in range(20):
            n = rng.randrange(100, 1100)
            C = rng.randrange(10**10, 10**12)
            hs = [rng.randrange(1, 16) for i in range(s)]
            v = sum(((-1)**sum(bits)*Fraction(
                     C, n+sum(h for h, b in zip(hs, bits) if b))
                     for bits in product((0, 1), repeat=s)), Fraction())
            a = factorial(s)*C*prod(hs)
            assert Fraction(a, (n+sum(hs))**(s+1)) <= v <= Fraction(a, n**(s+1))
            drifts += 1
    assert min(incidence, rescale, reciprocity, zeros, drifts) > 0
    print(f"carrier stability: {incidence} exclusive-prime checks, {rescale} scales, "
          f"{reciprocity} reciprocities, {zeros} retained zeros, {drifts} real drifts")


if __name__ == "__main__":
    main()
    carrier_stability()
