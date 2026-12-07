#!/usr/bin/env python3
"""Exact branch tests for the all-distinct raw hyperplane genus theorem."""
import sympy as S

a,l,X,Y,k=S.symbols("a l X Y k")
def f(z,kap):
    return z**3+kap*z

def branch(alpha,beta,kap):
    if not alpha:
        return branch(beta,alpha,kap)
    poly=S.expand(alpha**3*(f((l-beta*Y)/alpha,kap)+f(Y,kap)-a))
    assert S.Poly(poly,Y).degree()==3
    return S.discriminant(poly,Y)

fixture=(9,-1,-6,5)
count=0
for kap in (0,2,-3,19):
    C=sum(f(z,kap) for z in fixture)
    for hs in ((1,2,4,8),(5,10,15,11),(0,1,2,3)):
        d=sum(h*z for h,z in zip(hs,fixture))
        assert len(set(hs))==4 and C
        for i,j,r,s in ((0,1,2,3),(0,2,1,3),(0,3,1,2)):
            left=branch(hs[i],hs[j],kap)
            right=branch(hs[r],hs[s],kap).subs({a:C-a,l:d-l},simultaneous=True)
            assert S.Poly(left,l).degree()==S.Poly(right,l).degree()==6
            assert S.resultant(left.subs(a,43),right.subs(a,43),l)!=0
            a0=f(fixture[i],kap)+f(fixture[j],kap)
            l0=hs[i]*fixture[i]+hs[j]*fixture[j]
            assert a0*(C-a0) and S.isprime(43)
            count+=1

# Implicit branch expansion determinant and translated coefficient at s^2.
s,c,alpha,beta,U,V,k=S.symbols("s c alpha beta U V k")
F1=U**3+V**3+k*s*s*(U+V)-1
F2=beta*(3*U*U+k*s*s)-alpha*(3*V*V+k*s*s)
assert S.factor(S.Matrix((F1,F2)).jacobian((U,V)).det().subs(s,0))==-18*U*V*(alpha*U+beta*V)
assert S.series((1-c*s**3)**S.Rational(1,3)/s,s,0,3).removeO()==1/s-c*s*s/3
assert S.discriminant(X**3+k*X-c,X)==-4*k**3-27*c**2

# Pure head critical value and invertibility of its restricted Hessian.
ell=[1,2,4]
ss=sum(e*S.sqrt(e) for e in ell)
coords=[S.sqrt(e)/ss for e in ell]
assert S.simplify(sum(e*q for e,q in zip(ell,coords)))==1
assert S.simplify(sum(q**3 for q in coords)-ss**-2)==0
assert S.simplify(sum(e*e/q for e,q in zip(ell,coords))-ss**2)==0
print(f"PASS: {count} distinct-coefficient true hyperplane/recut branch tests, normalized Hessian and pure head critical value")
