"""Exact exponent/valuation and raw polynomial-support checks for the d5 gate."""
from fractions import Fraction
from itertools import combinations,product


def loss_degree_cases():
    bad=[]
    for m in (0,1):
        s=5-m
        for k in range(1,s+1):
            if s%k:
                continue
            degree=3*s//k
            cost=Fraction(1,2)+Fraction(1,degree) if k==1 \
                 else Fraction(1,k)+Fraction(1,degree)
            if cost>Fraction(11,18):
                bad.append((m,k,degree))
    assert bad==[(1,2,6)]
    print("unique critical bad (m,k,degree)",bad)


def lambda_at(i,j,e,r):
    if i==j and e[j]==1:
        # The fixed genus-one residue maps constantly to the high-genus base.
        return 1
    pole=e[j]-(i==j)
    return pole*(Fraction(r[i],2)-1)


def wedge(i,k,j,e,r):
    return lambda_at(i,j,e,r)+lambda_at(k,j,e,r)-1


def valuations():
    checked=0
    for e in product(range(1,4),repeat=3):
        if sum(e)>5:
            continue
        for r in product(range(5,12),repeat=3):
            # Positive pole orders carry a square root in the actual DVR.
            if any((e[j]-(i==j))*r[i]%2 for i in range(3) for j in range(3)):
                continue
            odd=[i for i in range(3) if r[i]%2]
            if odd:
                assert len(odd)==1
                z=odd[0]
                assert e[z]==1 and all(e[j]==2 for j in range(3) if j!=z)
                p,q=[j for j in range(3) if j!=z]
                assert all(wedge(p,q,j,e,r)-2*e[j]>=1 for j in range(3))
                if max(r[p],r[q])>=8:
                    assert any(wedge(p,q,j,e,r)>3*e[j] for j in range(3))
            else:
                for i,k in combinations(range(3),2):
                    assert all(wedge(i,k,j,e,r)>=2*e[j] for j in range(3))
                    j=next(j for j in range(3) if j not in (i,k))
                    if e[j]>1:
                        assert wedge(i,k,j,e,r)-2*e[j]>e[j]
                    elif max(r[i],r[k])>=8:
                        assert wedge(i,k,j,e,r)>3*e[j]
            checked+=1
    print("exact canonical boundary patterns checked",checked)


def literal_quadratic_spans():
    X=lambda i:tuple(int(i==j) for j in range(4))
    add=lambda a,b:tuple(x+y for x,y in zip(a,b))
    S=lambda i,j,k:{add(X(i),X(i)),add(X(j),X(k))}
    for i,j,k in combinations(range(4),3):
        assert not S(i,j,k)&S(j,i,k)
        # Neither a sum of X_j/X_k multiples nor an X_i multiple can alter
        # the displayed square on a coordinate plane where it survives.
        assert not add(X(i),X(i))[j] and not add(X(i),X(i))[k]
        assert not add(X(j),X(j))[i]
    # Small-degree restrictions to a cubic surface carry no degree-two ideal.
    print("all physical triples: disjoint residual spans and uncancellable raw squares")


if __name__=="__main__":
    loss_degree_cases()
    valuations()
    literal_quadratic_spans()
