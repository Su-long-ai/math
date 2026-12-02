#!/usr/bin/env python3
"""Exact common-q Fermat triangle, group law, and explicit 3-character."""
from itertools import combinations
from math import prod, isqrt

TOP = ((1, 33), (54, 17), (72, 98))
ROWS = (
    ((22, 42), (63, 50), (112, 126)),
    ((86, 59), (93, 57), (21, 48)),
    ((92, 12), (146, 129), (105, 97)),
)
q = 191
PAIRS = ((0, 1), (0, 2), (1, 2))
NATIVE = (179, 821, 593)

def score(chord):
    x, y = chord
    return x**3 - y**3

def cubeclass(v):
    out, d = 1, 2
    while d*d <= v:
        e = 0
        while v % d == 0:
            v //= d
            e += 1
        out *= d**(e % 3)
        d += 1
    return out*v

def inv(x):
    return pow(x % q, -1, q)

def normalize(x, y):
    s = (x**3+y**3) % q
    assert s
    c = pow(s, pow(3, -1, q-1), q)
    assert c**3 % q == s
    a, b = x*inv(c) % q, y*inv(c) % q
    X, Y = 12*inv(a+b) % q, 36*(a-b)*inv(a+b) % q
    assert (Y*Y-X**3+432) % q == 0
    return X, Y

def neg(P):
    return None if P is None else (P[0], -P[1] % q)

def add(P, Q):
    if P is None:
        return Q
    if Q is None:
        return P
    x, y = P
    z, w = Q
    if x == z and (w+y) % q == 0:
        return None
    m = ((w-y)*inv(z-x) if x != z else 3*x*x*inv(2*y)) % q
    X = (m*m-x-z) % q
    return (X, (m*(x-X)-y) % q)

def sub(P, Q):
    return add(P, neg(Q))

def mul(a, b):
    x,y = a; z,w = b
    return (x*z-y*w) % q, (x*w+y*z-y*w) % q

def power(a, n):
    out = (1, 0)
    while n:
        if n % 2:
            out = mul(out,a)
        a = mul(a,a)
        n //= 2
    return out

def div(a, b):
    assert b != (0, 0)
    return mul(a, power(b,q*q-2))

def f(x, y):
    return div((x % q,y % q),((x-y) % q,-y % q))

def chi(a):
    return power(a,(q*q-1)//3)

def theta(P):
    a,b = (1,-1) if P is None else (36+P[1],36-P[1])
    return chi(div(f(a,b),f(1,-1)))

assert q % 3 == 2 and all(q%d for d in range(2,isqrt(q)+1))
assert len(set(sum(TOP+sum(ROWS,()),()))) == 24
group = [None]+[(x,y) for x in range(q) for y in range(q) if (y*y-x**3+432)%q==0]
assert len(group) == q+1
assert len({theta(P) for P in group}) == 3
assert all(theta(add(P,Q)) == mul(theta(P),theta(Q)) for P in group for Q in group)
assert all(p != q and p%3==2 and all(p%d for d in range(2,isqrt(p)+1)) for p in NATIVE)
seen = []
for row in ROWS:
    u, = {score(T)-score(C) for T,C in zip(TOP,row)}
    assert u and u%q==0
    a,b,B,classes = [],[],[],set()
    for (x,y),(z,w) in zip(TOP,row):
        a.append(normalize(x,w)); b.append(normalize(y,z))
        B.append(sub(a[-1],b[-1]))
        assert B[-1] is not None
        assert theta(B[-1]) == chi(div(f(x,w),f(y,z)))
        assert score((x,y)) % q and (x*z-y*w)%q
        classes.update((cubeclass(x**3+w**3),cubeclass(y**3+z**3)))
        r, k = x*inv(y)%q, z*inv(w)%q
        p0,p1 = 36+B[-1][1],36-B[-1][1]
        assert (p0*(r*r*k*k+r+k)+p1*(r*k*(r+k)+1))%q==0
    D = {}
    for (i,j),p in zip(PAIRS,NATIVE):
        assert (score(TOP[i])-score(TOP[j])) % p == 0
        assert (score(row[i])-score(row[j])) % p == 0
        assert (score(TOP[i])-score(TOP[j])) % q and u%p
        D[i,j] = sub(sub(b[j],a[i]),sub(a[j],b[i]))
        assert D[i,j] == neg(add(B[i],B[j]))
    assert sub(D[1,2],add(D[0,1],D[0,2])) == add(B[0],B[0])
    assert div(mul(theta(D[0,1]),theta(D[0,2])),theta(D[1,2])) == theta(B[0])
    seen.append(classes)
    print("u",u,"B",B,"Delta",D,"order-3 tags",[theta(P) for P in B],
          "exact cubeclasses",sorted(classes))
assert len(seen[0]&seen[1])==1 and not seen[0]&seen[2] and not seen[1]&seen[2]
assert all(len(C)==6 and 1 not in C for C in seen)
print("ok: 3 actual rows with the same switched prime; 24 distinct roots, 3 native marks, exact and modular character checks")


# A stronger independent control: the same q on four genuinely private rows,
# satisfying all public frozen conditions and the stated raw face masks.
q=701
TOP=((15,111),(36,12),(186,181))
ROWS=(
  ((57,113),(76,66),(86,29)),
  ((109,170),(34,131),(82,132)),
  ((112,58),(140,50),(147,46)),
  ((171,139),(176,120),(164,61)),
)
NATIVE=(233,683,389)
assert all(p%3==2 and all(p%d for d in range(2,isqrt(p)+1)) for p in (q,)+NATIVE)
assert len(set(sum(TOP+sum(ROWS,()),())))==30
Q=q
def secant(a,b,c,d,p):
    return (a-b-c+d)%p and (a-b+c-d)%p and (a+b-c-d)%p
def as_eisenstein_tag(P):
    x,y=theta(P)
    return {(1,0):0,(0,1):1,(q-1,q-1):2}[x,y]
for row in ROWS:
    q=Q
    u, = {score(T)-score(C) for T,C in zip(TOP,row)}
    assert u and u%q==0 and u%(q*q)
    Bs=[]
    for (x,y),(z,w) in zip(TOP,row):
        assert score((x,y))%q
        Bs.append(sub(normalize(x,w),normalize(y,z)))
    twists=[]
    for (i,j),p in zip(PAIRS,NATIVE):
        (x,y),(X,Y)=TOP[i],TOP[j]
        (z,w),(Z,W)=row[i],row[j]
        L,R=(x,w,Y,Z),(y,z,X,W)
        t=score(TOP[i])-score(TOP[j])
        assert t and t%p==0 and t%(p*p) and t%Q and u%p
        assert score(row[i])-score(row[j])==t
        assert sum(v**3 for v in L)==sum(v**3 for v in R)
        assert sum(L)!=sum(R)
        for f0 in (lambda x:x,lambda x:x*x,lambda x:x**3):
            assert not ({f0(a)+f0(b) for a,b in combinations(L,2)}&
                        {f0(a)+f0(b) for a,b in combinations(R,2)})
        U=sum(v**3 for v in L[:3])
        assert all(v**3!=U for v in range(1,2*max(L+R)+1))
        for p0 in (p,Q):
            assert len({v*v%p0 for v in L+R})==8
            assert len({v**3%p0 for v in L+R})==8
        assert score(TOP[i])%p and score(row[i])%p
        assert secant(x,y,X,Y,p) and secant(z,w,Z,W,p)
        assert secant(x,y,z,w,Q) and secant(X,Y,Z,W,Q)
        q=Q
        qtag=as_eisenstein_tag(neg(add(Bs[i],Bs[j])))
        q=p
        X1,Y1=normalize(x,Y),normalize(y,X)
        X2,Y2=normalize(w,Z),normalize(z,W)
        ptag=as_eisenstein_tag(sub(sub(X2,X1),sub(Y2,Y1)))
        twists.append((ptag,qtag))
    print("frozen u",u,"native and switched cubic tags",twists)
    assert any(p0!=q0 for p0,q0 in twists)
q=Q
print("ok: common q=701, 4 fully frozen disjoint moving rows, 12 native/switch tag pairs")


from math import gcd
RICH=ROWS[2]
RAM=(2719,12433,499,1129,7039,27763)
UV=[uv for (x,y),(z,w) in zip(TOP,RICH) for uv in ((x,w),(y,z))]
SUMS=[x**3+y**3 for x,y in UV]
shift=score(TOP[0])-score(RICH[0])
ts=[score(TOP[i])-score(TOP[j]) for i,j in PAIRS]
for i,ell in enumerate(RAM):
    x,y=UV[i]
    assert ell%3==1 and all(ell%d for d in range(2,isqrt(ell)+1))
    assert (x*x-x*y+y*y)%ell==0 and x*y%ell
    assert SUMS[i]%ell==0 and SUMS[i]%(ell*ell)
    assert all(S%ell for j,S in enumerate(SUMS) if i!=j)
    assert gcd(ell,prod(ts)*shift)==1
assert prod(RAM)>189**6
print("ok: six pairwise private split conductor marks of product",prod(RAM),
      "all units on all three native levels and the exact switched level")
