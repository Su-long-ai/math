#!/usr/bin/env python3
"""Exact polynomial reduction for the canonical singular-sextic normalization."""

from sympy import Poly, Rational as F, expand, factor, symbols


def forbid_real_l_plus_b():
    x,s = symbols('x s')
    b,c,d,m,L = symbols('b c d m L')
    l = -b
    A = b/3
    f = -b*b/3
    C = (b**3+72*c+36*m)/108
    g = -b**4/36
    D = -b*b*(b**3-36*c-18*m)/648
    h = (19*b**6-504*b**3*c-144*b**3*m+1296*c*c
         -2592*c*m-7776*d-2592*m*m-1296)/3888
    z = x*s+A*x*x+C*x+D
    t = s*s+b*z+c*s+d
    rel = s*s-(l*x+m)*s+F(4,3)*x**3-f*x*x-g*x-h
    rem = Poly(4*z**3+3*s*t*t+s**3-4*L,s).rem(Poly(rel,s)).as_expr()
    u = Poly(expand(rem).coeff(s,0),x)
    v = Poly(expand(rem).coeff(s,1),x)
    for i in (5,6,7):
        assert u.nth(i)==0
    for i in (3,4,5):
        assert v.nth(i)==0
    assert factor(u.nth(4)-b*((b**3+18*c+36*m)**2+972)/729)==0


def true_signed_point():
    a = F(14,27)
    sig = a*2
    # Normalize by a, so t(s) now has leading coefficient 1.
    c,d = -F(101,27), F(4312,729)
    L = a**3*56
    x,s = symbols('x s')
    T = s*s+c*s+d
    cub = Poly(L-s*(3*T*T+s*s)/4,s)
    rest = cub.exquo(Poly((s-sig)**3,s))
    assert rest.nth(2)==-F(3,4)
    m = F(4,3)*rest.nth(1)
    h = F(4,3)*rest.nth(0)
    assert m == F(118,27)
    p = {s: a*11, x: F(-7,3)}
    z = x*(s-sig)
    assert z.subs(p) == a*(-21)
    assert (-F(4,3)*x**3+m*s+h-s*s).subs(p)==0
    assert T.subs(p)==a*33
    assert (4*z**3+3*s*T*T+s**3-4*L).subs(p)==0
    assert (s-m/2).subs(p)**2 == (-F(4,3)*x**3+h+m*m/4).subs(p)


if __name__ == '__main__':
    forbid_real_l_plus_b()
    true_signed_point()
    print('canonical sextic normalization, forbidden real branch and true point: PASS')
