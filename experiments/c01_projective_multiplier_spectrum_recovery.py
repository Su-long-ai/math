#!/usr/bin/env python3
"""Verify projective multiplier-spectrum recovery formulas."""

import sympy as sp

B,L,s,q,u,v,mu = sp.symbols("B L s q u v mu")
alpha=B+1

A1=sp.expand((L+alpha)**2-L**2-1)
A2=sp.expand((L+alpha)**3-L**3-1)

Q=sp.expand(A2*(mu-1)**2+3*A1*(mu-1)+3*B)

# Finite-spectrum Vieta.
assert sp.factor(sp.Poly(Q,mu).LC()-A2)==0
s_expr=sp.cancel((2*A2-3*A1)/A2)
q_expr=sp.cancel((A2-3*A1+3*B)/A2)
assert sp.simplify(q_expr+1-s_expr-3*B/A2)==0

# Explicit recovery.
L_rec=sp.cancel(B*(u-B-2)/(2*(B+1)))
eq=sp.factor(sp.fraction(sp.together(A2.subs(L,L_rec)-v*B))[0])
target=B*(B**3+4*B**2+(3*u**2-4*v+6)*B+6*u-4*v)
assert sp.expand(eq-target)==0

# Double-infinity specialization u=v=0.
assert sp.factor((target/B).subs({u:0,v:0})-(B**3+4*B**2+6*B))==0

print("PASS")
print("Q(mu) =", Q)
print("recovery cubic =", sp.factor(target/B))
