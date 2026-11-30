#!/usr/bin/env python3
"""True integer q-depth and first Hensel digit for primitive CRT hexagons."""

from genuine_primitive_crt_hexagon_checks import explicit_parameters, prime

ROOT_FORMS = (
    (674, -71, 201), (3370, 3085, 1005), (4718, 2999, 603),
    (3370, 2539, 201), (4718, 3229, 1005), (674, 2309, 603),
)


def val(a, q):
    assert a
    d = 0
    while a % q == 0:
        a //= q
        d += 1
    return d


def check(p, q, s, t):
    assert s % q == t % p == 0 and val(s, q) == 1 and t % q
    x1, x2, x3, y1, y2, y3 = roots = [
        a*t*t+b*s*t+c*s*s for a, b, c in ROOT_FORMS
    ]
    assert len(set(roots)) == 6 and min(roots) > 0
    assert all((x-y) % p == 0 for x, y in zip(roots[:3], roots[3:]))
    q_edges = [(x1, y3), (x2, y1), (x3, y2)]
    hs = [x-y for x, y in q_edges]
    vs = [x**3-y**3 for x, y in q_edges]
    assert hs == [-2380*s*t-402*s*s,
                  546*s*t+804*s*s,
                  -230*s*t-402*s*s]
    assert sum(vs) == 0
    derivatives = [3*x*x % q for x, _ in q_edges]
    assert all(derivatives) and len(set(derivatives)) == 3
    assert all(val(h, q) == val(v, q) == 1 for h, v in zip(hs, vs))
    assert sum(a*(h//q) for a, h in zip(derivatives, hs)) % q == 0
    H = sum(hs)
    S2 = sum(x*x-y*y for x, y in q_edges)
    assert H == -2064*s*t
    assert S2 == -72*s*t*(23590*t*t+36172*s*t+7035*s*s)
    assert val(H, q) == val(S2, q) == 1


if __name__ == '__main__':
    p, q, s, t = explicit_parameters()
    check(p, q, s, t)
    q = 107  # an inert large-q example as well
    low, high = (t+100*q-1)//(100*q), 101*t//(10000*q)
    S = next(z for z in range(low, high+1) if q*z % 7 == 4 and prime(z))
    check(p, q, q*S, t)
    print('Exact unit derivative separation, q-depth one, and nonzero ordinary second digits passed.')
