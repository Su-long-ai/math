#!/usr/bin/env python3
"""Symbolic certificate for the four-root signed-moment resultant identity."""
import sympy as sp

t,h,m2,m3,x=sp.symbols("t h m2 m3 x")

# Positive pair sum S=t+h, negative pair sum T=t.
S=t+h
T=t

# From the first two signed moments:
# m1=h and P-Q = (h(S+T)-m2)/2.
D=(h*(S+T)-m2)/2

# Solve the third signed moment for the negative product Q.
Q=sp.simplify((S**3-T**3-3*D*S-m3)/(3*h))
P=sp.simplify(Q+D)

qplus=x**2-S*x+P
qminus=x**2-T*x+Q
R=sp.factor(sp.resultant(qplus,qminus,x))

target=sp.factor((h**4-4*h*m3+3*m2**2)/12)
assert sp.factor(R-target)==0

print({
    "resultant":str(R),
    "identity":"12R=m1^4-4*m1*m3+3*m2^2",
    "status":"PASS",
})
