#!/usr/bin/env python3
"""Symbolic regression for C05 paired B09 two-axis normal form."""

import sympy as sp

x,y,z,w,kappa = sp.symbols("x y z w kappa")

def P(t):
    return t**3 + kappa*t

def Q(a,b):
    return a**2 + a*b + b**2 + kappa

j = x-y
jp = z-w
k = z-x
kp = w-y

g = sp.expand(P(x)-P(y))
h = sp.expand(P(z)-P(w))
rho = sp.expand(P(z)-P(x))
rhop = sp.expand(P(w)-P(y))
delta = sp.expand(g-h)

r = sp.cancel(g/j**2)
s = sp.cancel(h/jp**2)
u = sp.cancel(rho/k**2)
v = sp.cancel(rhop/kp**2)

lam = sp.cancel((j/jp)*(h/g) - jp/j)
mu = sp.cancel((k/kp)*(rhop/rho) - kp/k)

assert sp.factor(lam - (jp/j)*(s-r)/r) == 0
assert sp.factor(mu - (kp/k)*(v-u)/u) == 0

ratio_rhs = sp.cancel((jp*k/(j*kp))*(u/r)*((s-r)/(v-u)))
assert sp.factor(sp.cancel(lam/mu) - ratio_rhs) == 0

assert sp.factor(Q(x,y)-r*j) == 0
assert sp.factor(Q(z,x)-u*k) == 0
assert sp.factor(P(w) - (P(z)-P(x)+P(y)+delta)) == 0

print("lambda_normal_form=PASS")
print("mu_normal_form=PASS")
print("paired_ratio_factorization=PASS")
print("rooted_corner_equations=PASS")
