from fractions import Fraction as F
from itertools import product
from math import gcd, lcm

import sympy as sy

x,y,z,v=sy.symbols('x y z v')
# An exact genus-one two-orbit relative Runge relation, degree 3 in z
# as on the first projection. Neither fixed coefficient size nor a
# uniform point bound is asserted for its rescaled models.
A=sy.expand(z*z*v**3 - (1-v)**3 + 2*v**3)
assert sy.Poly(A,z,v).coeff_monomial(z*z*v**3)==1
assert sy.cancel(A.subs({z:y,v:1/(x+1)})-(y*y-x**3+2)/(x+1)**3)==0
def add(P,Q):
    if P is None:return Q
    if Q is None:return P
    x1,y1=P;x2,y2=Q
    if x1==x2 and y1==-y2:return None
    m=(y2-y1)/(x2-x1) if x1!=x2 else 3*x1*x1/(2*y1)
    x3=m*m-x1-x2
    return x3,m*(x1-x3)-y1
P=F(3),F(5)
rows=[]
Q=P
for _ in range(12):
    u,w=Q
    assert w*w==u**3-2 and u!=-1
    rows.append((u,w,1/(u+1)))
    Q=add(P,Q)
assert len(set(rows))==12
N=lcm(*(r.denominator for row in rows for r in row))
for i,j,k in rows:
    X,Y,V=(r*N for r in (i,j,k))
    assert all(q.denominator==1 for q in (X,Y,V))
    assert N*Y*Y==X**3-2*N**3 and (X+N)*V==N*N
print('relative Runge exact corner; scaled two-orbit fixture',len(rows),'integer points')

# The Mazur/torsion divisor construction with a nonzero order-2 class.
# C:y^2=x^3+x; D=3O; residual R=(0,0) from line y=x, and its
# other two intersections have polynomial x^2-x+1.
curve=y*y-x**3-x
H=(x*x+x+1-2*y)**3
assert sy.rem(sy.expand(x**3*H-(y-x)**6),curve,y)==0
assert H.subs({x:0,y:0})==1
assert sy.rem(H.subs(y,x),x*x-x+1,x)==0
# Recover the degree <= 4 affine representative promised by 2m.
mons=[x**i*y**j for i in range(5) for j in range(5-i)]
cc=sy.symbols('b0:'+str(len(mons)))
R=sy.Poly(sy.rem(sy.expand(sum(c*m for c,m in zip(cc,mons))-H),curve,y),x,y)
solution=next(iter(sy.linsolve(R.coeffs(),cc)))
free=set().union(*(q.free_symbols for q in solution))
Hlow=sy.expand(sum(q.subs({t:0 for t in free})*m for q,m in zip(solution,mons)))
assert sy.Poly(Hlow,x,y).total_degree()<=4
assert sy.rem(Hlow-H,curve,y)==0
print('nontrivial torsion secant: quotient, exact finite zero support, degree <=4 form')

# The local multiplicity of S=0 in the I2 line component, including
# the ramified case of a node on the moving line.
a,b,r,S,h=sy.symbols('a b r S h')
X=r-b*S/(a-b)
Y=S-X
q=sy.factor(X*X-X*Y+Y*Y-3*r*r)
assert sy.factor(sy.factor(q/S).subs(S,0)+3*r*(a+b)/(a-b))==0
f=lambda u:u**3-3*r*r*u
assert sy.factor(f(X)+f(Y)-S*q)==0
assert sy.factor(f(X)+f(Y)-S*S*(q/S))==0
print('I2 component node: exact h=S^2 D1 and nonzero derivative factor')

# Check the coefficient-uniform crossed primitive implication at a
# rational integral actual top. x,y here denote its actual differences.
count=maxratio=0
for a,b,c,d in ((1,2,3,5),(6,5,-3,7),(33,17,4,15),(-11,3,7,5)):
    Delta=abs(a*d-b*c)
    for x,y in product(range(-19,20),repeat=2):
        ell,M=abs(a*x+b*y),c*x+d*y
        if not ell:continue
        for k in (1,3,7):
            A=k*ell//gcd(ell,M)
            assert A*M % ell==0
            rho=ell//gcd(ell,A*Delta)
            assert gcd(x,y)%rho==0
            count+=1;maxratio=max(maxratio,rho)
assert count>10000 and maxratio>1
print('top-residual exact valuation tests',count,'largest nontrivial remainder',maxratio)
