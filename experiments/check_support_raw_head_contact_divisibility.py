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



def rankmod(M,p):
    M=[list(row) for row in M]
    n=0
    for j in range(len(M[0])):
        pivot=next((i for i in range(n,len(M)) if M[i][j]%p),None)
        if pivot is None:
            continue
        M[n],M[pivot]=M[pivot],M[n]
        c=pow(M[n][j]%p,-1,p)
        M[n]=[c*x%p for x in M[n]]
        for i in range(n+1,len(M)):
            a=M[i][j]%p
            if a:
                M[i]=[(x-a*y)%p for x,y in zip(M[i],M[n])]
        n+=1
    return n


def triple_jets(p):
    mons=[(i,j,3-i-j) for i in range(4) for j in range(4-i)]
    data=[]
    for c in range(p):
        if (c**3+1)%p:
            continue
        for s in range(3):
            # At u=0, d(v)/du and d²(v)/du² both vanish, and conversely.
            data.append([pow(c,j,p) if i==s else 0 for i,j,k in mons])
            data.append([pow(c,i,p) if j==s else 0 for i,j,k in mons])
    assert len(data)==18
    fermat=[int(max(i,j,k)==3) for i,j,k in mons]
    assert all(not(sum(a*b for a,b in zip(r,fermat))%p) for r in data)
    assert rankmod(data,p)==9
    print("split prime, cubic Fermat-jet equations and rank",p,len(data),rankmod(data,p))


if __name__=="__main__":
    check(7)
    check(13)
    triple_jets(7)
    triple_jets(13)
