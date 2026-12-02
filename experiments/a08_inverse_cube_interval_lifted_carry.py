#!/usr/bin/env python3
"""A08 exact stress test with an additively structured cube image."""

from collections import Counter, defaultdict

P = 10007
V = (289, 78, 2809, 2808)
A0 = (5661696, 10893168, 54336, 2808)
C0 = -1111111014653925143040


def main():
    assert P % 12 == 11
    exponent = pow(3, -1, P-1)
    params = [pow(1+i, exponent, P) for i in range(100)]

    conflict = {r: set() for r in params}
    for i, r in enumerate(params):
        for s in params[i+1:]:
            if any((V[a]*r - V[b]*s) % P == 0
                   for a in range(4) for b in range(4)):
                conflict[r].add(s)
                conflict[s].add(r)

    remaining = set(params)
    chosen = []
    while remaining:
        r = min(remaining, key=lambda x:(len(conflict[x] & remaining), x))
        chosen.append(r)
        remaining.remove(r)
        remaining.difference_update(conflict[r])

    A = [P*A0[i]+V[i]*r for i in range(4) for r in chosen]
    assert len(chosen) == 98 and len(A) == 392
    assert len({x % P for x in A}) == len(A)
    assert len({pow(x, 3, P) for x in A}) == len(A)

    rows = defaultdict(list)
    rows_prov = defaultdict(list)
    for x in A:
        for y in A:
            if x != y:
                s = x**3-y**3
                rows[s % P].append(s)
                rows_prov[s % P].append((s, x, y))

    t0 = P**3*C0
    active = Counter()
    for values in rows.values():
        distinct = set(values)
        for t in {x-y for x in distinct for y in distinct if x != y}:
            active[t] += 1

    assert len(rows) == 10006
    assert min(map(len, rows.values())) == 4
    assert max(map(len, rows.values())) == 161
    assert active[t0] == active[-t0] == 390
    assert max(active.values()) == 390
    assert max(v for t, v in active.items() if t not in (t0, -t0)) == 8

    witnesses = {}
    for g, entries in rows_prov.items():
        by_score = defaultdict(list)
        for s, x, y in entries:
            by_score[s].append((x, y))
        found = None
        for s, pairs in by_score.items():
            for x, y in pairs:
                for z, w in by_score.get(s-t0, []):
                    if len({x, y, z, w}) == 4:
                        found = (x, y, z, w)
                        break
                if found:
                    break
            if found:
                break
        if found:
            witnesses[g] = found
    assert len(witnesses) == 390

    h_values = []
    gap_pairs = []
    for g, (x, y, z, w) in witnesses.items():
        j, jp = x-y, z-w
        h = j-jp
        qv = x*x-y*y-z*z+w*w
        Rv = (x-y)*(x-z)*(w-y)*(w-z)
        Delta = j*(z*z-w*w)-jp*(x*x-y*y)
        Omega = j*(z*z+z*w+w*w)-jp*(x*x+x*y+y*y)
        Nmu = x+y-z-w
        Exc = h*h+3*Nmu*Nmu
        assert all(v % P for v in
                   (j, jp, h, qv, Rv, Delta, Omega, Exc, g))
        h_values.append(h)
        gap_pairs.append((j, jp))
    assert len(set(h_values)) == 98
    assert len(set(gap_pairs)) == 390

    print("PASS inverse-cube interval p=10007")
    print("parameters, n, rows, row-size range:",
          len(chosen), len(A), len(rows),
          min(map(len, rows.values())), max(map(len, rows.values())))
    print("carry count, max support, off-level max:",
          len(active), max(active.values()),
          max(v for t, v in active.items() if t not in (t0, -t0)))
    print("four-distinct rows, distinct h, gap pairs:",
          len(witnesses), len(set(h_values)), len(set(gap_pairs)))


if __name__ == "__main__":
    main()
