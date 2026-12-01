#!/usr/bin/env python3
"""Finite exact checks of the rooted, fiber and filtered-basis identities."""
from itertools import combinations, product
from collections import defaultdict
from random import Random
import sympy as s
rr=Random(961831)
def val(P,x):return sum(c*x**i for i,c in enumerate(P))
def fixed_tests():
    counts=[0]*3
    for P in [[0,0,0,1],[4,-7,3,2]]:
        M,L=19,5
        S=list(product(range(L),repeat=3))
        for d in [(1,7,31),(2,9,23),(9,15,24),(1,2,3),(21,61,65)]:
            table=defaultdict(dict)
            for x in range(1,M+1):
                for z in S:
                    b=val(P,x)-sum(t*c for t,c in zip(z,d))
                    table[b].setdefault(x,z)
            for b,vals in sorted(table.items(),key=lambda z:-len(z[1]))[:22]:
                for xyz in combinations(vals,2):
                    x,y=xyz; v=[a-b for a,b in zip(vals[x],vals[y])]
                    N=val(P,x)-val(P,y)-d[0]*v[0]-d[1]*v[1]
                    if v[2]:
                        assert N and N%d[2]==0 and N//d[2]==v[2]
                        counts[0]+=1
                for k in [2,3]:
                    for xs in combinations(vals,k+2):
                        zs=[vals[x] for x in xs];offs=3-k
                        A=s.Matrix([[1]+list(z[offs:]) for z in zs])
                        ns=A.T.nullspace()
                        if len(ns)!=1 or min(abs(j) for j in ns[0])==0:continue
                        lam=ns[0];Y=s.Matrix([val(P,x)-sum(d[i]*z[i] for i in range(offs)) for x,z in zip(xs,zs)])
                        assert lam.dot(Y)==0
                        sol=A[:-1,:].inv()*Y[:-1,:]
                        assert tuple(sol[1:])==d[offs:] and sol[0]==b
                        counts[k-1]+=1
    assert min(counts)>0,counts
    print('nonzero two-frozen divisor identities, one-frozen general circuits, unfrozen general circuits:',counts)
def change_basis():
    num=0
    for W in (3,5,6,9):
        x,j,k=s.symbols('x j k')
        pp=2*x**3-3*x**2+17*x+11
        basis=sorted((h,e,i) for h in range(W//3+1) for e in range(W//3+1) for i in range(W+1) if i+3*h+3*e<=W)
        S=sum(h for h,e,i in basis)
        for d1,d2,d3 in [(5,7,11),(6,35,-5),(9,-4,19)]:
            i0=(pp-d2*j-d3*k)/d1
            polys=[s.Poly((i0**h)*(k**e)*(x**i),j,k,x) for h,e,i in basis]
            mat=s.Matrix([[p.coeff_monomial(z) for p in polys] for z in basis])
            assert mat.det()==(-s.Rational(d2,d1))**S
            num+=1
    print('exact filtered determinant changes, W up to 9:',num)
if __name__=='__main__':fixed_tests();change_basis()
