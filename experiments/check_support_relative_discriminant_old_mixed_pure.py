#!/usr/bin/env python3
"""Pure-cube variant of the physical relative-discriminant/old-mixed collision."""
from itertools import combinations, product
from collections import Counter
import sympy as s
import check_support_relative_discriminant_old_mixed as C

C.f=lambda x:x**3
C.q=lambda x,y:x*x+x*y+y*y

def row(a,h,u):
    c=6*h*u*u
    b=u*c
    return (a,b-h,c,b+h)

def scales(m,r):
    return m*m-4*m*r-r*r,(m+r)**2,m*m+4*m*r-r*r,(m-r)**2

def symbolic():
    m,u,v=s.symbols('m u v')
    a,h,b,k=scales(m,1)
    E=row(b,k,v); F=row(a,h,u); V=E+F
    T=s.Poly(3*m**6+75*m**4-15*m*m+1,m)
    assert T.is_irreducible
    assert s.Poly(s.expand(sum(C.z(E))),m)==s.Poly(s.expand(sum(C.z(F))),m)==T
    tests=[g for x in V for g in (x,C.f(x))]
    tests += [g for x,y in combinations(V,2) for sg in (-1,1)
              for g in (x+sg*y,C.f(x)+sg*C.f(y))]
    tests += list(C.panels(E,F))+C.old_gates(E,F)
    assert len(tests)==257
    for i,g in enumerate(tests):
        assert any(not s.rem(s.Poly(c,m),T).is_zero
                   for c in s.Poly(g,u,v).coeffs()),i
    print("PASS pure integer family: 257 actual live gates modulo the sextic")

def fixture():
    p,m,r=397,46,5
    a,h,b,k=scales(m,r)
    E=[row(b,k,u) for u in (286,294)]
    F=[row(a,h,u) for u in (60,332)]
    A=set().union(*E,*F,{5})
    t=36798298813
    assert p%3==1 and s.isprime(p) and t%p==0 and all(sum(C.z(e))==t for e in E+F)
    assert len(A)==15 and len({e*x%p for x in A for e in (-1,1)})==30
    assert len({e*C.f(x)%p for x in A for e in (-1,1)})==30
    N=Counter((C.f(x)-C.f(y))%p for x,y in product(A,repeat=2))
    assert [(C.f(x)-C.f(y))%p for x,y,_,_ in E+F]==[264,297,190,111]
    assert [N[h] for h in (264,297,190,111)]==[3,2,3,3]
    for i,er in enumerate(E):
        for fr in F:
            assert all(o%p for o in C.panels(er,fr))
            assert C.mixed(er,fr,p)==((293,391),(113,96))[i]
            assert [S for S in range(16) if
                (t-sum(a+b for j,(a,b) in enumerate(zip(C.z(er),C.z(fr))) if S>>j&1))%p==0]==[0,15]
    rel=lambda fr:C.discr(C.coeff(C.z(E[1]),C.z(fr)))-C.discr(C.coeff(C.z(E[0]),C.z(fr)))
    assert [rel(fr)%p for fr in F]==[109,359]
    print("PASS pure p=397: equal literal mixed labels and equal old weights, relative residues 109 vs 359")

if __name__=='__main__':
    symbolic()
    fixture()
