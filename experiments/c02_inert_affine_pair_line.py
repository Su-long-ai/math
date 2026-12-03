#!/usr/bin/env python3
"""Finite regression for the inert-prime affine pair-line classification."""

def P(x, kappa, p):
    return (x*x*x + kappa*x) % p

def classify_prime(p, kappa):
    assert p % 3 == 2 and p > 3
    for A in range(p):
        for B in range(p):
            for u in range(p):
                for v in range(p):
                    if u == 0 and v == 0:
                        continue
                    vals = [
                        (P(A+r*u, kappa, p) + P(B+r*v, kappa, p)) % p
                        for r in range(p)
                    ]
                    # A degree-3 polynomial taking one value at >=4 distinct
                    # parameters must be the exceptional anti-diagonal case.
                    counts = {}
                    for z in vals:
                        counts[z] = counts.get(z, 0) + 1
                    if max(counts.values()) >= 4:
                        C = max(counts, key=counts.get)
                        # If p is tiny, >=4 roots is still enough since deg<=3.
                        assert v % p == (-u) % p
                        assert B % p == (-A) % p
                        assert C == 0

def main():
    # Exhaustive small inert primes.
    for p in (5, 11):
        for kappa in range(p):
            classify_prime(p, kappa)
    print("C02 inert affine pair-line classification: PASS")

if __name__ == "__main__":
    main()
