#!/usr/bin/env python3
"""Exact residual-quadric divisors on genuine signed integer quartets."""
from collections import defaultdict
from fractions import Fraction
from itertools import permutations

def vals(row,kappa):
    x,y,z,w=row
    U,V=x+y,z+w
    A=x*x-x*y+y*y+kappa
    B=z*z-z*w+w*w+kappa
    C=sum(t**3+kappa*t for t in row)
    assert C==U*A+V*B
    return U,V,A,B,C

def check(row,kappa,a,b,L):
    U,V,A,B,C=vals(row,kappa)
    assert b*A-a*B == (a*U+b*V)*L
    if not C:
        return False
    rho=a*U+b*V
    assert rho
    D=L.denominator
    if b:
        assert b*C==rho*(B+U*L)
        assert D*b*C%rho==0
    else:
        assert a*C==rho*(A-V*L)
        assert D*a*C%rho==0
    return True

def xy_minus_zw(x,y,z,w):
    return x*y-z*w

hits,translated=0,0
adaptive=defaultdict(set)
for kappa in (0,1,-3,7):
    for row in permutations(range(1,12),4):
        x,y,z,w=row
        U,V,A,B,C=vals(row,kappa)
        for L in (Fraction(2*U-V+3,5),Fraction(U+3*V-9,7),Fraction(-4)):
            ratio=Fraction(A-V*L,B+U*L) if (B+U*L) else None
            a,b=(ratio.numerator,ratio.denominator) if ratio is not None else (1,0)
            if check(row,kappa,a,b,L):
                adaptive[kappa,a,b,C,L].add(row)
                hits+=1
    for p in map(Fraction,("0","1/3","-2/5","3")):
        for row in permutations(range(1,15),4):
            x,y,z,w=row
            if (x+p)*(y+p)!=(z-p)*(w-p):
                continue
            U,V,A,B,C=vals(row,kappa)
            L=Fraction(U-V,1)+3*p
            assert xy_minus_zw(x,y,z,w)==-p*(U+V)
            if check(row,kappa,1,1,L):
                translated+=1


assert hits>10000 and translated>0
assert any(len(group)>=4 for group in adaptive.values())
# Inspect both parameter elimination branches on literal integer raw examples.
from sympy import Matrix, Poly, Symbol
lam=Symbol("lam")
def raw_eval(rows):
    return Matrix([(1,*r) for r in rows])

# Homogeneous retained pencil value a=b=1 is algebraically detected by
# a nonzero augmented minor on real private rows of A=B.
samples=[r for r in permutations(range(1,20),4) if vals(r,0)[2]==vals(r,0)[3]][:16]
assert len(samples)==16
X=raw_eval(samples)
r=X.rank()
piv=X.rref()[1]
mat=Matrix([[(lam*vals(row,0)[0]+vals(row,0)[1])*X[i,j] for j in piv]+[vals(row,0)[2]-lam*vals(row,0)[3]] for i,row in enumerate(samples)])
row_basis=mat.subs(lam,0).T.rref()[1]
assert len(row_basis)==r+1
P=Poly(mat[list(row_basis),:].det(),lam)
assert P.eval(1)==0 and P.eval(0)!=0

# Full raw evaluation rank on three actual same-score rows instead makes
# the parameter generic: any good small rational gives a consistent h.
subset=[(1,2,3,4),(2,1,3,4),(1,2,4,3)]
assert len({vals(row,0)[4] for row in subset})==1
X=raw_eval(subset)
chosen=2
Y=Matrix([[(chosen*vals(row,0)[0]+vals(row,0)[1])*v for v in [1,*row]] for row in subset])
assert X.rank()==Y.rank()==3
rhs=Matrix([vals(row,0)[2]-chosen*vals(row,0)[3] for row in subset])
sol,free=Y.gauss_jordan_solve(rhs)
sol=sol.subs({t:0 for t in free})
assert Y*sol==rhs
print("PASS:",hits,"adaptive true pencil rows,",translated,"translated equal-product rows, and both parameter branches")
