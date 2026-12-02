#!/usr/bin/env python3
"""Regression for the exact rooted closing quadratic used in B04 checkpoint 12."""
from fractions import Fraction as F

def P(a,b,c,d,x):
    return a*x**3+b*x**2+c*x+d

def discriminant_direct(a,b,c,x,t,J,R):
    G=P(a,b,c,0,x)-P(a,b,c,0,x-J)-t
    e2=3*a*R
    e1=R*(3*a*R+2*b)
    e0=R*(a*R*R+b*R+c)-G
    return e1*e1-4*e2*e0, R*(12*a*G+R*(4*b*b-12*a*c-3*a*a*R*R))

tests=[
    (1,0,1,10,-34228,19,4),
    (2,-3,5,17,91,7,11),
    (-1,4,2,23,-77,9,-5),
    (3,2,-6,31,125,13,8),
]
for a,b,c,x,t,J,R in tests:
    lhs,rhs=discriminant_direct(a,b,c,x,t,J,R)
    assert lhs==rhs
    assert R!=0

# Checkpoint-07 closing edge (D,C,A,B)=(28,32,10,29).
a,b,c,d=1,0,1,0
x,J,R,y,t=10,-19,4,28,-34228
G=P(a,b,c,d,x)-P(a,b,c,d,x-J)-t
E=P(a,b,c,d,y+R)-P(a,b,c,d,y)-G
assert E==0
disc,_=discriminant_direct(a,b,c,x,t,J,R)
assert disc!=0

print("rooted_closing_quadratic=PASS")
print("discriminant_identity=PASS")
print("checkpoint07_exact_edge=PASS")
print("tracker_degree_cap=120")