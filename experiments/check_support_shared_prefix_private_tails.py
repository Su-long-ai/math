#!/usr/bin/env python3
from collections import defaultdict
from itertools import permutations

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

print("ok:", checks, "directed trace-cover witnesses;",
      tot_def, "deficient and",tot_rich,"rich prefixes;",
      "2 true fixed-level circuits sharing exactly their distinguished physical edge")
