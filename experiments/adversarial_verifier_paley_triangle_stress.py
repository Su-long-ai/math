#!/usr/bin/env python3
"""Numerical stress for the Paley-triangle sign tensor.

This is diagnostic only. It does not certify the operator norm.
"""

import math
import numpy as np

PRIMES = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 53, 61, 73, 89, 97, 109, 127, 173, 193, 229, 233]

def legendre(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1

def tensor(p):
    chi = np.array([legendre(x, p) for x in range(p)], dtype=np.float64)
    x = np.arange(p, dtype=int)
    return (
        chi[(x[:, None, None] - x[None, :, None]) % p]
        * chi[(x[None, :, None] - x[None, None, :]) % p]
        * chi[(x[None, None, :] - x[:, None, None]) % p]
    )

def stress(p, restarts=4, iterations=45):
    T = tensor(p)
    rng = np.random.default_rng(1000 + p)
    best = 0.0

    for _ in range(restarts):
        f = rng.normal(size=p)
        g = rng.normal(size=p)
        h = rng.normal(size=p)
        f /= np.linalg.norm(f)
        g /= np.linalg.norm(g)
        h /= np.linalg.norm(h)

        for _ in range(iterations):
            f = np.einsum("abc,b,c->a", T, g, h, optimize=True)
            f /= np.linalg.norm(f)
            g = np.einsum("abc,a,c->b", T, f, h, optimize=True)
            g /= np.linalg.norm(g)
            h = np.einsum("abc,a,b->c", T, f, g, optimize=True)
            h /= np.linalg.norm(h)

        val = abs(np.einsum("abc,a,b,c", T, f, g, h, optimize=True))
        best = max(best, val)

    return best, best / math.sqrt(p)

def verify_trace_identity(p=11):
    T = tensor(p)
    H = np.array([[legendre(a-b, p) for b in range(p)] for a in range(p)], dtype=np.float64)
    rng = np.random.default_rng(123)
    f = rng.normal(size=p)
    g = rng.normal(size=p)
    h = rng.normal(size=p)

    lhs = np.einsum("abc,a,b,c", T, f, g, h)
    rhs = np.trace(np.diag(f) @ H @ np.diag(g) @ H @ np.diag(h) @ H)
    assert abs(lhs-rhs) < 1e-8

verify_trace_identity()

worst = (0.0, None)
rows = []
for p in PRIMES:
    val, ratio = stress(p)
    rows.append((p, val, ratio))
    if ratio > worst[0]:
        worst = (ratio, p)

# Diagnostic guardrail, not a theorem.
assert worst[0] < 4.5

print({"worst_ratio": worst[0], "worst_prime": worst[1]})
for row in rows:
    print({"p": row[0], "value": row[1], "ratio_over_sqrt_p": row[2]})
print("diagnostic_only=PASS")
