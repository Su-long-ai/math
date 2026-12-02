#!/usr/bin/env python3
"""Exact B01 regressions for primitive-line labels and lift concentration.

Only the Python standard library is required. The script checks two A08
boundaries: (i) the affine low-height one-line family, and (ii) the
non-affine critical-height depth-one quadratic family.
"""
from collections import Counter, defaultdict
from math import gcd, isqrt


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def dyadic_bin(value, width):
    return (1 if value >= 0 else -1, abs(value) // width)


def affine_a08_regression():
    p = 10007
    base = (5661696, 10893168, 54336, 2808)
    direction = (289, 78, 2809, 2808)
    C0 = -1111111014653925143040
    assert is_prime(p) and p % 3 == 2

    used = set()
    params = []
    for r in range(1, isqrt(p) + 1):
        residues = tuple((r * v) % p for v in direction)
        if len(set(residues)) == 4 and not (set(residues) & used):
            params.append(r)
            used.update(residues)
    by_r = {
        r: tuple(p * base[i] + r * direction[i] for i in range(4))
        for r in params
    }
    A = sorted(x for packet in by_r.values() for x in packet)
    assert len(params) == 88 and len(A) == 352
    cubes = {x: x**3 for x in A}
    by_score = defaultdict(list)
    for x in A:
        for y in A:
            if x != y:
                by_score[cubes[x] - cubes[y]].append((x, y))

    t = p**3 * C0
    records = []
    for x in A:
        for y in A:
            if x == y:
                continue
            for z, w in by_score.get(cubes[x] - cubes[y] - t, ()):
                if len({x, y, z, w}) == 4:
                    records.append((x, y, z, w))
    packets = Counter(tuple(sorted(rec)) for rec in records)
    assert len(records) == 4 * len(params)
    assert len(packets) == len(params) and set(packets.values()) == {4}

    selected = []
    for rec in records:
        x, y, z, w = rec
        j, jp = x - y, z - w
        q = x*x + x*y + y*y
        qp = z*z + z*w + w*w
        s0, r0 = x + w, y + z
        a0, b0 = x*x + x*w + w*w, y*y + y*z + z*z
        g0, h0 = gcd(abs(s0), abs(r0)), gcd(abs(a0), abs(b0))
        residues = [v**3 % p for v in rec]
        eta_num = residues[0] + residues[3] - residues[1] - residues[2]
        assert eta_num % p == 0
        eta = eta_num // p
        if (g0, h0, eta) != (1, 1, 0) or (j - 211*jp) % p:
            continue
        U = (j - 211*jp) // p
        V = (qp - 211*q) // p
        assert U == -16103880
        assert t // p == U*q - jp*V
        row = (x**3 - y**3) % p
        omega = j*qp - jp*q
        assert row and omega % p
        assert (omega * pow(row, -1, p)) % p == (
            211 - pow(211, -1, p)
        ) % p
        assert all(v % p for v in (s0, r0, a0, b0))
        selected.append((rec, U, V, row, omega, j, jp))

    assert len(selected) == 16
    assert len({v for _, _, v, *_ in selected}) == 16
    assert len({row for _, _, _, row, *_ in selected}) == 16
    assert len({omega for _, _, _, _, omega, *_ in selected}) == 16

    width = p // 211
    windows = set()
    for rec, _, _, _, _, j, jp in selected:
        x = rec[0]
        windows.add((x, dyadic_bin(j, width), dyadic_bin(jp, width)))
    assert len(windows) == len(selected)

    return {
        "parameters": len(params),
        "roots": len(A),
        "all_records": len(records),
        "selected": len(selected),
        "distinct_second_lifts": len({v for _, _, v, *_ in selected}),
        "distinct_rows": len({row for _, _, _, row, *_ in selected}),
        "distinct_omega": len({omega for _, _, _, _, omega, *_ in selected}),
        "window_count": len(windows),
        "window_width": width,
    }


def quadratic_a08_regression():
    b = 400
    p = 3*b*b - 3*b + 1
    assert p == 478801 and is_prime(p) and p % 3 == 1

    def roots(u):
        x = 2*u*u + 4*b*u + 4*u + 7*b + 1
        y = 2*u*u + 4*b*u + 3*u + 5*b
        z = 2*u*u + 4*b*u + 5*u + 7*b + 2
        w = 2*u*u + 4*b*u + 4*u + 5*b + 2
        return x, y, z, w

    packets = {u: roots(u) for u in range(1, b + 1)}
    cube_residues = {
        u: tuple(x**3 % p for x in packet)
        for u, packet in packets.items()
    }
    rows = {
        u: (packets[u][0]**3 - packets[u][1]**3) % p
        for u in packets
    }

    exceptional = [u for u in range(1, b + 1)
                   if (1 + 3*(2*u + 3)**2) % p == 0]
    assert exceptional == [398]

    conflicts = {u: set() for u in packets}
    for u in range(1, b + 1):
        for v in range(u + 1, b + 1):
            if (set(cube_residues[u]) & set(cube_residues[v])
                    or rows[u] == rows[v]):
                conflicts[u].add(v)
                conflicts[v].add(u)

    remaining = set(packets) - set(exceptional)
    chosen = []
    while remaining:
        u = min(remaining, key=lambda a: (len(conflicts[a] & remaining), a))
        chosen.append(u)
        remaining.remove(u)
        remaining -= conflicts[u]

    assert len(chosen) == 392
    A = [x for u in chosen for x in packets[u]]
    all_scores = [q for u in chosen for q in cube_residues[u]]
    assert len(A) == 1568 and len(set(A)) == len(A)
    assert len(all_scores) == len(set(all_scores))
    assert len({rows[u] for u in chosen}) == len(chosen)

    directions = set()
    phases = set()
    lift_pairs = set()
    anchors = set()
    heights = []
    lower_bounds = []
    windows = set()
    for u in chosen:
        x, y, z, w = packets[u]
        assert x**3 - y**3 - z**3 + w**3 == p
        j, jp = x - y, z - w
        rho = u + 2*b
        assert (j, jp) == (rho + 1, rho)
        k, m = rho, rho + 1
        assert gcd(k, m) == 1
        alpha = (j * pow(jp, -1, p)) % p
        assert (k*alpha - m) % p == 0
        assert alpha not in directions
        directions.add(alpha)
        phases.add((alpha - pow(alpha, -1, p)) % p)

        q = x*x + x*y + y*y
        qp = z*z + z*w + w*w
        U = (k*j - m*jp) // p
        V = (k*qp - m*q) // p
        assert (U, V) == (0, -1)
        assert k*p == p*(U*q - jp*V)
        lift_pairs.add((U, V))

        assert p < (rho + 1)*(2*rho + 1)
        lower = p / (2*rho + 1)
        upper = rho + 1
        assert lower < upper
        lower_bounds.append(lower)
        heights.append(upper)

        S, R = x + w, y + z
        aa = x*x - x*w + w*w
        cc = y*y - y*z + z*z
        assert S - R == 1 and S*aa - R*cc == p
        assert gcd(S, R) == gcd(aa, cc) == 1
        assert all(v % p for v in (S, R, aa, cc))

        h = j - jp
        Rpoly = j*(x-z)*(w-y)*(w-z)
        delta = j*jp*((z+w) - (x+y))
        omega = j*qp - jp*q
        exceptional_num = 1 + 3*(2*u + 3)**2
        assert h == 1
        assert all(v % p for v in (j, jp, q, Rpoly, delta, omega,
                                   exceptional_num, rows[u]))

        assert x not in anchors
        anchors.add(x)
        W = max(1, p // (rho + 1))
        windows.add((x, dyadic_bin(j, W), dyadic_bin(jp, W)))

    assert len(directions) == len(chosen)
    assert len(phases) == len(chosen)
    assert lift_pairs == {(0, -1)}
    assert len(anchors) == len(chosen)
    assert len(windows) == len(chosen)

    M = max(A)
    return {
        "prime": p,
        "sqrt_prime": p**0.5,
        "parameters": len(chosen),
        "roots": len(A),
        "M": M,
        "M_over_n2": M/(len(A)**2),
        "directions": len(directions),
        "cofactor_phases": len(phases),
        "lift_pairs": sorted(lift_pairs),
        "explicit_height_minmax": (min(heights), max(heights)),
        "proved_height_lower_min": min(lower_bounds),
        "window_count": len(windows),
        "max_window_overlap": 1,
    }


def main():
    affine = affine_a08_regression()
    quadratic = quadratic_a08_regression()
    print("A08 affine low-height boundary:", affine)
    print("A08 quadratic high-height depth-one boundary:", quadratic)
    print("B01 exact-line/lift-label regressions: PASS")


if __name__ == "__main__":
    main()