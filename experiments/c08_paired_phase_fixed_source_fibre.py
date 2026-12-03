#!/usr/bin/env python3
"""Exact finite regression for fixed-source paired B09 phase fibres.

On the fully generic chart for P(X)=X^3+X and primes p == 11 mod 12,
count target chords (z,w) for each fixed physical source chord (x,y) and
fixed paired phase (lambda,mu).

The companion checkpoint proves algebraically that the target gap satisfies
a sextic with leading coefficient 4*(mu^2+3), nonzero because -3 is a
quadratic nonresidue when p == 2 mod 3.  Thus the theoretical residue bound
is 12 (six gaps, at most two target midpoints).
"""

from collections import defaultdict


def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def P(x, p):
    return (x * x * x + x) % p


def check_prime(p):
    assert p % 12 == 11
    fibres = defaultdict(int)

    for x in range(p):
        for y in range(p):
            if x == y:
                continue
            j = (x - y) % p
            g = (P(x, p) - P(y, p)) % p
            if g == 0:
                continue

            for z in range(p):
                if z in (x, y):
                    continue
                kx = (z - x) % p
                rho = (P(z, p) - P(x, p)) % p
                if rho == 0:
                    continue

                for w in range(p):
                    if w in (x, y, z):
                        continue
                    jp = (z - w) % p
                    kp = (w - y) % p
                    if jp == 0 or kp == 0:
                        continue

                    h = (P(z, p) - P(w, p)) % p
                    if h == 0:
                        continue
                    delta = (g - h) % p
                    if delta == 0 or (rho + delta) % p == 0:
                        continue

                    alpha = j * inv(jp, p) % p
                    beta = kx * inv(kp, p) % p
                    lam = (
                        alpha * (1 - delta * inv(g, p)) - inv(alpha, p)
                    ) % p
                    mu = (
                        beta * (1 + delta * inv(rho, p)) - inv(beta, p)
                    ) % p

                    # B09 generic paired-sum chart.
                    paired_sum = (
                        (x - w) * (y - z) * (x + w - y - z)
                    ) % p
                    if paired_sum == 0:
                        continue

                    fibres[(x, y, lam, mu)] += 1

    max_fibre = max(fibres.values(), default=0)
    assert max_fibre <= 12
    print(f"p={p}: max fixed-source (lambda,mu) target fibre = {max_fibre}")


if __name__ == "__main__":
    for prime in (11, 23):
        check_prime(prime)
    print("PASS: all tested generic fixed-source paired-phase fibres <= 12.")
