#!/usr/bin/env python3
"""True exact-score short abscissa shifts, projector, and character footprint."""
from collections import Counter
from fractions import Fraction as F

def f(x):return x**3-3*x
def shore(t):return (2*t+1,2*t-1,t+4,t-4)
def N(E):
    x,y,u,v=E
    Q=lambda a,b:a*a+a*b+b*b-3
    return (u-v)*Q(x,y)-(x-y)*Q(u,v)
def b(X,j):return 2*(2*X+j)*(X*X+j*X-1)/j**2
def residue(x,p):return x.numerator*pow(x.denominator,-1,p)%p
def leg(x,p):
    x%=p
    if not x:return 0
    return 1 if pow(x,(p-1)//2,p)==1 else -1
s=-108
Q=59
rows=[]
for t in range(Q*Q,Q*Q+Q):
    E=shore(t)
    assert f(E[0])-f(E[1])-f(E[2])+f(E[3])==s
    nt=N(E)
    assert nt==90*t*t-42
    rows.append((E,nt,F(nt,s),(3*t+5)%11+1))
mu=Counter()
for _,_,X,w in rows:mu[residue(X,Q)]+=w
R=5
corr={j:sum(mu[x]*mu[(x+j)%Q] for x in range(Q)) for j in range(-R,R+1)}
lhs=sum((R+1-abs(j))*corr[j] for j in corr)
rhs=sum(sum(mu[(x+i)%Q] for i in range(R+1))**2 for x in range(Q))
assert lhs==rhs and Q*lhs>=(R+1)**2*sum(mu.values())**2
checks=0
for E,x,X,_ in rows:
    for G,y,Y,_ in rows:
        if len(set(E+G))!=8 or (x-y)*s%Q==0:continue
        for j in range(1,R+1):
            if (y-x-j*s)%Q:continue
            bx=b(X,j); bb=residue(bx,Q)
            A0=2*(x+y)*(x*y-s*s); B=s*(x-y)**2
            F0=j*j*s**3*A0 -2*(2*x+j*s)*(x*x+j*s*x-s*s)*B
            assert F0%Q==0
            U=(X*Y+1)/(X-Y)
            U0=(X*(X+j)+1)/(-j)
            assert residue(U,Q)==residue(U0,Q)
            if bb in (0,1,Q-1):continue
            u=residue(U,Q)
            for sg in (-1,1):
                LL=(X*Y+sg*(X+Y)-1)/(X-Y)
                assert (residue(LL,Q)**2-u*u-1-sg*bb)%Q==0
                assert leg(u*u+1+sg*bb,Q) in (0,1)
            checks+=1
assert checks>100
print("PASS",checks,"actual private row-pair shift marks at one exact score; exact weighted shift identity",lhs)
