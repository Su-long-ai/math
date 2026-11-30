"""Exact finite regressions for center norm counts and kernel identities.

Complex character examples are spectral smoke tests; they are not proofs
of the stated asymptotic estimates.
"""
from collections import Counter
from cmath import exp
from itertools import product
from math import gcd, pi, sqrt


def generator(p):
    for g in range(2, p):
        if len({pow(g, j, p) for j in range(p - 1)}) == p - 1:
            return g
    raise ValueError(p)


def characters(p):
    g = generator(p)
    idx = {pow(g, j, p): j for j in range(p - 1)}
    return [[0] + [exp(2j * pi * t * idx[x] / (p - 1))
                    for x in range(1, p)] for t in range(p - 1)]


def cubic_images_and_jacobi():
    critical_checks = 0
    for p in (5, 7, 11, 13, 19, 31, 43):
        chars = characters(p)
        for d in range(1, p):
            for t in filter(lambda t: (p - 1) % t == 0, (2, 3, 4)):
                chi = chars[(p - 1) // t]
                assert all(abs(sum(chi[(d - z) % p] * psi[z]
                                   for z in range(1, p))) <= sqrt(p) + 1e-8
                           for psi in chars)
        for e in (1, 2, 3, p - 1):
            f = tuple((x**3 + e*x) % p for x in range(p))
            nu = Counter(f)
            unequal = Counter(f[x] for x, y in product(range(p), repeat=2)
                              if x != y and (x*x+x*y+y*y+e) % p == 0)
            assert all(unequal[v] == nu[v]*(nu[v]-1) for v in range(p))
            detector = [3*nu[v]-unequal[v]-2 for v in range(p)]
            assert all(detector[v] >= 1 for v in nu)
            critical = {f[x] for x in range(p) if (3*x*x+e) % p == 0}
            for d in range(p):
                seq = [detector[(d-z) % p] for z in range(1, p)]
                assert abs(sum(seq)) <= 8
                for psi in chars[1:]:
                    assert abs(sum(a*b for a, b in zip(seq, psi[1:]))) <= 10*sqrt(p)+1e-8
                critical_checks += d in critical
    assert critical_checks > 0


def actual_positive_banks():
    for k in (0, 2, 17):
        a = (1, 2, 4, 7, 11, 12, 19, 23, 30)
        chords = [(x**3+k*x-y**3-k*y, (x-y)*(x+y)**2, x-y, x+y)
                  for x, y in product(a, repeat=2)]
        full = Counter(v-w for (v, _, _, _), (w, _, _, _) in
                       product(chords, repeat=2))
        t = sum(m*m for m in full.values())
        for p in (5, 7, 11, 13, 23):
            banks = [Counter() for _ in range(p)]
            direct = 0
            for (v, l, u, s), (w, ell, h, z) in product(chords, repeat=2):
                if (l-ell) % p != 0:
                    continue
                banks[l % p][v-w] += 1
                direct += full[v-w]
                if gcd(l, p) == 1:
                    r = u*h  # second chord reverses sign
                    assert pow(r % p, (p-1)//2, p) == 1
                    assert (4*(v-w) - (u-h)*((u-h)**2+3*r+4*k)) % p == 0
                    assert (r*z*z-(u*s)**2) % p == 0
            grouped = sum(full[d]*ct for bank in banks for d, ct in bank.items())
            assert direct == grouped and p*grouped >= t


if __name__ == "__main__":
    cubic_images_and_jacobi()
    actual_positive_banks()
    print("verified Jacobi spectra, cubic critical fibres and genuine center-norm banks")
