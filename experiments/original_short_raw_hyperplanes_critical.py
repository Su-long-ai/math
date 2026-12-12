"""Finite residue and exact-word checks; the analytic estimate is external."""
from collections import Counter,defaultdict
from itertools import product
from math import gcd,isqrt


def test_words():
    A=range(4,18)
    f=lambda x:x**3-2*x
    powers={x:f(x) for x in A}
    vectors=[(1,-2,3,4),(0,1,0,0),(3,-1,0,2),(1,1,1,1)]
    assert all(gcd(*a)==1 for a in vectors)
    scorelists=defaultdict(list)
    truebins=defaultdict(Counter)
    for X in product(A,repeat=4):
        fvals=tuple(powers[x] for x in X)
        z=fvals[0]-fvals[1]+fvals[2]-fvals[3]
        t=fvals[0]-fvals[1]
        D=tuple(sum(a*x for a,x in zip(alpha,X)) for alpha in vectors)
        scorelists[z].append((t,D))
        truebins[z][t]+=1
    true_native=sum(sum(v*v for v in h.values()) for h in truebins.values())
    T4=sum(v*v for v in Counter(powers[x]-powers[y] for x,y in product(A,repeat=2)).values())
    assert true_native==T4**2
    total=sum(len(B)**2 for B in scorelists.values())
    fixtures=[]
    for p,q in [(17,7),(19,11),(23,13)]:
        i_lists=defaultdict(list)
        for z,B in scorelists.items():
            for t,D in B:
                i_lists[z,t%p].append((t,D))
        W=sum(len(B)**2 for B in i_lists.values())
        assert W*p>=total
        coll=accepted=0
        K=2
        for B in i_lists.values():
            residue=[Counter(D[j]%q for t,D in B) for j in range(len(vectors))]
            coll+=sum(sum(v*v for v in h.values()) for h in residue)
            for t,D in B:
                j0,j1=(t+D[0])%4,(t+D[1]+1)%4
                targets={(j0,D[j1]%q),(j1,(D[j0]+t)%q)}
                summed=sum(residue[j][r] for j,r in targets)
                local_sq=sum(sum(v*v for v in h.values()) for h in residue)
                assert summed**2<=K*local_sq
                accepted+=sum(any(Y[j]%q==r for j,r in targets) for _,Y in B)
        assert accepted**2<=K*W*coll
        fixtures.append((p,q,W,coll,accepted))
    return T4,true_native,total,fixtures

if __name__=="__main__":
    print("true native equalities and adaptive hyperplanes:",test_words())
