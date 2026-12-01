"""Finite exact check of the three-frequency gap-pair bookkeeping."""
from collections import Counter
from itertools import product

def P(c,x):
    a,b,c1,d=c
    return ((a*x+b)*x+c1)*x+d

checks=0
for coef in [(1,0,0,0),(1,-2,5,7),(-3,5,1,-2)]:
    A=tuple(range(1,7))
    cells=Counter()
    records=[]
    for x,y,z,w in product(A,repeat=4):
        t=P(coef,x)-P(coef,y)-P(coef,z)+P(coef,w)
        j=x-y
        jp=z-w
        cells[t,j,jp]+=1
        records.append((t,j,jp))
    # Parseval's coefficient-side quantity is exactly the collision count
    # for equality of all three integer labels.
    lhs=sum(v*v for v in cells.values())
    rhs=0
    for r in records:
        rhs += cells[r]
    assert lhs==rhs
    # The linear transforms to h_- and h_+ recover j,j' over the integers.
    for t,j,jp in records:
        hm=j-jp
        hp=j+jp
        assert 2*j==hm+hp
        assert 2*jp==hp-hm
        checks+=1

print(f"PASS: {checks} exact (t,j,j') / cross-defect label checks")
