#!/usr/bin/env python3
"""Exact coefficient calculation and small p-adic Hensel regressions."""
from fractions import Fraction as F
from itertools import product

import sympy as sp


def symbolic():
    t,phi,A,B,C,G,J,d=sp.symbols("t phi A B C G J d")
    P=A*t**2+B*t+C
    q0=(G/A-phi*B)/4
    Q=-phi*A*t/4+q0
    f=sp.Poly(4*t*P*Q+phi*(P*P+Q*Q),t)
    expected=(phi*(C*C+q0*q0),
              (phi*B+G/A)*C+phi**3*A*B/8-phi**2*G/8,
              phi*A*C+G*B/A+phi**3*A*A/16,G,0)
    assert all(sp.cancel(f.nth(i)-c)==0 for i,c in enumerate(expected))


def mod(x,n):
    x=F(x)
    return x.numerator*pow(x.denominator,-1,n)%n


def val(x,p):
    x=F(x)
    n,d=x.numerator,x.denominator
    assert n
    a=0
    while n%p==0:
        a+=1;n//=p
    while d%p==0:
        a-=1;d//=p
    return a


def lift(h,A=1):
    p=11
    phi=F(p**h)
    rho=F(2)
    G=p*p*(rho**6-1)/3
    J=p*p*(1+rho**6)
    g=G/A
    if h==0:
        b0,c0,e1,e2=0,0,0,0
    elif h==1:
        b0,c0,e1,e2=1,2,3,4
    elif h==2:
        b0,c0,e1,e2=0,0,2,2
    else:
        b0,c0,e1,e2=h,2*h,h+2,2*h+2
    def equations(b,c):
        B=p**b0*b;C=p**c0*c
        e=(phi*A*C+g*B+phi**3*A*A/16+phi*J/2)/p**e1
        f=((phi*B+g)*C+phi**3*A*B/8-7*phi**2*G/8)/p**e2
        return e,f
    seeds=[(b,c) for b,c in product(range(p),repeat=2) if all(mod(x,p)==0 for x in equations(b,c))]
    final=[]
    for b,c in seeds:
        step=p
        while step<p**12:
            lifts=[(b+i*step,c+j*step) for i,j in product(range(p),repeat=2)
                   if all(mod(x,step*p)==0 for x in equations(b+i*step,c+j*step))]
            if len(lifts)!=1:
                break
            b,c=lifts[0]
            step*=p
        if step!=p**12:
            continue
        B=p**b0*b;C=p**c0*c
        q0=(g-phi*B)/4
        D=phi*(C*C+q0*q0)+phi**3*J/24
        final.append(val(6*p*D,p))
        if h==0:
            assert mod(B,p*p)==0 and mod(C+phi*phi*A/16,p*p)==0
            assert mod(D-phi**5*A*A/256,p*p)==0
    return sorted(final)


if __name__=="__main__":
    symbolic()
    assert lift(0)==[1]
    assert lift(2)==[3,7]
    assert all(lift(h)==[h+5] for h in (3,4,5,6))
    h1=[k for A in range(1,11) for k in lift(1,A)]
    assert h1 and min(h1)>=6
    print("Exact coefficient equations and local scalar depths checked (h=2 has both 3 and 7).")
