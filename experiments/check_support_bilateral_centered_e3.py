#!/usr/bin/env python3
"""True bilateral centered-e3: exact score code and field branch checks."""
from itertools import combinations, product
from math import prod
import sympy as s

U,W=s.symbols("U W")

def pure_row(head,h,u):
    c=6*h*u*u
    b=u*c
    return head,b-h,c,b+h

def nonpure_row(head,h,u):
    c=6*h*u*u-2
    b=u*(c-1)
    return head,b-h,c,b+h

def scores(A,kap):
    return tuple(e*(x*x*x+kap*x) for e,x in zip((1,-1,-1,1),A))

def centered(Z):
    T=sum(Z)
    w=prod(2*(Z[0]+z)-T for z in Z[1:])
    assert w==8*sum(prod(s.Rational(z)-s.Rational(T,4) for z in abc)
                    for abc in combinations(Z,3))
    return w

def G(X):
    S=sum(X)
    return s.Poly(prod(U+2*z-S for z in X),U)

def weight_fun(H,p):
    r=int(H)%p
    return 0 if not r else (1 if pow(r,(p-1)//2,p)==1 else -1)

def exact():
    cases=(
        (0,pure_row,3011,1681,1171,2601,397),
        (-3,nonpure_row,330,120,30,270,167)
    )
    for kap,row,e,h,a,k,p in cases:
        E=[scores(row(e,h,r),kap) for r in (5,6,7)]
        F=[scores(row(a,k,r),kap) for r in (9,11,13)]
        T=sum(E[0])
        assert all(sum(r)==T for r in E+F)
        Gs=[G(r[1:]) for r in F]
        assert all((G1-G2).degree()==1 for G1,G2 in combinations(Gs,2))
        assert len({G0.as_expr() for G0 in Gs})==3
        for R,F0,G0 in product(E,F,Gs):
            if G0==G(F0[1:]):
                assert G0.eval(F0[0])-centered(R)==centered(F0)-centered(R)
        # Complete one actual field W, at a genuine head score, to check branch alias vs Weil.
        v=F[0][0] % p
        B=[int(g.eval(v))%p for g in Gs]
        for x,y in combinations(B,2):
            got=sum(weight_fun(w-x,p)*weight_fun(w-y,p) for w in range(p))
            assert got==(p-1 if x==y else -1)
        # Head labels can be fixed before rolling the true shifted tester family.
        Q=s.Poly(U**2-7,U)
        assert all((G0+Q).degree()==3 for G0 in Gs)
        assert all((-G0).LC()!=(-s.Rational(1,2)*(G0+Q)).LC() for G0 in Gs)
        print("PASS bilateral true real rows for kappa",kap,"old example p",p,"exact T",T)

if __name__=='__main__':
    exact()
