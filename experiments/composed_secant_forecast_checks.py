#!/usr/bin/env python3
"""Exact genuinely q-bad conic and cusp fixtures for the integer secant argument."""
import sympy as sp


def primitive(expr, D, H):
    return sp.Poly(expr,D,H).clear_denoms()[1].primitive()[1]


def fixtures():
    p,q,s = 5,11,13
    x1,xp1,y1,yp1 = 3,311,83,161
    x2,xp2,y2,yp2 = 1,23,301,93
    roots = (x1,xp1,y1,yp1,x2,xp2,y2,yp2)
    assert len(set(roots)) == len({x*x % (q*s) for x in roots}) == 8
    for x,xp,y,yp in ((x1,xp1,y1,yp1),(x2,xp2,y2,yp2)):
        assert (x-y) % p == (yp-xp) % p == (x-xp) % q == (yp-y) % s == 0
    U1,U = x1**3-xp1**3,x2**3-xp2**3
    u,v,W = x2-xp2,yp2-y2,y2+yp2
    d,H0 = U+yp2**3-y2**3,u+v
    assert d == U1+yp1**3-y1**3 and d % q and d % s
    assert u % s and v % q
    Q0 = sp.Rational(d-U,v)
    assert Q0.q == 1 and 4*Q0 == v*v+3*W*W
    D,H,Q,Z,T,V = sp.symbols("D H Q Z T V")
    G = sp.Poly(U1+(y1+V)**3-y1**3-U,V)
    assert G.is_irreducible

    # Fixed coefficients may be pre-supplied; these formulas generate them
    # from the fixture once, not from the second chord in a general theorem.
    C = sp.Rational(u*U+U*U-H0*d-d*d,H0-u)
    C0 = -u*(U+C)-U*U
    assert C*C+C0 != 0
    psi = primitive(D*D+(D+C)*H+C0,D,H)
    assert psi.total_degree() == 2 and psi.is_irreducible
    # Nonzero C0 makes this an affine transform of a smooth hyperbola.
    X = lambda l: sp.expand(psi.as_expr().subs({D:U+Z*l,H:u+Z}))
    a = sp.Poly(X(Q),Z)
    assert a.nth(0) == 0 and a.nth(2) == Q**2+Q
    assert a.nth(1).subs(Q,Q0)+v*a.nth(2).subs(Q,Q0) == 0
    Rconic = sp.resultant(a.nth(1),a.nth(2),Q)
    assert Rconic != 0 and int(Rconic) % int(a.nth(2).subs(Q,Q0)) == 0
    assert psi.eval({D:0,H:0}) != 0 and psi.eval({D:0,H:0}) % q == 0
    assert not sp.Poly(psi.as_expr().subs(D,U1),H,modulus=s).is_zero

    # A linear transform of the fixed cusp Y²=X³.
    mu,la = sp.Rational(v,16),sp.Rational(d-U-v,3)
    XX = 1+(D-U-H+u)/la
    YY = 4+(H-u)/mu-3*XX
    psi = primitive(YY**2-XX**3,D,H)
    assert psi.total_degree() == 3 and psi.is_irreducible
    assert psi.eval({D:U,H:u}) == psi.eval({D:d,H:H0}) == 0
    assert psi.eval({D:0,H:0}) != 0 and psi.eval({D:0,H:0}) % q == 0
    assert not sp.Poly(psi.as_expr().subs(D,U1),H,modulus=s).is_zero
    a = sp.Poly(sp.expand(psi.as_expr().subs({D:U+Z*Q,H:u+Z})),Z)
    assert not (a.nth(1).is_zero or a.nth(3).is_zero)
    assert a.eval(v).subs(Q,Q0).expand() == 0
    desc = sp.Poly(a.nth(2)**2-4*a.nth(1)*a.nth(3),Q)
    assert desc.sqf_part().degree() == 1
    assert desc.eval(Q0) == (2*a.nth(3).subs(Q,Q0)*v+a.nth(2).subs(Q,Q0))**2
    # The normalized secant slope on the cusp is (t+1)/(t+2)^2.
    Ht = u+mu*(T**3+3*T*T-4)
    Dt = U+la*(T*T-1)+(Ht-u)
    Qnorm = sp.factor(((Dt-U)/(Ht-u)-1)*mu/la)
    assert Qnorm == (T+1)/(T+2)**2
    tt = 2/(1+T)-2
    Vt = sp.cancel(mu*(tt**3+3*tt*tt-4))
    assert sp.Poly(sp.denom(Vt),T).degree() > 0
    # Actual parameter T= -1/2 yields t=2 on this sign branch.
    assert Vt.subs(T,-sp.Rational(1,2)) == v
    print(f"Verified q-bad conic resultant {Rconic}, cubic secant {Q0}, squarefree degree 1")


if __name__=="__main__":
    fixtures()
