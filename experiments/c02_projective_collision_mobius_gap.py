#!/usr/bin/env python3
"""Exact symbolic checks for the C02 projective-collision Mobius gap graph."""

import sympy as sp

j1,j2,u,v,R=sp.symbols("j1 j2 u v R")
eq=sp.expand(R*u*(j2-v)-v*(j1-u))
vsol=sp.cancel(R*u*j2/(j1+(R-1)*u))
assert sp.factor(eq.subs(v,vsol))==0

# Denominator-zero would force R*u*j2=0 in the original equation.
den=j1+(R-1)*u
assert sp.factor(eq.subs(den,0)) != 0  # syntactic sanity; relation handled algebraically below
# Substitute j1=-(R-1)u explicitly.
bad=sp.factor(eq.subs(j1,-(R-1)*u))
assert bad==R*u*j2

# Cross-multiplied Nproj is affine in the second complementary gap.
r1,r2,s1,s2=sp.symbols("r1 r2 s1 s2")
N=sp.expand(
    r2*(j1-r1)*s1*(j2-s2)
    -
    s2*(j1-s1)*r1*(j2-r2)
)
assert sp.Poly(N,s2).degree()==1
assert sp.Poly(N,s1).degree()==1

# If B != 0 and C=-R B, then R=-C/B.
B,C=sp.symbols("B C", nonzero=True)
assert sp.simplify(sp.solve(sp.Eq(C,-R*B),R)[0] + C/B)==0

print("PASS: live projective collision is a Mobius gap graph; no vertical fibre")
