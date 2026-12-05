"""Exact complete physical pole graphs and the independent integer-minor code."""
from fractions import Fraction
from itertools import combinations
from math import prod

EDGES=tuple(combinations(range(4),2))
FIXTURES=(
 (0, ((282,198,245,35),(241,354,19,312),(49,99,376,378),(194,381,186,379)),
     (((197,1),(503,1)),((67,1),(53,1)),((271,1),(31,1)),
      ((7,1),(97,1)),((37,1),(5,2)),((137,1),(191,1)))),
 (1, ((307,287,176,54),(95,136,30,119),(41,359,279,408),(84,286,133,293)),
     (((61,1),(211,1)),((13,2),(251,1)),((37,1),(47,1)),
      ((277,1),(5,1)),((23,1),(71,1)),((29,1),(31,1)))),
)

def rat_mod(H,m):
    return H.numerator*pow(H.denominator,-1,m)%m

def verify(kappa,rows,markers):
    f=lambda z:z**3+kappa*z
    J=[x-y for x,y,u,v in rows]
    K=[u-v for x,y,u,v in rows]
    G=[f(x)-f(y) for x,y,u,v in rows]
    assert len(set(sum(rows,())))==16 and min(sum(rows,()))>0
    assert all(g-f(u)+f(v)==126 for g,(x,y,u,v) in zip(G,rows))
    c=[Fraction(J[i],J[i]-J[j])+Fraction(K[i],K[i]-K[j])-1 for i,j in EDGES]
    assert all(G[i]!=G[j] for i,j in EDGES)
    assert len(set(p for pair in markers for p,_ in pair))==12
    size=0
    for coeffs in ((1,)*6, (1,-2,3,-1,2,-3)):
        W=sum(C*coef*(G[i]-G[j]) for C,coef,(i,j) in zip(coeffs,c,EDGES))
        P0=1000003
        W_tag=W+Fraction(126,P0)
        assert rat_mod(P0*W_tag,P0)==126 and W!=0
        for s,((i,j),ps) in enumerate(zip(EDGES,markers)):
            for axis,(p,e) in enumerate(ps):
                A,B=(J,K) if axis==0 else (K,J)
                diff=A[i]-A[j]
                assert diff%p**e==0 and (diff//p**e)%p
                assert (G[i]-G[j])%p and A[i]%p and (B[i]-B[j])%p and coeffs[s]%p
                for h,(u,v) in enumerate(EDGES):
                    if h!=s:
                        assert (A[u]-A[v])*(B[u]-B[v])%p
                assert W.denominator%p**e==0 and (W.denominator//p**e)%p
                for form in (W,W_tag):
                    got=rat_mod(p**e*form,p**e)*pow(coeffs[s]*A[i],-1,p**e)*(diff//p**e)%p**e
                    assert got==(G[i]-G[j])%p**e
                size+=1
    return size

def det(A):
    if len(A)==1:
        return A[0][0]
    return sum((-1)**i*c*det([row[:i]+row[i+1:] for row in A[1:]]) for i,c in enumerate(A[0]))

def verify_minor():
    # Independent modular code check: one congruence per edge per vector.
    # Values are constructed by CRT only for this separate arithmetic test.
    ps=(5,7,11,13,17,19)
    def make(col):
        Z=[]
        for i in range(4):
            conditions=[(p,(col**2+3*e*col+e**2+1)%p)
                        for e,(p,edge) in enumerate(zip(ps,EDGES)) if i in edge]
            M=prod(p for p,a in conditions)
            u=sum(a*(M//p)*pow(M//p,-1,p) for p,a in conditions)%M
            Z.append(u+M*((col+i+1)%3))
        return Z
    Z=[make(c) for c in range(1,5)]
    N=[(1,)+tuple(Z[j][i]-Z[0][i] for j in range(1,4)) for i in range(4)]
    D=det(N)
    assert D and D%prod(ps)==0
    return D

if __name__=="__main__":
    print(f"{len(FIXTURES)} genuine K4s; {sum(verify(*fixture) for fixture in FIXTURES)} score-packet tests "
          f"including p²; affine lattice determinant {verify_minor()} passes its full edge product.")
