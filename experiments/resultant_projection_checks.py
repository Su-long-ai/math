#!/usr/bin/env python3
"""Finite checks only; the arguments are in notes/, not inferred from enumeration."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import gcd, prod, isqrt
from fractions import Fraction

def block(a,b,c,d):
    h=a+b-c-d; q=a*a+b*b-c*c-d*d
    ell=a**3+b**3-c**3-d**3
    R=prod((a-c,a-d,b-c,b-d))
    assert 4*ell == h**3+3*h*((a-b)**2-(c+d)**2)+6*q*(c+d)
    assert 12*R == h**4+3*q*q-4*h*ell
    return h,q,ell,R

def finite(A):
    cs=Counter(); rows=[]; shapes=Counter()
    for a,b,c,d in product(A,repeat=4):
        h,q,e,R=block(a,b,c,d); cs[e]+=1; rows.append((h,q,e))
        if R: shapes[e,R,a-c,a-d,b-c,b-d]+=1
    assert max(shapes.values(), default=0)<=2
    for r,s in [(1,0),(2,3),(1,20),(-1,-3)]:
        cnt=Counter()
        for h,q,e in rows:
            cnt[r*q+s*h]+=cs[e]
            if e and r*q+s*h==0:
                assert h and (4*r*e)%h==0
        assert max(cnt.values())==cnt[0]
    gaps=Counter(a**3-b**3 for a in A for b in A)
    conv=Counter()
    for x,rx in gaps.items():
        for y,ry in gaps.items():
            conv[x+y]+=rx*ry
    assert conv==cs
    assert sum(v*v for v in conv.values())==sum(v*v for v in cs.values())
    return len(A),len(shapes)

def general_projections(A):
    coeffs = [(1, 0, 0, 0), (2, -39, 117, 5), (-3, 33, -7, 4)]
    for lead,B,C,D in coeffs:
        def P(x): return lead*x**3 + B*x**2 + C*x + D
        K=9*lead*C-3*B**2; J=2*B**3-9*lead*B*C+27*lead**2*D
        for a,b in product(A, repeat=2):
            U=3*lead*a+B; V=3*lead*b+B
            assert 27*lead**2*(P(a)+P(b))-2*J==(U+V)*(U**2-U*V+V**2+K)
        rows=[];levels=Counter()
        for a,b,c,d in product(A,repeat=4):
            h,q,l,R=block(a,b,c,d); lam=P(a)+P(b)-P(c)-P(d)
            if R and lam: assert (2*lam)%gcd(h,q)==0
            levels[lam]+=1; rows.append((h,q,lam,R))
        for r,s in [(1,-7),(2,-14),(-3,5),(1,0),(0,1)]:
            mixed=Counter(); bad=set()
            for h,q,lam,R in rows:
                key=r*q+s*h
                mixed[key]+=levels[lam]
                if key==0 and r and lam:
                    assert h and (4*r*lam)%h==0
                    if not R: bad.add(lam)
            assert max(mixed.values())==mixed[0]
            assert len(bad)<=len(A)
    print("general cubics, zero resultants, noninjective projections: PASS")

def no_poly_seed(h,l):
    if h==0: return l!=0
    for k in (4,16):
        t=Fraction(k*l-h**3,3*h)
        if t>=0 and isqrt(t.numerator)**2==t.numerator and isqrt(t.denominator)**2==t.denominator:
            return False
    return True

def witness():
    X=(3,7,21,23); Y=(1,5,16,26)
    assert len(set(X+Y))==8 and sum(x**3 for x in X)==sum(y**3 for y in Y)
    assert sum(X)!=sum(Y)
    for d in [1,2,3]:
        assert {x**d+y**d for x,y in combinations(X,2)}.isdisjoint(
               {x**d+y**d for x,y in combinations(Y,2)})
    for p in combinations(X,2):
        for n in combinations(Y,2):
            z=(*p,*n)
            w=(*(y for y in Y if y not in n),*(x for x in X if x not in p))
            h,q,l,R=block(*z); H,Q,L,S=block(*w)
            assert no_poly_seed(h,l) and no_poly_seed(H,L)
            assert l==L!=0 and R!=S and min(abs(R),abs(S))>8*gcd(R,S)
            assert abs(R-S)>8
            for alpha in [z,w]:
                a,b,c,d=alpha; zz=(a,b,-c,-d)
                for j in [1,2,3]:
                    u=zz[0]+zz[j]; v=sum(zz)-u
                    assert u**3+v**3!=4*l
            A0,B0,C0,D0=w
            assert abs((p[0]+p[1])**3-sum(n)**3-(A0+B0)**3+(C0+D0)**3)>8
    return X,Y

if __name__=="__main__":
    for A in [range(1,11),[1,3,6,7,14,22]]:
        print("projection and shape checks:",finite(A))
    general_projections(range(1,9))
    print("all 36 oriented 2+2 splits checked:",witness())
