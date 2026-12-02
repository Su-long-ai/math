#!/usr/bin/env python3
"""Finite controls for exact and modular disjoint-translation comparisons."""
def inv(x,p):
    return pow(x%p,-1,p)

def add(P,Q,p):
    if P is None: return Q
    if Q is None: return P
    x,y=P; a,b=Q
    if x==a and (y+b)%p==0: return None
    slope=((b-y)*inv(a-x,p) if x!=a else 3*x*x*inv(2*y,p))%p
    c=(slope*slope-x-a)%p
    return c,(slope*(x-c)-y)%p

def mul(n,P,p):
    if n<0:
        return mul(-n,None if P is None else (P[0],-P[1]%p),p)
    Q=None
    while n:
        if n&1: Q=add(Q,P,p)
        P=add(P,P,p)
        n>>=1
    return Q

def model(s,p):
    a=(-16*s*s*inv(27,p))%p
    squares={y*y%p:[] for y in range(p)}
    for y in range(p): squares[y*y%p].append(y)
    return [None]+[(x,y) for x in range(p) for y in squares.get((x*x*x+a)%p,[])]

def fwd(x,y,s,p):
    h=4*s*inv(3,p)
    return h*inv(x+y,p)%p,h*(x-y)*inv(x+y,p)%p

def back(P,s,p):
    U,V=P
    h=4*s*inv(3*U,p)%p
    d=V*inv(U,p)%p
    return ((h+d)*inv(2,p)%p,(h-d)*inv(2,p)%p)


from itertools import combinations
from math import gcd

def tau(Z,p):
    a,b,c,d=Z
    inv3=pow(3,-1,p-1)
    g=pow((a**3+b**3)%p,inv3,p)
    h=pow((c**3+d**3)%p,inv3,p)
    P=fwd(a*inv(g,p)%p,b*inv(g,p)%p,1,p)
    Q=fwd(c*inv(h,p)%p,d*inv(h,p)%p,1,p)
    return add(Q,(P[0],-P[1]%p),p)

def col(Z):
    return (Z[0],Z[2],Z[1],Z[3])

def hquad(r,s,p):
    return ((r*s*(r+s)+1)%p,(r*r*s*s+r+s)%p)
def reciprocal(A,B,p):
    return (A[0]*B[0]-A[1]*B[1])%p==0

# Genuine same translation at both marked axes, but not exact translation.
X=(132,141,256,363); Y=(105,322,172,311)
p,q=167,29
score=lambda S:sum(v**3 for v in S)
t=score(col(X)[:2])-score(col(Y)[:2])
u=score(X[:2])-score(Y[:2])
assert score(X)==score(Y)==69712552
assert (t,u)==(12831111,-29440684) and gcd(t,u)==1
assert t%p==u%q==0 and t%q and u%p
assert len(set(X+Y))==8 and sum(X)!=sum(Y)
for i in (1,2,3):
    assert not ({a**i+b**i for a,b in combinations(X,2)} & {a**i+b**i for a,b in combinations(Y,2)})
cubes={i**3 for i in range(1,max(X+Y)+1)}
assert score(X[:3]) not in cubes and score(Y[:3]) not in cubes
for ell in (p,q):
    assert 0 not in [v%ell for v in X+Y]
    assert len({v*v%ell for v in X+Y})==8
    assert len({min(v**3%ell,-v**3%ell) for v in X+Y})==8
assert tau(X,q)==tau(Y,q)==(23,13)
assert tau(col(X),p)==tau(col(Y),p)==(84,21)
assert next(i for i in range(1,q+2) if mul(i,tau(X,q),q) is None)==15
assert next(i for i in range(1,p+2) if mul(i,tau(col(X),p),p) is None)==168
assert tau(X,41)==(10,33) and tau(Y,41)==(35,23)
assert tau(col(X),41)==(17,0) and tau(col(Y),41)==(31,27)
for ell in (p,q,41):
    a,b,c,d,e,f,g,h=X+Y
    r=a*inv(e,ell)%ell
    s=g*inv(c,ell)%ell
    k=f*inv(b,ell)%ell
    l=d*inv(h,ell)%ell
    if ell==p: assert reciprocal(hquad(r,s,ell),hquad(k,l,ell),ell)
    if ell==q: assert reciprocal(hquad(r,k,ell),hquad(s,l,ell),ell)
    if ell==41:
        assert not reciprocal(hquad(r,k,ell),hquad(s,l,ell),ell)

# Generic non-common-component witness: r=2,s=3,k=1. F_l and G_l
# specialize to -10(l^2+l+1) and -14(3l-1)(l-1), respectively.
def numerator(r,s):
    return r*s*(r+s)+1
def denominator(r,s):
    return r*r*s*s+r+s
for l in range(-5,6):
    F=numerator(2,3)*numerator(1,l)-denominator(2,3)*denominator(1,l)
    G=numerator(2,1)*numerator(3,l)-denominator(2,1)*denominator(3,l)
    assert F==-10*(l*l+l+1) and G==-14*(3*l-1)*(l-1)

# Finite projective (2,2) incidence control over an inert field.
q=29
def H(r,k):
    return hquad(r,k,q) if k<q else (r,r*r%q)
def normpair(a,b):
    return a*inv(b,q)%q if b else q
def polytrim(f):
    f=[a%q for a in f]
    while f and f[-1]==0:
        f.pop()
    return f
def polygcd(a,b):
    a,b=polytrim(a),polytrim(b)
    while b:
        while len(a)>=len(b):
            d=len(a)-len(b)
            c=a[-1]*inv(b[-1],q)%q
            for i,x in enumerate(b):
                a[i+d]=(a[i+d]-c*x)%q
            a=polytrim(a)
        a,b=b,a
    return len(a)-1
def branch(r):
    return [r**4-4*r,-6*r*r,1-4*r**3]
C=[]
for r in range(2,q):
    for k in range(1,q):
        z=inv(r*k,q)
        assert (normpair(*H(r,k))==normpair(*H(r,z)))
    for s in range(2,q):
        d=branch(r); e=branch(s)[::-1]
        if (d[-1]%q==e[-1]%q==0) or polygcd(d,e)>0:
            continue
        points=frozenset(k*(q+1)+l for k in range(q+1) for l in range(q+1)
                         if reciprocal(H(r,k),H(s,l),q))
        # Smooth genus-one trace bound as elementary finite check.
        assert 19<=len(points)<=41
        C.append(points)
assert len(C)==len(set(C))
assert all(len(A&B)<=8 for A,B in combinations(C,2))
print("OK: true dual disjoint translations, branch/involution incidence checks, and exact independence witness.")
