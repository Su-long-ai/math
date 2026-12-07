"""Exact small split-prime regression for the actual Fermat contact geometry."""
from itertools import permutations,product


def planes(p):
    for first in range(4):
        for rest in product(range(p),repeat=3-first):
            yield (0,)*first+(1,)+rest


def triad(i,j,p):
    a,b=[u for u in range(4) if u not in (i,j)]
    out=[]
    for z in range(p):
        if (z**3+1)%p==0:
            P=[0,0,0,0]
            P[a],P[b]=1,z
            out.append(tuple(P))
    assert len(out)==3
    return out


def check(p):
    visited=repeated=0
    for i,k,l in permutations(range(4),3):
        first,second=triad(i,k,p),triad(i,l,p)
        assert set(first).isdisjoint(second)
        assert all(P[l] for P in first) and all(P[k] for P in second)
        for L in planes(p):
            if sum(c!=0 for c in L)==1 and L[i]:
                continue # D_i itself is the actual residual component.
            missing=[P for P in first+second if sum(x*y for x,y in zip(P,L))%p]
            assert missing
            for P in missing:
                assert (P[k]==0) != (P[l]==0)
                # At a point with two zero coordinates the two corresponding
                # coordinate tangent equations in V_infty are independent:
                # gradient of V_infty lives in the other two slots.
                assert P[i]==0
                grad=[3*x*x%p for x in P]
                assert grad[i]==0 and grad[k if P[k]==0 else l]==0
                assert any(grad)
            if sum(c!=0 for c in L)==1 and (L[k] or L[l]):
                repeated+=1
            visited+=1
    print("split prime, residual plane/slot tests, repeated-coordinate tests",p,visited,repeated)


if __name__=="__main__":
    check(7)
    check(13)
