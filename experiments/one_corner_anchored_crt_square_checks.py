"""Exact witnesses for the one-corner CRT-square family (no asymptotic test)."""
from itertools import combinations
from math import prod


def crt(items):
    modulus = prod(m for _, m in items)
    result = sum(r * (modulus // m) * pow(modulus // m, -1, m) for r, m in items)
    return result % modulus, modulus


def first_at_least(residue, modulus, lower):
    return lower + (residue - lower) % modulus


def good_lift(prime, a_residue, L):
    t0 = a_residue * pow(12, -1, prime) % prime
    return next(t0 + prime * j for j in range(prime)
                if ((12 * (t0 + prime * j))**3 - L**3) % prime**2)


def check(Q, p, q):
    L = Q**4
    up = next(u for u in range(p) if (3 * u**2 - 1) % p == 0)
    uq = next(u for u in range(q) if (9 * u**4 - 9 * u**3 + 1) % q == 0)
    i0, modulus = crt(((Q * up, p), (Q * uq, q)))
    tp = good_lift(p, L, L)
    tq = good_lift(q, L * (3 * uq - 9 * uq**4), L)
    t0, tmod = crt(((tp, p**2), (tq, q**2), (L, 31)))
    T = first_at_least(t0, tmod, 10 * L)
    assert 10 * L <= T <= 11 * L
    a = 12 * T
    ell = a**3 - L**3
    assert ell and ell % p == ell % q == 0
    assert ell % p**2 and ell % q**2
    assert (9 * T)**3 + (10 * T)**3 - T**3 - L**3 == ell
    assert (a**3 + T**3 + L**3) % 31 not in {i**3 % 31 for i in range(31)}

    smallest = first_at_least(i0, modulus, (59 * Q + 99) // 100)
    labels = set()
    resultants = set()
    tested = 0
    for i in range(smallest, 3 * Q // 5 + 1, modulus):
        b, c, d = 9 * i**3 * Q - L, 9 * i**4, 3 * i * Q**3 - 9 * i**4
        assert c**3 + d**3 - b**3 == L**3
        block = (a, b, c, d)
        labels.add(tuple(x % modulus for x in block))
        assert a % p == c % p and b % p == d % p and a % p != b % p
        assert a % q == d % q and b % q == c % q and a % q != b % q
        assert all(x % p and x % q for x in block)
        if any(gap % prime**2 == 0 for prime, gap in
               ((p, a - c), (p, b - d), (q, a - d), (q, b - c))):
            continue

        positive, negative = (a, b, T, L), (c, d, 9 * T, 10 * T)
        assert len(set(positive + negative)) == 8
        assert all(1 <= x <= 132 * L for x in positive + negative)
        assert sum(x**3 for x in positive) == sum(x**3 for x in negative)
        assert sum(positive) != sum(negative)
        if any({sum(x**k for x in pair) for pair in combinations(positive, 2)}
               & {sum(x**k for x in pair) for pair in combinations(negative, 2)}
               for k in (1, 2)):
            continue
        R = (a - c) * (a - d) * (b - c) * (b - d)
        assert R % (p * q)**2 == 0 and R % p**3 and R % q**3
        tested += 1
        resultants.add(R)
    assert len(labels) == 1 and tested >= 10 and len(resultants) >= tested // 16
    return tested, len(resultants)


if __name__ == "__main__":
    for Q, p, q in ((2**22, 37, 43), (2**24, 59, 67)):
        count, distinct_R = check(Q, p, q)
        print(f"Q={Q} p={p} q={q} genuine squares={count} distinct resultants={distinct_R}")
