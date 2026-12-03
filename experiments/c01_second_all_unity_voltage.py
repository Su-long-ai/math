#!/usr/bin/env python3
"""Regression for the second all-unity B04 voltage after first-voltage cancellation."""

from fractions import Fraction as F

def compose(lhs, rhs):
    """Return lhs o rhs through W^-5. Tuple is (c,e,f)."""
    c1,e1,f1 = rhs
    c2,e2,f2 = lhs
    return (c1+c2, e1+e2, f1+f2-2*c1*c2)

def inverse(q):
    c,e,f = q
    return (-c, -e, -f-2*c*c)

def edge_coeff(a,t,alpha,L,Dc):
    c = F(9)*a*a*t/(alpha-1)
    A1 = 2*alpha*L + alpha*alpha - 1
    e = -Dc*c
    f = -A1*c*c/(alpha-1)
    return c,e,f

# Pure formal consistency: inverse really cancels through W^-5.
q = (F(7,3), F(-5,2), F(11,7))
assert compose(q, inverse(q)) == (0,0,0)
assert compose(inverse(q), q) == (0,0,0)

# Two-map composition formula and the zero-first-voltage successor.
c1 = F(5,7)
c2 = -c1
e1 = F(9,4)
e2 = -e1
f1 = F(3,5)
f2 = F(11,6)
tot = compose((c2,e2,f2),(c1,e1,f1))
assert tot[0] == 0
assert tot[1] == 0
assert tot[2] == f1 + f2 + c1*c1 + c2*c2

# Check the physical simplification of f+c^2.
a = F(2)
t = F(13)
r = F(5)
j = F(8)
h = j-r
BD = F(7)       # B-D
alpha = j/r
L = BD/r
Dc = F(17)
c,e,f = edge_coeff(a,t,alpha,L,Dc)

lhs = f + c*c
# A+B-C-D = h + 2(B-D)
ABCD = h + 2*BD
rhs = -F(81)*a**4*t**2 * j*r*ABCD/(h**3)
assert lhs == rhs

# W^-4 is only the first voltage times the fixed cubic constant.
assert e == -Dc*c

print("inverse_through_W^-5=PASS")
print("zero_first_voltage_composition=PASS")
print("second_voltage_physical_formula=PASS")
print("W^-4_no_new_invariant=PASS")
