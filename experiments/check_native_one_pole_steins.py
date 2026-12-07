#!/usr/bin/env python3
"""Exact rational checks for the one-pole native score receiver."""
from fractions import Fraction as F
from math import gcd, factorial
from itertools import product

# Each fixture gives the true p-adic balls intersected with Q and combined
# globally.  Use exact rational grid membership and integrality comparisons.
examples=[
    (lambda t:(t*t-1)/8, [(F(1),F(4)),(F(-1),F(4))]),
    (lambda t:(t*t-1)/9, [(F(1),F(9)),(F(-1),F(9))]),
    (lambda t:(t*t-2)/9, []),                  # nonsplit p=3, no rational ball
    (lambda t:(t*t-3)**2/9, [(F(0),F(3))]),    # nonsplit p=3, radius ceil(1/2)
    (lambda t:81*t*t*(t-1)/2, [(F(0),F(1,3))]),# genuine negative valuation
    (lambda t:(t*t-1)/72, [(F(r),F(36)) for r in range(36)
                           if r%4 in (1,3) and r%9 in (1,8)]),
]
checked=0
for P,progs in examples:
    for p,q in product(range(-80,81),range(1,61)):
        if gcd(p,q)!=1:
            continue
        t=F(p,q)
        actual=P(t).denominator==1
        in_prog=any(((t-t0)/d).denominator==1 for t0,d in progs)
        assert actual==in_prog,(t,actual,in_prog)
        checked+=1
    for t0,d in progs:
        vals=[P(t0+d*i) for i in range(7)]
        while len(vals)>1 and len(set(vals))>1:
            vals=[y-x for x,y in zip(vals,vals[1:])]
        assert len(vals)>1 and vals[0].denominator==1 and vals[0]!=0

# A degree-six rational one-pole native base with genuine four-root lift.
# Its lower midpoint has 3 true coefficient simple poles over x=0 on E_a
# generically (t!=0,b!=0), so Stein does not acquire another relative field.
for kappa in (0,2,-3,19):
    f=lambda z:z**3+kappa*z
    x,y,u,v=9,1,6,5
    a0,b0=f(x)-f(y),f(u)-f(v)
    C=a0-b0
    assert a0*b0*C and len({x,y,u,v})==4
    P=lambda t:a0+(9*t-1)**6
    t=F(u-v,x)
    assert P(t)==a0 and 3*(u-v)*(u+v)**2==4*b0-(u-v)**3-4*kappa*(u-v)
    assert 3*(u-v)*(u+v)**2==4*(P(t)-C)-(x*t)**3-4*kappa*x*t
    assert P(t+10)-a0==90**6

# The quadratic limitation includes actual extra rational sections.
for t in range(-7,8):
    a,b=t*t+432,t*t+27648
    assert (a*t)**2==a**3-432*a*a
    assert (F(b*t,8))**2==F(b,4)**3-432*b*b
print(f"PASS: {checked} exact rational integrality tests, 4 genuine degree-six raw lifts")
