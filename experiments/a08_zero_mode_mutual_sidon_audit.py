#!/usr/bin/env python3
"""A08 zero-mode audit: abstract mutual-Sidon no-go and physical affine model."""

from collections import Counter, defaultdict
from fractions import Fraction
from math import isqrt, lcm

# ---------------------------------------------------------------------------
# 1. Abstract two-point rows.
# ---------------------------------------------------------------------------
m = 100
n2 = 2*m
# Each row has frequencies {B_g, B_g+T}; C_g(+/-T)=1 and N_g=2.
W = Fraction(m, 2*n2)
assert W == Fraction(1,4)
assert 2*W*W == Fraction(1,8)

# Two-point potential sets automatically have cross-difference energy <= 16.
# This is O(N_g N_h) because N_g=N_h=2.
for g in range(1,20):
    Zg=((g,g*g),(g+1,g*g+g+1))
    for h in range(g+1,20):
        Zh=((h,h*h),(h+1,h*h+h+1))
        D=Counter((b[0]-a[0],b[1]-a[1]) for a in Zg for b in Zh)
        assert sum(v*v for v in D.values()) <= 16

# ---------------------------------------------------------------------------
# 2. Exact physical audit of A08.17.
# ---------------------------------------------------------------------------
P=10007
V=(289,78,2809,2808)
A0=(5661696,10893168,54336,2808)
C0=-1111111014653925143040

used=set()
chosen=[]
for r in range(1,isqrt(P)+1):
    R={(r*u)%P for u in V}
    if used.isdisjoint(R):
        chosen.append(r)
        used.update(R)
assert len(chosen)==88

A=[]
for r in chosen:
    A.extend(P*A0[i]+r*V[i] for i in range(4))
n=len(A)
assert n==352 and len(set(A))==n

cubes=[x**3 for x in A]
rows=defaultdict(list)
for i,ci in enumerate(cubes):
    for j,cj in enumerate(cubes):
        if i==j:
            continue
        w=ci-cj
        rows[w%P].append(w)

assert len(rows)==10006
assert sum(map(len,rows.values()))==n*(n-1)
assert min(map(len,rows.values()))==2
assert max(map(len,rows.values()))==26

L=1
for vals in rows.values():
    L=lcm(L,len(vals))
assert L==5354228880

aggregate=defaultdict(int)
diag_num=0
for vals in rows.values():
    N=len(vals)
    scale=L//N
    C=Counter(vals)
    diff=Counter()
    items=list(C.items())
    for x,cx in items:
        for y,cy in items:
            diff[x-y]+=cx*cy
    for t,c in diff.items():
        if t:
            aggregate[t]+=scale*c
            diag_num+=(scale*c)**2

num=sum(v*v for v in aggregate.values())
den=L*L*n**4
E=Fraction(num,den)
Ediag=Fraction(diag_num,den)

assert E == Fraction(
    65494980251507284215503,
    27507082865835826378860134400,
)
assert len(aggregate)==381662

t0=P**3*C0
C_t0={}
for g,vals in rows.items():
    C=Counter(vals)
    c=sum(cx*C.get(x-t0,0) for x,cx in C.items())
    if c:
        C_t0[g]=c
W_t0=sum(Fraction(c,len(rows[g])) for g,c in C_t0.items())/n**2
assert len(C_t0)==350

print("PASS")
print("abstract zero-mode energy:", Fraction(1,8))
print("physical rows:",len(rows),"row-size range:",
      min(map(len,rows.values())),max(map(len,rows.values())))
print("physical nonzero carries:",len(aggregate))
print("physical energy:",E,float(E))
print("n^2 * physical energy:",float(E*n*n))
print("n^2 * diagonal energy:",float(Ediag*n*n))
print("common-level W:",float(W_t0),"n*W:",float(W_t0*n))
