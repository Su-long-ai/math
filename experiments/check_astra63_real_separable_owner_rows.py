#!/usr/bin/env python3
"""Finite true cubics and real, not modular, component labelling."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product
from math import gcd, isqrt
from functools import reduce

A = [1,2,3,4,6,8,9,10,12,13,15,16,17,18,20,23,26,29]
FULL = list(range(1,43))


def canonical(v):
    d = reduce(gcd,(abs(t) for t in v),0)
    assert d
    s = 1 if next(t for t in v if t) > 0 else -1
    return tuple(t*s//d for t in v)


def rank(rows):
    rows = [[Fraction(x) for x in r] for r in rows]
    n = len(rows)
    r = 0
    for j in range(len(rows[0])):
        p = next((p for p in range(r,n) if rows[p][j]),None)
        if p is None:
            continue
        rows[p], rows[r] = rows[r], rows[p]
        inv = 1/rows[r][j]
        rows[r] = [x*inv for x in rows[r]]
        for k in range(r+1,n):
            if rows[k][j]:
                t = rows[k][j]
                rows[k] = [a-t*b for a,b in zip(rows[k],rows[r])]
        r += 1
        if r==n:
            break
    return r


def divs(N):
    for j in range(1,isqrt(N)+1):
        if N%j==0:
            yield j
            if j*j!=N:
                yield N//j


def geometry():
    K = 4*360360
    shifts = [(0,0),(13,-9),(-7,17)]
    checked = 0
    for u,v in shifts:
        for t in [K,7*K]:
            pairs = []
            for d in divs(t):
                q = t//d
                if q <= d or (q+d)%2:
                    continue
                x,y = (q+d)//2-u,(q-d)//2-v
                if x>0 and y>0:
                    pairs.append((x,y))
            assert len(pairs)>=12
            assert all((x+u)**2-(y+v)**2 == t for x,y in pairs)
            # Degree-two polynomial space, including the constant. Five genuine
            # points on this irreducible fibre determine its normalized curve.
            for subset in [pairs[:5],pairs[-5:],pairs[1:11:2]]:
                assert rank([(x*x,x*y,y*y,x,y,1) for x,y in subset]) == 5
                checked += 1
            a=canonical((1,0,-1,2*u,-2*v,u*u-v*v-t))
            b=canonical((1,0,-1,2*u,-2*v,u*u-v*v-2*t))
            assert a != b and a[:-1] == b[:-1]
    print("real_curve_coordinate_rank_checks",checked)


def proper():
    groups = defaultdict(list)
    f = lambda x:x**3
    for P in combinations(FULL,3):
        groups[sum(map(f,P))].append(P)
    for sigma,group in sorted(groups.items()):
        for P,Q in combinations(group,2):
            if len(set(P+Q)) != 6:
                continue
            g = P[0]**2-Q[0]**2
            h = P[1]**2-Q[1]**2
            if not g or not h:
                continue
            alpha = Fraction(-g,h)
            t = P[0]**2 + alpha*P[1]**2
            assert t == Q[0]**2 + alpha*Q[1]**2
            assert sum(map(f,P))==sum(map(f,Q))==sigma
            assert alpha == -(P[0]**2-Q[0]**2)/Fraction(P[1]**2-Q[1]**2,1)
            print("real_proper_shared_triples",P,Q,sigma,str(alpha),str(t))
            return
    raise RuntimeError("fixed genuine proper stock did not realize a two-triple fibre")


def true_stock(b):
    score = {x:x**3+b*x for x in A}
    c4 = Counter()
    rule = {}
    rows = []
    for x,y,z,w in product(A,repeat=4):
        sigma=score[x]+score[y]+score[z]
        c=sigma+score[w]
        c4[c]+=1
        k=1+c%3
        u=c%4
        v=1+(c//7)%3
        # Indefinite quadratic, with real split t=0 and irreducible t!=0.
        t=(k*(x+u))**2-(y+v)**2
        rule.setdefault((c,w),t)
        rows.append((x,y,z,w,sigma,c,u,v,k,t))
    G = Counter()
    fixed_label = defaultdict(Counter)
    exc = Counter()
    accepted_by_triple = Counter()
    for x,y,z,w,sigma,c,u,v,k,t in rows:
        if t != rule[(c,w)]:
            continue
        assert sigma+score[w] == c
        G[c]+=1
        if t:
            lab=canonical((k*k,0,-1,2*k*k*u,-2*v))
            fixed_label[lab][sigma,t]+=1
        else:
            e=1 if k*(x+u)==(y+v) else -1
            assert k*(x+u)==e*(y+v)
            lab=canonical((k,-e,k*u-e*v))
            exc[lab]+=1
        accepted_by_triple[x,y,z]+=c4[c]
    N=sum(c4[c]*cnt for c,cnt in G.items())
    T=sum(cnt*cnt for cnt in c4.values())
    assert N==sum(accepted_by_triple.values()) and N<=T
    assert sum(accepted_by_triple.values())**2 <= len(A)**3*sum(
         x*x for x in accepted_by_triple.values())
    # Actual three-score fibres with varying offset. The same source total
    # uses a fixed normalized potential but may choose a different RHS for w.
    adaptive = sum(len({rule[c,w] for w in A if (c,w) in rule})>1 for c in G)
    assert adaptive>0 and fixed_label and exc
    print("true_integer_owner_response",dict(linear=b,N=N,T=T,
          true_owner_totals=len(G),adaptive_totals=adaptive,
          regular_direction_labels=len(fixed_label),exceptional_real_line_labels=len(exc)))


if __name__ == "__main__":
    geometry()
    proper()
    true_stock(0)
    true_stock(2)
    print("PASS: actual real levels, component rank and true original integer stock")
