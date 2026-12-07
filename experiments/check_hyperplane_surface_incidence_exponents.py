#!/usr/bin/env python3
"""Exact symbolic exponent ledger for both Sharir--Solomon incidence terms."""
from fractions import Fraction as Q
from sympy import expand, symbols

# Log_n of total energy T, mass m, floor mu, selected U, J and wire d.
tau, m, mu, u, j, d, delta, b=symbols("tau m mu u j d delta b")
third=d/3+Q(2,3)*(j+1)+u/3+Q(2,3)*tau-m/3
fourth=Q(2,11)*d+Q(9,11)*(j+1)+Q(3,11)*u+Q(8,11)*tau-Q(5,11)*m

# Choose d so core obstruction mu^2 d<=n^3 is just violated.
third=third.subs(d,3-2*mu)
fourth=fourth.subs(d,3-2*mu)
u1=tau+m+2*mu-2*j-5
u2=tau+Q(5,3)*m+Q(4,3)*mu-3*j-5
assert expand(third.subs(u,u1)-tau)==0
assert expand(fourth.subs(u,u2)-tau)==0

# The true group floor may be a factor J below the true full level mass.
assert expand(u1.subs(mu,m-j).subs(m,tau-4)-(4*tau-4*j-17))==0
assert expand(u2.subs(mu,m-j).subs(m,tau-4)-(4*tau-Q(13,3)*j-17))==0

# Compare both lower bounds with the true ambient sixth n sqrt(T).
difference=expand((4*tau-Q(13,3)*j-17-(1+tau/2)).subs({tau:5+delta,j:3*b}))
assert expand(difference-Q(7,2)*delta+Q(1,2)+13*b)==0
assert expand(difference.subs(delta,Q(1,7)+Q(26,7)*b))==0

# Original opposite mass times the pruned row term d m n^3.
linear=expand((d+m+3).subs(d,3-2*mu).subs(mu,m-j).subs(m,tau-4))
assert linear==2*j-tau+10
print("PASS: two exact exponent balances, actual sixth lower, 1/7 and 26b/7 thresholds")
