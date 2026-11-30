#!/usr/bin/env python3
"""Exact checks of the shifted A/B row signatures and their CRT Gram sum."""
from math import gcd
from sympy import Poly, Symbol, discriminant, resultant

X, H, K, D = map(Symbol, "XHKD")


def channels(h, x, d, k):
    A = 3*h*x*x - 3*h*h*x + h**3+k*h-d
    B = d*d + h*(h*(h*h+3*x*x+4*k)*(h*h+3*h*x+3*x*x+k)
                   -d*(2*h*h+3*h*x-3*x*x-4*k))
    return A, B


def legendre(x, p):
    z = x % p
    if not z:
        return 0
    return 1 if pow(z, (p-1)//2, p) == 1 else -1


def test_frozen_real_octagon():
    (x,y,u,v), target = (21,42,261,9), (173,47,288,99)
    h, d = x-y-u+v, x**3-y**3-u**3+v**3
    assert d == target[0]**3-target[1]**3-target[2]**3+target[3]**3
    old = list(channels(h, X, d, 0))
    typed = (int((x-y)*(v-u)), int((x+v)*(u+y)))
    selected = []
    for f in old:
        for p in typed:
            c = next(c for c in range(32) if p != c
                     and discriminant(f-p+c, X)
                     and all(resultant(f-p+c, g, X) for g in old+selected))
            r = f-p+c
            z = target[0]
            val = int(r.subs(X, z))
            assert val and (int(f.subs(X,z)) - p + c) == val
            for g in old+selected:
                assert int(resultant(r,g,X)) % gcd(val,int(g.subs(X,z))) == 0
            selected.append(r)
    print("real shifted rows:", [int(r.subs(X,target[0])) for r in selected])


def test_mixed_prime_gram():
    p, q = 7, 11
    signatures = ((1, 2), (8, 9), (1, 2))
    # First two signatures agree mod 7 but differ mod 11.
    assert (signatures[0][0]-signatures[1][0]) % p == (signatures[0][1]-signatures[1][1]) % p == 0
    assert (signatures[0][0]-signatures[1][0]) % q
    weights = (3, -2, 5)
    polynomials = [Poly(channels(h, X, 4, 1)[0]-t, X) for h,t in signatures]
    for f in polynomials:
        assert int(f.LC()*discriminant(f)) % p and int(f.LC()*discriminant(f)) % q
    fn = [lambda z, f=f: int(f.eval(z)) for f in polynomials]
    lhs = sum(sum(a*legendre(f(z),p)*legendre(f(z),q) for a,f in zip(weights,fn))**2
              for z in range(p*q))
    rhs = sum(a*b*sum(legendre(f(z)*g(z),p) for z in range(p))
                 *sum(legendre(f(z)*g(z),q) for z in range(q))
              for a,f in zip(weights,fn) for b,g in zip(weights,fn))
    assert lhs == rhs
    print("mixed-prime weighted Gram checksum:", lhs)


def main():
    A, B = (Poly(f, X) for f in channels(H, X, D, K))
    assert A.LC() == 3*H and A.nth(1) == -3*H**2
    assert B.LC() == 9*H**2 and B.nth(3) == 9*H**3
    test_frozen_real_octagon()
    test_mixed_prime_gram()


if __name__ == "__main__":
    main()
