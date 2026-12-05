#!/usr/bin/env python3
"""Exact shifted centered-e3 ports on genuine cubic triples (SymPy)."""
from itertools import combinations, product
from math import prod
import sympy as s

V,W,u0,v0,s0=s.symbols("V W u0 v0 s0")

def G(z):
    S=sum(z)
    return s.Poly(prod(V+2*x-S for x in z),V)

def shifts():
    return [s.Poly(Q,V) for Q in (0,V**2+2*V-3,-3*V**2+5)]

def score(x,kappa):
    return x**3+kappa*x

def true_roots(h,u,kappa):
    c=6*h*u*u+(0 if kappa==0 else -2)
    b=u*(c+(0 if kappa==0 else -1))
    return -(b-h),-c,b+h

def symmetric_z(z):
    return sum(x*y*w for x,y,w in combinations(z,3))

def symbolic():
    a,b,c,d,r,e=s.symbols("a b c d r e")
    X=(a,b,c); S=sum(X)
    E=G(X)
    Z=(a,b,c,d)
    assert s.expand(E.as_expr().subs(V,d)-8*symmetric_z([w-sum(Z)/4 for w in Z]))==0
    e2=sum((S-2*x)*(S-2*y) for x,y in combinations(X,2))
    assert s.expand(e2-(S*S-2*sum(x*x for x in X)))==0
    p=s.symbols('p')
    for sig in (-1,1):
        double=(s0+p-sig*W)/2
        L=(s0-2*W-double)**2*(s0-2*W-sig*W)
        assert s.Poly(L,W).LC()==s.Rational(-4+sig,2)**2*(-2-sig)
        assert s.Poly(L,W).degree()==3
    F=G((r,e,S-r-e))
    assert (E-F).degree()<=1
    print("PASS symbolic true centered e3, same-level linear difference, positive-form and repeated-root coefficients")

def fixture(kappa):
    zs=[tuple(score(x,kappa) for x in true_roots(30,u,kappa)) for u in range(4,10)]
    S=sum(zs[0])
    assert all(sum(z)==S for z in zs)
    assert S==2*score(30,kappa)+(0 if kappa==0 else 2)
    Qs=shifts()
    ps=[(i,j,G(z)-Q) for i,z in enumerate(zs) for j,Q in enumerate(Qs)]
    for i,j,P in ps:
        assert P.degree()==3
        zs_i=zs[i]
        assert P.nth(2)==-S-Qs[j].nth(2)
        for v in (901,-1216):
            assert P.eval(v)==8*symmetric_z([w-s.Rational(S+v,4) for w in (v,*zs_i)])-Qs[j].eval(v)
        # All three branches are simple, and avoid every old same-tester site on these fixtures.
        assert s.gcd(P,P.diff()).degree()==0
        assert all(P.eval(e*x)!=0 for x,e in product(zs_i,(-1,1)))
        crit=s.resultant(W**3+kappa*W-V,3*W**2+kappa,W)
        assert s.gcd(P,s.Poly(crit,V)).degree()==0
    assert all(s.gcd(P,Q).degree()==0 for (_,_,P),(_,_,Q) in combinations(ps,2))
    # Artificial Q's from one actual tester exercise every exact exception, not the asymptotic claim.
    X=zs[0]; Z=G(X)
    for target in (prod(V-x for x in X),(V+17)**2*(V-X[0]),(V-8)**3):
        Q=Z-s.Poly(target,V)
        assert Q.degree()<=2
        assert (Z-Q).eval(S-2*X[0])==-Q.eval(S-2*X[0])
    # The test uses actual no-alias modular branches and old score values at one admissible prime.
    for p in s.primerange(1009,4000):
        field=tuple(P.set_modulus(p) for _,_,P in ps)
        if any(s.gcd(P,P.diff()).degree()>0 for P in field):continue
        if any(s.gcd(a,b).degree()>0 for a,b in combinations(field,2)):continue
        if any(P.eval(e*x)==0 for P in field for z in zs for x,e in product(z,(-1,1))):continue
        break
    else:raise AssertionError("could not find a private-branch finite sample prime")
    print("PASS kappa",kappa,"true S",S,"six real triples, 18 distinct early-shifted polynomials at p",p)

if __name__=='__main__':
    symbolic()
    fixture(0)
    fixture(-3)
