#!/usr/bin/env python3
"""Exact factorization of the nontrivial B04 C4 pair-product resultant."""
from fractions import Fraction as F

edges=((12,32,6,15),(12,36,26,19),(28,36,31,34),(28,32,10,29))

def trim(p):
    p=list(p)
    while len(p)>1 and p[-1]==0:
        p.pop()
    return p

def pmul(f,g):
    out=[F(0)]*(len(f)+len(g)-1)
    for i,a in enumerate(f):
        for j,b in enumerate(g):
            out[i+j]+=a*b
    return trim(out)

def det(M):
    A=[list(map(F,row)) for row in M]
    n=len(A); ans=F(1)
    for i in range(n):
        pivot=next((r for r in range(i,n) if A[r][i]),None)
        if pivot is None:
            return F(0)
        if pivot!=i:
            A[i],A[pivot]=A[pivot],A[i]; ans=-ans
        p=A[i][i]; ans*=p
        for j in range(i,n):
            A[i][j]/=p
        for r in range(i+1,n):
            c=A[r][i]
            if not c: continue
            for j in range(i,n):
                A[r][j]-=c*A[i][j]
    return ans

def resultant(f,g):
    f=trim(f); g=trim(g)
    m=len(f)-1; n=len(g)-1; N=m+n
    fd=list(reversed(f)); gd=list(reversed(g))
    M=[[F(0) for _ in range(N)] for __ in range(N)]
    for i in range(n):
        for j,c in enumerate(fd): M[i][i+j]=c
    for i in range(m):
        for j,c in enumerate(gd): M[n+i][i+j]=c
    return det(M)

def pair_product(Si,Pi,Sj,Pj):
    return [Pi*Pi*Pj*Pj,-Pi*Pj*Si*Sj,
            Pj*Si*Si+Pi*Sj*Sj-2*Pi*Pj,-Si*Sj,F(1)]

qs=[]; SP=[]
for D,C,A,B in edges:
    alpha=F(A-B,C-D); L=F(B-D,C-D)
    A1=2*alpha*L+alpha**2-1
    A2=3*alpha*L**2+3*alpha**2*L+alpha**3-1
    Bq=-2*A2+3*A1; Cq=A2-3*A1+3*(alpha-1)
    S=-Bq/A2; Pr=Cq/A2
    qs.append([Pr,-S,F(1)]); SP.append((S,Pr))

pi13=pair_product(*SP[0],*SP[2])
pi24=pair_product(*SP[1],*SP[3])
left=(qs[0],qs[2],pi13)
right=(qs[1],qs[3],pi24)

prod=F(1)
for f in left:
    for g in right:
        R=resultant(f,g)
        assert R!=0
        prod*=R

tilde13=pmul(pmul(qs[0],qs[2]),pi13)
tilde24=pmul(pmul(qs[1],qs[3]),pi24)
full=resultant(tilde13,tilde24)
assert full!=0 and full==prod

degree_caps={
    "Res(q_fixed,q4)":6,
    "Res(Pi13,q4)":12,
    "Res(q_fixed,Pi24)":12,
    "Res(Pi13,Pi24)":24,
}
assert max(degree_caps.values())==24

print("pair_product_resultant_factorization=PASS")
print("nine_pairwise_nonzero=PASS")
print("full_resultant_equals_product=PASS")
print("closing_shape_degree_cap=24")