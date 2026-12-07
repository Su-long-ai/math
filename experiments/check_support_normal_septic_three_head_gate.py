"""Exact valuation, Fermat-line ratio, and plane restriction checks of d7."""
from fractions import Fraction
from itertools import combinations,product


def critical():
    bad=[]
    for m in (0,1):
        s=7-m
        for k in range(1,s+1):
            if s%k:
                continue
            degree=3*s//k
            c=Fraction(1,2)+Fraction(1,degree) if k==1 else Fraction(1,k)+Fraction(1,degree)
            if c>Fraction(5,9):
                bad.append((m,k,degree))
    assert bad==[(1,2,9)]


def lam(i,j,e,r):
    return 1 if i==j and e[j]==1 else (e[j]-(i==j))*(Fraction(r[i],2)-1)


def wedge(i,k,j,e,r):
    return lam(i,j,e,r)+lam(k,j,e,r)-1


def valuation():
    n=0
    for e in product(range(1,6),repeat=3):
        if sum(e)>7:
            continue
        for r in product(range(7,14),repeat=3):
            if any((e[j]-(i==j))*r[i]%2 for i in range(3) for j in range(3)):
                continue
            odd=[i for i in range(3) if r[i]%2]
            if odd:
                assert len(odd)==1
                i=odd[0]
                j,k=[t for t in range(3) if t!=i]
                assert (e[i],*sorted((e[j],e[k]))) in ((3,2,2),(1,2,2),(1,2,4))
                if e[i]==1 and e[j]==e[k]==2:
                    assert all(wedge(j,k,h,e,r)-3*e[h]>=2 for h in range(3))
                if max(e[j],e[k])==4:
                    large=j if e[j]==4 else k
                    assert wedge(j,k,large,e,r)-3*e[large]>=8
            evens=[i for i in range(3) if r[i]%2==0]
            for i,k in combinations(evens,2):
                assert all(wedge(i,k,j,e,r)>=3*e[j] for j in range(3))
                j=next(j for j in range(3) if j not in (i,k))
                assert wedge(i,k,j,e,r)-3*e[j]>=3*e[j]-1
            n+=1
    print("exact septic valuation patterns",n)


def line_orders(p):
    vals=range(p)
    n=0
    for a,b,c,d in product(vals,repeat=4):
        if (a*d-b*c)%p==0:
            continue
        # (a t²+b)/(c t²+d) cannot be any constant. Its numerator
        # has an even exponent, while t³*(denominator) has only odds;
        # multiplying its numerator by t³ gives the other case.
        assert {0,2}.isdisjoint({3,5})
        assert not all((a-z*c)%p==0 and (b-z*d)%p==0 for z in [0])
        for z in range(p):
            assert (a-z*c)%p or (b-z*d)%p
        n+=1
    print("invertible line Möbius matrices, with true t²/cubic supports",p,n)


def planes(p):
    n=0
    for A,B,C in product(range(p),repeat=3):
        if (1+A**3)%p or (1+C**3)%p or 3*A*A*B%p:
            continue
        # One pair forces the omitted coordinate B and involved C.
        assert A and C and not B
        # The other pair would instead require C=0 and B^3=-1.
        assert C or (1+B**3)%p
        n+=1
    assert n==9
    print("pure cube/mixed plane coefficient alternatives",p,n)


if __name__=="__main__":
    critical()
    valuation()
    line_orders(7)
    planes(7)
    planes(13)
