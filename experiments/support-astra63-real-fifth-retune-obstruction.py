"""Finite genuine-reservoir, Fourier carry, moment and retuning checks."""
from cmath import exp, pi
from collections import Counter
from itertools import product
from math import ceil, cos
from random import Random


def e(a, m):
    return exp(2j*pi*(a % m)/m)


def bucket(p,r,t):
    v=r+p*t
    k=(-(v**3//(p*p)) * pow(3*r*r,-1,p)) % p
    y=v+p*p*k
    assert y**3%(p**3) < p*p
    return y,k


def phi(x,y):
    return 3*x*y*(y-x)


def carry_controls(p):
    m=p**3
    checked=0
    for r in (1,p//3,p-1):
        A,c=divmod(3*r*r,p)
        B,v=divmod(r**3,p*p)
        u,w=divmod(v,p)
        for t in range(1,p):
            y,k=bucket(p,r,t)
            assert (3*r*r*k+3*r*t*t+A*t+B+(c*t+u)//p)%p==0
            for x,xp in product(range(1,1+p//2),repeat=2):
                h,T=x-xp,x+xp
                low=r*r-T*r+p*(2*r-T)*t
                coeff=3*h*(T*pow(r,-1,p)-1)
                expected_high=t*t+(2*r-T)*k
                kexp=-(3*r*t*t+A*t+B+(c*t+u)//p)*pow(3*r*r,-1,p)
                assert (expected_high - t*t-(2*r-T)*kexp)%p==0
                direct=phi(x,y)-phi(xp,y)
                assert (direct-3*h*(low+p*p*expected_high))%m==0
                assert (3*h*(1-(2*r-T)*3*r*pow(3*r*r,-1,p))-coeff)%p==0
                checked+=1
    matrix=0
    for r,s in ((1,2),(2,p//2),(p-2,p-1)):
        x0=bucket(p,r,1)[0]
        y0=bucket(p,s,1)[0]
        for t,T in product(range(1,p),repeat=2):
            x,y=bucket(p,r,t)[0],bucket(p,s,T)[0]
            cross=phi(x,y)-phi(x,y0)-phi(x0,y)+phi(x0,y0)
            assert (cross-6*(s-r)*p*p*(t-1)*(T-1))%m==0
            matrix+=1
    return checked,matrix


def moments(A,p):
    scores=[x**3 for x in A]
    pair=Counter(x+y for x,y in product(scores,repeat=2))
    four=Counter()
    diff=Counter()
    for u,m in pair.items():
        for v,n in pair.items():
            four[u+v]+=m*n
            diff[u-v]+=m*n
    T=sum(m*m for m in four.values())
    assert T==sum(m*m for m in diff.values())
    H=sum(m*m*cos(2*pi*(v%(p**3))/(p**3)) for v,m in diff.items())
    assert abs(H)<=T+1e-5
    return T,H


def census(p,eta,seed):
    rng=Random(seed)
    D=tuple(range(1,1+int(eta*p)))
    R=tuple(bucket(p,r,rng.randrange(1,p))[0] for r in range(1,p))
    A=D+R
    assert len(A)==len(set(A))
    m=p**3
    samples=0
    min_F=1
    max_C=0
    for b in range(max(1,ceil(.03*p)),1+int(.06*p)):
        FR=sum(e(b*x**3,m) for x in R)
        FA=FR+sum(e(b*x**3,m) for x in D)
        C=sum(e(b*phi(x,y),m) for x,y in product(A,repeat=2))
        assert abs(C.imag)<1e-7
        assert FR.real >= len(R)*cos(2*pi*b/p)-1e-7
        min_F=min(min_F,abs(FA)/len(A))
        max_C=max(max_C,abs(C)/(len(A)**2))
        samples+=1
    assert samples>0
    print("p, actual core/reservoir sizes, sampled angles, min F/n, max C/n²",
          p,len(D),len(R),samples,min_F,max_C)
    if p<50:
        TD,HD=moments(D,p)
        TR,HR=moments(R,p)
        TA,HA=moments(A,p)
        assert TA>=TD+TR and HR>=-1e-7
        assert HD>=cos(4*pi*eta**3)*TD-1e-5
        print("physical Tcore Tres Ttotal Htotal, core H/T",TD,TR,TA,HA,HD/TD)


if __name__=="__main__":
    for p in (23,41):
        print("exact carry, DFT cross controls",p,carry_controls(p))
        census(p,.12,570+p)
    for p in (101,149,211):
        census(p,.08,570+p)
