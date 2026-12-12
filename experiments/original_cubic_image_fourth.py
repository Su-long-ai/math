"""Finite identities for the cubic image broadcast and exact probability layer.
No finite test here asserts an asymptotic improvement or exponent five.
"""
from collections import Counter
from cmath import exp, pi
from fractions import Fraction as Q
from math import sqrt

def chi(x,p):
    v=pow(x%p,(p-1)//2,p)
    return -1 if v==p-1 else v

def image_and_broadcast():
    counts=Counter()
    maxerr=0.0
    for p in [7,13,19,31,37,43,61,73,97,109]:
        Z=[exp(2j*pi*i/p) for i in range(p)]
        for a,b,c,d in [(1,0,0,0),(1,0,2,0),(1,0,-1,0),(3,4,2,-7),
                        (2,6,6,-3),(-2,1,5,3),(5,-4,-4,8)]:
            f=lambda x:a*x**3+b*x**2+c*x+d
            k=9*a*c-3*b*b
            if a%p==0 or (k and k%p==0):
                continue
            t0=27*a*a*d-9*a*b*c+2*b**3
            for x in range(-17,18):
                y=3*a*x+b
                assert 27*a*a*f(x)==y**3+k*y+t0
            R=Counter((x**3+k*x)%p for x in range(p))
            I={f(x)%p for x in range(p)}
            assert {(27*a*a*t-t0)%p for t in I}==set(R)
            assert 4*len(I)<=3*p
            for t in range(p):
                delta=-4*k**3-27*t*t
                if k:
                    assert 3*(t in R)==R[t]+1-chi(delta,p)
                    counts[(R[t],chi(delta,p))]+=1
                else:
                    assert 3*(t in R)==R[t]+2*(t==0)
            C=[]
            for j in range(1,p):
                u=sum(Z[(-j*t)%p] for t in I)
                assert abs(u)<=2*sqrt(p)+1.e-9
                C.append(u/p)
                if k:
                    lhs=sum(chi(-4*k**3-27*t*t,p)*Z[(j*t)%p] for t in range(p))
                    rhs=chi(-27,p)*sum(Z[(-4*k**3*v+j*j*pow(108*v,-1,p))%p]
                                        for v in range(1,p))
                    maxerr=max(maxerr,abs(lhs-rhs))
                    assert abs(lhs-rhs)<1.e-9 and abs(lhs)<=2*sqrt(p)+1.e-9
            # Arbitrary complex coefficients, including repeated critical scores.
            for t in [0.0,.053,.3193]:
                W=[(f(x),complex((x*x)%11-5,(x**3)%7-3)*exp(2j*pi*t*f(x)))
                   for x in range(-25,26)]
                F=[sum(w*Z[(j*m)%p] for m,w in W) for j in range(p)]
                err=abs((1-len(I)/p)*F[0]-sum(cj*fj for cj,fj in zip(C,F[1:])))
                maxerr=max(maxerr,err)
                assert err<1.e-9
                assert abs(F[0])<=8*sum(map(abs,F[1:]))/sqrt(p)+1.e-9
    print("actual cubic Frobenius cases",sorted(counts.items()),"maximum error",maxerr)
    assert set(counts)=={(0,1),(1,-1),(2,0),(3,1)}

def conv(X,Y):
    U=Counter()
    for a,x in X.items():
        for b,y in Y.items():
            U[a+b]+=x*y
    return U

def sign(X):
    return Counter({-k:v for k,v in X.items()})

def square(X):
    return sum(x*x for x in X.values())

def check_moments(B,name):
    n=sum(B.values())
    W=Counter({0:1})
    T={}
    for j in range(1,17):
        W=conv(W,B)
        if j==4:
            # exact signed octet probability, stored multiplied by n^8
            H=conv(W,sign(W))
        if j in [1,2,4,8,16]:
            T[2*j]=Q(square(W),n**(2*j))
    assert T[8]**7<=T[4]**6*T[32]
    assert max(H.values())==H[0]==T[8]*n**8
    assert sum(H.values())==n**8
    rho=T[32]/T[8]
    assert 0<rho<=1 and rho>=(T[8]/T[4])**6
    S={k:v for k,v in H.items() if v*16>=rho*H[0]}
    mass=Q(sum(S.values()),n**8)
    assert Q(len(S))*T[8]*rho<=16
    assert 16*(len(S)*T[8])**3>=rho
    assert 16*Q(sum(v*v for k,v in H.items() if k not in S),n**16)<=rho*T[8]
    assert mass>=len(S)*rho*T[8]/16
    # Genuine seven-root pin from the same full ledger.
    U=Counter({0:1})
    for i in range(7):
        U=conv(U,B if i<3 else sign(B))
    pinned=[(v,sum(cnt for m,cnt in B.items() if m+t in S)) for t,v in U.items()]
    assert sum(v*x for v,x in pinned)==sum(S.values())
    assert max(x for v,x in pinned)>=n*mass
    if len(H)<3200:
        assert square(conv(H,H))==T[32]*n**32
        E=square(conv({x:1 for x in S},{x:1 for x in S}))
        assert Q(square(conv(S,S)),n**32)>=rho*T[8]/16
        assert 16*T[8]**3*E>=rho
    print("actual moments",name,"n",n,"T4",T[4]*n**4,"T8",T[8]*n**8,
          "T8/n^5",round(float(T[8]*n**3),6),"ratio",round(float(rho),6),
          "integer layer",len(S),"max true pin",max(x for v,x in pinned))
    return T

if __name__=="__main__":
    image_and_broadcast()
    for n in [5,7,9]:
        T=check_moments(Counter(i**3 for i in range(1,n+1)),"pure")
        Tscaled=check_moments(Counter((110*i)**3 for i in range(1,n+1)),"dilated")
        assert T==Tscaled
        check_moments(Counter(i**3+2*i for i in range(1,n+1)),"nonpure")
    check_moments(Counter(i**3-i for i in range(-4,5)),"aliased")
    check_moments(Counter(3*i**3-2*i**2+5*i-7 for i in [-6,-4,-1,1,5,8,10]),"sparse")
