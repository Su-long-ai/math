#!/usr/bin/env python3
"""Exact monic coefficients and a frozen real affine-transport check."""
from itertools import combinations
from sympy import Poly, Symbol, Rational, cancel, discriminant, resultant

X, H, K, D, S = map(Symbol, "XHKDS")


def channels(h, x, d, k):
    A = 3*h*x*x-3*h*h*x+h**3+k*h-d
    B = d*d+h*(h*(h*h+3*x*x+4*k)*(h*h+3*h*x+3*x*x+k)
                 -d*(2*h*h+3*h*x-3*x*x-4*k))
    return A, B


def symbolic():
    A, B = [Poly(f, X).monic() for f in channels(H, X, D, K)]
    At, Bt = [Poly(f.as_expr().subs(X, X+S), X) for f in (A,B)]
    assert At.nth(1) == 2*S-H
    assert cancel(discriminant(At) - (4*D-H**3-4*H*K)/(3*H)) == 0
    assert Bt.nth(3) == H+4*S
    inv = Bt.nth(2)-Rational(3,8)*Bt.nth(3)**2
    assert cancel(inv-(8*D+7*H**3+40*H*K)/(24*H)) == 0


def actual():
    x,y,u,v = 21,42,261,9
    target = (173,47,288,99)
    q = 5
    h,d,ell,g = x-y-u+v,x**3-y**3-u**3+v**3,x-u,v-y
    assert d == target[0]**3-target[1]**3-target[2]**3+target[3]**3
    assert ell+g == h and ell % q == 0 and d % q
    pi = 13
    assert h % pi == 0 and d % pi
    Z0 = 4*d-ell**3-g**3
    assert Z0 == 3*(ell*(x+u)**2+g*(v+y)**2) != 0
    assert Z0 % q == 3*(v-y)*(v+y)**2 % q
    U = (ell//q)//3
    assert U == -16
    rows = [f for j in (0,1,-1,2,-2) for f in channels(h,X+j*U,d,0)]
    assert all(discriminant(f,X) for f in rows)
    assert all(resultant(f,g,X) for f,g in combinations(rows,2))
    vals = [int(f.subs(X,target[0])) for f in rows]
    assert all(vals)
    print("ten pairwise coprime translated rows; actual affine shift =", U)
    print("source pole prime =", pi, "and nonzero cross norm =", Z0)


if __name__ == "__main__":
    symbolic()
    actual()
