#!/usr/bin/env python3
"""Finite certificates for the critical p^4 digit construction (standard library)."""

from collections import Counter


def make_rows(p: int) -> dict[int, list[int]]:
    mod = p**3
    rows = {}
    for r in range(1, p):
        a = pow(3*r**2, -1, mod)
        b = -p*pow(9*r**5, -1, mod)
        c = 5*p**2*pow(81*r**8, -1, mod)
        u = [(a*j + b*j*j + c*j**3) % mod for j in range(p)]
        assert {(3*r*r*t + 3*p*r*t*t + p*p*t**3) % mod for t in u} == set(range(p))
        row = [r + p*t for t in u]
        assert len({t % p for t in u}) == p
        assert all(((x**3-r**3)//p-j) % mod == 0 for j, x in enumerate(row))
        assert max(row) < p**4
        rows[r] = row
    return rows


def chord_counts(p: int, rows: dict[int, list[int]]) -> Counter:
    result = Counter()
    for r, row in rows.items():
        gaps = Counter()
        for j, x in enumerate(row):
            for k, y in enumerate(row):
                if x != y:
                    h, v = (x-y)//p, (x**3-y**3)//p
                    assert h % p and v % p
                    assert (v-j+k) % p**3 == 0
                    gaps[h] += 1
                    result[v] += 1
        assert max(gaps.values()) <= 2
        points = set(row)
        for y in row:
            for x in row:
                if x > y:
                    h = x-y
                    assert y+2*h not in points or y+3*h not in points
        assert all(x**3 % p**4 < 2*p**3 for x in row)
        q = {7: 11, 11: 13, 19: 23, 31: 37}[p]
        buckets = Counter(x % q for x in row)
        assert sum(s*(s-1) for s in buckets.values()) <= p**1.5
    assert sum(result.values()) == p*(p-1)**2
    return result


def sample_energies(p: int, scores: Counter) -> None:
    sums = Counter()
    for x, wx in scores.items():
        for y, wy in scores.items():
            sums[x+y] += wx*wy
    integer_energy = sum(w*w for w in sums.values())
    modular = []
    for k in (3, 4, 5, 6):
        residues = Counter()
        for d, w in sums.items():
            residues[d % p**k] += w
        assert len(residues) <= 4*p**(k-2)
        energy = sum(w*w for w in residues.values())
        assert energy >= integer_energy
        modular.append(energy)
    print(f"p={p}: E_integer={integer_energy}, E_mod (k=3..6)={modular}")


if __name__ == "__main__":
    for p in (7, 11, 19, 31):
        scores = chord_counts(p, make_rows(p))
        if p <= 11:
            sample_energies(p, scores)
    print("Exact digit, horizontal, and selected CRT checks passed.")
