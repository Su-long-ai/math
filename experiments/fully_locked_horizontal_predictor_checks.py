#!/usr/bin/env python3
"""Exact integer/rational checks of fully locked horizontal transport and completion."""

from fractions import Fraction
import sympy as sp


def diff(y, v, k=0):
    return (y + v) ** 3 - y ** 3 + k * v


def block(x, xp, y, yp, k=0):
    u, v = x - xp, yp - y
    U, V = diff(xp, u, k), diff(y, v, k)
    return u, v, U, V, u + v, U + V


def actual_reflected_rectangle():
    p, q, s = 5, 11, 13
    A, B = (3, 311, 83, 161), (1, 23, 301, 93)
    for x, xp, y, yp in (A, B):
        assert (x - y) % p == (yp - xp) % p == 0
        assert (x - xp) % q == (yp - y) % s == 0
    a, b = block(*A), block(*B)
    assert a[-2:] == b[-2:] == (-230, -26478710)
    H, d = a[-2:]
    assert d % q and d % s and a[0] == -308 and b[0] == -22
    assert len(set(A + B)) == len({z*z % (q*s) for z in A + B}) == 8
    assert len({z**3 % (q*s) for z in A + B}) == 8
    assert (A[0] + A[1]) % s == -(B[0] + B[1]) % s
    assert A[0] % s == -B[1] % s and A[1] % s == -B[0] % s
    assert (a[0] - b[0]) % (q*s) == 0

    V, D, h = sp.symbols("V D h")
    # Two non-affine substitute-and-predict examples for the same genuine pair.
    for phi in (h + (D - d), h + (h - H) ** 2):
        P = sp.Poly(phi.subs({D: a[2] + diff(A[2], V), h: a[0] + V}), V)
        assert P.degree() >= 2
        assert P.eval(a[1]) == H and (P.eval(0) - b[0]) % s == 0
        F, G = P - b[0], sp.Poly(a[2] - b[2] + diff(A[2], V), V)
        assert F.eval(a[1]) == b[1]
        assert G.eval(a[1]) == b[3]
        assert G.eval(a[1]) / F.eval(a[1]) == B[2]**2+B[2]*B[3]+B[3]**2

    # The separable second-edge correction genuinely changes the local polynomial.
    W = sp.symbols("W")
    P = sp.Poly(a[0] + V - 22**2, V)
    psi = W**2
    residue_poly = sp.Poly(W-P.eval(0)-psi, W, modulus=s)
    assert not residue_poly.is_zero and residue_poly.eval(b[0]) % s == 0
    F = P + psi.subs(W,b[0]) - b[0]
    assert F.eval(a[1]) == b[1]

    # Global rational prediction: already v2 integral forces the variable
    # denominator to divide the fixed nonzero resultant.
    beta = b[1]*(a[1]+1)-a[1]
    ap, bp = sp.Poly(V+beta,V), sp.Poly(V+1,V)
    assert ap.eval(a[1]) == b[1]*bp.eval(a[1])
    assert int(sp.resultant(bp,ap)) % int(bp.eval(a[1])) == 0
    assert sp.resultant(bp,ap) != 0

    # An implicit resonance whose reduced remainder is a true top-edge curve.
    U, u = sp.symbols("U u")
    G0 = a[2]+diff(A[2],V)
    L = G0-b[2]+u-b[0]
    R = sp.rem(L,G0-U,V)
    assert sp.expand(R-(U+u-b[2]-b[0])) == 0
    assert R.subs({U:b[2],u:b[0]}) == 0
    x,xp=sp.symbols("x xp")
    assert sp.Poly(R.subs({U:x**3-xp**3,u:x-xp}),x,xp).degree() == 3

    # Fixed whole-mark multipliers give no univariate-only factors.
    u1,U1,k,y,H,c=sp.symbols("u1 U1 k y H c")
    d=U1+diff(y,V,k)
    H1=u1+V
    equation=H*(4*d-H**3-4*k*H)-c*H1*(4*d-H1**3-4*k*H1)
    assert sp.Poly(equation,H).nth(4) == -1
    assert sp.Poly(equation,V).nth(4) == -3*c

    # Composed forecast: degree-m form in the true integer cofactor at q.
    DD,u,Q,J=sp.symbols("DD u Q J")
    psi=DD**3+2*DD*u+3*u**2+13*u**4
    m=min(i+j for (i,j),a in sp.Poly(psi,DD,u).terms() if a)
    assert m == 2
    expanded=sp.Poly(sp.expand(psi.subs(DD,u*Q)),u)
    assert expanded.nth(m) == 2*Q+3
    assert sp.Poly(2*Q+3,Q,modulus=q).eval(4) % q == 0
    assert sp.Poly(expanded.as_expr().subs(Q,(u**2+3*J**2)/4),u).nth(m) == 3*J**2/2+3

    # Numeric multiplier resonance coefficient audit, including k != 0.
    H,A,C,U,k,c,u=sp.symbols("H A C U k c u")
    G=H**3+3*A*H**2+(3*A**2+k)*H+A**3+k*A+C-U
    L=c*H**4+4*k*c*H**2-4*c*U*H+u*(4*U-u**3-4*k*u)
    rec=sp.Poly(sp.expand(L-c*(H-3*A)*G),H)
    assert sp.expand(rec.nth(2)-3*c*(k+2*A**2)) == 0
    assert sp.expand(rec.nth(1)-c*(8*A**3+2*k*A-C-3*U)) == 0


def completions():
    V = sp.symbols("V")
    y, v = 2, 2
    G = sp.Poly(diff(y, V) - 19, V)
    assert G.eval(v) == diff(3, 1) == 37
    F2 = sp.Poly((V**2 + 7*V + 19) / 37, V)
    zeta = F2.nth(1) / F2.nth(2) - 3*y
    assert zeta == 1 and G.eval(zeta) == 0
    assert sp.expand(G.as_expr() - (V-zeta)*F2.as_expr()/F2.nth(2)) == 0
    assert F2.eval(v) == 1
    F3 = G / 37
    assert F3.subs(V, v) == 1
    assert 37 == 3**2 + 3*4 + 4**2

    # Divisor after cancelling the common factor, not the original zero resultant.
    F = sp.Poly((V - 1) * (V + 2) / 4, V)
    assert F.eval(v) == 1 and sp.resultant(F, G) == 0
    h = sp.gcd(F, G)
    Fstar = 4 * F.exquo(h)
    Gstar = 4 * G.exquo(h)
    R = int(sp.resultant(Fstar, Gstar))
    assert R == 36 and R % int(Fstar.eval(v)) == 0

    # A degree-one exceptional branch with nonzero completed norm.
    r, z, v, y2, k = Fraction(1, 3), 9, 9, 1, 0
    assert diff(z, r*v, k) == diff(y2, v, k) == 999
    Z, L = 2*y2 + v, 4*r**3 - 1
    left = (L*v + 6*r**2*z)**2 - 3*L*Z**2
    right = 4*(1-r)*(3*r*(1+r+r**2)*z**2 + k*L)
    assert left == right != 0


if __name__ == "__main__":
    actual_reflected_rectangle()
    completions()
    print("Verified actual reversed-square rectangle, non-affine predictors, gcd cancellation and all three completion degrees")
