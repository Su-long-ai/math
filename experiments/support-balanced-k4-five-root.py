#!/usr/bin/env python3
"""Decode the true colored K4 from five physical roots and balanced D* only."""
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


from functools import lru_cache
from collections import defaultdict

def candidates(Dstar, E1, x2, A):
    # Known public palette/banks and exactly five raw vertices:
    # E1 is complete, x2 is the sole given root of E2.
    Hbank=[p for p in range(41,370) if prime(p) and Dstar%p==0]
    Vbank=[p for p in range(371,1001) if prime(p) and Dstar%p==0]
    M=max(A)-min(A)
    t=g(E1[0])-g(E1[1])
    lifts=defaultdict(list)
    for chord in product(A,repeat=2):
        if gap(chord):
            lifts[g(chord)].append(chord)
    @lru_cache(None)
    def Kchords(r,k,q):
        if not r%q:
            return ()
        return tuple((x,x-r) for x in A if x-r in A and
                     (3*(2*x-r)**2+r*r-4*r*k)%q==0 and
                     clean(x,q) and clean(x-r,q))
    out=set()
    j=gap(E1[0])
    for q0 in Hbank:
        if not all(clean(x,q0) for x in sum(E1,())+(x2,)):
            continue
        # This is the previously unused fourth H edge; only ONE physical
        # raw-isolated candidate, without guessing its signed integer gap.
        for y2 in A:
            e2=(x2,y2)
            if not gap(e2) or gap(e2)==j or (gap(e2)-j)%q0 or not clean(y2,q0):
                continue
            for q1,q2,q3 in product(Hbank,repeat=3):
                if len({q0,q1,q2,q3})<4 or q2*q3<=2*M:
                    continue
                for b in range(-M,M+1):   # finite brute enumeration of 2D affine lattice
                    if not b or b==j or (b-j)%q1:
                        continue
                    f=(gap(e2)+q2*((b-gap(e2))*pow(q2,-1,q3)%q3))%(q2*q3)
                    if f>M:
                        f-=q2*q3
                    if not f or abs(f)>M or f==b or f==gap(e2):
                        continue
                    for v1,v2 in product(Vbank,repeat=2):
                        if v1==v2:
                            continue
                        for c,e in product(Kchords(b,red(K(e2),v1),v1),
                                           Kchords(f,red(K(E1[0]),v2),v2)):
                            for i2,d,d2 in product(lifts[g(e2)-t],lifts[g(c)-t],lifts[g(e)-t]):
                                P=E1+(e2,i2)+(c,d)+(e,d2)
                                if len(set(sum(P,())))!=16 or not all(clean(x,q0) for x in i2):
                                    continue
                                out.add(((e2,i2),(c,d),(e,d2),(q0,q1,q2,q3,v1,v2)))
    return out

ans=candidates(Dstar,E1,E2[0][0],A)
actual=(E2,B,L,(113,131,149,167,839,479))
assert actual in ans,ans
assert len(ans)==1,ans
# The exact gauge-balanced support doesn't contain any claimed old receipt.
assert all(Dstar%p for p in old)
assert all(val(Hd,p)==val(Vd,p)==0 for p in old)
print("five physically visible roots, balanced-only:",len(ans),sorted(ans))
print("original four curvature marks absent:",[(p,Dstar%p) for p in old])

def candidates_crossed(Dstar,e1,x2,a,b,A):
    # 3|2 true prefix: e1's complete upper chord, E2's upper head,
    # and the two original lower heads. The exact t is not given.
    bank=[p for p in range(41,370) if prime(p) and Dstar%p==0]
    out=set()
    for q0 in bank:
        for w in A:
            e2=(x2,w)
            if not gap(e2) or (gap(e2)-gap(e1))%q0 or not all(clean(x,q0) for x in e1+e2):
                continue
            d=g(e1)-g(e2)-a**3+b**3
            if not d:  # forbidden coincident unseen mates on the clean sector
                continue
            for z,y in product(A,repeat=2):
                if z**3-y**3!=d:
                    continue
                for row2,rb,rf,marksout in candidates(Dstar,(e1,(a,y)),x2,A):
                    if row2==(e2,(b,z)) and marksout[0]==q0:
                        out.add(((e1,(a,y)),row2,rb,rf,marksout))
    return out

cross=candidates_crossed(Dstar,E1[0],E2[0][0],E1[1][0],E2[1][0],A)
assert cross=={(E1,E2,B,L,actual[3])},cross
print("3|2 crossed roots, balanced-only:",len(cross),sorted(cross))
