#!/usr/bin/env python3
"""Exact genus-zero exclusions and genuine rational elliptic endpoint fixtures."""
from fractions import Fraction as Q
from itertools import combinations
from math import prod

from check_power_five_anchor_obstruction import plus, times, minus, val, cubic


def polydv(a,b):
    a,b=[Q(x) for x in a],[Q(x) for x in b]
    c=[Q(0)]*max(1,len(a)-len(b)+1)
    while len(a)>=len(b) and any(a):
        i=len(a)-len(b)
        c[i]=a[-1]/b[-1]
        a=plus(a,minus([0]*i+times([c[i]],b)))
    return plus(c),a


def composition(p,q):
    a=[0]
    for c in p[::-1]:
        a=plus(times(a,q),[c])
    return a


def discriminant_monic_cubic(a,b,c):
    return a*a*b*b-4*b**3-4*a**3*c-27*c*c+18*a*b*c


def root_cover_tests():
    n=0
    for u in range(-7,8):
        for v in range(-7,8):
            tau=[-4,0,0,2]  # 2*(X^3-2) irreducible.
            H=[u,v,1]
            K=[v,u,1,1]
            E=plus(K,times(H,H),times([v],H),[u])
            assert len(E)==5
            assert any(polydv(composition(tau,H),E)[1])
            H=[u,v,1,1]
            K=[v,u,3,-1]
            E=plus(K,times(H,H),times([v],H),[u])
            # Use leading -2 on the true tau.
            T=composition(minus(tau),H)
            lower=plus(T,times([2],H,E))
            assert len(lower)<=7 and any(polydv(T,E)[1])
            n+=1
    return n


def true_fixtures():
    A,B=(5,29),(17,27)
    P,N=(1,2),(3,4)
    L=sum(x**3 for x in P)-sum(x**3 for x in N)
    assert L==-82==sum(x**3 for x in A)-sum(x**3 for x in B)
    assert len(set(A+B+P+N))==8
    X,Y=A+N,B+P
    assert sum(X)!=sum(Y)
    for k in (1,2):
        assert not ({sum(x**k for x in c) for c in combinations(X,2)} &
                    {sum(x**k for x in c) for c in combinations(Y,2)})
    assert prod(x-y for x in A for y in B)!=prod(x-y for x in P for y in N)
    h=sum(P)-sum(N)
    K=sum(x*x for x in P)-sum(x*x for x in N)
    S=sum(P)
    c=N[0]
    assert (h,K,S,c)==(-4,-20,3,3)
    D=plus(minus(cubic([3,1])),[-55])
    L0=[0,6,1]
    E=K-val(L0,h)
    assert E==-12 and 3*S*E==2*val(D,h)
    G=[0,82,6,Q(-1,2)]
    b=Q(-5,2)
    F_at_virtual=plus(times(L0,L0),times([0,b],L0),G)
    assert F_at_virtual==times([0,-1],D)
    assert K*K+b*h*K+val(G,h)==0
    rad=plus([0,0,b*b],times([-4],G))
    assert rad==[0,-328,Q(-71,4),2]
    assert discriminant_monic_cubic(rad[2]/2,rad[1]/2,0)!=0
    recip=h*h+3*c*h+3*c*c+Q(3*S,2)*(Q(3*S,2)-2*h-4*c-b)
    assert recip==Q(L,h)==Q(41,2)

    G2=[Q(-1640,9),22,-29,Q(-47,9)]
    assert K*K+val(G2,h)==0
    assert plus(times(L0,L0),G2)==times([Q(20,9),-1],D)
    hP=Q(20,9)
    KP=val(L0,hP)
    assert KP==Q(1480,81) and KP*KP+val(G2,hP)==0
    assert val(D,hP)!=0 and val(D,0)!=0
    a,b,c=261,-9306,3622760
    xP,yP=47*hP,141*KP
    assert yP*yP==xP**3+a*xP*xP+b*xP+c and yP!=0
    delta=discriminant_monic_cubic(a,b,c)
    sizes=[]
    for p in (7,11,13):
        assert delta%p!=0
        sizes.append(1+sum((y*y-(x**3+a*x*x+b*x+c))%p==0
                           for x in range(p) for y in range(p)))
    assert sizes==[12,14,12]


if __name__=='__main__':
    print(f"{root_cover_tests()} exact degree-cover fixtures: PASS")
    true_fixtures()
    print("Genuine eight-root smooth torsion and nontorsion endpoint witnesses: PASS")
