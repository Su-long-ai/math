#!/usr/bin/env python3
"""Algebraic regression for the A02/A07 reduced-determinant identities."""

from math import gcd


def pair_data(x,w,kappa):
    s=x+w
    a=x*x-x*w+w*w+kappa
    return s,a


def check(x,w,y,z,kappa):
    s,a=pair_data(x,w,kappa)
    r,b=pair_data(y,z,kappa)
    tau=s*a-r*b
    # f(u)=u^3+kappa*u
    f=lambda u:u**3+kappa*u
    assert tau==f(x)+f(w)-f(y)-f(z)

    g=gcd(abs(s),abs(r))
    h=gcd(abs(a),abs(b))
    s0=s//g
    r0=r//g
    a0=a//h
    b0=b//h
    assert gcd(abs(s0),abs(r0))==1
    assert gcd(abs(a0),abs(b0))==1
    assert tau%(g*h)==0
    assert s0*a0-r0*b0==tau//(g*h)


def main():
    for kappa in [-5,0,7]:
        for x in range(2,9):
            for w in range(2,9):
                for y in range(2,9):
                    for z in range(2,9):
                        check(x,w,y,z,kappa)
    print("A02 first-prime reduced-determinant algebra: PASS")


if __name__=="__main__":
    main()
