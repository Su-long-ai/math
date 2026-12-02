#!/usr/bin/env python3
"""Finite exact checks for the four-coordinate turn-code lemma.

Standard-library only. Tests the algebraic identities and bounded fibres;
it is not a proof of the A05 path-extension hypotheses.
"""
from collections import Counter
from itertools import product
import random


def inv(x, p):
    return pow(x % p, -1, p)


def poly_value(coeffs, x, p):
    # P(X)=a X^3+b X^2+c X+d
    a, b, c, d = coeffs
    return (a*x**3+b*x**2+c*x+d) % p


def q_value(coeffs, u, v, p):
    a, b, c, _ = coeffs
    return (a*(u*u+u*v+v*v)+b*(u+v)+c) % p


def curve_value(coeffs, u, D, Q, p):
    a, b, c, _ = coeffs
    return (
        a*D*D-(3*a*u+b)*D*Q
        +(3*a*u*u+2*b*u+c)*Q*Q-Q**3
    ) % p


def check_turn_map(coeffs, p):
    fibres = Counter()
    for u, v in product(range(p), repeat=2):
        if u == v:
            continue
        D = (poly_value(coeffs, u, p)-poly_value(coeffs, v, p)) % p
        Q = q_value(coeffs, u, v, p)
        if not Q:
            continue
        assert curve_value(coeffs, u, D, Q, p) == 0
        fibres[(D, Q)] += 1
    maximum = max(fibres.values(), default=0)
    assert maximum <= 2

    # Verify the quadratic inverse formula for every realized code.
    for (D, Q), _ in fibres.items():
        h = D*inv(Q, p) % p
        roots = []
        a, b, c, _ = coeffs
        for u in range(p):
            lhs = (
                3*a*u*u+(2*b-3*a*h)*u
                +a*h*h-b*h+c-Q
            ) % p
            if lhs == 0:
                v = (u-h) % p
                if u != v and (
                    (poly_value(coeffs, u, p)-poly_value(coeffs, v, p)) % p,
                    q_value(coeffs, u, v, p)
                ) == (D, Q):
                    roots.append((u, v))
        assert len(roots) == fibres[(D, Q)]
        assert len(roots) <= 2
    return len(fibres), maximum


def random_hypersurface(degree, rng):
    terms = {}
    for i in range(degree+1):
        for j in range(degree+1-i):
            for k in range(degree+1-i-j):
                for ell in range(degree+1-i-j-k):
                    if i+j+k+ell == 0 or i+j+k+ell > degree:
                        continue
                    coeff = rng.randrange(-3, 4)
                    if coeff:
                        terms[(i, j, k, ell)] = coeff
    if not terms:
        terms[(degree, 0, 0, 0)] = 1
    return terms


def eval_hypersurface(terms, x1, y1, x2, y2, p):
    ans = 0
    for (i, j, k, ell), coeff in terms.items():
        ans += coeff*pow(x1, i, p)*pow(y1, j, p)*pow(x2, k, p)*pow(y2, ell, p)
    return ans % p


def check_fibre_component_bound(coeffs, p, degree, trials=200):
    rng = random.Random(1000+p+degree)
    a, b, c, _ = coeffs
    report = []
    for _ in range(trials):
        terms = random_hypersurface(degree, rng)
        x1, y1 = rng.randrange(p), rng.randrange(p)
        # Detect the zero polynomial slice exactly by a (d+1)x(d+1)
        # interpolation grid; p>d.
        slice_zero = all(
            eval_hypersurface(terms, x1, y1, X, Y, p) == 0
            for X in range(degree+1) for Y in range(degree+1)
        )
        if slice_zero:
            continue
        exceptional_u = []
        for u in range(p):
            all_zero = True
            for v in range(p):
                if u == v:
                    continue
                D2 = (poly_value(coeffs, u, p)-poly_value(coeffs, v, p)) % p
                Q2 = q_value(coeffs, u, v, p)
                if eval_hypersurface(terms, x1, y1, D2, Q2, p):
                    all_zero = False
                    break
            if all_zero:
                exceptional_u.append(u)
        # A nonzero degree-d plane slice contains at most floor(d/3)
        # distinct irreducible turn cubics as components.
        report.append(len(exceptional_u))
        assert len(exceptional_u) <= degree//3
    return max(report, default=0), sum(report)


def check_explicit_curve_components(coeffs, p):
    """A product of r distinct turn cubics has exactly those r components."""
    a, b, c, _ = coeffs
    for us in ((5,), (5, 9), (5, 9, 13)):
        terms = curve_coefficients(coeffs, us[0])
        for u in us[1:]:
            terms = multiply_plane_polynomials(terms, curve_coefficients(coeffs, u))
        exceptional = []
        for u in range(p):
            if all(
                plane_value(terms,
                    (poly_value(coeffs, u, p)-poly_value(coeffs, v, p)) % p,
                    q_value(coeffs, u, v, p), p) == 0
                for v in range(p) if v != u
            ):
                exceptional.append(u)
        assert exceptional == list(us)
    return True


def curve_coefficients(coeffs, u):
    a, b, c, _ = coeffs
    return {
        (2, 0): a,
        (1, 1): -(3*a*u+b),
        (0, 2): 3*a*u*u+2*b*u+c,
        (0, 3): -1,
    }


def multiply_plane_polynomials(f, g):
    out = {}
    for (i, j), x in f.items():
        for (k, ell), y in g.items():
            out[(i+k, j+ell)] = out.get((i+k, j+ell), 0)+x*y
    return out


def plane_value(terms, D, Q, p):
    return sum(
        coeff*pow(D, i, p)*pow(Q, j, p)
        for (i, j), coeff in terms.items()
    ) % p


def main():
    cases = (
        (101, (1, 7, 13, 5)),
        (103, (3, 11, 2, 9)),
        (107, (9, 4, 17, 1)),
        (127, (5, 19, 23, 3)),
    )
    for p, coeffs in cases:
        assert p > 3 and coeffs[0] % p
        fibres, maximum = check_turn_map(coeffs, p)
        assert check_explicit_curve_components(coeffs, p)
        print("turn-map", p, "distinct codes", fibres, "max fibre", maximum)
        print("explicit distinct cubic components:", p, "PASS")
        for degree in (1, 2, 3, 4, 5, 6):
            max_exceptional, total = check_fibre_component_bound(
                coeffs, p, degree
            )
            print("hypersurface-slice", p, "degree", degree,
                  "max exceptional endpoints", max_exceptional,
                  "total", total)
    print("four-coordinate turn-code checks: PASS")


if __name__ == "__main__":
    main()
