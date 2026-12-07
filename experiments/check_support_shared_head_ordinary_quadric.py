#!/usr/bin/env python3
"""Exact physical shared-head gap quintic fixtures (SymPy)."""
import sympy as S
a,h,U,V=S.symbols("a h U V")
f=lambda x:x**3+x
X=[a,U-a,V-a,h+a-U-V]
l,m,A,B,C,D,E=S.symbols("l m A B C D E")
base=S.expand(l*sum(e*x*x for e,x in zip([1,-1,1,-1],X)) +
              m*h*h+sum(c*x for c,x in zip([A,B,C,D],X))+E)
Q=base.coeff(a)
P=base.subs(a,0)
assert Q==A-B-C+D+4*l*U-2*l*h
h0=S.solve(Q,h)[0]
assert S.Poly(P.subs(h,h0),U,V).coeff_monomial(U*V)==2*l
for t,roots,lam,mu,coef,beta in [
    (176,(9,-7,2,-6),0,-1,(1,-1,-2,2),4),
    (448,(10,-7,2,-6),1,2,(1,2,2,3),-3),
]:
    w,b,c,d=roots
    vals={a:w,U:w+b,V:w+c,h:sum(roots)}
    assert [x.subs(vals) for x in X]==list(roots)
    assert sum(f(x) for x in roots)==t
    q=base.subs(dict(zip([l,m,A,B,C,D,E],[lam,mu,*coef,beta])))
    assert q.subs(vals)==0
    k=q.coeff(a); n=q.subs(a,0)
    F=S.Poly(sum(f(x) for x in X)-t,a)
    assert F.nth(2)==3*h
    assert S.expand(F.as_expr().subs(h,0)-(6*U*V*a-3*U*V*(U+V)-t))==0
    R=S.Poly(S.expand(F.nth(2)*n*n-F.nth(1)*n*k+F.nth(0)*k*k),h)
    assert R.degree()==5 and R.LC().is_number and R.as_expr().subs(vals)==0
    if lam:
        p0=S.solve(k,h)[0]
        assert S.expand(R.as_expr().subs(h,p0)-3*p0*n.subs(h,p0)**2)==0
        assert R.as_expr().subs(h,p0)!=0
    assert S.Poly(R.as_expr().subs({U:1,V:1}),h).is_irreducible
print("PASS: genuine physical square/mixed cases, exact quintics and pole/root gates.")
