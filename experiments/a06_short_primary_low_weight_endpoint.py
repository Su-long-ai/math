#!/usr/bin/env python3
"""Exact regression for A06 short-physical-primary low-weight endpoint."""

from fractions import Fraction as F
from math import comb

def V(w):
    Z=[(a,j,comb(j+2,2)) for a in range(3)
       for j in range((w-a)//3+1)]
    aa=sum(F(4,3)*c*a for a,j,c in Z)
    jj=sum(c*(a+j) for a,j,c in Z)
    rr=sum(c for a,j,c in Z)
    return aa,jj,rr

def K(w):
    return sum(F(c*j,3) for a in range(3)
               for j in range((w-a)//3+1)
               for c in [comb(j+2,2)])

def qcoeff(d,w):
    aa,jj,_=V(w)
    aa0,jj0,r0=V(w-d)
    return (aa-aa0)/r0, (jj-jj0)/r0, (K(w)-K(w-d))/r0

def main():
    a3,b3,k3=qcoeff(3,600)
    a4,b4,k4=qcoeff(4,600)

    print("d=3",a3,b3,k3)
    print("d=4",a4,b4,k4)

    assert k3 == 1
    assert a3 <= F(1,50)
    assert b3 >= 3

    assert a4 <= F(21,1000)
    assert b4 >= 4
    assert k4 < F(27,20)

    q0=F(1,18)+F(1,150)
    assert q0 == F(14,225)

    # Uniform clock bounds on 1/2 <= u <= b <= v, u+b+v=2.
    A_min=F(5,24)
    B_min=F(5,24)
    s=F(1,5)

    # d=3: rho >= s-q0.  Seven fixed +1/8 refinements fit.
    for _ in range(7):
        rho=s-q0
        assert A_min+rho > s+F(1,8)
        assert B_min+F(5,4)*rho > s+F(1,8)
        s += F(1,8)
    assert s == F(43,40)
    assert s-q0 > 1

    # d=4: rho=s, same schedule is easier.
    s=F(1,5)
    for _ in range(7):
        rho=s
        assert A_min+rho > s+F(1,8)
        assert B_min+F(5,4)*rho > s+F(1,8)
        s += F(1,8)
    assert s>1

    # Worst residual physical deficit.
    # e0 <= e <= (3u-b)/4 <= u/2 <= 1/3.
    u=F(1,2)
    e0=F(1,3)
    assert u-F(7,20)*e0-F(21,1000) > 0

    print("A06 short-primary weight-3/4 endpoint regression: PASS")

if __name__=="__main__":
    main()
