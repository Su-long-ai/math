#!/usr/bin/env python3
"""Symbolic/finite regression for the paired-B09 C4 codegree theorem.

Requires sympy for the symbolic identities.  The finite part uses only
small p=11 and exhaustively checks the fully generic six-endpoint chart.
"""

from collections import defaultdict
import sympy as sp


def symbolic_checks():
    # Target midpoint/gap.
    n, d, K, C, M = sp.symbols("n d K C M")
    m1, j1, R1, m2, j2, R2 = sp.symbols(
        "m1 j1 R1 m2 j2 R2"
    )

    N = (C * d - d**2 - 4 * K) / 12
    Q = 2 * (C * d + 8 * K + 8 * d**2)

    def reduced_mu_parts(m, j, R):
        O = (
            4 * d**3
            + (-C + 2 * j) * d**2
            + (-2 * C * j + 8 * K + 8 * R * j - 2 * j**2) * d
            - 8 * K * j
            + 4 * R * j**2
            - 4 * j**3
        )
        A = 24 * m * (d - j)
        H = (
            3 * C * d**2
            - 16 * K * m
            - 12 * R * j**2
            - 8 * R * j * m
            - 16 * j**2 * m
        )
        return O, A, H

    O1, A1, H1 = reduced_mu_parts(m1, j1, R1)
    O2, A2, H2 = reduced_mu_parts(m2, j2, R2)

    # On n^2=N, mu_i = 2*(O_i+A_i*n)/(H_i+Q*n).
    E = sp.expand(
        (O1 + A1 * n) * (H2 + Q * n)
        - M * (O2 + A2 * n) * (H1 + Q * n)
    )
    rem = sp.rem(sp.Poly(E, n), sp.Poly(n**2 - N, n)).as_expr()
    rem = sp.Poly(sp.expand(rem), n)
    U = sp.Poly(rem.coeff_monomial(n), d)
    V = sp.Poly(rem.coeff_monomial(1), d)

    assert U.degree() == 5
    assert sp.factor(U.LC()) == -64 * (M - 1)
    assert V.degree() == 5

    U1 = sp.Poly(sp.expand(U.as_expr().subs(M, 1)), d)
    V1 = sp.Poly(sp.expand(V.as_expr().subs(M, 1)), d)
    assert U1.degree() == 4
    assert sp.factor(U1.LC()) == 32 * (j1 - j2)
    assert V1.degree() == 5
    assert sp.factor(V1.LC()) == -32 * (m1 - m2)

    # Therefore:
    # M != 1: F=V^2-U^2*N has degree 12, nonzero leading term.
    # M == 1: degree-10 leading coefficient is
    # 1024*((m1-m2)^2 + (j1-j2)^2/12), nonzero on p == 11 mod 12
    # for distinct sources.

    # Raw second-phase ratio polynomial (before the first-ratio conic).
    # Its top homogeneous terms show it is a genuine curve for equal-R
    # distinct sources.
    def raw_omega_rho(m, j):
        O = (
            4 * K * d
            - 4 * K * j
            + d**3
            + 8 * d * m**2
            + 8 * d * m * n
            - 4 * d * n**2
            - j**3
            + 4 * j * m**2
            - 8 * j * m * n
            - 8 * j * n**2
        ) / 4
        rho = (
            (d - j - 2 * m + 2 * n)
            * (
                4 * K
                + d**2
                + d * j
                + 2 * d * m
                + 4 * d * n
                + j**2
                + 4 * j * m
                + 2 * j * n
                + 4 * m**2
                + 4 * m * n
                + 4 * n**2
            )
            / 8
        )
        return sp.expand(O), sp.expand(rho)

    Om1, rh1 = raw_omega_rho(m1, j1)
    Om2, rh2 = raw_omega_rho(m2, j2)
    G = sp.Poly(sp.expand(Om1 * rh2 - M * Om2 * rh1), n, d)
    assert G.total_degree() == 6

    def homog(poly, degree):
        ans = 0
        for mon, coef in poly.terms():
            if sum(mon) == degree:
                ans += coef * n**mon[0] * d**mon[1]
        return sp.factor(ans)

    assert sp.factor(homog(G, 6)) == (
        -d * (M - 1) * (d - 2 * n) * (d + 2 * n) ** 4 / 32
    )
    G1 = sp.Poly(sp.expand(G.as_expr().subs(M, 1)), n, d)
    assert sp.factor(homog(G1, 5)) == (
        n
        * (d + 2 * n) ** 3
        * (d * m1 - d * m2 - j1 * n + j2 * n)
        / 4
    )


def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def P(x, p):
    return (x**3 + x) % p


def R(chord, p):
    x, y = chord
    j = (x - y) % p
    g = (P(x, p) - P(y, p)) % p
    if not j or not g:
        return None
    return g * inv(j * j, p) % p


def phases(src, tgt, p):
    x, y = src
    z, w = tgt
    if len({x, y, z, w}) < 4:
        return None
    j = (x - y) % p
    jp = (z - w) % p
    k = (z - x) % p
    kp = (w - y) % p
    if 0 in (j, jp, k, kp):
        return None

    g = (P(x, p) - P(y, p)) % p
    h = (P(z, p) - P(w, p)) % p
    rho = (P(z, p) - P(x, p)) % p
    delta = (g - h) % p
    if 0 in (g, h, rho, (rho + delta) % p, delta):
        return None

    alpha = j * inv(jp, p) % p
    beta = k * inv(kp, p) % p
    lam = (alpha * (1 - delta * inv(g, p)) - inv(alpha, p)) % p
    mu = (beta * (1 + delta * inv(rho, p)) - inv(beta, p)) % p
    if lam == 0 or mu == 0:
        return None

    S = (x - w) * (y - z) * (x + w - y - z) % p
    if S == 0:
        return None
    return lam, mu


def finite_check():
    p = 11
    chords = [
        (x, y)
        for x in range(p)
        for y in range(p)
        if x != y and R((x, y), p) is not None
    ]

    max_distinct_R = 0
    max_equal_R = 0

    for i, c1 in enumerate(chords):
        for c2 in chords[i + 1 :]:
            if len(set(c1 + c2)) < 4:
                continue
            r1, r2 = R(c1, p), R(c2, p)
            fibres = defaultdict(int)

            for tgt in chords:
                if len(set(c1 + c2 + tgt)) < 6:
                    continue
                ph1 = phases(c1, tgt, p)
                ph2 = phases(c2, tgt, p)
                if ph1 is None or ph2 is None:
                    continue
                l1, m1 = ph1
                l2, m2 = ph2
                key = (l1 * inv(l2, p) % p, m1 * inv(m2, p) % p)
                fibres[key] += 1

            if not fibres:
                continue
            local = max(fibres.values())
            if r1 == r2:
                max_equal_R = max(max_equal_R, local)
            else:
                max_distinct_R = max(max_distinct_R, local)

    assert max_distinct_R <= 24
    # Equal-R is allowed to be linear in p; the theorem only uses a
    # bounded-degree curve and sparse A x A intersection there.
    print(
        "p=11:",
        "max R1!=R2 paired-ratio fibre =",
        max_distinct_R,
        "; max equal-R ambient fibre =",
        max_equal_R,
    )


if __name__ == "__main__":
    symbolic_checks()
    finite_check()
    print("PASS: paired-phase C4 codegree regression.")
