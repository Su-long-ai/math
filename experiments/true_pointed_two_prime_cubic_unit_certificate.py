"""Exact certificates for simultaneous two-inert-prime pure cubic unit roles.

The cube normal classification is over Q, with all relevant nonzero
minors <=16, so it also holds over every prime p>17. The integer
Nullstellensatz identities give the precise remaining finite bad primes.
"""
from itertools import product, combinations
from math import gcd,lcm
from functools import reduce
import sympy as s

vertices=list(product((-1,1),repeat=4))
def slice_types(count,require_noncentral):
    types=set()
    for pts in combinations(vertices,count):
        A=s.Matrix([list(e)+[1] for e in pts])
        basis=A.nullspace()
        req=range(5 if require_noncentral else 4)
        if not basis or any(all(v[i]==0 for v in basis) for i in req):
            continue
        assert len(basis)==1, (pts,basis)
        w=[int(x*lcm(*(y.q for y in basis[0]))) for x in basis[0]]
        g=reduce(gcd,w)
        b=[abs(x//g) for x in w]
        types.add(tuple(sorted(b[:4]))+(b[4],))
    return types

assert slice_types(4,True)=={(1,1,1,1,2),(1,1,1,2,1)}
assert slice_types(5,False)=={(1,1,1,1,0)}

m,u,v=s.symbols("m u v")
mons=lambda D:[m**a*u**b*v**c for a in range(D+1) for b in range(D-a+1) for c in range(D-a-b+1)]
mon6=mons(6)
rhs=s.Matrix([int(z==1) for z in mon6])
constants={1:15775710720,-1:43062259968}
for t,e,sg in product((1,-1),repeat=3):
    n=m+t*(u-v)+s.Rational(e,2)
    polys=[4*(u*u+u*v+v*v)+3,6*(m*m+u*u)+1,12*v*v+1-sg*(24*n*n+8),4*n**3+12*n-4*m**3-3*m]
    polys=[s.Poly(f,m,u,v).clear_denoms()[1].as_expr() for f in polys]
    pairs=[(f,j) for f in polys for j in mons(6-s.total_degree(f,m,u,v))]
    expansions=[s.Poly(f*j,m,u,v) for f,j in pairs]
    M=s.Matrix([[f.coeff_monomial(z) for f in expansions] for z in mon6])
    coef,params=M.gauss_jordan_solve(rhs)
    coef=[s.Rational(c.subs({p:0 for p in params})) for c in coef]
    d=lcm(*(c.q for c in coef))
    assert d==constants[sg]
    assert s.expand(sum(d*c*f*j for c,(f,j) in zip(coef,pairs)))==d

bad=set()
for d in constants.values():
    bad.update(s.factorint(d))
assert {p for p in bad if p>17 and p%12==5}==set()
print("cube slice types and eight exact degree-six integer certificates verified")
