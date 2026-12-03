#!/usr/bin/env python3
"""Symbolic regression for the C01 fixed-output-row shared-frequency fibre."""
import sympy as sp

a,b,rho,kappa,S,Delta = sp.symbols("a b rho kappa S Delta")

E1 = sp.expand(
    b*(a**2-2*b-4*kappa-3*S)+2*rho*a
)

R = sp.expand(
    4*rho-a**3+2*a*b-4*kappa*a
)

Fsum = sp.expand(
    (
        4*rho*a-a**4+4*a**2*b-2*b**2
        -4*kappa*a**2+8*kappa*b
    )/3
)

E2 = sp.expand(
    (a**2-4*b)*R**2
    +9*Delta**4
    -18*Delta**2*Fsum
)

Res = sp.expand(sp.resultant(E1,E2,b))
poly = sp.Poly(Res,a)

assert poly.degree() <= 12

c12 = sp.factor(poly.nth(12))
c11 = sp.factor(poly.nth(11))
c10 = sp.factor(poly.nth(10))

assert sp.expand(
    c12
    -8*(3*Delta**2+9*S**2+48*S*kappa+64*kappa**2)
) == 0
assert sp.expand(
    c11
    +128*rho*(3*S+8*kappa)
) == 0
assert sp.expand(
    c10
    +16*(
        9*Delta**2*S
        +27*S**3
        +144*S**2*kappa
        +192*S*kappa**2
        -32*rho**2
    )
) == 0

# If c11 vanishes because S=-8*kappa/3, c12=24 Delta^2.
assert sp.factor(
    c12.subs(S,-sp.Rational(8,3)*kappa)
    -24*Delta**2
) == 0

# If Delta also vanishes, c10=512 rho^2.
assert sp.factor(
    c10.subs({
        S:-sp.Rational(8,3)*kappa,
        Delta:0
    })
    -512*rho**2
) == 0

print("PASS", {
    "degree": poly.degree(),
    "a12": c12,
    "a11": c11,
    "a10_on_final_exception": 512*rho**2,
})
