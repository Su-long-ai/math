#!/usr/bin/env python3
"""Exact checks for real tagged state expansion and two-sided source peeling."""
from collections import Counter, defaultdict
from itertools import product

s,p,w = 103,5,103**2*7
T = next(t for t in range(2000*w,2100*w+1) if (t-4*w)%p == 0 and t%s)
plus = (4*T-654*w,29*T+75*w,13*T-260*w)
minus = (4*T-680*w,29*T-29*w,13*T+260*w)
A = plus+minus
f = lambda x: x**3
assert sum(map(f,plus)) == sum(map(f,minus)) and sum(plus) != sum(minus)
assert len(set(A)) == len(A) == 6

# All actual advertised tags, not freely replicated filter choices.
tag = lambda c,u: (c%p,(f(c)-f(u))//s**2%7)
states = sorted({(x,u,tag(c,u)) for x,u,c in product(A,repeat=3)
                 if x!=u and c!=u and (x-u)%p==0 and (c-u)%s**2==0})
def vec(state):
    x,u,chi=state
    return Counter((x%s**2,c%p,f(x)-f(u)+f(c)) for c in A
                   if c!=u and (c-u)%s**2==0 and tag(c,u)==chi)
G={X:vec(X) for X in states}
def concrete(X,Y,menu=None):
    x,u,chi=X; y,v,psi=Y
    if (x-y)%s**2:
        return 0
    return sum((f(x)-f(u)+f(c)==f(y)-f(v)+f(d))
               and ((x-u+c)-(y-v+d) in menu if menu is not None else True)
               for c,d in product(A,repeat=2)
               if c!=u and d!=v and (c-u)%s**2==0 and (d-v)%s**2==0
               and c%p==d%p and tag(c,u)==chi and tag(d,v)==psi)
assert all(concrete(X,Y)==sum(m*G[Y][key] for key,m in G[X].items())
           for X,Y in product(states,repeat=2))
x,v,c=plus; y,d,u=minus
X=(x,u,tag(c,u));Y=(y,v,tag(d,v))
assert concrete(X,Y)==1 and concrete(X,Y,{0})==0
H=sum(plus)-sum(minus)
assert concrete(X,Y,{H,-H})==concrete(Y,X,{H,-H})==1
for y,v,d in product(A,repeat=3):
    if y!=v and d!=v:
        S=y-v+d; V=y**3-v**3+d**3
        assert S**3-V==3*(y-v)*(d-v)*(y+d)!=0

# Adversarially asymmetric finite multigraph with all edges within native labels.
# The test validates charging each deleted vertex only its current degree.
edges=Counter({(r,i,j):1+(17*i+11*j+r)%7
               for r in (103,107,109,113,127)
               for i in range(27) for j in range(19)
               if (r*i+5*j)%13<4 or (i+j+r)%17==0})
H0=sum(edges.values())
def degrees(E,side):
    D=Counter()
    for t,m in E.items():
        D[(t[0],t[side])]+=m
    return D
L,R=degrees(edges,1),degrees(edges,2)
binof=lambda n:1<<(n.bit_length()-1)
bins=defaultdict(Counter)
for t,m in edges.items():
    r,i,j=t
    bins[(binof(L[r,i]),binof(R[r,j]))][t]=m
(D1,D2),E=max(bins.items(),key=lambda pair:sum(pair[1].values()))
H1=sum(E.values())
E=E.copy()
while True:
    change=False
    for side,D in ((1,D1),(2,D2)):
        small={v for v,w in degrees(E,side).items() if 4*H0*w<H1*D}
        if small:
            change=True
            E=Counter({t:m for t,m in E.items() if (t[0],t[side]) not in small})
    if not change:
        break
assert 2*sum(E.values()) >= H1
for side,D in ((1,D1),(2,D2)):
    for r0 in (None,103,107,109,113,127):
        EE={t:m for t,m in E.items() if r0 is None or t[0]==r0}
        assert all(4*H0*w>=H1*D and w<2*D for w in degrees(EE,side).values())
print("PASS: actual tagged Gram, symmetric defect mask, and two-sided local degree peeling")
