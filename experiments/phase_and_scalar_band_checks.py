"""Finite checks of actual-mark CRT folding and scalar-band bin degrees."""

from cmath import exp,tau
from itertools import product
from math import gcd
from random import Random


def check_crt():
    rng=Random(73)
    for p, primes in ((8,(5,)),(15,(7,11)),(20,(7,11))):
        D=1
        for q in primes:
            D*=q
        for d in [f for f in range(1,p+1) if p%f==0]:
            t=p//d
            for n in range(15):
                m=rng.randrange(-100,101)
                v=p*rng.randrange(1,20)
                if n==0:
                    m=v
                if n==1:
                    m=0
                if n==2:
                    v*=primes[0]
                r,j=rng.randrange(-5,6),rng.randrange(-5,6)
                exact=sum(exp(tau*1j*(b*(m-v+r)/p+c*(m+(j-1)*v)/D))
                          for b,c in product(range(0,p,d),range(D)) if gcd(c,D)==1)/(p*D)
                formula=(1/d if (m+r)%t==0 else 0)
                for q in primes:
                    formula *= int((m+(j-1)*v)%q==0)-1/q
                assert abs(exact-formula)<1e-10
    print("actual-mark signed CRT identity PASS")


def check_scalar_bins():
    rng=Random(55)
    highest=0
    for _ in range(500):
        X,Y=[rng.randrange(1,57) for _ in range(2)]
        W=rng.randrange(1,3000)
        a,b=rng.randrange(X,2*X),rng.randrange(Y,2*Y)
        lo=a**3-b**3-rng.randrange(W)
        HX=max(1,min(X,W//(X*X)))
        HY=max(1,min(Y,W//(Y*Y)))
        E={((a-X)//HX,(b-Y)//HY) for a,b in product(range(X,2*X),range(Y,2*Y))
           if lo<=a**3-b**3<=lo+W}
        for which in (0,1):
            counts={}
            for e in E:
                counts[e[which]]=counts.get(e[which],0)+1
            highest=max([highest,*counts.values()])
    assert highest<=24
    print(f"scalar-band bin-degree examples PASS (max observed degree {highest})")


if __name__=="__main__":
    check_crt()
    check_scalar_bins()
