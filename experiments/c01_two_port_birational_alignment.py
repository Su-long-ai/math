#!/usr/bin/env python3
"""Exact symbolic regression for the C01 two-port birational alignment."""

import sympy as sp

a,j,x,k,v=sp.symbols("a j x k v")

def P(z):
    return z**3+k*z

def Q(u,w):
    return u*u+u*w+w*w+k

def zeta(a0,j0,g0,z):
    return sp.cancel((a0-z)*(g0-P(a0)+P(z))/(z-a0+j0))

def theta(a0,j0,z):
    y=x-j0
    r=a0-z
    lam=sp.cancel(Q(a0,z)/Q(x,y)-r/j0)
    mu=sp.cancel(Q(z,y)/Q(a0,x)-(z-y)/(a0-x))
    return sp.cancel(lam/mu)

def root_sum(poly,z):
    pp=sp.Poly(poly,z)
    cs=pp.all_coeffs()
    return sp.cancel(-cs[1]/cs[0])

g1=sp.expand(P(x)-P(x-j))

# Exotic affine-alignment branch.
a2=-a
j2=j-sp.Rational(3,2)*a
B=-a/sp.Integer(2)
g2=sp.expand(P(x)-P(x-j2))

# Voltage residue condition.
dz=sp.cancel(zeta(a2,j2,g2,v+B)-zeta(a,j,g1,v))
num,den=sp.fraction(dz)
pole=a-j
res_num=sp.factor(num.subs(v,pole))
F=sp.factor(res_num/(3*a))
# normalize the harmless scalar 1/8
F=sp.factor(F/8)

F_expected=(
    9*a**3-30*a**2*j+27*a**2*x
    +36*a*j**2-54*a*j*x+18*a*x**2
    -16*j**3+36*j**2*x-24*j*x**2
)
assert sp.expand(F-F_expected)==0

# Translation-invariant quotient-phase root-sum difference.
def phase_invariant(a0,j0):
    n,d=sp.fraction(theta(a0,j0,v))
    return sp.factor(root_sum(n,v)-root_sum(d,v))

Idiff=sp.factor(phase_invariant(a2,j2)-phase_invariant(a,j))
numI,denI=sp.fraction(Idiff)
N=sp.factor(numI/a)

N_expected=(
    -21*a**3*j+14*a**2*j**2
    -3*a**2*k-9*a**2*x**2
    -6*a*j*k+3*a*j*x**2
    +4*j**2*k-2*j**2*x**2
    +3*k*x**2+9*x**4
)
assert sp.expand(N-N_expected)==0
assert sp.factor(denI-j*(-a+x)*(a+x)*(3*a-2*j))==0

assert sp.gcd(F,N)==1

R=sp.factor(sp.resultant(F,N,x))
H=sp.factor(R/(18*j*(3*a-2*j)))
assert sp.rem(sp.Poly(R,a),sp.Poly(j,a)).as_expr()==R  # j is a scalar in a
assert sp.Poly(H,a).degree()==10
assert sp.Poly(H,a).LC()==59049
assert len(sp.factor_list(H)[1])==1

r,q=sp.symbols("r q")
Hn=sp.factor(H.subs({a:r*j,k:q*j**2})/j**10)
disc=sp.factor(sp.discriminant(Hn,q))
disc_expected=(
    243*(3*r**2-6*r+4)**3*(9*r**2+30*r-20)
    *(243*r**4-432*r**3-1044*r**2+1776*r-592)**2
)
assert sp.expand(disc-disc_expected)==0

print("PASS")
print("resultant factors: 18*j*(3*a-2*j)*H")
print("deg_a(H)=", sp.degree(H,a))
print("LC_a(H)=", sp.Poly(H,a).LC())
