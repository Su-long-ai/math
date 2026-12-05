"""Exact, non-asymptotic genuine-companion CRT. No synthetic shifts or independent rows."""
from itertools import combinations
from math import gcd, prod
f = lambda z: z**3 + z
X = (55, 56, 71)
Y = [(13, 23, 24, 27, 29), (10, 12, 18, 19, 26)]
S = f(X[0]) + f(X[1]) - f(X[2])
assert S == -15880
assert all(sum(map(f, y[:3])) - sum(map(f, y[3:])) == S for y in Y)
A = set(X).union(*Y)
a = sum(Y, ())
assert len(A) == 13 and len(set(a)) == 10
def kernel(v):
    v = abs(v)
    assert v
    j = 2
    while j*j <= v:
        while v%(j*j) == 0:
            v //= j*j
        j += 1
    return v
def congruence_union(pairs):
    u, m = 0, 1
    for r, d in pairs:
        if d == 1:
            continue
        assert gcd(d, m) == 1
        u += m * (((r-u) * pow(m, -1, d))%d)
        m *= d
    return u%m, m
D = [prod(abs(v-w) for w in a if v != w) for v in a]
from fractions import Fraction
from collections import Counter
from itertools import product
H=2*max(A); P=7
menus=[]
for v,Dv in zip(a,D):
    vals=set()
    for training in (55,71):
        k=kernel(training-v); d=k//gcd(k,Dv)
        if d>=P: vals.add(d)
    menus.append(vals)
assert max(map(len,menus))<=2
K=len(a); L=sum(map(len,menus))
# Use actual total offered labels, not the worst-case K*max width.
dmax=0
while P**(dmax+1)<=H:dmax+=1
t=8
Xhit=[]; choices={}
for z in range(-max(A),max(A)+1):
    choices[z]=[]
    for i,(v,ms) in enumerate(zip(a,menus)):
        rs=sorted(r for r in ms if (z-v)%r==0)
        if rs: choices[z].append((i,rs[0]))
    if len(choices[z])>=t:Xhit.append(z)
for x1,x2 in combinations(choices,2):
    common=set(choices[x1])&set(choices[x2])
    assert len(common)<=dmax
assert t*t>L*dmax
assert len(Xhit)<=Fraction(L*(t-dmax),t*t-L*dmax)
assert 71 in Xhit
print('genuine S, menus, max common labels, decoded candidates:',S,L,dmax,Xhit)
