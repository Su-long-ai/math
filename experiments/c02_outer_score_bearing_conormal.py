#!/usr/bin/env python3
"""Exact asymptotic regression for C02 score-bearing outer conormal.

Checks the polynomial part of
  d/dq [P(A-q) + beta*zeta(A,q)]
for a fixed source gap j.  The B09 quotient is ratio of quadratics and has
no positive-power derivative term.
"""

import sympy as sp

q,A,j,k,g,beta=sp.symbols("q A j k g beta")

Pscore=(A-q)**3+k*(A-q)
target_gap_score=q*(q**2-3*A*q+3*A**2+k)
zeta=sp.cancel(q*(g-target_gap_score)/(j-q))

expr=sp.cancel(sp.diff(Pscore+beta*zeta,q))

# Laurent polynomial part at infinity via t=1/q.
t=sp.symbols("t")
series=sp.series(expr.subs(q,1/t),t,0,2).removeO().expand()
# coefficients of q^2 and q correspond to t^-2,t^-1.
c2=sp.expand(series).coeff(t,-2)
c1=sp.expand(series).coeff(t,-1)

assert sp.simplify(c2-3*(beta-1))==0
assert sp.simplify(c1-(6*A+2*beta*(j-3*A)))==0
assert sp.simplify(c1.subs(beta,1)-2*j)==0

print("outer_score_bearing_asymptotic=PASS")
print("q^2 coefficient:",c2)
print("q coefficient:",c1)
print("beta=1 q coefficient:",sp.simplify(c1.subs(beta,1)))
