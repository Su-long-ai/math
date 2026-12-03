#!/usr/bin/env python3
"""Symbolic regression for the paired-B09 generic fibre reduction."""

import sympy as sp

j,l,r,rx,lam,mu,kappa,k,x = sp.symbols(
    "j l r rx lam mu kappa k x"
)
S = j + l

# Exact anchor elimination from the two normalized secant equations.
Xnum = j**2-l**2-r*j+rx*l
xexpr = Xnum/(3*S)

F = sp.factor(
    (j**2-(3*xexpr+r)*j+3*xexpr**2+kappa) * (3*S**2)
)
assert sp.Poly(sp.expand(F), j, l).total_degree() == 4
F4 = sum(
    c*j**a*l**b
    for (a,b),c in sp.Poly(sp.expand(F),j,l).terms()
    if a+b == 4
)
assert sp.factor(F4 - S**2*(j**2+j*l+l**2)) == 0

# Difference of the two phase equations is linear in the opposite gap k.
Q = sp.factor(
    j*l + l**2 - j*lam*r - j*r + j*rx
    + l*mu*rx + 2*l*rx
)
C = S+r+rx
kexpr = Q/C
zexpr = xexpr+l

E3 = (
    kexpr**2-(3*zexpr+r)*kexpr
    +3*zexpr**2+kappa-r*lam*j
)
G = sp.factor(sp.together(E3).as_numer_denom()[0])
assert sp.Poly(sp.expand(G),j,l).total_degree() == 6
G6 = sum(
    c*j**a*l**b
    for (a,b),c in sp.Poly(sp.expand(G),j,l).terms()
    if a+b == 6
)
assert sp.factor(G6 - S**4*(j**2+j*l+l**2)) == 0

# One exact specialization proves the common-component locus is proper.
sub = {r:1, rx:2, lam:3, mu:4, kappa:2}
Fn = sp.Poly(sp.expand(F.subs(sub)), j, l, domain=sp.QQ)
Gn = sp.Poly(sp.expand(G.subs(sub)), j, l, domain=sp.QQ)
assert sp.gcd(Fn,Gn).as_expr() == 1

# Denominator branch C=0.
lexc = -r-rx-j
Qexc = sp.factor(Q.subs(l,lexc))
expected = (
    -j*(lam*r+mu*rx)
    +(r+rx)*(r-rx-mu*rx)
)
assert sp.factor(Qexc-expected) == 0

# Even the apparent C=0 paired-phase resonance remains finite:
# after S=-(r+rx), the quartic F becomes a genuine quadratic in j.
Fexc = sp.factor(F.subs(l, -r-rx-j))
expected_Fexc = (r+rx)**2 * (
    3*j**2 + 6*j*rx + 3*kappa + r**2 + 4*r*rx + 4*rx**2
)
assert sp.factor(Fexc-expected_Fexc) == 0

print("paired_b09_F_degree4=PASS")
print("paired_b09_G_degree6=PASS")
print("paired_b09_proper_exceptional_locus=PASS")
print("paired_b09_denominator_resonance=PASS")
print("paired_b09_denominator_fibre_le4=PASS")
