#!/usr/bin/env python3
from fractions import Fraction

def P(x):
    return x*x*x + x

def edge_data(edge):
    D,C,A,B=edge
    r=C-D
    h=D-C-B+A
    assert r and h
    return r,h,Fraction(r,h)

def cycle_voltage(edges, signs):
    assert len(edges)==len(signs)
    closure=sum(sign*edge_data(e)[0] for e,sign in zip(edges,signs))
    assert closure==0
    return sum((sign*edge_data(e)[2] for e,sign in zip(edges,signs)),Fraction())

def exceptional_closing_h(edges, signs):
    prior=sum((sign*edge_data(e)[2] for e,sign in zip(edges[:-1],signs[:-1])),Fraction())
    r=edge_data(edges[-1])[0]
    eps=signs[-1]
    if prior==0:
        return None
    return Fraction(-eps*r,prior)

signs=(-1,1,-1,1)

# Checkpoint 07: fully A05-rainbow exact-selector C4.
c07=[
    (12,32,6,15),
    (12,36,26,19),
    (28,36,31,34),
    (28,32,10,29),
]
v07=cycle_voltage(c07,signs)
assert v07==Fraction(-21048,124729)
assert 9*(-34228)*v07==Fraction(6483878496,124729)
h07=exceptional_closing_h(c07,signs)
assert h07==Fraction(-5423,7)
assert h07.denominator!=1

# Checkpoint 06, cycle F.
c06f=[
    (43,84,101,71),
    (43,47,80,69),
    (65,47,13,24),
    (65,84,99,79),
]
v06f=cycle_voltage(c06f,signs)
assert v06f==Fraction(1992,77)
h06f=exceptional_closing_h(c06f,signs)
assert h06f==Fraction(-1463,529)
assert h06f.denominator!=1

# Checkpoint 06, cycle G.
c06g=[
    (101,84,43,71),
    (101,67,105,120),
    (121,67,108,137),
    (121,84,59,107),
]
v06g=cycle_voltage(c06g,signs)
assert v06g==Fraction(11436,5225)
h06g=exceptional_closing_h(c06g,signs)
assert h06g==Fraction(-193325,6139)
assert h06g.denominator!=1

# Exact closing-completion lemma: once h and graph endpoints are fixed,
# j=A-B=r+h is fixed and the cubic difference is quadratic in B.
def count_closing_records(D,C,t,h,lo=-500,hi=500):
    r=C-D
    j=Fraction(r)+h
    if j.denominator!=1 or j==0:
        return 0
    j=int(j)
    L=t+P(C)-P(D)
    sol=0
    for B in range(lo,hi+1):
        A=B+j
        if P(A)-P(B)==L:
            sol+=1
    assert sol<=2
    return sol

assert count_closing_records(28,32,-34228,h07)==0
assert count_closing_records(65,84,159182,h06f)==0
assert count_closing_records(121,84,159182,h06g)==0

print("all_unity_path_voltage=PASS")
print("checkpoint07_voltage",v07)
print("checkpoint07_exceptional_h4",h07)
print("checkpoint06_exceptional_h4",h06f,h06g)
