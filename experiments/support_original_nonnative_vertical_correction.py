#!/usr/bin/env python3
"""Real full/projected phase correction alias, and exact divisor terminal."""
from fractions import Fraction
from itertools import product
from math import isqrt
import sympy as S

def validate(prefix,rows):
    A,B,C,D,z=prefix
    j,r=A-B,C-D
    f=lambda x:x**3
    W=f(z)-f(A)+f(B)
    d=f(A)-f(B)-f(C)+f(D)
    K=f(C)-f(D)+W
    F=rows[-1]
    def nosign(vs,p,m):
        return len(vs)==len({min(m(y)%p,-m(y)%p) for y in vs})
    def good(vs,p):
        return len(vs)==len(set(vs)) and nosign(vs,p,f) and nosign(vs,p,lambda x:x)
    for p,w,u,v in rows:
        assert all(p%x for x in range(2,isqrt(p)+1))
        assert f(w)+f(u)-f(v)==K
        assert (f(w)-W)%p==0 and f(w)!=W
        assert good(prefix+(w,u,v),p)
    for E in rows[:-1]:
        p=E[0]
        assert good(prefix+E[1:]+F[1:],p)
        assert (f(F[1])-W)%p and d%p
    _,w,u,v=F
    k,s=z-w,u-v
    t=f(w)-W
    C0=Fraction(t*k,k-j)+Fraction(t*r,s-r)
    assert C0==Fraction(t*(k*s-r*j),(k-j)*(s-r))
    def res(c,p):
        c=Fraction(c)
        return c.numerator*pow(c.denominator,-1,p)%p
    for p,*_ in rows[:-1]:
        assert (res(C0,p)==0)==((k*s-r*j)%p==0)
    x=S.symbols("x")
    tt=(z-x)**3-W
    rational_s=S.cancel(r*(S.Rational(C0)*(x-j)-j*tt)/(S.Rational(C0)*(x-j)-x*tt))
    poly_P,poly_Q=map(S.expand,S.fraction(rational_s))
    dclear=S.ilcm(*[y.q for y in S.Poly(poly_P,x).all_coeffs()+S.Poly(poly_Q,x).all_coeffs()])
    poly_P*=dclear
    poly_Q*=dclear
    assert S.degree(poly_P,x)<S.degree(poly_Q,x)
    res0=int(S.resultant(poly_P,poly_Q,x))
    assert res0!=0
    assert poly_Q.subs(x,k)!=0 and res0%int(poly_Q.subs(x,k))==0
    assert rational_s.subs(x,k)==s
    return C0,k*s-r*j,tuple(E[0] for E in rows[:-1] if not res(C0,E[0]))

all_diff=validate((17,24,101,111,16),(
    (311,14,85,98),(107,96,37,108),(179,99,87,125),(139,323,367,437),
    (83,61,172,178)))
one_alias=validate((27,102,3,86,2),(
    (181,114,94,124),(773,32,72,8)))
assert all_diff[1:]==(200,())
assert one_alias[1:]==(-8145,(181,))
assert one_alias[0] != 0
print("true nonnative correction typically nonzero; genuine single modular alias 181, exact correction nonzero")
