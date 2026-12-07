#!/usr/bin/env python3
"""Two real same-level source rows and exact two-offset determinant readout."""
from collections import Counter
from itertools import product


def f(x, kap):
    return x**3 + kap*x


def curve(p, kap, a):
    return [(u,v) for u in range(p) for v in range(p)
            if (f(u,kap)-f(v,kap)-a)%p==0]


def score(E, kap):
    return f(E[0],kap)-f(E[1],kap)


def level(E, kap):
    return score(E,kap)-score(E[2:],kap)


def pair_poly(x,y,u,v):
    return (u-x)*(v-y)


def phase(E,F):
    return pair_poly(*E[:2],*F[:2])-pair_poly(*E[2:],*F[2:])


def formula(p,kap,a,lam,centers):
    x,y,X,Y=centers
    assert lam**3%p==1 and kap*(1-lam)%p==0
    assert (y+lam*x)%p==(Y+lam*X)%p==0
    d=(X-x)%p
    assert d
    for u,v in curve(p,kap,a):
        h=(v-lam*u)%p
        assert h
        pa=pair_poly(x,y,u,v)%p
        pb=pair_poly(X,Y,u,v)%p
        assert (pa-pb-d*(h+lam*(x+X)))%p==0
        rational=(-(h*h+kap+a*pow(h,-1,p))*pow(3*lam,-1,p)
                  -x*h-lam*x*x)%p
        assert pa==rational


def two_real_rows(kap,p,C,a,b,lam,mu,E,E2):
    assert len(set(E+E2))==8
    assert level(E,kap)==level(E2,kap)==C
    assert score(E,kap)%p==score(E2,kap)%p==a
    assert score(E[2:],kap)%p==score(E2[2:],kap)%p==b
    assert b not in (a,-a%p) and a*b
    assert (16*kap**3+27*a*a)%p and (16*kap**3+27*b*b)%p
    formula(p,kap,a,lam,E[:2]+E2[:2])
    formula(p,kap,b,mu,E[2:]+E2[2:])
    counts=Counter((phase(E,A+B)%p,phase(E2,A+B)%p)
                   for A,B in product(curve(p,kap,a),curve(p,kap,b)))
    assert max(counts.values())<=324
    return len(counts),max(counts.values())


def lawful_zero_resonance():
    p=103;kap=0;a=1;b=-a%p
    rho=next(r for r in range(2,p) if r**3%p==1)
    def reverse(A):
        return rho*A[1]%p,pow(rho,-1,p)*A[0]%p
    C1=curve(p,kap,a)
    E=C1[2]+reverse(C1[2])
    E2=C1[4]+reverse(C1[4])
    counts=Counter((phase(E,A+B)%p,phase(E2,A+B)%p)
                   for A,B in product(C1,curve(p,kap,b)))
    assert counts[0,0]>=len(C1) and (a-b)%p
    return counts[0,0],max(v for k,v in counts.items() if k!=(0,0))


if __name__=='__main__':
    print('pure real exact C:',two_real_rows(0,13,1906462,2,3,3,9,
                                               (1,36,2,125),(3,4,5,124)))
    print('deformed real exact C:',two_real_rows(-111,23,-841914,10,9,1,1,
                                                   (1,91,48,21),(10,13,95,20)))
    print('b=-a zero and nonzero maxima:',lawful_zero_resonance())
