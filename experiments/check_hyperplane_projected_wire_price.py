#!/usr/bin/env python3
"""Actual integer tests for the projected-wire and reverse curve incidence."""
from collections import defaultdict
from fractions import Fraction
from itertools import combinations, permutations
from random import Random

v = (1,2,-1)
def score(R,kappa):
    return sum(x**3+kappa*x for x in R)

def wire_fixture():
    rows=[]
    for r in range(1,5):
        for x in range(51,58 if r<4 else 57):
            a=x*x+r
            for j,P in enumerate(((1,30,-29),(7,28,-27))):
                if x==57 and j==1:
                    continue
                raw=tuple(500**(r-1)*y for y in (x,*P))
                C=score(raw,0)
                b=a*raw[0]+sum(y*c for y,c in zip(raw[1:],v))
                w=Fraction(1,3) if r==4 and j else Fraction(1)
                rows.append((raw,(C,a,b),w))
    return rows

def peel(rows,seed):
    live=set(rows)
    D,mu=Fraction(7,2),Fraction(5,4)
    dead_wire,dead_level=defaultdict(Fraction),defaultdict(Fraction)
    prng=Random(seed)
    while True:
        wires, levels=defaultdict(Fraction),defaultdict(Fraction)
        for raw,H,w in live:
            wires[raw[1:]]+=w
            levels[H]+=w
        bad=[(0,r) for r in live if wires[r[0][1:]]<D]
        bad += [(1,H) for H in levels if levels[H]<mu]
        if not bad:
            break
        kind,key=prng.choice(bad)
        if kind:
            dead=list(r for r in live if r[1]==key)
            dead_level[key]+=sum(r[2] for r in dead)
            live.difference_update(dead)
        else:
            dead_wire[key[0][1:]]+=key[2]
            live.remove(key)
    assert len(live)==36
    assert all(w<D for w in dead_wire.values())
    assert all(w<mu for w in dead_level.values())
    true_wire, full_wire=defaultdict(set),defaultdict(set)
    for raw,(C,a,b),w in live:
        x,*P=raw
        s=sum(y*c for y,c in zip(P,v))
        K=score(P,0)
        assert Fraction(b-s,a)==x and C-x**3==K
        true_wire[tuple(P)].add(a)
        full_wire[tuple(P),a].add(x)
    assert len(true_wire)==6 and all(len(a)==6 for a in true_wire.values())
    assert all(len(xs)==1 for xs in full_wire.values())

rows=wire_fixture()
assert len(rows)==51
for seed in range(32):
    peel(rows,seed)

checked=0
for kappa in (0,1,-3,7):
    data=defaultdict(dict)
    A=range(4,10) # strictly score-injective for every deformation in this test
    for raw in permutations(A,4):
        x,*P=raw
        C,K=score(raw,kappa),score(P,kappa)
        s=sum(y*c for y,c in zip(P,v))
        for a in range(-6,7):
            if a:
                H=(C,a,a*x+s)
                data[H][K,s]=x
    h_by_pair=defaultdict(set)
    for H,obs in data.items():
        for (p,x),(q,y) in combinations(sorted(obs.items()),2):
            K,s=p
            K1,s1=q
            assert K!=K1 and x!=y
            D=K1-K
            assert D==score((x,),kappa)-score((y,),kappa)
            assert D%(x-y)==0
            a=Fraction(s1-s,x-y)
            assert H==(K+score((x,),kappa),a,a*x+s)
            h_by_pair[p,q].add(H)
            checked+=1
    for (p,q),labels in h_by_pair.items():
        K,s=p
        K1,s1=q
        possibilities=set()
        for x,y in permutations(A,2):
            if score((x,),kappa)-score((y,),kappa)!=K1-K:
                continue
            a=Fraction(s1-s,x-y)
            if a:
                possibilities.add((K+score((x,),kappa),a,a*x+s))
        assert labels<=possibilities
assert checked>1000
print("PASS: 32 genuine projected-wire peels and",checked,"actual two-anchor divisor readouts")
