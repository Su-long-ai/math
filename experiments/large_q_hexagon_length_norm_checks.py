#!/usr/bin/env python3
"""Exact cyclic row matches and the ordinary length norm, including RHS zero."""

from math import isqrt
from genuine_primitive_crt_hexagon_checks import explicit_parameters


def score(x, k=0):
    return x**3+k*x


def exceptional_lengths(v, k, bound):
    N = -4*v
    answer = set()
    for h in range(-2*bound, 2*bound+1):
        if not h or N % h:
            continue
        n = h*h+4*k-N//h
        if n % 3:
            continue
        t = h*h-4*(n//3)
        if t < 0 or isqrt(t)**2 != t or (h+isqrt(t)) % 2:
            continue
        a, b = (h+isqrt(t))//2, (h-isqrt(t))//2
        if a and b and max(abs(a), abs(b)) <= bound:
            answer.update(((a, b), (b, a)))
    return answer


def check(edges, p, q, k=0):
    assert len({x for edge in edges for x in edge}) == 6
    for j, (x, y) in enumerate(edges):
        assert x % q == y % q
        assert y % p == edges[(j+1) % 3][0] % p
    vs = [score(x, k)-score(y, k) for x, y in edges]
    hs = [x-y for x, y in edges]
    ss = [x+y for x, y in edges]
    assert sum(vs) == 0 and all(hs) and all(vs)
    for v, h, s in zip(vs, hs, ss):
        assert 4*v == h**3+4*k*h+3*h*s*s
    rhs = -4*vs[0]-sum(h**3+4*k*h for h in hs[1:])
    assert rhs == 3*(hs[1]*ss[1]**2+hs[2]*ss[2]**2)
    return vs, hs, rhs


def main():
    # Genuine six-distinct CRT example with nonzero binary norm.
    p, q, s, t = explicit_parameters()
    polys = ((674, -71, 201), (3370, 3085, 1005), (4718, 2999, 603),
             (3370, 2539, 201), (4718, 3229, 1005), (674, 2309, 603))
    roots = [sum(c*s**i*t**(2-i) for i, c in enumerate(f)) for f in polys]
    edges = [(roots[i], roots[3+(i-1) % 3]) for i in (0, 2, 1)]
    assert check(edges, p, q)[2] != 0

    # A different genuine six-distinct cycle where the binary norm is zero.
    # This checksum intentionally uses a critical q row (no unit claim).
    p, q, t = 11, 7, 7
    z = 10*t+5*p
    edges = [(22*t, 2*t), (2*z-18*t, 2*z+18*t), (3*z+8*t, 3*z-8*t)]
    vs, hs, rhs = check(edges, p, q)
    assert rhs == 0 and (hs[1], hs[2]) in exceptional_lengths(vs[0], 0, 1000)
    # For general depressed k, check the exact signed divisor parametrization.
    k, a, b = 11, -8, 20
    v = -(a**3+b**3+4*k*(a+b))//4
    assert (a, b) in exceptional_lengths(v, k, 100)
    print('Exact p–q cycle orientation and both length-norm branches passed.')


if __name__ == '__main__':
    main()
