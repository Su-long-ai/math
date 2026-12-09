"""Finite score/fold and true-name accounting; not an asymptotic shape theorem."""
from collections import Counter, defaultdict
from itertools import permutations
from math import prod

A = range(1,25)
f = lambda x: x*x*x + x
B = defaultdict(list)
for x,u,y,v in permutations(A,4):
    G = f(x)-f(u)
    C = G-f(y)+f(v)
    if C:
        B[C].append((x,u,y,v,G))
C, rows = max(B.items(),key=lambda z:len(z[1]))
Q = [5,7,11]
P = [13,17,19,23,29,31]
X = max(Q)
Hfloor,Hceiling = 2,len(rows)
raw = lambda r,q: (r[1]%q,r[3]%q,r[4]%q)
Gint = Counter(e[-1] for e in rows)
exactCap = max(Gint.values())
byScore = {q:Counter(e[-1]%q for e in rows) for q in Q}
atoms = {q:Counter(raw(e,q) for e in rows) for q in Q}
target = lambda h: max(1,h//3)
bad = lambda e,q: (Hfloor<byScore[q][e[-1]%q]<=Hceiling
                   and atoms[q][raw(e,q)]>target(byScore[q][e[-1]%q]))
S={}
for q in Q:
    for e in rows:
        if bad(e,q):
            S.setdefault((q,raw(e,q)),e)
anchors = sorted(set(e[-1] for e in S.values()))
def p_eval(g):
    return prod(g-a for a in anchors)
assert all(p_eval(e[-1])%q==0 for e in rows for q in Q if bad(e,q))
U=len(rows)
allCount=exactCount=neqCount=0
physicalLoss=badWeight=0
sideLoss={}
for e in rows:
    for q in Q:
        h=byScore[q][e[-1]%q]
        if not bad(e,q):continue
        n=0
        for d in rows:
            t=e[-1]-d[-1]
            if t and t%q==0:
                n+=sum(1 for p in P if t%p==0)
        sideLoss[e,q]=n
        physicalLoss+=n
        badWeight+=h
native_mult = max(sum(t%p==0 for p in P)
                  for e in rows for d in rows if (t:=e[-1]-d[-1]))
assert physicalLoss<=native_mult*badWeight
for q in Q:
    acc=defaultdict(Counter)
    for e in rows:
        if bad(e,q):continue
        for p in P:
            acc[e[-1]%q,p,e[-1]%p][raw(e,q)]+=1
    allCount+=sum(n*n for a in acc.values() for n in a.values())
    good=[r for r in rows if not bad(r,q)]
    for e in good:
        qscore=byScore[q][e[-1]%q]
        actual=0
        possible_heads=set()
        for d in good:
            if raw(e,q)!=raw(d,q):continue
            possible_heads.add((d[0]%q,d[2]%q))
            actual+=1
            t=e[-1]-d[-1]
            if not t:exactCount+=len(P)
            else:neqCount+=sum(t%p==0 for p in P)
        assert len(possible_heads)<=9
        assert actual<= (qscore if qscore<=Hfloor else target(qscore))
assert allCount==exactCount+neqCount
assert exactCount<=len(Q)*len(P)*U*exactCap
q_mult=max(sum(t%q==0 for q in Q) for e in rows for d in rows if (t:=e[-1]-d[-1]))
for e in rows:
    tot=sum(byScore[q][e[-1]%q] for q in Q)
    assert tot<=q_mult*U+len(Q)*exactCap
assert anchors and physicalLoss>0 and neqCount>0
print("PASS",C,U,len(anchors),physicalLoss,exactCount,neqCount)
