#!/usr/bin/env python3
"""Exact algebra regression for one-edge multiplier-spectrum inversion."""

import sympy as sp

B,L,s,q,u,v = sp.symbols("B L s q u v")
alpha=B+1

A1=sp.expand((L+alpha)**2-L**2-1)
A2=sp.expand((L+alpha)**3-L**3-1)

s_expr=sp.cancel((2*A2-3*A1)/A2)
q_expr=sp.cancel((A2-3*A1+3*B)/A2)

assert sp.simplify(q_expr + 1 - s_expr - 3*B/A2)==0

u_expr=sp.cancel((2-s)/(q+1-s))
v_expr=sp.cancel(3/(q+1-s))
L_rec=sp.cancel(B*(u-B-2)/(2*(B+1)))

eq=sp.factor(sp.fraction(sp.together(A2.subs(L,L_rec)-v*B))[0])
target=B*(B**3+4*B**2+(3*u**2-4*v+6)*B+6*u-4*v)
assert sp.expand(eq-target)==0

disc=sp.factor(sp.discriminant(
    A2*sp.Symbol("m")**2+(-2*A2+3*A1)*sp.Symbol("m")+(A2-3*A1+3*B),
    sp.Symbol("m")
))
assert sp.factor(disc-(9*A1**2-12*A2*B))==0

# Spectrum map is genuinely 2-dimensional on the generic chart.
jac=sp.factor(sp.det(sp.Matrix([
    [sp.diff(s_expr,B),sp.diff(s_expr,L)],
    [sp.diff(q_expr,B),sp.diff(q_expr,L)]
])))
assert jac != 0

print("PASS")
print("recovery cubic:", sp.factor(target/B))
print("spectrum Jacobian:", jac)
print("nonunit discriminant:", disc)
