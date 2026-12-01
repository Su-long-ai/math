#!/usr/bin/env python3
"""Standalone exact polynomial and true integer evidence for the Pell witnesses."""
from fractions import Fraction
from itertools import combinations
from math import gcd, prod


def plus(*ps):
    a=[0]*max(map(len,ps))
    for p in ps:
        for i,c in enumerate(p):
            a[i]+=c
    while len(a)>1 and not a[-1]:
        a.pop()
    return a


def minus(p):
    return [-c for c in p]


def times(*ps):
    a=[1]
    for p in ps:
        b=[0]*(len(a)+len(p)-1)
        for i,c in enumerate(a):
            for j,e in enumerate(p):
                b[i+j]+=c*e
        a=b
    return plus(a)


def val(p,t):
    a=0
    for c in reversed(p):
        a=a*t+c
    return a


def cubic(p):
    return times(p,p,p)


def resultant(P,Q):
    return prod(a-b for a in P for b in Q)


def moments(P,Q,k):
    return sum(a**k for a in P)-sum(b**k for b in Q)


def all_checks():
    q,D,B,U=[0,0,3],[-1,0,0,0,0,0,108],[0,0,0,12],[-1,0,0,0,0,0,216]
    s,d=[0,3],[0,-3,0,0,18]
    assert plus(times(U,U),minus(times([3],D,B,B)))==[1]
    cubes={u**3%73 for u in range(73)}
    witness_count=0
    for j in range(9):
        assert len(s)-1==6*j+1 and len(d)-1==6*j+4 and min(s[-1],d[-1])>0
        x,y=plus(s,d),plus(s,minus(d))
        assert all(c%2==0 for c in x+y)
        x,y=[c//2 for c in x],[c//2 for c in y]
        z=plus([1],minus(times(q,s)))
        assert plus(cubic(x),cubic(y),cubic(z))==[1]
        assert (x[0],y[0],z[0])==(0,0,1)
        H,K=plus(s,z),plus(times(s,d),minus(times(z,z)))
        V=plus(K,times(H,H))
        m=6*j+3
        assert (len(H)-1,len(K)-1,len(V)-1)==(m,2*m,2*m-1)
        W=times(H,H,H,H)
        R12=plus(W,times([3],K,K),times([-4*2198],H))
        assert len(R12)-1==4*m
        assert len({a*m+b*(2*m-1) for a in range(3*m+1) for b in range(m)})==(3*m+1)*m
        for Q in (1009,2003,3001):
            assert gcd(Q,73)==1
            N=Q**(m+1)
            labels=set()
            for i in range(2*Q,5*Q//2+1):
                if i%73:
                    continue
                t=Fraction(i,Q)
                x1,y1,z1=[int(N*val(p,t)) for p in (x,minus(y),minus(z))]
                assert all((N*val(p,t)).denominator==1 for p in (x,y,z))
                P=(2*N,5*N,13*N,x1)
                S=(10*N,11*N,y1,z1)
                assert min((*P,*S))>0 and len(set((*P,*S)))==8
                assert moments(P,S,3)==0 and moments(P,S,1)!=0
                for k in (1,2):
                    assert not ({sum(v**k for v in C) for C in combinations(P,2)}
                                & {sum(v**k for v in C) for C in combinations(S,2)})
                for C in list(combinations(P,3))+list(combinations(S,3)):
                    assert sum(v**3 for v in C)%73 not in cubes
                P1,S1=P[:2],S[:2]
                P2,S2=P[2:],S[2:]
                R1,R2=resultant(P1,S1),resultant(P2,S2)
                assert R1!=R2
                h,K2,ell=[moments(P2,S2,k) for k in (1,2,3)]
                assert ell==2198*N**3 and 12*R2==h**4+3*K2*K2-4*h*ell
                assert h not in labels
                labels.add(h)
                witness_count+=1
        s,d=(plus(times(U,s),times([3],B,d),times([-12],q,q)),
             plus(times(B,D,s),times(U,d),times([-6],B,q,q)))
    return witness_count


def sharp_werebrusov():
    # Actual variables picked out in the adaptive selector notation.
    cnt=0
    for q in (97,187,499,1009):
        N=q**3
        a,b,d=2*N,4*N,11*N
        L=-1261*N**3
        Ca=a**3+b**3-L
        assert Ca-d**3==2*N**3
        for i in range(q//10+1,q//5+1):
            c,y,z=6*i*i*q,N+6*i**3,N-6*i**3
            P=(a,b,21*N,c)
            S=(d,20*N,y,z)
            assert len(set((*P,*S)))==8 and moments(P,S,3)==0
            h,K=moments((a,b,c),(d,y,z),1),moments((a,b,c),(d,y,z),2)
            assert h==c-7*N and 3*N*(K+103*N*N-c*c)==-c**3
            s=a+b-h
            Q0=2*d*d-2*d*s+s*s-a*a-b*b
            E=K+Q0
            assert E==2*(c-y)*(c-z)!=0
            assert 2*((s-d)**3+d**3-Ca)==6*N*E
            cnt+=1
    return cnt


if __name__=='__main__':
    print(f"9 exact Pell families and {all_checks()} true integer witnesses: PASS")
    print(f"{sharp_werebrusov()} true noncube sharp moving cubic resonances: PASS")
