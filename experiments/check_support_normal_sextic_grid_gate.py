"""Exact combinatorial grid, mixed-support and flex-jet checks for normal d6."""
from fractions import Fraction
from itertools import combinations,product


def exponents():
    bad=[]
    for m in (0,1):
        s=6-m
        for k in range(1,s+1):
            if s%k:
                continue
            degree=3*s//k
            cost=Fraction(1,2)+Fraction(1,degree) if k==1 \
                 else Fraction(1,k)+Fraction(1,degree)
            if cost>Fraction(17,30):
                bad.append((m,k,degree))
    assert bad==[(0,2,9)]
    print("unique critical 2/15 bad head",bad)


def grid():
    trees=0
    for flat in product((0,1),repeat=9):
        A=[flat[3*i:3*i+3] for i in range(3)]
        ints={sum(A[i])+sum(A[t][j] for t in range(3))-3*A[i][j]
              for i,j in product(range(3),repeat=2)}
        rows=all(len(set(row))==1 for row in A)
        cols=all(len({A[i][j] for i in range(3)})==1 for j in range(3))
        assert (len(ints)==1)==(rows or cols)
        if len(ints)==1:
            trees+=1
            assert sum(flat)==3*next(iter(ints))
    assert trees==14
    print("all 512 line-grid subsets, class multiples",trees)


def mul_factors(roots,p):
    A=[1]
    for c in roots:
        B=[0]*(len(A)+1)
        for i,x in enumerate(A):
            B[i]=(B[i]-c*x)%p
            B[i+1]=(B[i+1]+x)%p
        A=B
    return A


def span_support():
    triples=set()
    for n in (1,2):
        for a,b,c,d in product(range(4),repeat=4):
            if a+b==n and c+d==3-n:
                triples.add((a,b,c,d))
    patt=lambda pair:{T for T in triples if sum(T[i] for i in pair) in (1,2)}
    assert (1,0,2,0) in patt((0,1)) and (1,0,2,0) not in patt((0,2))
    assert (0,1,0,2) in patt((0,1)) # impossible in the second pure binary pair
    assert len(triples)==12
    print("pure/mixed partitions: incompatible actual cubic monomial supports")


def flex_jets(p):
    plus={x for x in range(p) if pow(x,3,p)==1}
    minus={x for x in range(p) if pow(x,3,p)==p-1}
    checked=0
    assert len(plus)==len(minus)==3
    for a in (1,2):
        for picked in combinations(sorted(plus),a):
            A=mul_factors(picked,p)
            Ap=mul_factors(sorted(plus-set(picked)),p)
            assert all(A) and all(Ap)
            for complement in combinations(sorted(minus),3-a):
                B=mul_factors(complement,p)
                Bp=mul_factors(sorted(minus-set(complement)),p)
                assert all(B) and all(Bp)
                for c in range(1,p):
                    zero=0
                    for w in sorted(minus):
                        # Since w(z)=w+O(z^3), these are the actual first jets.
                        jets=[(B[0]*pow(w,3-a,p)*(A[j] if j<len(A) else 0)
                               +c*Bp[0]*pow(w,a,p)*(Ap[j] if j<len(Ap) else 0))%p
                              for j in range(3)]
                        if jets[0]==0:
                            zero+=1
                            assert any(jets[1:])
                    assert zero<=1
                    checked+=1
    print("split prime, mixed alternatives at the three actual flex jets",p,checked)


if __name__=="__main__":
    exponents()
    grid()
    span_support()
    flex_jets(7)
    flex_jets(13)
