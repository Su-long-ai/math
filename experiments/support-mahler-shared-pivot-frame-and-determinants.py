#!/usr/bin/env python3
"""One combined check of the pivot Mahler warning and true five-row determinants."""
from itertools import combinations
from fractions import Fraction
from math import isqrt, prod

def mh(U,t):
    return 9*t**4, U**4-9*U*t**3, 3*U**3*t-9*t**4

def exact_det(rows):
    A=[list(row) for row in rows]
    n=len(A)
    s=d=1
    for k in range(n-1):
        h=next((u for u in range(k,n) if A[u][k]),None)
        if h is None: return 0
        if h!=k: 
            A[h],A[k]=A[k],A[h]
            s=-s
        for i in range(k+1,n):
            for j in range(k+1,n):
                z=A[k][k]*A[i][j]-A[i][k]*A[k][j]
                assert z%d==0
                A[i][j]=z//d
            A[i][k]=0
        d=A[k][k]
    return s*A[-1][-1]

def va(A):
    return prod(y-x for x,y in combinations(A,2))

def generalized(A,E):
    return exact_det([[x**e for e in E] for x in A])

def prime(N):
    return N>=2 and all(N%p for p in range(2,isqrt(N)+1))

def physical_pivot(N):
    U,V=N,2*N
    X=[mh(V,t) for t in range(1,N//10+1)]
    Y=[mh(U,t) for t in range(1,N//10+1)]
    c=V**12-U**12
    A={U**4,V**4}|{v for q in X+Y for v in q}
    assert N//10<=len(A)<=6*(N//10)+2 and max(A)==V**4
    assert all(min(q)>0 and sum(v**3 for v in q)==U**12 for q in Y)
    assert all(min(q)>0 and sum(v**3 for v in q)==V**12 for q in X)
    bad=cross=0
    for q in X:
        for r in Y:
            assert sum(v**3 for v in q)-sum(v**3 for v in r)==c
            bad += len({*q,*r,U**4,V**4})<8
            cross += bool(set(q)&set(r))
    print('REAL DOUBLE LEVEL',dict(N=N,n=len(A),pairs=len(X)*len(Y),distinct=len(X)*len(Y)-bad,cross_collisions=cross),flush=True)

def five_frame(N,K,composite):
    U,V=N,2*N
    M=V**4
    Mroot=V**2
    assert K*K*4<=N//10
    if composite: assert prime(N) and 24*N*K**4<Mroot
    ts=list(range(K,2*K+1))
    Y={t:mh(U,t) for t in ts}
    X={t:mh(V,t*t) for t in ts}
    allroots=[z for t in ts for z in [*Y[t],*X[t]]]
    # The finite panels used here already have no conflicts (the theorem only
    # uses a bounded-degree conflict-graph extraction).
    assert len(set(allroots))==6*len(ts) and U**4 not in allroots and V**4 not in allroots
    assert all(sum(z**3 for z in X[t])-sum(z**3 for z in Y[t])==V**12-U**12 for t in ts)
    for Q in combinations(ts,4):
        d0=exact_det([[1,*Y[t]] for t in Q])
        d1=exact_det([[1,*X[t]] for t in Q])
        E2=sum(a*b for a,b in combinations(Q,2))
        assert E2 and generalized(Q,(0,1,3,4))==va(Q)*E2
        assert d0 and d1
    maxS6=mx=0
    sample_prime=next(p for p in range(Mroot+1,Mroot+1000) if prime(p)) if not composite else None
    for P in combinations(ts,5):
        Q,t=P[:4],P[4]
        V4=generalized(Q,(0,1,3,4))
        D=exact_det([[1,*Y[s]] for s in Q])
        E2=sum(a*b for a,b in combinations(Q,2))
        Dsmall=exact_det([[1,*Y[s],X[s][0]+X[s][2]] for s in P])
        Dbig=exact_det([[1,*Y[s],X[s][0]] for s in P])
        V5=va(P)
        diff=prod(t-a for a in Q)
        mon8=generalized(P,(0,1,3,4,8))
        assert mon8%V5==0
        S6=mon8//V5
        assert all([S6,diff,E2,D])
        small=Fraction(Dsmall,D)
        big=Fraction(Dbig,D)
        assert small==Fraction(3*V**3*diff,E2)
        assert big==Fraction(9*diff*S6,E2)
        assert (3*V**3*diff)%small.numerator==0
        assert (9*diff*S6)%big.numerator==0
        assert max(t-a for a in Q)<Mroot and 3*V<Mroot
        if composite:
            assert 0<abs(S6)<N*N and N not in [t-a for a in Q]
            assert 24*N*diff<Mroot
            from math import gcd
            assert gcd(abs(small.numerator),abs(big.numerator))<=24*N*diff
        if sample_prime:
            assert small.numerator%sample_prime!=0
        maxS6=max(maxS6,abs(S6))
        mx=max(mx,abs(small.numerator))
    from math import comb
    print('REAL FRAME',dict(N=N,M=M,rows=len(ts),four_checked=comb(len(ts),4),
          five_checked=comb(len(ts),5),max_S6=maxS6,max_reduced_small_axis_numerator=mx,
          sample_prime=sample_prime,composite_bound=24*N*K**4 if composite else None,
          large_mod_cutoff=Mroot),flush=True)

if __name__=='__main__':
    physical_pivot(100)
    physical_pivot(1000)
    five_frame(10007,15,False)
    five_frame(1000003,18,True)
