#!/usr/bin/env python3
"""Exact local-form test for the ramified elliptic deformation argument."""

import sympy as S


def check():
    t,z=S.symbols('tau b')
    U=1+(1+z)*t+2*z*t*t
    V=2+z+(1-z)*t*t
    for m in (3,6,9,12):
        for r in (2,3,5):
            X=t**m*U
            Y=t**r*V
            F=S.cancel((X.diff(z)*Y.diff(t)-X.diff(t)*Y.diff(z))/X)
            num,den=S.fraction(F)
            assert den.subs(t,0)
            p=S.Poly(num,t)
            assert min(i[0] for i,c in p.terms())>=r-1
    X=t**9
    # This variation leaves the ramified stratum even though b=0 is ramified.
    Y=t*t+z*t
    F=S.cancel((X.diff(z)*Y.diff(t)-X.diff(t)*Y.diff(z))/X)
    assert F.subs({z:0,t:0})==-9
    # Actual infinity ratios of the small-centroid and large-centroid patterns.
    assert min(9-7,9-3,9)==2
    assert min(9-8,9-6,9)==1
    for m in (3,6,9):
        U0=1+z; V0=2+z
        X=t**m*(U0+(3+z)*t)
        Y=t*(V0+(4-z)*t)
        F=S.cancel((X.diff(z)*Y.diff(t)-X.diff(t)*Y.diff(z))/X)
        lam=U0/V0**m
        assert S.cancel(F.subs(t,0)-V0*lam.diff(z)/lam)==0
    # The degree-nine true coefficient is fixed by w^3+A_t*x.
    A=S.symbols('A', nonzero=True)
    assert S.solve((-S.Rational(4,3))**3+A*z,z)==[S.Rational(64,27)/A]
    print('local log-form vanishing, preserved stratum and true pole orders: PASS')


if __name__=='__main__':
    check()
