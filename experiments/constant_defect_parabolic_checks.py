"""Exact checks for the coefficient normal form, Pell and resonant classes."""
from fractions import Fraction as F
import sympy as s


def check_symbolic():
    t, H, A, B, C, k = s.symbols("t H A B C k", nonzero=True)
    Y = -H*(A*t+B)/4
    W = A*t*t+B*t+C
    expression = s.Poly(s.expand(64*(H*(Y*Y+W*W)/4+t*Y*W+H*t*t)), t)
    assert expression.degree() == 2
    assert s.factor(expression.nth(2)-H*(A*A*H*H+16*A*C+64)) == 0
    assert s.factor(expression.nth(1)-2*H*B*(A*H*H+8*C)) == 0

    g, h = (Y+2*t)/2, (Y-2*t)/2
    U, V = (W+H)/2, (-W+H)/2
    generic = {B: 0, C: -A*H*H/16-4/A}
    K = A*t*t/2
    assert s.cancel((U-K+g*g/K).subs(generic)) == 0
    assert s.cancel((V+K-h*h/K).subs(generic)) == 0

    for sign in (-1, 1):
        params = {A: sign*8/H, C: -sign*H}
        G, L, Lg, Lv = (q.subs(params) for q in
                        ((g, h, U, V) if sign == 1 else (h, g, V, U)))
        assert s.diff(G, t) == 0
        assert s.factor(L**2-G**2-H*Lg) == 0
        d = ((G+Lg)**3-(G-Lg)**3+(L+Lv)**3-(L-Lv)**3+2*k*H)
        assert s.factor(d-2*H*(H*H+3*G*G+k)) == 0

    x, y = s.symbols("x y")
    assert s.expand((5*y+3*x)**2-5*((x-y)**2+4*(x+y)**2)) == -16*x*x


def check_choudhry_resonant():
    # Theorem 1 quadratic family, via the affine-center representation.
    r, u = 7, 11
    for t in range(-7, 8):
        z = -2*(r+u)*t*t-4*u*t+r-u
        q = (r+u)*t+u
        coords = (-z+r, -z+u, z+q, z-q)
        assert sum(coords) == r+u
        assert sum(x**3 for x in coords) == r**3+u**3
        H, G = F(r+u, 2), F(r-u, 2)
        assert 2*H*(H*H+3*G*G) == r**3+u**3


if __name__ == "__main__":
    check_symbolic()
    check_choudhry_resonant()
    print("Verified constant-defect parabolic normal form and both uniform arithmetic subcases.")
