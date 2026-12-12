"""Finite checks for the profiled noncubic digital obstruction; Actions only."""
from collections import Counter
from itertools import product, combinations
from math import comb

word = [u for u in product(range(2), repeat=8) if sum(u[:4])==sum(u[4:])]
assert len(word)==70
assert sum(u[0]==u[1] for u in word)==30
assert sum(u[0]==u[4] for u in word)==40
for k in range(1,9):
    limit=comb(8-k,(8-k)//2)
    for J in combinations(range(8),k):
        c=Counter(tuple(u[i] for i in J) for u in word)
        assert max(c.values())<=limit

def partitions(P, n):
    if len(P)==n:
        yield P
        return
    for I in range(max(P,default=-1)+2):
        yield from partitions((*P,I),n)

partition_max=Counter()
for part in partitions((),8):
    j=max(part)+1
    signed=[0]*j
    for i,z in enumerate(part):
        signed[z]+=1 if i<4 else -1
    neutral=sum(z==0 for z in signed)
    assert neutral<=8-j
    actual=sum(sum(a*b for a,b in zip(X,signed))==0 for X in product(range(2),repeat=j))
    assert actual<=2**neutral*comb(j-neutral,(j-neutral)//2)
    partition_max[j]=max(partition_max[j],actual)
assert [partition_max[i] for i in range(1,9)]==[2,4,8,16,16,24,40,70]

def conv(a,b):
    c=Counter()
    for x,u in a.items():
        for y,v in b.items():
            c[x+y]+=u*v
    return c

shell_checks=0
for r in range(1,6):
    raw=Counter({sum(d*11**i for i,d in enumerate(digits)):1 for digits in product(range(2),repeat=r)})
    pair=conv(raw,raw)
    four=conv(pair,pair)
    assert sum(v*v for v in pair.values())==6**r
    assert sum(v*v for v in four.values())==70**r
    shell_checks+=1

def v11(t):
    t=abs(t)
    j=0
    while t and t%11==0:
        t//=11
        j+=1
    return j

address_checks=0
for steps in [(1,1),(1,11),(11,121),(1,121),(11,122),(1,12),(12,132)]:
    for shift in [0,1,11,121,134]:
        addrs={}
        for a,b in product(range(-3,4),repeat=2):
            score=shift+steps[0]*a+steps[1]*b
            addrs.setdefault(score,(a,b))
        hit=set(addrs)&{sum(d*11**i for i,d in enumerate(digits)) for digits in product(range(2),repeat=4)}
        if len(hit)<2:
            continue
        examples={}
        for x,y in combinations(hit,2):
            j=v11(x-y)
            examples.setdefault(j,tuple(a-b for a,b in zip(addrs[x],addrs[y])))
        b=len(examples)
        assert len(hit)<=2**b
        readings=set()
        for c in product(range(11),repeat=b):
            z=[sum(a*v[k] for a,v in zip(c,examples.values())) for k in range(2)]
            assert max(map(abs,z))<=20*b*3
            reading=sum(a*t for a,t in zip(z,steps))
            assert reading not in readings
            readings.add(reading)
        assert len(readings)==11**b
        address_checks+=1
print("strict partition digit maxima:", [partition_max[i] for i in range(1,9)])
print("exact shell levels:", shell_checks, "; digit-tree grown-ball fixtures:", address_checks)

# A rank-two affine hull with four Boolean vertices is an actual parallelogram.
import itertools
from fractions import Fraction
def rank(rows):
    A=[list(map(Fraction,r)) for r in rows]
    k=0
    for j in range(len(A[0])):
        i=next((i for i in range(k,len(A)) if A[i][j]),None)
        if i is None:
            continue
        A[k],A[i]=A[i],A[k]
        for i in range(k+1,len(A)):
            s=A[i][j]/A[k][j]
            A[i]=[x-s*y for x,y in zip(A[i],A[k])]
        k+=1
        if k==len(A):
            break
    return k

affine_cases=0
raw=list(product(range(2),repeat=4))
for W in combinations(raw,4):
    diff=[[x-y for x,y in zip(w,W[0])] for w in W[1:]]
    if rank(diff)==2:
        assert any(all(W[0][j]+W[i][j]==sum(W[k][j] for k in range(1,4) if k!=i)
                       for j in range(4)) for i in range(1,4))
        affine_cases+=1

# Structural adjugate bound must hold even at composite moduli
# with gcd(det,q)>1; test a singular reduction in both dimensions.
from math import gcd
adjugate_cases=0
for matrix in [((1,1),(1,-1)),((1,1,0),(1,0,1),(0,1,1))]:
    d=len(matrix)
    for q in range(2,12):
        images=Counter(tuple(sum(c*t for c,t in zip(row,x))%q for row in matrix)
                       for x in product(range(q),repeat=d))
        assert max(images.values())<=gcd(2,q)**d
        adjugate_cases+=1
print("affine quadrilaterals:",affine_cases,"; composite determinant cases:",adjugate_cases)

print("one-bit affine 3-cube templates:", sum(
    all(c+sum(d*y for d,y in zip(u,t)) in [0,1] for t in product(range(2),repeat=3))
    for c in range(2) for u in product(range(-1,2),repeat=3)
))
assert sum(all(c+sum(d*y for d,y in zip(u,t)) in [0,1] for t in product(range(2),repeat=3))
           for c in range(2) for u in product(range(-1,2),repeat=3)) == 8
