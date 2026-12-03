#!/usr/bin/env python3
"""Symbolic checks for C02 complementary derivative voltage recovery."""

import sympy as sp

j1,j2,r1,r2,s1,s2,B,C,z=sp.symbols(
    "j1 j2 r1 r2 s1 s2 B C z"
)

R=lambda a,b: sp.cancel(b*(j1-a)/(a*(j2-b)))

RR=R(r1,r2)
SS=R(s1,s2)

# If zeta1=z and zeta1'=z+B then companion derivative is:
expr=sp.expand((-SS*(z+B))-(-RR*z))
assert sp.expand(expr-((RR-SS)*z-SS*B))==0

# Cross-multiplied projective collision numerator.
Nproj=sp.factor(sp.together(RR-SS).as_numer_denom()[0])
expected=(
    r2*(j1-r1)*s1*(j2-s2)
    -
    s2*(j1-s1)*r1*(j2-r2)
)
assert sp.expand(Nproj-expected)==0

# Fixed cross-gap sum factorization.
S=sp.symbols("S")
fixed=sp.factor(expected.subs({r2:S-r1,s2:S-s1}))
L=(
    j1*j2*S
    +j1*r1*S
    -j1*r1*s1
    -j1*S**2
    +j1*S*s1
    -j2*r1*s1
)
assert sp.expand(fixed-(r1-s1)*L)==0

# Recovery formula.
zrec=sp.cancel((C+SS*B)/(RR-SS))
Crebuilt=sp.expand((RR-SS)*zrec-SS*B)
assert sp.factor(Crebuilt-C)==0

print("PASS: complementary derivative recovery and projective-collision factorization verified")
