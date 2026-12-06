#!/usr/bin/env python3
"""Exact raw-pair arithmetic only; not an asymptotic excess fixture."""
from itertools import combinations, permutations
from math import gcd, lcm
from random import Random

# Literal x,y,u,v -> (x,-y,-u,v) on both rows.
fixtures = [
    (0,  (230,5,6,166), (170,2,29,228), (385,385,(5,7,11))),
    (2,  (230,5,6,166), (175,16,17,225), (385,385,(5,7,11))),
    (-3, (230,5,6,166), (172,17,58,228), (385,385,(5,7,11))),
    (0,  (115,5,10,25), (88,12,80,111), (125,5,(5,5,5))),
    (2,  (115,5,10,25), (4,19,39,117), (125,5,(5,5,5))),
    (-3, (115,5,10,25), (4,11,29,116), (125,5,(5,5,5))),
    (0,  (92,17,29,4), (75,20,54,79), (50,50,(25,1,2))),
    (2,  (92,17,26,1), (16,6,11,91), (50,50,(25,2,1))),
    (-3, (92,17,26,1), (19,2,16,91), (50,50,(25,2,1))),
]

def score(b,k):
    return sum(x**3 + k*x for x in b)

def sig(a):
    x,y,u,v=a
    return x,-y,-u,v

def arith(b,k):
    m,s=sum(b),score(b,k)
    if s == 0:
        return None
    small = abs(gcd(m,s))
    d = []
    for i,j in combinations(range(3),2):
        L=b[i]+b[j]
        rest=[b[a] for a in range(4) if a not in {i,j}]
        item=gcd(L,sum(rest))
        assert item==gcd(m,L)==gcd(s,m,L)
        if item:
            assert (L%item==0 and sum(rest)%item==0
                    and (b[i]**3+b[j]**3+k*L)%item==0
                    and score(rest,k)%item==0)
        d.append(item)
    R=lcm(*d)
    D0=small//gcd(small,3)
    assert D0 and (d[0]*d[1]*d[2])%D0==0
    assert R and R**3%D0==0 and small%R==0
    left=D0
    while gcd(left,R)>1:
        left//=gcd(left,R)
    assert left==1
    return small,R,tuple(d)

def receiver(a,c,d):
    H=max((*a,*c))
    B=set(range(-H,H+1))
    signed=sig(a)
    tables=[{r % t for r in signed} for t in d]
    R=lcm(*d)
    good={z for z in B if all(z%t in h for t,h in zip(d,tables))}
    assert set(signed)<=good
    classes={z%R for z in good}
    assert len(classes)<=len(tables[0])*len(tables[1])*len(tables[2])
    C={abs(z) for z in good}
    gaps={u-v for u in C for v in C}
    assert len(gaps)<=(2*len(classes))**2*(1+4*H//R)

for k,a,c,want in fixtures:
    assert len(set(a+c))==8
    assert score(sig(a),k)==score(sig(c),k)!=0
    found=arith(sig(a),k)
    assert found==want,(k,a,c,found,want)
    assert all(arith(b,k)[:2]==want[:2] for b in permutations(sig(a)))
    receiver(a,c,want[-1])

r=Random(995503)
count=0
for k in (0,2,-3,17):
    for _ in range(5000):
        b=tuple(x*r.choice([-1,1]) for x in r.sample(range(1,1000),4))
        res=arith(b,k)
        if res:
            count+=1

print(len(fixtures), "true private octets,",
      len(fixtures)*24, "matching permutations, and",
      count, "exact prime-power identities; raw CRT receiver PASS")

# A smooth cubic score packet need not be a raw packet, even at p^2.
score_fixtures=[
    (0,7,(2,11,3,41),(4,34,37,54)),
    (2,11,(3,41,8,22),(4,6,39,9)),
    (-3,11,(5,44,6,55),(2,24,77,82)),
]
for k,p,a,c in score_fixtures:
    assert len(set(a+c))==8 and score(sig(a),k)==score(sig(c),k)!=0
    sa=sig(a)
    assert score(sa[:2],k)%p**2==score(sa[2:],k)%p**2==0
    assert all((3*x*x+k)%p for x in sa)
    assert arith(sa,k)[1]%p
    for power in (1,2,3):
        D=p**power
        classes={}
        for x in range(D):
            if (3*x*x+k)%p:
                classes.setdefault((x**3+k*x)%D,[]).append(x)
        assert max(map(len,classes.values()))<=3
print(len(score_fixtures),"literal smooth score-only packets and their prime-power lifts PASS")

# Effective raw precision without any nonsingularity assumption.
profiles=0
for p in (2,3,5,7,11):
    for a in range(1,4):
        D=p**a
        for k in (0,2,-3,17):
            by={}
            for x in range(D):
                v=3*x*x+k
                r=0
                while r<a and v%p==0:
                    v//=p
                    r+=1
                e=max((a+2)//3,a-r)
                by.setdefault(((x**3+k*x)%D,r),set()).add(x%p**e)
            assert max(map(len,by.values()))<=3
            profiles+=len(by)
print(profiles,"possibly ramified derivative-profile fibres PASS")
