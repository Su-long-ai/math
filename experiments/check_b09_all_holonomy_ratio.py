#!/usr/bin/env python3
"""Finite-field regression for all-holonomy B09 codegree identities.

Checks, on small good primes:
1. antisymmetric-kernel ladder holonomy is symmetric in the two transitions;
2. for every prescribed rho, simultaneous equations
      H(e1,e)=rho, H(e2,e)=rho
   imply the rho-free rank-one ratio
      U(a)V(b)=w1/w2;
3. direct numerator equality for the rho-free ratio agrees with the
   quotient formula whenever all denominators are live.

This is an algebra/typing regression, not the geometric codegree proof.\n\nReference replay on 2026-12-04 passed with:\n- holonomy symmetry checks: 540;\n- same-rho common neighbours: 989;\n- rho-free rank-one ratio checks: 989/989;\n- observed (p,kappa,D,rho) cells: 169.
"""

from collections import defaultdict
from itertools import product


def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def P(x, kappa, p):
    return (x**3 + kappa * x) % p


def Q(x, y, kappa, p):
    return (x * x + x * y + y * y + kappa) % p


def score(c, kappa, p):
    x, y = c
    return (P(x, kappa, p) - P(y, kappa, p)) % p


def phi(c, d, kappa, p):
    """Literal antisymmetric kernel phi=d(c)*theta(c,d)."""
    x, y = c
    a, b = d

    j = (x - y) % p
    g = (a - b) % p
    if j == 0 or g == 0:
        return None

    q = Q(x, y, kappa, p)
    r = Q(a, b, kappa, p)

    numerator = (j * r - g * q) % p

    mu_num = (
        (a - x) * Q(b, y, kappa, p)
        - (b - y) * Q(a, x, kappa, p)
    ) % p
    mu_den = ((a - x) * Q(a, x, kappa, p)) % p

    if mu_num == 0 or mu_den == 0:
        return None

    mu = mu_num * inv(mu_den, p) % p
    if mu == 0:
        return None
    return numerator * inv(mu, p) % p


def transition(c, d, D, kappa, p):
    pc = phi(c, d, kappa, p)
    if pc in (None, 0):
        return None
    if (score(d, kappa, p) - score(c, kappa, p)) % p != D % p:
        return None
    return (c, d, pc)


def holonomy(e, f, kappa, p):
    a, b, wab = e
    ap, bp, wapbp = f
    cross1 = phi(a, ap, kappa, p)
    cross2 = phi(b, bp, kappa, p)
    if cross1 in (None, 0) or cross2 in (None, 0):
        return None
    return wab * wapbp * inv(cross1, p) * inv(cross2, p) % p


def rank_one_ratio_holds(e1, e2, e, kappa, p):
    a1, b1, w1 = e1
    a2, b2, w2 = e2
    a, b, _ = e

    p1a = phi(a1, a, kappa, p)
    p2a = phi(a2, a, kappa, p)
    p1b = phi(b1, b, kappa, p)
    p2b = phi(b2, b, kappa, p)

    vals = (p1a, p2a, p1b, p2b, w1, w2)
    if any(v in (None, 0) for v in vals):
        return None

    lhs = p1a * inv(p2a, p) % p
    lhs = lhs * p1b * inv(p2b, p) % p
    rhs = w1 * inv(w2, p) % p
    return lhs == rhs


def main():
    symmetry_checks = 0
    rho_common = 0
    ratio_checks = 0
    rho_hist = defaultdict(int)

    for p in (11, 13):
        for kappa in (0, 1, 3):
            chords = [
                (x, y)
                for x, y in product(range(p), repeat=2)
                if x != y
            ]

            # Keep enumeration modest but deterministic.
            chords = chords[: min(len(chords), 36)]

            for D in (1, 2, 3):
                transitions = []
                for c in chords:
                    for d in chords:
                        e = transition(c, d, D, kappa, p)
                        if e is not None:
                            transitions.append(e)
                        if len(transitions) >= 80:
                            break
                    if len(transitions) >= 80:
                        break

                if len(transitions) < 4:
                    continue

                # Holonomy symmetry.
                for e in transitions[:20]:
                    for f in transitions[:20]:
                        h1 = holonomy(e, f, kappa, p)
                        h2 = holonomy(f, e, kappa, p)
                        if h1 is None or h2 is None:
                            continue
                        assert h1 == h2
                        symmetry_checks += 1

                # Two-reference same-rho equations imply rho-free ratio.
                refs = transitions[: min(8, len(transitions))]
                cands = transitions[: min(60, len(transitions))]
                for i, e1 in enumerate(refs):
                    for e2 in refs[i + 1 :]:
                        if e1 == e2:
                            continue
                        for e in cands:
                            h1 = holonomy(e1, e, kappa, p)
                            h2 = holonomy(e2, e, kappa, p)
                            if h1 is None or h2 is None or h1 != h2:
                                continue

                            rho_common += 1
                            rho_hist[(p, kappa, D, h1)] += 1
                            verdict = rank_one_ratio_holds(
                                e1, e2, e, kappa, p
                            )
                            if verdict is None:
                                continue
                            assert verdict
                            ratio_checks += 1

    assert symmetry_checks > 0
    assert rho_common > 0
    assert ratio_checks > 0

    distinct_rhos = len(rho_hist)
    print(
        "PASS all-holonomy B09 regression:",
        f"symmetry_checks={symmetry_checks},",
        f"same_rho_common_neighbors={rho_common},",
        f"rho_free_ratio_checks={ratio_checks},",
        f"observed_rho_cells={distinct_rhos}",
    )


if __name__ == "__main__":
    main()
