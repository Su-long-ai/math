#!/usr/bin/env python3
"""Exact raw-score and genuine-band regression for a nested-positive four-ring."""
from collections import Counter, defaultdict
from itertools import product
from math import cos, fsum, isclose, pi, sin, sqrt


def score(x):
    return x**3


def raw_chords(roots):
    out = defaultdict(list)
    for x, y in product(roots, repeat=2):
        d = score(x) - score(y)
        if d:
            out[d].append((x, y))
    return dict(out)


def conv(a, b):
    out = Counter()
    for x, u in a.items():
        for y, v in b.items():
            out[x+y] += u*v
    return out


def exact_eighth(roots):
    sums2 = Counter(score(x) + score(y) for x, y in product(roots, repeat=2))
    sums4 = conv(sums2, sums2)
    return sum(w*w for w in sums4.values())


def sinc(x):
    return sin(x)/x if x else 1.0


def graph(S, chords):
    out = {v: {} for v in S}
    for v, row in out.items():
        for d, pairs in chords.items():
            if v+d in out:
                row[v+d] = len(pairs)
    assert all(out[w].get(v) == m for v,row in out.items() for w,m in row.items())
    return out


def trace_four(adj):
    trace = 0
    for start, row in adj.items():
        two = Counter()
        for mid, r in row.items():
            for end, s in adj[mid].items():
                two[end] += r*s
        trace += sum(m*m for m in two.values())
    return trace


def audit_band(roots, chords, S, mu, V, c, kappa, expect_negative):
    n = len(roots)
    diff = Counter(x-y for x,y in product(S, repeat=2))
    assert all(c(x) >= kappa for x in S)
    # This left side includes the genuine score-collision loop. The test
    # evaluates actual interval Fourier coefficients analytically (not a DFT).
    direct = n*len(S) + fsum(len(labels)*c(d)*diff[d] for d,labels in chords.items())
    neg = sum(len(txt)*diff[d] for d,txt in chords.items() if c(d) < 0)
    assert (neg > 0) == expect_negative
    # Change-of-variable and BOTH same-band Jensen lower bounds.
    pair_average = fsum(m*c(d)**2 for d,m in diff.items())
    one_average = fsum(m*c(d) for d,m in diff.items())
    assert direct >= mu*V*V*pair_average - 1e-8
    assert pair_average*len(S)**2 >= one_average**2 - 1e-6
    assert one_average >= (kappa*len(S))**2
    assert pair_average >= len(S)**2*kappa**4
    positive_edges = sum(len(txt)*diff[d] for d,txt in chords.items() if c(d) > 0)
    assert positive_edges >= direct - n*len(S) - 1e-8
    if expect_negative:
        careless = n*len(S) + fsum(len(labels)*abs(c(d))*diff[d] for d,labels in chords.items())
        assert careless > direct + 1.0  # actually tests the sign in the shift.
    return neg, positive_edges


def proper(octet):
    raw = tuple(x for pair in octet for x in pair)
    if len(set(raw)) != 8:
        return False
    signed = tuple((1 if i % 2 == 0 else -1)*score(x) for i,x in enumerate(raw))
    vals = [0]
    for x in signed:
        vals += [t+x for t in vals]
    return vals[-1] == 0 and 0 not in vals[1:-1]


def presentations(C, chords, veto):
    result = []
    for d, left in chords.items():
        for x, y in left:
            for u, v in chords.get(C-d, ()):
                row = (x,y,u,v)
                if len(set(row)) == 4 and not set(row) & veto:
                    assert score(x)-score(y)+score(u)-score(v) == C
                    result.append(row)
    return result


def full_native_fixture():
    roots = list(range(1,43))
    n = len(roots)
    M = roots[-1]
    width = 1/(8*M**3)
    mu = 2*width
    V = n/sqrt(2)
    c = lambda z: sinc(2*pi*width*z)
    # On the genuine ordinary interval [-width,width] every raw phase
    # has absolute argument <= pi/4. No sampled/modular majorant is used.
    assert isclose(2*pi*width*M**3, pi/4, rel_tol=1e-15)
    chords = raw_chords(roots)
    assert all(.5 < c(d) <= 1 for d in chords)
    D = chords  # this fixture happens to allow D'=D, as all link signs are positive.
    a = conv({d:len(pairs) for d,pairs in D.items()}, {d:len(pairs) for d,pairs in D.items()})
    assert a[0] == sum(len(pairs)**2 for pairs in D.values())
    T = exact_eighth(roots)
    assert sum(m*m for m in a.values()) <= T
    W = fsum(len(pairs)*c(d) for d,pairs in D.items())
    assert fsum(m*c(k) for k,m in a.items()) >= W*W
    K = 128
    S = {C for C,m in a.items() if C and K <= m < 2*K and c(C) >= .5}
    assert len(S) == 642
    _, total_E = audit_band(roots, chords, S, mu, V, c, .5, False)
    adj = graph(S, D)
    trace = trace_four(adj)
    E = sum(sum(row.values()) for row in adj.values())
    assert E == total_E and E**4 <= trace*len(S)**4
    assert trace <= T*len(S)

    link = ((1,2), (5,3), (8,11), (12,10))
    assert proper(link)
    step = [score(x)-score(y) for x,y in link]
    offsets = (0,step[0],sum(step[:2]),sum(step[:3]))
    origins = sorted(C for C in S if all(C+d in S for d in offsets))
    assert origins == [-4088,-208,26,34937]
    for C in origins:
        points = [C+d for d in offsets]
        assert len(set(points)) == 4
        assert [points[(i+1)%4]-p for i,p in enumerate(points)] == step

    base = origins[0]
    ban = {x for pair in link for x in pair}
    support = []
    for C in (base+d for d in offsets):
        options = presentations(C, D, ban)
        assert options
        row = options[0]
        assert all(c(score(x)-score(y)) >= .5 for x,y in (row[:2],row[2:]))
        support.append((C, len(options), row))
        ban.update(row)
    assert len(ban) == 24

    # Exhaustively enumerate actual labelled walks on the induced 16-point
    # subgraph containing every observed translation of this genuine octet.
    S0 = {C+d for C in origins for d in offsets}
    adj0 = graph(S0, D)
    by_octet = defaultdict(list)
    for a0, row0 in adj0.items():
        for a1 in row0:
            for a2 in adj0[a1]:
                for a3 in adj0[a2]:
                    if a0 not in adj0[a3]:
                        continue
                    ds = (a1-a0,a2-a1,a3-a2,a0-a3)
                    for raw in product(*(D[d] for d in ds)):
                        assert sum(score(x)-score(y) for x,y in raw) == 0
                        by_octet[raw].append(a0)
    assert sum(map(len, by_octet.values())) == trace_four(adj0)
    assert all(len(copies) == len(set(copies)) <= len(S0) for copies in by_octet.values())
    assert sorted(by_octet[link]) == origins
    # Both projection and large-translation bound on one and the same subset.
    survivors = {raw: org for raw,org in by_octet.items() if proper(raw) and len(org) >= 2}
    assert link in survivors
    marks = sum(map(len,survivors.values()))
    assert len(survivors)*len(S0) >= marks >= 2*len(survivors)
    bad_marks = sum(len(org) for raw,org in by_octet.items() if not proper(raw))
    few_marks = sum(len(org) for raw,org in by_octet.items() if proper(raw) and len(org) < 2)
    assert trace_four(adj0) == marks + bad_marks + few_marks
    print(f"|D|={len(D)}, |S|={len(S)}, T={T}, degree sum={E}, walks={trace}")
    print(f"native octet has {len(origins)} exact origins, and literal private support={support}")
    print(f"induced graph |S0|={len(S0)}: retained {len(survivors)} distinct proper "
          f"projected octets with {marks} marks; {bad_marks} bad, {few_marks} few-origin marks")


def signed_mixed_fixture():
    roots = sorted(list(range(5,61,5)) + [2,6,11,17])
    M = roots[-1]
    eps = 1/(1000*M**3)
    mu = 20*eps
    # An ordinary, symmetric union around 0,+1/5,-1/5. At the two
    # nonzero centers the twelve main roots contribute 12, and the
    # extra four scores have residues 3,1,1,3, so Re F=11. Moving
    # anywhere on a window costs <=16*7*pi/1000. Thus V<=|F|<2V.
    V = 10
    center_floor = 12 + 2*cos(2*pi/5) + 2*cos(6*pi/5)
    assert center_floor - 16*7*pi/1000 > V and len(roots) < 2*V
    c = lambda z: .3*sinc(6*pi*z*eps) + .7*cos(2*pi*(z % 5)/5)*sinc(7*pi*z*eps)
    chords = raw_chords(roots)
    D = {d:pairs for d,pairs in chords.items() if c(d) >= .5}
    assert set(D) == {d for d in chords if d % 5 in (0,1,4)}
    aa = conv({d:len(ps) for d,ps in D.items()}, {d:len(ps) for d,ps in D.items()})
    S = {k for k,a in aa.items() if k and 2 <= a < 4 and c(k) >= .5}
    neg, pos = audit_band(roots, chords, S, mu, V, c, .5, True)
    assert len(S) == 1372 and neg == 8 and pos == 28118
    # Odd j=3 same-band signed check, using the now FOUR independent shifts.
    diff = Counter(x-y for x,y in product(S, repeat=2))
    trilinear = len(roots)*len(S) + fsum(
        len(pairs)*c(d)**3*diff[d] for d,pairs in chords.items()
    )
    four_shifts = fsum(m*c(d)**4 for d,m in diff.items())
    assert trilinear >= mu*V*V*four_shifts - 1e-9
    assert four_shifts >= len(S)**2*(.5**8)
    print(f"separate signed band: |S|={len(S)}, {pos} positive and {neg} "
          "negative physical edges; one-shift and odd-three-shift checks passed")


full_native_fixture()
signed_mixed_fixture()
