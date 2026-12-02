#!/usr/bin/env python3
from collections import defaultdict
from itertools import permutations
from math import gcd

# The family need not be rotation- or reversal-stable. Each reported hit is nevertheless
# readable in the full trace in a suitable orientation without looking at the whole tail.
n, k, L = 8, 3, 2
samples = []
for v in permutations(range(n), 2*k):
    for c in (0, 1):
        if (v[0] + 2*v[1] + 3*v[4] + c) % 5 not in (0, 1, 2):
            continue
        samples.append(tuple((v[i], v[(i+1)%(2*k)], (c+i)%2)
                             for i in range(2*k)))

def rev(path):
    return tuple((v,u,c) for u,v,c in reversed(path))

def edge_mark(e):
    u,v,c=e
    return ("edge", min(u,v), max(u,v), c)

def marks(q):
    return {edge_mark(e) for e in q} | {("v",e[1]) for e in q[:-1]}

tot_def,tot_rich,checks=0,0,0
for h in (1,2,3,4):
    by_prefix=defaultdict(list)
    for p in samples:
        by_prefix[p[:h]].append(p[h:])
    for p,tails in by_prefix.items():
        union=set(); picked=[]
        for q in tails:
            z=marks(q)
            if union.isdisjoint(z):
                union.update(z);picked.append(q)
                if len(picked)==L: break
        if len(picked)==L:
            tot_rich+=1
            continue
        tot_def+=1
        assert len(union) <= (L-1)*2*len(tails[0])
        for q in tails:
            witnessed=False
            assert marks(q)&union
            for vp,vq in ((p,q),(rev(p),rev(q))):
                for j,e in enumerate(vq,1):
                    if len(vp)+j>k+(h+1)//2: break
                    # Arrive at physical vertex before checking its root label.
                    candidates={edge_mark(e)}
                    if j<len(vq): candidates.add(("v",e[1]))
                    if candidates&union:
                        witnessed=True
                        assert vp[-1][1]==vq[0][0]
                        assert len(vp)==h
            assert witnessed
            checks+=1
assert tot_def and tot_rich and checks

# Physical exact cubic example. In row storage t=F(x)-F(y)-F(z)+F(w)
# agrees on all seven records. Reversal swaps both chord endpoints and the t sign.
base=(32,96,55,94)
first=(base,(107,96,81,15),(107,87,92,29),(32,87,10,76))
second=(base,(41,96,20,86),(41,122,12,116),(32,122,82,129))
native_t, p = -187759, 101
F=lambda x:x**3
def reverse(e):
    a,b,c,d=e
    return b,a,d,c
def score(e):
    a,b,c,d=e
    return F(a)-F(b)-F(c)+F(d)
def true_cycle(P):
    assert all(len(set(e))==4 and score(e)==native_t for e in P)
    oriented=tuple(e if i%2==0 else reverse(e) for i,e in enumerate(P))
    assert all(oriented[i][1]==oriented[(i+1)%4][0] for i in range(4))
    assert tuple(map(score,oriented))==(native_t,-native_t,native_t,-native_t)
    assert len({(F(e[0])-F(e[1]))%p for e in P})==4
    roots={x for e in P for x in e}
    assert len(roots)==12
    return roots
rr1,rr2=true_cycle(first),true_cycle(second)
assert native_t%p==0 and rr1&rr2==set(base)

# Stronger exact A05 selectors, including the common primitive determinant and
# borrow (no asymptotic active-row density is claimed by a finite fixture).
native_t,p=-197,197
base=(43,53,28,45)
strict1=(base,(49,53,25,36),(49,37,41,12),(43,37,35,24))
strict2=(base,(66,53,68,56),(66,84,117,124),(43,84,60,90))
a,b=true_cycle(strict1),true_cycle(strict2)
assert a&b==set(base) and len(a|b)==20
assert len({x**3%p for x in a|b})==20
assert len({3*x*x%p for x in a|b})==20
native=set();cross=set();omega=set();resultant=set()
for x,y,z,w in set(strict1+strict2):
    s,r=x+w,y+z
    A,B=x*x-x*w+w*w,y*y-y*z+z*z
    assert gcd(s,r)==gcd(A,B)==1 and s*A-r*B==native_t
    assert (s*r*A*B)%p
    assert x**3%p-y**3%p-z**3%p+w**3%p==0
    native.add((x**3-y**3)%p); cross.add((x**3-z**3)%p)
    omega.add(((x-y)*(z*z+z*w+w*w)-(z-w)*(x*x+x*y+y*y))%p)
    resultant.add(((x-y)*(x-z)*(w-y)*(w-z))%p)
assert all(len(s)==7 and 0 not in s for s in (native,cross,omega,resultant))
print("ok:", checks, "directed trace-cover witnesses;",
      tot_def, "deficient and",tot_rich,"rich prefixes;",
      "2 actual common-edge pairs, one with full common determinant/borrow and 20 p-injected roots")
