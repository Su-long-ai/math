#!/usr/bin/env python3
"""Exact quintic specialization and discriminant checks (SymPy)."""
import sympy as s


def main():
    x, y, a, h, ell, H = s.symbols("x y a h ell H", nonzero=True)
    r = x**3 - h
    t = a*x**2
    p = s.cancel(((ell*r + t)**3 - ell**3*r**3 - a**3*h**2)/r)
    assert s.expand(p - (3*ell**2*a*x**2*r + 3*ell*a**2*x**4 + a**3*(x**3+h))) == 0
    f = 3*y**5+3*y**4+y**3-3*H*y**2+H
    assert s.cancel(p.subs(x, a*y/ell)*ell**3/a**6 - f.subs(H, ell**3*h/a**3)) == 0
    discr_core = 2916*H**4-7884*H**3-2224*H**2+16*H-1
    assert s.expand(s.discriminant(f, y) + 81*H**2*discr_core) == 0
    assert s.resultant(discr_core, s.diff(discr_core, H), H) == -(2**10*3**15*41**3*53**2*67**2)
    # This is an exact finite regression, not an assertion about the
    # existence or genericity of arithmetic chart configurations.
    for p in [7, 13, 19, 31, 37, 61, 73, 79]:
        for entry in range(1, p):
            poly = s.Poly(f.subs(H, entry), y, modulus=p)
            assert s.gcd(poly, poly.diff()).degree() <= 1
    print("PASS: exact nonsplit quintic specialization and simple-discriminant check")


if __name__ == "__main__":
    main()
