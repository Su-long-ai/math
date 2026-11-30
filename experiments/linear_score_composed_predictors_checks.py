#!/usr/bin/env python3
"""Exact identities and genuine bad-denominator resonance; not a moment test."""

import math
import sympy as sp


def check_identities():
    A, B, C, k, u, v, W, b = sp.symbols("A B C k u v W b")
    F = lambda t: A*t**3+B*t**2+C*t
    a0, b0 = 4*A-1, 12*A*u+4*B
    c0 = 12*A*u*u+8*B*u+4*(C-k)
    delta = 48*A*(1-A)*u*u+32*B*(1-A)*u+16*(B*B-(4*A-1)*(C-k))
    assert sp.expand(4*(F(u+v)-F(u))-v*(v*v+4*k+a0*v*v+b0*v+c0)) == 0
    assert sp.expand(delta-(b0*b0-4*a0*c0)) == 0
    assert sp.expand((2*a0*v+b0)**2-12*a0*W**2-delta
                     -4*a0*(a0*v*v+b0*v+c0-3*W*W)) == 0
    special = {A:1, B:3*b, C:k+3*b*b}
    assert sp.expand((a0*v*v+b0*v+c0).subs(special)-3*(v+2*u+2*b)**2) == 0
    assert sp.expand((4*A*u*u+4*B*u+4*C-u*u-4*k).subs(special)
                     -3*(u+2*b)**2) == 0


def genuine_bad_denominator():
    (x1, xp1, y1, yp1), (x2, xp2, y2, yp2) = ((3,311,83,161),(1,23,301,93))
    p,q,s = 5,11,13
    T,V = sp.symbols("T V")
    roots = (x1,xp1,y1,yp1,x2,xp2,y2,yp2)
    assert len(set(roots)) == len({x*x % (q*s) for x in roots}) == 8
    for x,xp,y,yp in ((x1,xp1,y1,yp1),(x2,xp2,y2,yp2)):
        assert (x-y) % p == (yp-xp) % p == 0
        assert (x-xp) % q == (yp-y) % s == 0
    u,v = x2-xp2,yp2-y2
    H,W = u+v,y2+yp2
    U1,U2 = x1**3-xp1**3,x2**3-xp2**3
    d = U2+yp2**3-y2**3
    assert d == U1+yp1**3-y1**3 and all(d % l for l in (q,s))
    assert u % s and v % q
    A,B,C = sp.Rational(1,11),sp.Rational(-133563,253),sp.Rational(-255419,23)
    F = sp.Poly(A*T**3+B*T**2+C*T,T)
    assert F.eval(u) == U2 and F.eval(H) == d
    G0 = U1 + (y1+V)**3-y1**3
    G = sp.Poly(G0-U2,V)
    assert G.is_irreducible
    m = math.lcm(*(int(f.q) for f in (A,B,C)))
    assert math.gcd(m,int(m*A),int(m*B),int(m*C)) == 1
    assert m % q == int(m*C) % q == 0 and int(m*A) % q != 0
    mod_s = sp.Poly(m*(U1-F.as_expr()),T,modulus=s)
    assert not mod_s.is_zero and mod_s.eval(u) % s == 0
    L = sp.Poly(m*(G0-F.eval(u)),V)
    assert L.rem(G).is_zero
    a0,b0,c0 = 4*A-1,12*A*u+4*B,12*A*u*u+8*B*u+4*C
    delta = b0*b0-4*a0*c0
    assert 3*W*W == a0*v*v+b0*v+c0 and delta != 0
    assert (2*a0*v+b0)**2-12*a0*W*W == delta


def finite_lift_check():
    # A double 0-root and a simple unit root reduce differently.
    q,e = 5,5
    P = lambda t: t*t*(t-2)
    U = {t % q**3 for t in range(q**e) if t % q == 0 and P(t) % q**e == 0}
    H = {t % q**5 for t in range(q**e) if t % q == 2 and P(t) % q**e == 0}
    assert 0 < len(U) <= 2 and H == {2}


if __name__ == "__main__":
    check_identities()
    genuine_bad_denominator()
    finite_lift_check()
    print("Verified normalized q-bad composed resonance, norm and zero-norm identities, and lifts")
