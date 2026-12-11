#!/usr/bin/env python3
"""Exact signed-root ledgers and genuine shifted-grid checks for e99be27 §1/3."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import ceil, cos, fsum, isclose, isqrt, pi, sin, sqrt


def signed_lag_by_roots(scores, k):
    # Ordered physical root indices, not distinct scores or random phases.
    return Counter(sum(row[:k]) - sum(row[k:]) for row in product(scores, repeat=2*k))


def lifted_quotient_ledger(scores, k, q):
    # Independent order: collapse positive sums by residue before taking their Gram.
    rows = defaultdict(Counter)
    for row in product(scores, repeat=k):
        d, r = divmod(sum(row), q)
        rows[r][d] += 1
    out = Counter()
    for row in rows.values():
        for (s, u), (t, v) in product(row.items(), repeat=2):
            out[s-t] += u*v
    return out


def expected_lift(ledger, q):
    return Counter({t//q: c for t, c in ledger.items() if t % q == 0})


def divisor_totals(ledger, bank):
    out = Counter()
    for t, c in ledger.items():
        if not t:
            continue
        d = abs(t)
        for s in range(1, isqrt(d)+1):
            if d % s:
                continue
            if s in bank:
                out[s] += c
            v = d // s
            if v != s and v in bank:
                out[v] += c
    return out


def score_sq(scores, theta):
    return (
        fsum(cos(2*pi*((s*theta) % 1)) for s in scores)**2
        + fsum(sin(2*pi*((s*theta) % 1)) for s in scores)**2
    )


def lifted_value(ledger, u):
    return fsum(c*cos(2*pi*((d*u) % 1)) for d, c in ledger.items())


def integrate_fourier(ledger, intervals):
    def contribution(k, number):
        if k == 0:
            return number*float(sum(v-u for u, v in intervals))
        return number*fsum(
            (sin(2*pi*k*float(v))-sin(2*pi*k*float(u)))/(2*pi*k)
            for u, v in intervals
        )
    return fsum(contribution(k, number) for k, number in ledger.items())


def merge_intervals(intervals):
    out = []
    for u, v in sorted(intervals):
        assert 0 <= u < v <= 1
        if out and u <= out[-1][1]:
            out[-1] = (out[-1][0], max(v, out[-1][1]))
        else:
            out.append((u, v))
    return out


def check_noninterval_union(ledge, k):
    patterns = {
        5: [(Fraction(1,17), Fraction(3,17)), (Fraction(9,17), Fraction(12,17))],
        7: [(Fraction(1,11), Fraction(2,11)), (Fraction(6,11), Fraction(8,11))],
        12: [(Fraction(0), Fraction(1,13)), (Fraction(5,13), Fraction(9,13))],
    }
    pulls = []
    by_pattern = []
    diagonal = 0
    error = 0
    for q, intervals in patterns.items():
        pulled = [((u+j)/q, (v+j)/q) for j in range(q) for u,v in intervals]
        pulls += pulled
        eq = expected_lift(ledge, q)
        mass = integrate_fourier(ledge, pulled)
        via_lift = integrate_fourier(eq, intervals)
        assert isclose(mass, via_lift, rel_tol=2e-9, abs_tol=5e-7)
        by_pattern.append(mass)
        length = sum(v-u for u,v in intervals)
        diagonal += length*ledge[0]
        error += length*(sum(eq.values())-eq[0])
    true_union = merge_intervals(pulls)
    assert sum(v-u for u,v in true_union) < sum(v-u for u,v in pulls)
    union_mass = integrate_fourier(ledge, true_union)
    assert -1e-7 <= union_mass <= sum(by_pattern)+1e-7
    assert sum(by_pattern) <= float(diagonal+error)+1e-7
    print(f"  T{2*k} retuned/disconnected patterns: "
          f"{len(pulls)} lifts, {len(true_union)} actual union intervals")


def check_fixture(name, raw, polynomial):
    scores = tuple(map(polynomial, raw))
    n = len(raw)
    span = max(scores)-min(scores)
    direct = {k: signed_lag_by_roots(scores,k) for k in (2,4)}
    t4, t8 = [direct[k][0] for k in (2,4)]
    # q at the true T4 extreme has real T4 aliases, and at 2q the T8
    # extreme still aliases. It is not a laundering/no-alias large Q fixture.
    q = 2*span
    comparable = {q, *range(q-q//16, q+q//16+1, max(1,q//191))}
    bank = comparable | {1,2,3,5,7,12}
    by_k = {k:divisor_totals(direct[k],bank) for k in (2,4)}
    good = {h for h in bank if 4*by_k[4][h] <= t8 and by_k[2][h] <= n*n}
    assert bool(good & comparable) and bool(bank-good) and q in good
    assert 0 < by_k[2][q] <= n*n and 0 < 4*by_k[4][q] <= t8
    assert len(bank-good) <= 4*sum(by_k[4].values())//t8 + sum(by_k[2].values())//(n*n)
    for modulus in bank:
        for k in (2,4):
            x = expected_lift(direct[k],modulus)
            assert sum(x.values())-x[0] == by_k[k][modulus]
            assert x == lifted_quotient_ledger(scores,k,modulus)

    v04 = Fraction(t8, 4*(t4+n*n))
    offsets = (0., 1/97, 1/7, sqrt(2)-1, 1/2, (sqrt(5)-1)/2, 6/7, 1-1e-8)
    # For all integer multiples, coefficientwise dropping of aliases proves
    # both inequalities uniformly in u. Check exact coefficients 1..12;
    # evaluate actual grid values for multiple 1, 2, 3 at retuned offsets.
    changed = False
    n_grid_points = 0
    for multiple in range(1,13):
        Q = q*multiple
        ell = {k:expected_lift(direct[k],Q) for k in (2,4)}
        for k in (2,4):
            assert ell[k] == lifted_quotient_ledger(scores,k,Q)
            assert sum(ell[k].values())-ell[k][0] <= by_k[k][q]
        assert 4*(sum(ell[4].values())-t8) <= t8
        assert (sum(ell[2].values())-t4) <= n*n
        if multiple == 2:
            assert sum(ell[4].values())-t8 > 0
        if multiple == 3:
            assert ell[4] == Counter({0:t8}) and ell[2] == Counter({0:t4})
        if multiple > 3:
            continue
        sets = []
        required = ceil(Fraction(Q*t8,2*n**8))
        for u in offsets:
            z = [score_sq(scores,(j+u)/Q) for j in range(Q)]
            n_grid_points += len(z)
            for k in (2,4):
                avg = fsum(s**k for s in z)/Q
                assert isclose(avg, lifted_value(ell[k],u), rel_tol=2e-9, abs_tol=5e-7)
                assert abs(avg-ell[k][0]) <= (sum(ell[k].values())-ell[k][0])+5e-7
            chosen = {j for j,s in enumerate(z) if s*s >= float(v04)}
            sets.append(chosen)
            assert len(chosen) >= required
            assert fsum(z[j]**4 for j in chosen)/Q >= t8/2-5e-7
            assert fsum(z[j]**4 for j in range(Q) if j not in chosen)/Q <= t8/4+5e-7
        changed |= any(a != sets[0] for a in sets[1:])
    assert changed, "same grid does not force identical winning lift labels at every offset"
    print(f"{name}: n={n}, {len(set(scores))} scores, Q={q}, T4={t4}, T8={t8}, "
          f"D4={by_k[2][q]}, D8={by_k[4][q]}, exact valid bank={len(good)}/{len(bank)}, "
          f"grid evaluations={n_grid_points}, changing winners PASS")
    for k in (2,4):
        check_noninterval_union(direct[k],k)


def main():
    check_fixture("pure", (1,2,4,8,16), lambda x:x**3)
    # f(-3)=f(1)=f(2)=-5, keep all three distinct physical roots, as required.
    check_fixture("nonpure-triple-score-alias", (-5,-3,1,2,6,16), lambda x:x**3-7*x+1)
    print("PASS: exact continuous Fourier identities, uniform alias caps, same-Q "
          "all-multiple thresholds and independent physical shifted-grid probes")
    print("Scope: finite integer consistency checks, not an asymptotic excess, "
          "minor-arc bound, or construction of a forbidden sequence.")


if __name__ == "__main__":
    main()
