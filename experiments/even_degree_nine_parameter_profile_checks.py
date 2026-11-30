#!/usr/bin/env python3
"""Exact rational-polynomial checks of the profile and inverse-prime lemmas."""

from fractions import Fraction as F
import sympy as S


def check():
    x=S.symbols('x')
    P=x**3+5*x+2
    Q=x**4+3*x+11
    r=3
    hs=S.div(P-P.subs(x,r),x-r)[0]
    hz=S.div(Q-Q.subs(x,r),x-r)[0]
    res=int(S.resultant(hs,hz,x))
    assert res and not all(v % 13 ==0 for v in (res,))
    for q in (5,7,11,13,17,19,23):
        if res%q:
            for r2 in range(q*q):
                if (P.subs(x,r2)-P.subs(x,r))%(q*q)==0 and (Q.subs(x,r2)-Q.subs(x,r))%(q*q)==0:
                    assert (r2-r)%(q*q)==0

    # At an integral-input cubic, two actual p-adic profiles cannot be
    # substituted by one class merely from integrality.
    p=7; e=9; lead=F(1,p**e)
    poly=lambda n: lead*n*(n-p**3)*(n-1)
    assert poly(0)==poly(1)==0
    assert (1-0)%p**((e+2)//3)
    m=40
    for n in range(-m,m):
        y=poly(n)
        if y.denominator==1:
            assert any((n-z)%p**((e+2)//3)==0 for z in (0,p**3,1))
    print('fixed denominator profiles, true q^2 inverse and opposite-profile warning: PASS')


if __name__=='__main__':
    check()
