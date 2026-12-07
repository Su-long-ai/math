#!/usr/bin/env python3
from collections import defaultdict,Counter
from fractions import Fraction
from itertools import product

def f(x):return x**3-111*x
def raw(u):
    return (140*u*u+118*u+17,140*u*u+108*u+17,70*u*u+59*u+10,70*u*u+19*u-10)
U=[1+11*i for i in range(12)]
assert len({x for u in U for x in raw(u)})==4*len(U)
assert all(f(x)-f(y)-f(z)+f(w)==220 for x,y,z,w in map(raw,U))
S,T=U[:6],U[6:]
def N(u,v):
    x,y,X,Y=raw(u);b,c,B,C=raw(v)
    return (x-y)*(b-c)-(X-Y)*(B-C)
ws={x:1+i%5 for i,x in enumerate(S)}
wt={x:1+((i*3)%5) for i,x in enumerate(T)}
mask={(u,v):(i*7+j*3+i*j)%9 not in (0,1) for i,u in enumerate(S) for j,v in enumerate(T)}

def walks(h):
    for s in product(S,repeat=h):
        td=[tuple(v for v in T if mask[u,v] and mask[s[(i+1)%h],v])
            for i,u in enumerate(s)]
        for t in product(*td):
            a=b=1
            wt0=1
            for i in range(h):
                a*=N(s[i],t[i]);b*=N(s[(i+1)%h],t[i])
                wt0*=ws[s[i]]*wt[t[i]]
            assert a and b
            yield s,t,Fraction(a,b),wt0

d4s=Counter();d4ss=Counter();d6t=Counter();d8ss=Counter()
k6st=defaultdict(Counter);k6ss=defaultdict(Counter)
seen=Counter()
for a,b,r,w in walks(2):
    if r==1:d4s[a[0]]+=w;d4ss[a[0],a[1]]+=w
    seen[2]+=1
for a,b,r,w in walks(3):
    k6st[a[0],b[0]][r]+=w;k6ss[a[0],a[1]][r]+=w
    if r==1:d6t[b[0]]+=w
    seen[3]+=1
for a,b,r,w in walks(4):
    if r==1:d8ss[a[0],a[2]]+=w
    seen[4]+=1
for (u,v),c in k6st.items():
    for r,n in c.items():
        assert n*n<=ws[u]*wt[v]*d4s[u]*d6t[v]
for (u,v),c in k6ss.items():
    for r,n in c.items():
        assert n*n<=d4ss[u,v]*d8ss[u,v]
assert any(len(c)>5 for c in k6st.values()) and any(len(c)>5 for c in k6ss.values())
print('actual closed walk counts',dict(seen),'fixed source-target and source-source menu tests',
      sum(map(len,k6st.values())),sum(map(len,k6ss.values())), 'pass')
