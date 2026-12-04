#!/usr/bin/env python3
"""
Regression for the same-score simplification of the literal B09 chord phase.

For P_k(x)=x^3+k*x, if two oriented chords have the same nonzero cubic
score g=P_k(x)-P_k(y)=P_k(z)-P_k(w), then on the live chart

  phi((x,y),(z,w))
    = -g * ((x-y)+(z-w))*(x-z)*(w-y)
      / ((x-y)*(z-w)*(x+y-z-w)).

The formula is independent of k except through the common score g.
"""

from fractions import Fraction
import random
import sympy as sp

x,y,z,w,k = sp.symbols("x y z w k")

def P(u):
    return u**3 + k*u

def Q(u,v):
    return u*u + u*v + v*v + k

j = x-y
l = z-w
r = x+y
s = z+w

score_diff = sp.expand((P(x)-P(y))-(P(z)-P(w)))

num = ((x-y)*Q(z,w)-(z-w)*Q(x,y))*(P(z)-P(x))
den = (z-x)*Q(w,y)-(w-y)*Q(z,x)

phi = sp.cancel(num/den)

g = P(x)-P(y)
psi = sp.cancel(
    -g*(j+l)*(x-z)*(w-y)/(j*l*(r-s))
)

# Polynomial certificate for the denominator simplification:
# on score_diff=0,
#   den*(w-y) = Q(z,x)*(j-l)*(r-s).
cert = sp.factor(
    den*(w-y)-Q(z,x)*(j-l)*(r-s)
)
assert cert == -(x-z)*score_diff

# Polynomial certificate for phi=psi after clearing the displayed
# denominators.  The numerator must be divisible by the score equality.
diff_num = sp.factor(sp.fraction(sp.cancel(phi-psi))[0])
assert sp.rem(
    sp.Poly(diff_num, k),
    sp.Poly(score_diff, k)
) == 0

def Pint(u,kap):
    return u**3+kap*u

def Qint(u,v,kap):
    return u*u+u*v+v*v+kap

def phi_int(a,b,c,d,kap):
    num = ((a-b)*Qint(c,d,kap)-(c-d)*Qint(a,b,kap))*(Pint(c,kap)-Pint(a,kap))
    den = (c-a)*Qint(d,b,kap)-(d-b)*Qint(c,a,kap)
    if den == 0:
        return None
    return Fraction(num,den)

def short_int(a,b,c,d,kap):
    score=Pint(a,kap)-Pint(b,kap)
    den=(a-b)*(c-d)*(a+b-c-d)
    if den == 0:
        return None
    return Fraction(
        -score*((a-b)+(c-d))*(a-c)*(d-b),
        den
    )

# Two exact-score fixtures used elsewhere in the integrator branch.
fixtures=[
    (-6,-5,-4,3,0),
    (-3,5,4,6,0),
]
for a,b,c,d,kap in fixtures:
    assert Pint(a,kap)-Pint(b,kap) == Pint(c,kap)-Pint(d,kap)
    assert phi_int(a,b,c,d,kap) == short_int(a,b,c,d,kap)

# Randomly generate equal-score examples by first enumerating collisions.
rng=random.Random(20261204)
checked=0
for kap in (-7,-2,0,3,11):
    by={}
    for a in range(-20,21):
        for b in range(-20,21):
            if a==b:
                continue
            by.setdefault(Pint(a,kap)-Pint(b,kap),[]).append((a,b))
    vals=[(gg,pp) for gg,pp in by.items() if gg!=0 and len(pp)>=2]
    rng.shuffle(vals)
    for gg,pp in vals[:200]:
        for (a,b),(c,d) in zip(pp,pp[1:]):
            if len({a,b,c,d})<4:
                continue
            lhs=phi_int(a,b,c,d,kap)
            rhs=short_int(a,b,c,d,kap)
            if lhs is None or rhs is None:
                continue
            assert lhs==rhs
            # antisymmetry on the same-score row
            rev=phi_int(c,d,a,b,kap)
            if rev is not None:
                assert rev==-lhs
            checked+=1

assert checked>100
print("PASS: polynomial certificate +",checked,"integer same-score B09 fixtures")
