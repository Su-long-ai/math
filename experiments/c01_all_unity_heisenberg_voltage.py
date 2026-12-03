#!/usr/bin/env python3
"""Regression for the Heisenberg normal form of B04 all-unity jets."""

from fractions import Fraction as F

def compose_raw(q2,q1):
    # q=(c,e,f,g,h,i), returns coefficients for F2 o F1.
    c1,e1,f1,g1,h1,i1=q1
    c2,e2,f2,g2,h2,i2=q2
    return (
        c1+c2,
        e1+e2,
        f1+f2-2*c1*c2,
        g1+g2,
        h1+h2-4*c1*e2-2*c2*e1,
        i1+i2+3*c1*c1*c2-5*c1*f2-2*c2*f1,
    )

def inverse_raw(q):
    c,e,f,g,h,i=q
    return (
        -c,
        -e,
        -2*c*c-f,
        -g,
        -6*c*e-h,
        -7*c**3-7*c*f-i,
    )

def heis(q,Dc):
    c,e,f,g,h,i=q
    E=f+c*c
    Z=i-F(5,3)*c**3+F(7,2)*c*E+Dc**3*c
    return c,E,Z

Dc=F(7,11)
q1=(F(2,3),F(5,7),F(11,13),F(17,19),F(23,29),F(31,37))
q2=(F(3,5),F(7,13),F(19,23),F(29,31),F(37,41),F(43,47))

c1,E1,Z1=heis(q1,Dc)
c2,E2,Z2=heis(q2,Dc)
q12=compose_raw(q2,q1)
c12,E12,Z12=heis(q12,Dc)

assert c12 == c1+c2
assert E12 == E1+E2
assert Z12 == Z1+Z2-F(3,2)*(c1*E2-c2*E1)

qi=inverse_raw(q1)
ci,Ei,Zi=heis(qi,Dc)
assert (ci,Ei,Zi)==(-c1,-E1,-Z1)

q21=compose_raw(q1,q2)
_,_,Z21=heis(q21,Dc)
assert Z12-Z21 == -3*(c1*E2-c2*E1)

print("Heisenberg_composition=PASS")
print("Heisenberg_inverse=PASS")
print("adjacent_swap_wedge=PASS")
