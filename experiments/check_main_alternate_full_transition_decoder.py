#!/usr/bin/env python3
"""
Regression for notes/main-alternate-full-transition-decoder.md.

Checks over several finite fields:
  * every actual transition is recovered by the alternate decoder;
  * fixed alternate outer pair U and (Delta J, Delta Q) have <=2 inner V;
  * the reverse fibre is also <=2;
  * (U,V) determines the full transition label uniquely.

No external packages.
"""

import random


def tag(chord, p, kappa):
    x, y = chord
    J = (x - y) % p
    Q = (x * x - y * y) % p
    P = lambda t: (t * t * t + kappa * t) % p
    d = (P(x) - P(y)) % p
    return (J, Q, d)


def label(a, b, p, kappa):
    ta = tag(a, p, kappa)
    tb = tag(b, p, kappa)
    return tuple((tb[i] - ta[i]) % p for i in range(3))


def alt_pair(a, b):
    x, y = a
    z, w = b
    return (x, w), (y, z)


def candidates_from_U(U, u, k, p):
    x, w = U
    out = []
    for y in range(p):
        for z in range(p):
            if (y + z - (x + w + u)) % p:
                continue
            if (y * y + z * z - (x * x + w * w + k)) % p:
                continue
            out.append((y, z))
    return out


def candidates_from_V(V, u, k, p):
    y, z = V
    out = []
    for x in range(p):
        for w in range(p):
            if (x + w - (y + z - u)) % p:
                continue
            if (x * x + w * w - (y * y + z * z - k)) % p:
                continue
            out.append((x, w))
    return out


def main():
    rng = random.Random(20261204)
    total = 0
    max_forward = 0
    max_reverse = 0

    for p in (31, 37, 41, 43):
        for kappa in (0, 1, 5):
            for _ in range(1000):
                a = (rng.randrange(p), rng.randrange(p))
                b = (rng.randrange(p), rng.randrange(p))
                L = label(a, b, p, kappa)
                u, k, D = L
                U, V = alt_pair(a, b)

                fwd = candidates_from_U(U, u, k, p)
                rev = candidates_from_V(V, u, k, p)

                assert V in fwd
                assert U in rev
                assert len(fwd) <= 2
                assert len(rev) <= 2

                max_forward = max(max_forward, len(fwd))
                max_reverse = max(max_reverse, len(rev))

                # Full D only thins the <=2 candidate list.
                for V2 in fwd:
                    x, w = U
                    y, z = V2
                    a2 = (x, y)
                    b2 = (z, w)
                    L2 = label(a2, b2, p, kappa)
                    assert L2[0] == u
                    assert L2[1] == k
                    if L2[2] == D:
                        # Given U,V2 the transition and full label are unique.
                        assert alt_pair(a2, b2) == (U, V2)
                        assert label(a2, b2, p, kappa) == L2

                total += 1

    print("PASS alternate full-transition degree-two decoder regression")
    print(
        {
            "transitions_checked": total,
            "max_forward_fibre": max_forward,
            "max_reverse_fibre": max_reverse,
        }
    )


if __name__ == "__main__":
    main()
