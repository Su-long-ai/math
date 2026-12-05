#!/usr/bin/env python3
"""Same physical old mixed labels, different exact relative score discriminants."""
from collections import Counter
from itertools import combinations, product
from math import prod
import sympy as s

def f(x):
    return x**3-3*x

def row(a,h,u):
    c=6*h*u*u-2
    b=u*(c-1)
    return (a,b-h,c,b+h)

def z(R):
    return tuple(e*f(x) for e,x in zip((1,-1,-1,1),R))

def es(z,j):
    return sum(prod(I) for I in combinations(z,j))

def coeff(E,F):
    return tuple((-1)**j*(es(E,j)-es(F,j)) for j in (2,3,4))

def discr(C):
    a,b,c=C
    return b*b-4*a*c

def B(A,R):
    a,b,c=A
    d,e,f0=R
    return b*e-2*(a*f0+c*d)

def q(x,y):
    return x*x+x*y+y*y-3

def gates(e,c):
    x,y=e; X,Y=c
    j=x-y; r=X-Y
    U=f(X)-f(x)
    N=j*q(X,Y)-r*q(x,y)
    D=(X-x)*q(Y,y)-(Y-y)*q(X,x)
    return [j,r,j-r,f(x)-f(y),f(X)-f(Y),U,N,D]

perms=((0,1,2,3),(0,2,1,3),(1,0,3,2),(2,0,3,1))

def panels(E,F):
    for I in perms:
        a,b,v,u=[E[i] for i in I]
        A,B0,V,W=[F[i] for i in I]
        for e,c in [((a,b),(v,u)),((A,B0),(V,W)),((a,b),(A,B0)),((v,u),(V,W))]:
            yield from gates(e,c)

def old_gates(E,F):
    x,y,v,u=E; A,V,B0,W=F
    j=x-y; k=u-v; q1=A-V; q2=W-B0
    G=f(x)-f(y); D=f(A)-f(V)
    Hnum=(G-D)*((j-q1)*(k-q2)+(A-x)*(k-q2)+(W-u)*(j-q1))
    return [Hnum]

def symbolic():
    k,u,v=s.symbols('k u v')
    E=row(11*k,4*k,v); F=row(k,9*k,u); roots=E+F
    T=1459*k**3-57*k+2
    assert s.expand(sum(z(E))-T)==s.expand(sum(z(F))-T)==0
    tests=[g for x in roots for g in (x,f(x))]
    tests += [g for x,y in combinations(roots,2) for sg in (-1,1)
              for g in (x+sg*y,f(x)+sg*f(y))]
    tests += list(panels(E,F))+old_gates(E,F)
    assert len(tests)==257
    p=19; TT=s.Poly(T,k,modulus=p)
    assert TT.degree()==3 and TT.is_irreducible
    for j,g in enumerate(tests):
        terms=s.Poly(g,u,v).coeffs()
        assert any(not s.rem(s.Poly(c,k,modulus=p),TT).is_zero for c in terms),j
    for R,tau in ((E,v),(F,u)):
        S=z(R)[1:]
        assert s.Poly(es(S,2),tau).degree()==18
        assert s.Poly(es(S,3),tau).degree()==24
    a,b=s.symbols('a b')
    L=[(1,-a,0),(0,1,-a)]; R=[(1,-b,0),(0,1,-b)]
    assert s.factor(s.det(s.Matrix([[B(r,l) for l in L] for r in R])))==2*(a-b)**2
    print("PASS 257 true four-recut/mixed gates, degree 18/24, complementary Lorentz pairing")

def mixed(E,F,p):
    x,y,v,u=E; A,V,B0,W=F
    j=x-y; k=u-v; q1=A-V; q2=W-B0
    G=f(x)-f(y); D=f(A)-f(V)
    def di(a,b):
        return a*pow(b%p,-1,p)%p
    def theta(e,c):
        _,_,_,G0,_,U,N,S0=gates(e,c)
        return di(U*N,G0*S0)
    H=((G-D)*(1+di(A-x,j-q1)+di(W-u,k-q2)))%p
    Q=(di(G,D)*di(f(v)-f(B0),f(u)-f(W))*theta((x,y),(A,V))*theta((u,v),(W,B0)))%p
    # Independent check from the actual forward upper and opposite lower.
    Q_actual=theta((x,y),(A,V))*theta((B0,W),(v,u))%p
    assert Q==Q_actual
    return H,Q

def exact():
    p,k=167,30
    E=[row(11*k,4*k,v) for v in (81,94)]
    F=[row(k,9*k,u) for u in (105,110)]
    A=set().union(*E,*F,{19})
    assert len(A)==15
    assert len({e*x%p for x in A for e in (-1,1)})==30
    assert len({e*f(x)%p for x in A for e in (-1,1)})==30
    t=39391292
    assert p%3==2 and s.isprime(p) and t%p==0 and all(sum(z(R))==t for R in E+F)
    N=Counter((f(x)-f(y))%p for x,y in product(A,repeat=2))
    assert [N[(f(x)-f(y))%p] for x,y,_,_ in E+F]==[2,4,4,4]
    out=[]
    for ie,er in enumerate(E):
        for ir,fr in enumerate(F):
            assert all(g%p for g in panels(er,fr))
            assert all(g%p for g in old_gates(er,fr))
            assert mixed(er,fr,p)==((35,87),(62,107))[ie]
            U,V=z(er),z(fr)
            assert [S for S in range(16) if
                (t-sum(a+b for i,(a,b) in enumerate(zip(U,V)) if S>>i&1))%p==0]==[0,15]
            rec=[]
            for signs in product((-1,1),repeat=4):
                a,b=zip(*[(x,y) if sg==1 else (-y,-x)
                           for x,y,sg in zip(U,V,signs)])
                D=discr(coeff(a,b))
                rec.append((prod(signs),D))
            assert sum(e*d for e,d in rec)==2*sum((x-y)**2 for x,y in zip(U,V))*prod(x+y for x,y in zip(U,V))
            if ie==0:
                rr=coeff(z(E[1]),U)
                raw_relative=discr(coeff(z(E[1]),V))-discr(coeff(U,V))
                assert raw_relative==discr(rr)+2*B(rr,coeff(U,V))
                out.append(raw_relative)
    assert [v%p for v in out]==[79,30]
    assert out[0]!=out[1]
    print("PASS exact p=167, t=39391292: equal full literal old labels/row weights, relative Delta residues 79 vs 30, only two old-p recuts")

if __name__=='__main__':
    symbolic()
    exact()
