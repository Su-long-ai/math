#!/usr/bin/env python3
"""Exact finite/symbolic certificate for the signed-row-separated closed squares."""
from itertools import combinations

import sympy as s


def check():
    t, z = s.symbols("t z")
    d, e, h = t**2, 21, t
    signs = (1, 1, -1, -1)
    S = (16*h+e-d, 16*h-e+d, 4*h+2*(e+d), 4*h-2*(e+d))
    U = (38*h+8*e+16*d, -6*h+16*e+24*d,
         68*h+10*e+22*d, -36*h+14*e+18*d)

    def cubic(R):
        return s.expand(sum(sig*x**3 for sig, x in zip(signs, R)))

    assert cubic(S) == 0
    assert s.expand(sum(sig*x*y*y for sig, x, y in zip(signs, S, U))) == 0
    assert sum(sig*y for sig, y in zip(signs, U)).expand() == 0
    assert sum(sig*x for sig, x in zip(signs, S)).expand() == 24*t
    X = [y+z*x for x, y in zip(S, U)]
    Y = [y-z*x for x, y in zip(S, U)]
    assert cubic(X) == cubic(Y)
    roots = X + Y
    own = [(off+i, off+j) for off in (0, 4) for i in (0, 1) for j in (2, 3)]
    cubics = {}
    for i, j in own:
        f = s.Poly(s.expand(roots[i]**3-roots[j]**3), z)
        coeffs = f.all_coeffs()
        assert s.degree(s.gcd_list(coeffs), t) == 0
        assert any(s.Poly(c, t).coeff_monomial(t**6) != 0 for c in coeffs)
        ft1 = s.Poly(f.as_expr().subs(t, 1), z)
        assert ft1.degree() == 3
        cubics[i, j] = ft1
    checked = 0
    for a, b in combinations(own, 2):
        if len(set(a+b)) == 4:
            assert s.resultant(cubics[a], cubics[b]) != 0
            checked += 1
    assert checked == 20

    positive, negative = (0, 1, 6, 7), (2, 3, 4, 5)
    for power in (1, 2):
        for i, j in combinations(positive, 2):
            for k, l in combinations(negative, 2):
                assert s.expand(roots[i]**power+roots[j]**power
                                -roots[k]**power-roots[l]**power) != 0

    def raw(R):
        return s.prod(R[i]-R[j] for i in (0, 1) for j in (2, 3))

    assert s.expand(raw(X)-raw(Y)) != 0

    def specializing(R, modulus, t0, z0):
        return [int(x.subs({t: t0, z: z0})) % modulus for x in R]

    mod13 = specializing(roots, 13, 1, 2)
    first_three_score = sum(mod13[i]**3 for i in positive[:3]) % 13
    assert first_three_score == 11
    assert first_three_score not in {x**3 % 13 for x in range(13)}

    p = 29
    C = specializing(X, p, 13, 12)
    D = specializing([Y[0], Y[1], Y[3], Y[2]], p, 13, 12)

    def mixed(A, B, k):
        return sum(sig*x**k*y**(3-k) for sig, x, y in zip(signs, A, B)) % p

    level = mixed(C, C, 3)
    ell, quad = [(mixed(C, D, k) - level) % p for k in (2, 1)]
    assert ell == 6 and quad == 19
    R = [(quad*x-ell*y)*pow(quad-ell, -1, p) % p for x, y in zip(C, D)]
    assert C == [26, 2, 20, 5] and D == [7, 13, 18, 5]
    assert R == [8, 17, 12, 5]
    assert mixed(C, C, 3) == mixed(D, D, 3) == mixed(R, R, 3) != 0

    a, b, c, v = s.symbols("a b c v")
    V = [a, b, c, v]
    polys = []
    for point in (C, D, R):
        v_lift = -sum(sig*x*x*y for sig, x, y in zip(signs[:3], point[:3], V[:3]))
        v_lift *= pow(-point[3]**2, -1, p)
        f = sum(sig*x*y*y for sig, x, y in zip(signs, point, V)).subs(v, v_lift)
        g = sum(sig*y**3 for sig, y in zip(signs, V)).subs(v, v_lift)
        res = s.Poly(s.resultant(f.subs(a, 1), g.subs(a, 1), c), b, modulus=p)
        assert res.degree() == 6
        assert all(Q.degree() >= 3 for Q, _ in s.factor_list(res)[1])
        polys.append(res.monic().as_expr())
        ff = s.Poly(f.subs({a: 0, b: 1}), c, modulus=p)
        gg = s.Poly(g.subs({a: 0, b: 1}), c, modulus=p)
        assert s.gcd(ff, gg).degree() == 0
        assert (f.subs({a: 0, b: 0, c: 1}) % p
                or g.subs({a: 0, b: 0, c: 1}) % p)

    return checked, polys


if __name__ == "__main__":
    count, polys = check()
    print(f"{count} disjoint own binary resultants verified; exact mod-13 and mod-29 certificates passed.")
    print("Monic direction resultants:", *polys, sep="\n")
