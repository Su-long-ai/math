"""Exact signed Boolean coefficient and split-prime lift tests; no asymptotic claims."""

from itertools import combinations, product
from math import prod
from random import Random


V = tuple(range(4))
PAIRS = tuple(combinations(V,2))


def edge(a,i,j):
    return a[tuple(sorted((i,j)))]


def lift(x, p, n):
    assert (x*x-n)%p==0 and x%p
    q=p
    for _ in range(3):
        x+=q*((n-x*x)//q*pow(2*x,-1,p)%p)
        q*=p
        assert (x*x-n)%q==0
    return x


def direct(C,A,B,p):
    values={}
    for z in product((-1,1),repeat=4):
        x=C+p*sum(A[i]*z[i] for i in V)+p*p*sum(B[i,j]*z[i]*z[j] for i,j in PAIRS)
        values[z]=x**3
    def coeff(I):
        num=sum(y*prod(z[i] for i in I) for z,y in values.items())
        den=16*6*p**len(I)
        assert num%den==0
        return num//den
    return [coeff([i for i in V if i!=j]) for j in V], coeff(V)


def test():
    rng=Random(29017)
    trials=0
    failures_of_leading_test=0
    for p in (7,23,31,47,71):
        d0=next(j for j in range(1,p) if j*j%p==2 and pow(j,(p-1)//2,p)==1)
        d=lift(d0,p,2)
        q=p**4
        inv=lambda x: pow(x,-1,q)
        om=dict(zip(PAIRS,(1,-1,d,d,-1,1)))
        W=lambda i,j: edge(om,i,j)
        B=dict(zip(PAIRS,(1,-1,1,2,-1,1)))
        w0=lift(next(j for j in range(1,p) if j*j*d%p==1),p,inv(d))
        w=[w0,inv(w0),inv(w0),inv(w0*d)]
        assert all((w[i]*w[j]*om[i,j]-B[i,j])%q==0 for i,j in PAIRS)
        t=[p*p*v*v%q for v in w]
        assert (sum(t)-3*d*p*p)%q==0
        assert (sum(t)*d-6*p*p)%q==0
        for trial in range(150):
            u=rng.randrange(1,p)
            v=[u+p**(trial%3)*rng.randrange(0,p*p) for i in V]
            A=[v[i]*w[i]%q for i in V]
            C=(d*sum(t)-sum(om[i,j]*v[i]*v[j] for i,j in PAIRS))*inv(4)%q
            if trial%3==0:
                C=rng.randrange(1,q)
            tr,qu=direct(C,A,B,p)
            val=[]
            for l in V:
                I=[i for i in V if i!=l]
                f=prod(v[i] for i in I)+4*t[l]*v[l]
                f+=sum((C*W(l,i)-d*inv(W(l,i))*(t[i]+t[l]))*v[i] for i in I)
                assert (f*prod(w[i] for i in I)-tr[l])%q==0
                val.append(f)
            g=4*C+sum(om[i,j]*v[i]*v[j] for i,j in PAIRS)-d*sum(t)
            assert (g*prod(w)-qu)%q==0
            if trial%3==2:
                # Every leading face test mod p^2 passes, and the fourth test
                # is solved mod p^4. The summed next-digit defect is unavoidable.
                assert g%q==0 and all(f%(p*p)==0 for f in val)
                assert (sum(val)-4*u*sum(t))%q==0 and sum(val)%q!=0
                failures_of_leading_test+=1
            if trial%3==1:
                assert g%q==0
                assert all(f%(p*p)==0 for f in val)==(len({j%(p*p) for j in v})==1)
            trials+=1
        for mode,eigen in [((1,1,1,1),0),((1,1,-1,-1),-d),((1,-1,1,-1),d),((1,-1,-1,1),-2)]:
            for l in V:
                lhs=sum(mode)*inv(2)-mode[l]-inv(d)*sum(W(l,i)*mode[i] for i in V if i!=l)
                assert (lhs-eigen*mode[l])%q==0
    print("centered cubic coefficient, signed units and Jacobian tests:",trials)
    print("genuine coefficient fixtures passing leading but failing next digit:",failures_of_leading_test)


if __name__=="__main__":
    test()
