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
