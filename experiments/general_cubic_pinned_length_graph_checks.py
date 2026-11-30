#!/usr/bin/env python3
"""Exact center-norm and modular decoding checks for actual cubics."""

from itertools import product


def f(x, k):
    return x**3 + k*x


def phi(h, k):
    return h**3 + 4*k*h


def check():
    # A real six-distinct homogeneous edge, not a pure-cube surrogate.
    k, p, q = -463219, 5, 7
    za, zb, ua, va, ub, vb = 500, 696, 1853, 1755, 1098, 706
    roots = (za, zb, ua, va, ub, vb)
    assert all(x > 0 and 3*x*x + k > 0 for x in roots)
    assert len(set(roots)) == 6
    assert all((3*x*x+k) % q for x in roots)
    assert ((zb-za) % q**2, (ua-va) % q**2, (ub-vb) % q**2) == (0, 0, 0)
    assert ((za-va) % p, (zb-vb) % p, (ua-ub) % p) == (0, 0, 0)
    assert len({za % q, ua % q, ub % q}) == 3
    assert len({(3*x*x+k) % q for x in (za, ua, ub)}) == 3
    da, db = ua-va, ub-vb
    sa, sb = ua+va, ub+vb
    score = f(zb, k)-f(za, k)
    assert score and f(ua, k)-f(va, k)-f(ub, k)+f(vb, k) == score
    assert 3*(da*sa**2-db*sb**2) == 4*score-phi(da, k)+phi(db, k) == 0
    assert (da, db, sa, sb) == (98, 392, 3608, 1804)

    # True q^2-lengths with deck span smaller than q^4.
    lengths = [q*q*i for i in range(-9, 10) if i]
    for dep in (0, 3, k):
        residue_to_delta = {}
        pure_residues = set()
        for x, y in product(lengths, repeat=2):
            n = 4*score - phi(x, dep) + phi(y, dep)
            centered = n + 4*dep*(x-y)
            assert centered % q**6 == 4*score % q**6
            pure_residues.add(centered % q**6)
            residue = n % q**4
            if dep % q:
                assert residue == (4*score-4*dep*(x-y)) % q**4
                assert residue_to_delta.setdefault(residue, x-y) == x-y
            else:
                assert residue == 4*score % q**4
        assert len(pure_residues) == 1

    # The ordinary center turn formula cancels the linear term exactly.
    for h, x, y in product((-98, 49, 147), (401, 607), (503, 711)):
        assert (
            f(x+h,k)-f(x,k)-f(y+h,k)+f(y,k)
            == 3*h*(x-y)*(x+y+h)
        )


if __name__ == "__main__":
    check()
    print("general cubic pinned norm, true resonance and modular labels: PASS")
