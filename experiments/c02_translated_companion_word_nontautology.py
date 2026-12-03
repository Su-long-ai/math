#!/usr/bin/env python3
"""Exact rational witness that the CP92 translated companion word is non-tautological."""

from fractions import Fraction

KAPPA=1

def P(x):
    return Fraction(x**3+KAPPA*x)

def Q(a,b):
    return Fraction(a*a+a*b+b*b+KAPPA)

def zeta(c,d):
    x,y=c
    z,w=d
    j=x-y
    r=z-w
    assert j!=r
    return (P(x)-P(y)-P(z)+P(w))*Fraction(r,j-r)

def theta(c,d):
    x,y=c
    z,w=d
    j=x-y
    r=z-w
    lam=Q(z,w)/Q(x,y)-Fraction(r,j)
    mu=Q(w,y)/Q(z,x)-Fraction(w-y,z-x)
    assert mu
    return lam/mu

def rel(c0,c1,d):
    return (
        zeta(c1,d)-zeta(c0,d),
        theta(c1,d)/theta(c0,d),
    )

def mul(g,h):
    return (g[0]+h[0],g[1]*h[1])

records=[
    (6,24,12,20),
    (8,22,1,19),
    (9,28,14,25),
    (16,17,11,15),
]

def level(R):
    a,a2,v,v2=R
    return P(a)+P(a2)-P(v)-P(v2)

def score(R):
    a,a2,_,_=R
    return P(a)+P(a2)

assert [level(R) for R in records]==[Fraction(4310)]*4
assert [score(R) for R in records]==[
    Fraction(14070),
    Fraction(11190),
    Fraction(22718),
    Fraction(9042),
]
assert len(set(sum((list(R) for R in records),[])))==16

T_L=score(records[1])-score(records[0])
T_0=score(records[2])-score(records[0])
T_R=score(records[3])-score(records[2])
assert (T_L,T_0,T_R)==(-2880,8648,-13676)

cL0=(5,3)
cR0=(5,2)
cL1=(4,3)
cR1=(4,2)

targets=[(R[0],R[2]) for R in records]
ells=[rel(cL0,cL1,d) for d in targets]
rhos=[rel(cR0,cR1,d) for d in targets]

lhs=mul(ells[1],rhos[3])
rhs=mul(ells[0],rhos[2])

assert lhs==(
    Fraction(-10651,5),
    Fraction(115533825259392000,20735611282882639),
)
assert rhs==(
    Fraction(-267,1),
    Fraction(851686899380625,52669204267804),
)
assert lhs!=rhs
assert lhs[0]!=rhs[0]
assert lhs[1]!=rhs[1]

print("translated_companion_word_nonidentity=PASS")
print("h=4310")
print("T_L,T_0,T_R=",T_L,T_0,T_R)
print("lhs=",lhs)
print("rhs=",rhs)
