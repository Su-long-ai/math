#!/usr/bin/env python3
"""Finite checks only; the arguments are in notes/, not inferred from enumeration."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import gcd, prod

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
    return len(A),len(shapes)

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
    print("all 36 oriented 2+2 splits checked:",witness())
