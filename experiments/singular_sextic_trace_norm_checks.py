#!/usr/bin/env python3
"""Exact trace/norm and normalized nonzero-b chart checks."""

import sympy as S

F = S.Rational


def trace_norm():
    X, p, q, a, r = S.symbols("X p q a r")
    base = S.Poly(X**3-p*X-q, X)
    z = S.Poly(r*X+a*(X**2-F(2,3)*p), X)
    # Multiplication-by-z on the cubic quotient.
    M = S.Matrix(3, 3, lambda i,j: (z*S.Poly(X**j, X)).rem(base).nth(i))
    P = -p*r*r-3*a*q*r-a*a*p*p/3
    N = q*r**3+F(2,3)*a*p*p*r*r+a*a*p*q*r+a**3*(q*q-F(2,27)*p**3)
    assert M.trace() == 0
    assert S.factor((M**2).trace()+2*P)==0
    assert S.factor(M.det()-N)==0
    sq = -p*(3*r*r+a*a*p)/(9*a*r)
    assert S.factor(N.subs(q,sq)+p*(3*r*r-a*a*p)**3/(81*a*r*r))==0


def exclude_gamma_and_real_holdout():
    s,x,a,b,lam,w,u = S.symbols("s x a b lam w u")
    p=F(9,4)*a-F(3,2)*b
    Q=-F(3,4)*s*s+lam*s+w
    P=p*s
    d=-2*a*w/b
    c=b**3/8-2*a*lam/b-2*a*a*p*p/(9*b)
    N=Q*s**3+F(2,3)*a*P*P*s*s+a*a*P*Q*s+a**3*(Q*Q-F(2,27)*P**3)
    T=s*s+(c-b**3/4)*s+d
    E=S.Poly(N+F(3,4)*s*T*T+(16-b**6)*s**3/64-a**3*w*w,s)
    assert S.factor(E.nth(4)-(b-3*a)*(9*a**3-21*a*a*b+15*a*b*b-3*b**3+16*lam)/(16*b))==0
    assert S.factor(E.nth(1)-a*a*w*(2*a*b*b*lam+3*w)/(b*b))==0
    vals={lam:3*(b-3*a)*(b-a)**2/16,w:-a*b*b*(b-3*a)*(b-a)**2/8}
    g2=-3*a*a*(b-3*a)**2*(b-a)**3*(3*a*a+9*a*b+4*b*b)/256
    assert S.factor(E.nth(2).subs(vals)-g2)==0
    J=3*u*u+9*u+4
    K=81*u**6-18*u**5-321*u**4+388*u**3-145*u*u+14*u+1
    assert S.factor(E.nth(3).subs(vals).subs(a,u*b)+(b**6*K-64)/256)==0
    assert S.rem(K+(1903*u+1441)/3,J,u)==0
    qprime=3*(1-3*u)*(1-u)**2/16
    wprime=-u*(1-3*u)*(1-u)**2/8
    pprime=F(9,4)*u-F(3,2)
    norm=-F(4,3)*x**3+F(4,9)*(pprime*x+qprime)**2+F(4,3)*wprime
    delta=S.discriminant(norm,x)
    assert S.rem(delta-(3528757*u/6912+F(5636465,20736)),J,u)==0
    assert S.discriminant(J,u)==33


if __name__=="__main__":
    trace_norm()
    exclude_gamma_and_real_holdout()
    print("sextic cubic trace/norm, rational shift exclusion, and real holdout: PASS")
