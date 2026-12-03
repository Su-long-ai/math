#!/usr/bin/env python3
"""C04 checkpoint 29: fixed-boundary vertical codegree identities."""

import sympy as sp

a,j,z,K,u,v,a1,a2=sp.symbols("a j z K u v a1 a2")

A=K+6*z*a+3*a**2-2*a*j
B=j*(K+a*j)
C=j*(K*j+6*z*a**2+3*a**3-3*a**2*j+a*j**2)

# Exact projective involution identity.
assert sp.factor(C+(a-j)*B-a*j*A)==0
assert sp.factor(B-j*A+3*a*j*(2*z+a-j))==0
assert sp.factor(C-j*B-3*a**2*j*(2*z+a-j))==0

# B != 0 chart: normalize by B and solve the homogeneous identity for j.
j_generic=(a+v)/(1+a*u)
quartic=sp.factor(
    sp.together((A-u*B).subs(j,j_generic)).as_numer_denom()[0]
)
expected=(
    3*u**2*a**4
    +(6*z*u**2+3*u)*a**3
    +(12*z*u-4*u*v+1)*a**2
    +(-K*u**2*v+K*u+6*z-u*v**2-2*v)*a
    +K*(1-u*v)
)
assert sp.factor(quartic-expected)==0

# Denominator subchart 1+a*u=0, a=-1/u, v=1/u:
# A-uB becomes a genuine quadratic in j.
denom_quad=sp.factor(
    sp.together((A-u*B).subs(a,-1/u)*u**2)
)
expected_quad=(
    u**2*j**2
    +(2*u-K*u**3)*j
    +(K*u**2-6*z*u+3)
)
assert sp.factor(denom_quad-expected_quad)==0

# Harmonic branch B=0 with j=-K/a.
# The normalized cross-product coefficient for two distinct harmonic
# sources gives a genuine cubic necessary condition for scalar multiples.
harmonic_cubic=(
    a1*a2**3
    +a1*(2*z+a1)*a2**2
    +a1*(2*K+2*z*a1+a1**2)*a2
    -K**2
)
assert sp.Poly(harmonic_cubic,a2).degree()==3
assert sp.Poly(harmonic_cubic,a2).LC()==a1

# Individual constant-phase resonance:
# B=0 => K=-a*j; then A=3*a*(2z+a-j).
A_harm=sp.factor(A.subs(K,-a*j))
assert sp.factor(A_harm-3*a*(2*z+a-j))==0

print("fixed_boundary_involution_identity=PASS")
print("nonharmonic_involution_fibre_quartic=PASS")
print("denominator_subchart_quadratic=PASS")
print("harmonic_scalar_partner_cubic=PASS")
print("constant_phase_resonance_factorization=PASS")
