#!/usr/bin/env python3
"""Genuine colored K4 with six, or five + own-receipt, visible raw roots."""
from fractions import Fraction as Fr
from itertools import product
from math import isqrt

E1=((165,127),(177,6))
E2=((3,78),(145,75))
B=((65,158),(15,83))
L=((129,55),(172,19))
R=(E1,E2,B,L)
A=sum((sum(z,()) for z in R),())
old=(3359,1039,25411,1721)
qh=(113,131,149,167)
qv=(479,839)
marks=qh+qv
assert len(set(marks+old))==10 and len(A)==len(set(A))==16
def g(e): return e[0]**3-e[1]**3
def gap(e): return e[0]-e[1]
def Q(x,y): return x*x+x*y+y*y
def K(e): return Fr(Q(*e),gap(e))
def N(a,b): return gap(a)*Q(*b)-gap(b)*Q(*a)
def D(a,b):
    x,y=a;u,v=b
    return (u-x)*Q(v,y)-(v-y)*Q(u,x)
def phi(a,b): return Fr((b[0]**3-a[0]**3)*N(a,b),D(a,b))
def H(E,F):
    e,i=E;c,d=F
    j,k,r,s=map(gap,(e,i,c,d))
    t,de=g(e)-g(i),g(e)-g(c)
    assert t==g(c)-g(d)
    return de*(Fr(r,j-r)+Fr(k,k-s))-t*(Fr(k,j-k)+Fr(r,r-s))
def V(E,F):
    e,i=E;c,d=F
    return phi(e,c)*phi(i,d)/(phi(e,i)*phi(c,d))
def val(x,p):
    x=Fr(x)
    if not x:
        return None
    def n(z):
        k=0
        while z%p==0:
            z//=p;k+=1
        return k
    return n(x.numerator)-n(x.denominator)
def red(z,p):
    z=Fr(z)
    return z.numerator*pow(z.denominator,-1,p)%p
def prime(p):
    return p>1 and all(p%d for d in range(2,isqrt(p)+1))
def clean(x,q):
    for f in (lambda z:z,lambda z:z**3):
        if f(x)%q==0 or any(y!=x and (not (f(x)-f(y))%q or not (f(x)+f(y))%q) for y in A):
            return False
    return True

edges=((0,1),(0,2),(3,1),(3,2),(0,3),(1,2))
hh,vv=[],[]
for a,b in edges:
    ha,va=H(R[a],R[b]),V(R[a],R[b])
    assert val(va,old[a])<0 and val(va,old[b])<0
    assert all(clean(x,old[a]) for x in sum(R[a],()))
    assert all(clean(x,old[b]) for x in sum(R[b],()))
    hh.append(ha);vv.append(va)
for j,((a,b),q) in enumerate(zip(edges,marks)):
    assert all(clean(x,q) for x in sum(R[a]+R[b],()))
    for i,(ha,va) in enumerate(zip(hh,vv)):
        if i!=j:
            assert val(va,q)==0 and val(ha,q)>=0
        elif i<4:
            assert val(ha,q)==-1 and val(va,q)==0
        else:
            assert val(ha,q)==0 and val(va,q)>0
Hd=hh[0]-hh[1]-hh[2]+hh[3]
Vd=vv[4]*vv[5]/(vv[3]*vv[0])
Dstar=Hd.denominator*abs(Vd.numerator)*Vd.denominator
Dplus=Dstar*vv[4].denominator   # true own-curvature marker E1, unbalanced only here
assert all(Hd.denominator%p==0 for p in qh)
assert all(Vd.numerator%p==0 for p in qv)

def candidates(token,e1,e2,u1,A):
    """Only five visible roots and the integer support label, no exact t or phase."""
    Hbank=[p for p in range(41,370) if prime(p) and token%p==0]
    Vbank=[p for p in range(371,1001) if prime(p) and token%p==0]
    oldbank=[p for p in range(1009,26000) if prime(p) and token%p==0]
    M=max(A)-min(A)
    from functools import lru_cache
    from collections import defaultdict
    lifts=defaultdict(list)
    for c in product(A,repeat=2):
        if gap(c):
            lifts[g(c)].append(c)
    @lru_cache(None)
    def Q_chords(r,k,q):
        if not r%q:
            return []
        return [(x,x-r) for x in A if x-r in A and
                (3*(2*x-r)**2+r*r-4*r*k)%q==0 and
                clean(x,q) and clean(x-r,q)]
    out=set()
    possB=[]
    for q1,pv1 in product(Hbank,Vbank):
        for r in range(-M,M+1):
            if not r or (r-gap(e1))%q1:
                continue
            possB.extend((q1,pv1,c) for c in Q_chords(r,red(K(e2),pv1),pv1))
    for p0 in oldbank:
        for z in A:
            if z==u1 or z in e1+e2 or not clean(z,p0) or red(K((u1,z))-K(e1),p0):
                continue
            i1=(u1,z);t=g(e1)-g(i1)
            for q1,pv1,c in possB:
                r=gap(c)
                if not lifts[g(c)-t] or len(set(e1+e2+i1+c))!=8:
                    continue
                for q2,q3 in product(Hbank,repeat=2):
                    if len({q1,q2,q3})<3 or q2*q3<=2*M:
                        continue
                    # L via H E2-L and B-L, then V E1-L.
                    sm=(gap(e2)+q2*((r-gap(e2))*pow(q2,-1,q3)%q3))%(q2*q3)
                    if sm>M:sm-=q2*q3
                    if not sm or abs(sm)>M:
                        continue
                    for pv2 in Vbank:
                        if pv2==pv1:
                            continue
                        for e in Q_chords(sm,red(K(e1),pv2),pv2):
                            if len(set(e1+e2+i1+c+e))!=10:
                                continue
                            for d,d2 in product(lifts[g(c)-t],lifts[g(e)-t]):
                                if len(set(e1+e2+i1+c+d+e+d2))!=14:
                                    continue
                                out.add((i1,(c,d),(e,d2),p0,(q1,q2,q3,pv1,pv2),t))
    return out

ans=candidates(Dplus,E1[0],E2[0],E1[1][0],A)
assert (E1[1],B,L,3359,(131,149,167,839,479),-3101275) in ans,ans
print("Five-root token candidates",len(ans),sorted(ans))
