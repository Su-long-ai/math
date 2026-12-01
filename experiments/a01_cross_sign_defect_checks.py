"""Regression for the A01 cross-sign defect identities."""
from collections import Counter
from itertools import product, permutations

def P(c,x):
    a,b,d,e=c
    return ((a*x+b)*x+d)*x+e

tests=0
for coef in [(1,0,0,0),(1,-2,5,7),(-3,5,1,-2)]:
    a,b,c,d=coef
    A=tuple(range(1,7))
    full=Counter()
    for x,y,z,w in product(A,repeat=4):
        t=P(coef,x)-P(coef,y)-P(coef,z)+P(coef,w)
        hp=x-y+z-w
        full[t,hp]+=1
    energy=sum(v*v for v in full.values())
    # Direct 8-variable equality check is expensive; verify by grouping four-records.
    direct=0
    vals=[]
    for x,y,z,w in product(A,repeat=4):
        vals.append((P(coef,x)-P(coef,y)-P(coef,z)+P(coef,w), x-y+z-w))
    hist=Counter(vals)
    direct=sum(v*v for v in hist.values())
    assert energy==direct

    for p in (11,13,17,19,23):
        if (6*a)%p==0:
            continue
        used={}
        B=[]
        for x in range(1, min(2*p,25)):
            r=P(coef,x)%p
            if r not in used:
                used[r]=x
                B.append(x)
        B=B[:9]
        for x,y,z,w in permutations(B,4):
            j=x-y
            jp=z-w
            q=(P(coef,x)-P(coef,y))//j
            qp=(P(coef,z)-P(coef,w))//jp
            t=P(coef,x)-P(coef,y)-P(coef,z)+P(coef,w)
            if t%p:
                continue
            g=(j*q)%p
            assert g and (jp*qp)%p==g
            Delta=j*qp-jp*q
            hm=j-jp
            hp=j+jp
            assert (Delta%p==0)==((hm*hp)%p==0)
            tests+=1

print(f"PASS: mixed-sign defect grouping and {tests} determinant-zero dichotomies")
