"""Finite exact raw-cube tests of the two-scale physical-anchor receiver.

Uses true proper stock with native binary mark and finite transverse secants.
Only elementary digit, collision, and phase identities are checked here; no
finite regression substitutes for the asymptotic Weil or divisor estimates.
"""
from collections import Counter, defaultdict
from itertools import combinations
import json

from check_astra63_native_central_isolation import source_stock


def qp(x, p):
    q = p * p
    assert x % p
    return (pow(x % q, p - 1, q) - 1) // p


def letter(g, h, z, p):
    return (qp(g-z, p) - qp(h-z, p)) % p


def audit(n, p):
    q = p * p
    f, stock = source_stock(n, p)
    assert stock, (n, p)
    directed = Counter(f[x]-f[y] for x in f for y in f if x != y)
    shallow = Counter()
    for u, k in directed.items():
        shallow[u % p] += k
    deep = Counter()
    for u, k in directed.items():
        for v, ell in shallow.items():
            deep[(u+p*v) % q] += k*ell
    k2 = sum(k*k for k in shallow.values())
    d2 = sum(k*k for k in deep.values())
    assert d2 <= k2*k2
    # Recast the exact same physical pair as a balanced source and target.
    # Last two raw score differences keep their actual opposite signs.
    owners = defaultdict(set)
    for x, y in stock:
        g = (f[x[0]], f[x[1]], -f[y[2]], -f[y[3]])
        h = (f[y[0]], f[y[1]], -f[x[2]], -f[x[3]])
        owners[g].add(h)
    flex_pairs = deep_only = degenerate = additive = noninvariant_marks = 0
    generic_affine_rows = nongeneric_rows = two_variable_pairs = 0
    type_counts = Counter()
    for g, hs in owners.items():
        for h, k in combinations(sorted(hs), 2):
            agree_shallow = tuple(x % p for x in h) == tuple(x % p for x in k)
            different_slots = [i for i in range(4) if h[i] % p != k[i] % p]
            kind = (agree_shallow, tuple(x % q for x in h) == tuple(x % q for x in k),
                    {r % p for r in h} == {r % p for r in k})
            if type_counts[kind] >= 32:
                continue
            type_counts[kind] += 1
            delta = [g[i]-h[i] for i in range(4)]
            dp = [g[i]-k[i] for i in range(4)]
            assert sum(delta) == sum(dp) == 0
            assert (delta[0]+delta[1]) % p == 0 and (dp[0]+dp[1]) % p == 0
            slopes_checked = set()
            for a in range(p):
                if a in {x % p for x in g+h+k}:
                    continue
                match_count = 0
                c = (n+1) % p or 1
                coefs = (1, 2, 1, 2)
                dq = delta[0]-dp[0]
                hb = []
                for b in range(p):
                    z = a+p*b
                    w = [letter(g[i], h[i], z, p) for i in range(4)]
                    wp = [letter(g[i], k[i], z, p) for i in range(4)]
                    match_count += int(w == wp)
                    if agree_shallow and not kind[1]:
                        assert w != wp
                    hb.append((p*sum(t*(x-y) for t, x, y in zip(coefs, w, wp))
                               + c*z*dq) % q)
                    mark = delta[0]+delta[1]
                    assert (p*b*mark) % q == 0
                    noninvariant_marks += int(a*mark % q != 0)
                assert match_count <= (1 if different_slots else p)
                if different_slots:
                    i = different_slots[0]
                    beta_matches = sum(letter(g[i], h[i], a+p*j, p)
                                       == letter(g[i], k[i], a+p*j, p) for j in range(p))
                    assert beta_matches == 1
                # Exact full high digit sum has zero or survives at this a.
                slope = ((hb[1]-hb[0]) % q) // p
                assert all((val-hb[0]-p*j*slope) % q == 0
                           for j, val in enumerate(hb))
                poles = Counter()
                for i, coef in enumerate(coefs):
                    poles[h[i] % p] -= coef
                    poles[k[i] % p] += coef
                nz = {x: coeff for x, coeff in poles.items() if coeff % p}
                rhs = (c*dq+sum(t*pow((x-a) % p, -1, p)
                                for x, t in nz.items())) % p
                assert slope == rhs
                slopes_checked.add(a)
                if nz or c*dq % p:
                    generic_affine_rows += 1
                else:
                    nongeneric_rows += 1
                    assert slope == 0 and hb[0] % p == 0
                    deep_poles = Counter()
                    hmap = {s % p: (s, coef) for s, coef in zip(h, coefs)}
                    kmap = {s % p: (s, coef) for s, coef in zip(k, coefs)}
                    assert hmap.keys() == kmap.keys()
                    for r, (s, coef) in hmap.items():
                        t, coefp = kmap[r]
                        assert coef == coefp
                        deep_poles[r] += coef*((s-t)//p)
                    rem = (c*(dq//p)*a+sum(t*pow((r-a) % p, -1, p)
                                             for r, t in deep_poles.items())) % p
                    assert hb[0]//p == rem
                # Additive unit test is ordinary orthogonality, no exceptions.
                aa = [(j*dq) % q for j in range(q)]
                assert len(set(aa)) == (1 if dq % q == 0 else p if dq % p == 0 else q)
                additive += 1
            if slopes_checked:
                two_variable_pairs += 1
                if different_slots:
                    flex_pairs += 1
                elif tuple(x % q for x in h) != tuple(x % q for x in k):
                    deep_only += 1
                else:
                    degenerate += 1
    return dict(n=n, p=p, stock=len(stock), two_variable_pairs=two_variable_pairs,
                different_shallow_target_pairs=flex_pairs, deep_only_target_pairs=deep_only,
                identical_depth_two_pairs=degenerate, generic_high_slope_rows=generic_affine_rows,
                matched_pole_rows=nongeneric_rows, additive_checks=additive,
                old_mark_not_invariant_under_full_physical_lift=noninvariant_marks,
                anchor_collision_both_sides=(d2, k2*k2))


if __name__ == "__main__":
    out = [audit(38, 17), audit(38, 23), audit(38, 29), audit(38, 31)]
    assert sum(r["different_shallow_target_pairs"] for r in out) > 0
    assert sum(r["generic_high_slope_rows"] for r in out) > 0
    assert sum(r["old_mark_not_invariant_under_full_physical_lift"] for r in out) > 0
    print(json.dumps(out, indent=2))
