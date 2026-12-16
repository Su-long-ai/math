"""Integer regressions for the absolute short-dilation comparison."""

from collections import Counter, defaultdict
from cmath import exp
from fractions import Fraction as F
from itertools import product
from math import gcd, pi


def part(n):
    assert n > 0
    rest = n
    for p in (2, 3, 5):
        while rest % p == 0:
            rest //= p
    return n // rest


def stock(limit):
    return [x for x in range(1, limit + 1) if part(x) == x]


def dyad(n):
    return 1 << (n.bit_length() - 1)


def integer_checks(D, U, Z):
    """Compare actual color squares to the exact scaled gap factors."""
    dstock, multipliers = stock(D), stock(U)
    stats = Counter()
    for S in stock(Z):
        roots = [d for d in dstock if gcd(d, S) == 1]
        colors = [a for a in multipliers if gcd(a, S) == 1]
        r = Counter(d - e for d, e in product(roots, repeat=2))
        blocks = defaultdict(list)
        full = Counter()
        for a, b in product(colors, repeat=2):
            g = gcd(a, b)
            a0, b0 = a // g, b // g
            table = Counter((a * d + b * e, a * d % S)
                            for d, e in product(roots, repeat=2))
            full.update(table)
            blocks[(dyad(a), dyad(b), dyad(g))].append(table)
            diagonal = len(roots) ** 2
            off = 0
            for k in range(-D, D + 1):
                if not k or k % S:
                    continue
                n, m = b0 * k, a0 * k
                if not r[n] or not r[m]:
                    continue
                assert part(abs(n)) % (S * b0) == 0
                assert part(abs(m)) % (S * a0) == 0
                off += r[n] * r[m]
                stats["actual nonzero scaled shifts"] += 1
            assert sum(x * x for x in table.values()) == diagonal + off
            stats["color squares"] += 1
            stats["noncoprime colors"] += g > 1
            stats["nondiagonal terms"] += off

        cauchy = 0
        for block in blocks.values():
            merged = Counter()
            for col in block:
                merged.update(col)
            raw = sum(v * v for v in merged.values())
            rhs = len(block) * sum(v * v for col in block for v in col.values())
            assert raw <= rhs
            cauchy += rhs
            stats["gcd blocks"] += 1
        assert sum(v * v for v in full.values()) <= len(blocks) * cauchy
        stats["addresses"] += len(full)
    assert all(v > 0 for v in stats.values())
    return dict(stats)


def sampling_checks(D, U, Q):
    """Exact integral counts, numerical separated-sample and gcd-mask tests."""
    roots, multipliers = stock(D), stock(U)
    samples = [(c, q) for q in range(Q, 2 * Q)
               for c in range(q) if gcd(c, q) == 1]
    spacing = 4 * Q * Q
    bank = sorted(F(c, q) for c, q in samples)
    assert min(y - x for x, y in zip(bank, bank[1:] + [1 + bank[0]])) >= F(1, spacing)
    r = Counter(d - e for d, e in product(roots, repeat=2))
    energies = {}
    groups = defaultdict(list)
    sums = Counter()
    for a, b in product(multipliers, repeat=2):
        g = gcd(a, b)
        energies[a, b] = sum(r[a // g * k] * r[b // g * k]
                             for k in range(-D, D + 1))
        groups[(dyad(a), dyad(b), dyad(g))].append((a, b))

    inversions = 0
    for c, q in samples:
        phases = [exp(2j * pi * c * i / q) for i in range(q)]
        values = {}
        for a in multipliers:
            values[a] = abs(sum(phases[a * d % q] for d in roots))
            # A q-dependent gcd mask with sample-dependent phases.
            divisors = [m for m in range(1, q + 1) if not q % m]
            mask = {m: phases[a * m % q] for m in divisors}
            coeff = {}
            for m in divisors:
                coeff[m] = mask[m] - sum(coeff[j] for j in coeff if not m % j)
            direct = sum(mask[gcd(q, d)] * phases[a * d % q] for d in roots)
            expanded = sum(coeff[m] * sum(phases[a * d % q]
                                          for d in roots if not d % m)
                           for m in divisors if part(m) == m)
            assert abs(direct - expanded) <= 1e-8
            inversions += 1
        cauchy = 0.0
        for block in groups.values():
            subtotal = 0.0
            for a, b in block:
                value = (values[a] * values[b]) ** 2
                sums[a, b] += value
                subtotal += value
            cauchy += len(block) * subtotal
        assert sum(values.values()) ** 4 <= (1 + 1e-9) * len(groups) * cauchy + 1e-8
    for pair, integral in energies.items():
        assert sums[pair] <= (spacing + 8 * pi * D * U) * integral + 1e-8
    return {"reduced samples": len(bank), "sampled products": len(sums),
            "gcd mask inversions": inversions}


def exponents():
    beta, beta0, gam = F(".7498"), F(".7496"), F(".290")
    assert beta0 > F(5, 9) + 2 * gam / 3 + (beta - beta0) * (gam + F(1, 3))
    assert 1 - beta < gam < F(1, 3) < beta0 - gam
    for s, expected in [(".96", ".748208"), (".998", ".7497204"),
                        (".9999", ".74979602")]:
        u = 1 - F(s)
        assert beta * F(s) + (1 - gam) * u == F(expected) < beta
        assert F(2, 3) * (1 + u) < F(expected)
    assert F(".7497204") < F(".74979")
    assert F(".998") * 2 * F(".58") > 1
    assert F(2, 3) * F("1.001") + F(".13") * (gam + F(1, 3)) < beta
    return "exact exponent checks passed"


if __name__ == "__main__":
    print(integer_checks(24, 14, 32))
    print(sampling_checks(18, 11, 17))
    print(exponents())
