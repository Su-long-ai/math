#!/usr/bin/env python3
"""Three real cubic depth-two petals around one fixed actual root, p=5."""

from itertools import combinations

PRIMES = (103, 107, 109)
X = 2**37


def roots(q, R):
    w = q*q*R
    if (w % 2 or w % 5 != 1 or R % q == 0
            or not 7346*w <= X <= 7746*w):
        return None
    T = (X + 654*w)//4
    assert 4*T == X+654*w and T % 5 == 4*w % 5 and T % q
    xs = (X, 29*T+75*w, 13*T-260*w)
    ys = (4*T-680*w, 29*T-29*w, 13*T+260*w)
    if any((a-b) % s == 0 for s in PRIMES if s != q
           for a, b in combinations(xs+ys, 2)):
        return None
    hs = [a-b for a, b in zip(xs, ys)]
    vs = [a**3-b**3 for a, b in zip(xs, ys)]
    assert len(set(xs+ys)) == 6 and min(xs+ys) > 0
    assert len({3*a*a % q for a in xs}) == 3
    assert all(3*a*a % q for a in xs)
    assert all(a % 5 for a in xs+ys)
    assert all((a-ys[(i-1) % 3]) % 5 == 0 for i, a in enumerate(xs))
    assert all(a and a % (q*q) == 0 and a % (q*q*q) for a in hs+vs)
    assert sum(vs) == 0 and sum(hs) == -390*w
    return xs+ys


if __name__ == '__main__':
    used = {X}
    for q in PRIMES:
        left = (X + 7746*q*q-1)//(7746*q*q)
        right = X//(7346*q*q)
        for R in range(left, right+1):
            rr = roots(q, R)
            if rr is not None and not (set(rr[1:]) & used):
                used.update(rr)
                break
        else:
            raise AssertionError(f'No petal found at q={q}')
    assert len(used) == 16
    print('Three fixed-root exact-depth-two petals; foreign ordinary gaps units.')
