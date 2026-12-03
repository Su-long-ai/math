"""Finite-group regression for C04 checkpoint 45.

Checks the exact character fourth-moment/correlation identity and the
L-times-L2^2 bound under bounded phase-cell multiplicity.
"""

from collections import defaultdict
import cmath
import math


def chars_mod_prime(p):
    # For small regression primes, use a primitive root and all characters.
    def factors(n):
        out = []
        d = 2
        while d * d <= n:
            if n % d == 0:
                out.append(d)
                while n % d == 0:
                    n //= d
            d += 1
        if n > 1:
            out.append(n)
        return out

    phi = p - 1
    pf = factors(phi)
    g = next(
        x for x in range(2, p)
        if all(pow(x, phi // q, p) != 1 for q in pf)
    )
    log = {}
    cur = 1
    for k in range(phi):
        log[cur] = k
        cur = (cur * g) % p

    chars = []
    for m in range(phi):
        chars.append(
            {
                x: cmath.exp(2j * math.pi * m * log[x] / phi)
                for x in range(1, p)
            }
        )
    return chars


def check(p):
    # Phase values with multiplicity <= 3.
    phases = [1, 1, 2, 3, 3, 4, 5]
    weights = [1, 2, -1, 1j, 2, -2j, 3]
    L = len(phases)
    D = max(phases.count(q) for q in set(phases))

    chars = chars_mod_prime(p)
    lhs = sum(
        abs(sum(a * chi[q] for a, q in zip(weights, phases))) ** 4
        for chi in chars
    ) / (p - 1)

    l2 = sum(abs(a) ** 2 for a in weights)
    assert lhs <= D * L * l2 * l2 + 1e-7

    # Direct ratio-correlation identity.
    f = defaultdict(complex)
    for a, q in zip(weights, phases):
        f[q] += a

    corr_energy = 0.0
    for T in range(1, p):
        s = 0j
        for q in range(1, p):
            tq = (T * q) % p
            s += f[tq] * f[q].conjugate()
        corr_energy += abs(s) ** 2

    assert abs(lhs - corr_energy) < 1e-6


if __name__ == "__main__":
    for prime in (11, 13, 17, 19):
        check(prime)
    print("PASS: fixed-voltage one-character fourth moment")
