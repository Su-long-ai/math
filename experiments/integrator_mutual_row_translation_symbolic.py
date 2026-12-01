#!/usr/bin/env python3
"""Symbolic regression for mutual row translation rigidity."""
import sympy as sp

U,V,A,B,k,G,H=sp.symbols("U V A B k G H")

def h0(z):
    return z*(z+k)**2

def row_poly(g,u=U,v=V):
    return sp.expand((h0(u)-h0(v))**2
                     -2*g**2*(h0(u)+h0(v))
                     +g**4)

shift=sp.Poly(sp.expand(row_poly(G,U+A,V+B)),U,V)
deg5={m:sp.factor(c) for m,c in shift.terms() if sum(m)==5}

assert sp.expand(deg5[(5,0)]-(6*A+4*k))==0
assert sp.expand(deg5[(3,2)]-(-6*B-4*k))==0
assert sp.expand(deg5[(2,3)]-(-6*A-4*k))==0
assert sp.expand(deg5[(0,5)]-(6*B+4*k))==0

diff=sp.factor(row_poly(G)-row_poly(H))
expected=-(G-H)*(G+H)*(
    -G**2-H**2+2*h0(U)+2*h0(V)
)
assert sp.expand(diff-expected)==0

print("mutual row translation rigidity symbolic regression: PASS")
