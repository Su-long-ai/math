"""Finite exact checks of the triangular projection/rank step and no-carry tags."""
from fractions import Fraction as Q
from itertools import combinations, combinations_with_replacement, product
import random


def dot(a, b):
    return sum(x*y for x,y in zip(a,b))


def parallel(a, b):
    return all(a[0]*y == b[0]*x for x,y in zip(a,b))


def solve(A, b):
    M = [[Q(x) for x in list(a)+[rhs]] for a,rhs in zip(A,b)]
    n = len(M)
    for j in range(n):
        p = next((i for i in range(j,n) if M[i][j]),None)
        if p is None:
            return None
        M[p],M[j]=M[j],M[p]
        d = M[j][j]
        M[j]=[x/d for x in M[j]]
        for i in range(n):
            if i != j:
                d=M[i][j]
                M[i]=[x-d*y for x,y in zip(M[i],M[j])]
    return [row[-1] for row in M]


def check_projection():
    rng=random.Random(33593)
    sigma=(1,1,-1,-1)
    tested=0
    for r in range(2,7):
        L=[r+8-j for j in range(r)]
        Y=(0,)+(1,)*(r-1)
        for _ in range(45):
            V=[[rng.randint(1,L[j]) for j in range(r)] for _ in sigma]
            diff=[(i,j) for i,j in combinations(range(4),2) if not parallel(V[i],V[j])]
            y=[dot(Y,v) for v in V]
            if len({tuple(Q(a,v[0]) for a in v) for v in V}) < 3:
                continue
            X=None
            for u in product(range(1,11),repeat=r):
                x=[dot(u,v) for v in V]
                if sum(s*a**3 for s,a in zip(sigma,x)) and all(x[i]*y[j]!=x[j]*y[i] for i,j in diff):
                    X=u
                    break
            assert X is not None
            cols=[[s*a*a,s*a*b,s*b*b] for s,a,b in zip(sigma,x,y)]
            for j in range(2,r):
                z=[v[j] for v in V]
                for pivot in combinations(range(4),3):
                    free=next(i for i in range(4) if i not in pivot)
                    A=[[cols[i][k] for i in pivot] for k in range(3)]
                    m=[sum(cols[i][k]*z[i] for i in range(4)) for k in range(3)]
                    b=[m[k]-cols[free][k]*z[free] for k in range(3)]
                    zz=solve(A,b)
                    if zz is not None:
                        assert zz == [z[i] for i in pivot]
                        break
                else:
                    raise AssertionError("no three-column basis")
            tested+=1
    return tested


def check_tags():
    count=0
    for r in range(2,9):
        tags=[4**j for j in range(r)]
        data=[sum(group) for k in range(1,4)
              for group in combinations_with_replacement(tags,k)]
        assert len(data)==len(set(data))
        count+=len(data)
    return count


if __name__=='__main__':
    print('projection witnesses, distinct exponent tags:',check_projection(),check_tags())
