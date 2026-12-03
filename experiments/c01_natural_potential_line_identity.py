#!/usr/bin/env python3
"""Symbolic regression for C01 natural potential-line identity."""
import sympy as sp

S,h,T,k,D,kappa,A,B = sp.symbols("S h T k D kappa A B")
s=(S+h)/2
r=(S-h)/2

level = -h**3-3*h*S**2+6*h*T+6*k*S+8*kappa*h-8*D
subs_expr = sp.expand(level.subs({T:(A+B)/3,k:(A-B)/3}))
line_expr = sp.expand(
    2*(S+h)*A + 2*(h-S)*B
    - (8*D+h**3+3*h*S**2-8*kappa*h)
)
assert sp.expand(2*subs_expr-line_expr) == 0

pair_line = sp.expand(
    s*A-r*B-(s-r)*(s**2+s*r+r**2-2*kappa)
)
assert sp.expand(
    4*pair_line
    - (
        2*(S+h)*A + 2*(h-S)*B
        - (h**3+3*h*S**2-8*kappa*h)
      )
) == 0

rho, rr = sp.symbols("rho rr")
normalized = sp.expand(
    (rho-1)*(rr**2*(rho**2+rho+1)-2*kappa)
)
print("PASS", {"normalized_intercept": sp.factor(normalized)})
