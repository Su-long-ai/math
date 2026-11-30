#!/usr/bin/env python3
"""Exact cyclic obstruction in the true small-centroid degree-nine chart."""

import sympy as S
F=S.Rational


def cubic_jet():
    y,u,m=S.symbols('y u mu')
    T=u-(u*u+1)/(2*u)*y+(u*u-1)*(3*u*u+1)/(8*u**3)*y*y+m*y**3
    Q=S.Poly(((1+y)*(3*T*T+(1+y)**2)-(1+3*u*u))/4,y)
    assert all(S.factor(Q.nth(i))==0 for i in range(3))
    assert Q.nth(7)==3*m*m/4
    B=S.factor(Q.nth(6)/(2*Q.nth(7)))
    C=S.factor((Q.nth(5)/Q.nth(7)-B*B)/2)
    f=S.fraction(S.factor(2*B*C-Q.nth(4)/Q.nth(7)))[0]
    g=S.fraction(S.factor(C*C-Q.nth(3)/Q.nth(7)))[0]
    assert S.factor(f-(-4*m*u**3-45*u**4+14*u*u-1))==0
    assert S.factor(g-(12*m*m*u**6-1476*m*u**7+120*m*u**5+12*m*u**3
                       -405*u**8+140*u**6+42*u**4-36*u*u+3))==0
    H=70875*u**8-29284*u**6+3642*u**4-180*u*u+3
    assert S.factor(S.resultant(f,g,m)-4*u**6*H)==0
    assert 70875%13 and all(int(H.subs(u,x))%13 for x in range(13))


def cyclic_nonzero_z_coeff():
    s,b,delta,gamma,q,xi=S.symbols('s b delta gamma q xi')
    Q=q*(s*s+xi*s+xi*xi)
    A=-3*s+gamma
    B=b*s+delta
    K=(64-b**6)/256
    first=s*B**3+s*A**3*Q+3*A*A*B*B*Q/(b*b)+F(3,8)*b*b*A*B*s*s+K*s*(s-xi)/q
    # After division by s, after choosing which constant vanishes.
    E1=S.Poly(S.cancel(first.subs(delta,0)/s),s)
    E2=S.Poly(S.cancel(first.subs(gamma,0)/s),s)
    assert E1.degree()==E2.degree()==4
    assert S.factor(E1.nth(4)-9*gamma*q)==0
    assert S.factor(E2.nth(4)-54*delta*q/b)==0


if __name__=='__main__':
    cubic_jet()
    cyclic_nonzero_z_coeff()
    print('degree-nine cyclic jet, mod-13 octic, and nonzero-b top coefficients: PASS')
