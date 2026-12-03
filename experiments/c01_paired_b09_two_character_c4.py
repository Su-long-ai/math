#!/usr/bin/env python3
"""Symbolic checks for the paired-B09 two-character C4 theorem."""
import sympy as sp

z,w,kappa,C = sp.symbols("z w kappa C")
x1,y1,x2,y2 = sp.symbols("x1 y1 x2 y2")

def P(x):
    return x**3+kappa*x

def Q(x,y):
    return x**2+x*y+y**2+kappa

def N(x,y):
    return sp.expand((z-x)*Q(w,y)-(w-y)*Q(z,x))

def D(x):
    return sp.expand(P(z)-P(x))

H = sp.expand(N(x2,y2)*D(x1)-C*N(x1,y1)*D(x2))
cw2 = sp.factor(sp.Poly(H,w).coeff_monomial(w**2))
expected = sp.factor(
    (z-x1)*(z-x2)*(Q(z,x1)-C*Q(z,x2))
)
assert sp.factor(cw2-expected)==0

# After C=1 and x1=x2 the numerator difference has the claimed factor.
x,yA,yB = sp.symbols("x yA yB")
diff = sp.factor(N(x,yB)-N(x,yA))
expected_diff = sp.factor(
    (yB-yA)*
    (kappa-w*x+w*z+x**2-x*(yA+yB)+x*z+(yA+yB)*z+z**2)
)
assert sp.factor(diff-expected_diff)==0

# First-phase rectangle identity.
r1,r2,s1,s2 = sp.symbols("r1 r2 s1 s2")
lhs=(s1-r1)*(s2-r2)-(s2-r1)*(s1-r2)
assert sp.factor(lhs-(r1-r2)*(s1-s2))==0

print("second_phase_nonproportionality=PASS")
print("first_phase_c4_factorization=PASS")
