"""Exact critical-branch and Picard-lattice checks for shifted chord profiles."""
import sympy as s
from itertools import product
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ

x,y,K=s.symbols('x y K')
v_list = [(1,2,3), (1,-2,3), (-1,-2,-3), (2,3,-5)]
for v,(kappa, S) in product(v_list,[(0,11),(1,11),(-3,17)]):
    a,b,c=v
    z=(S-a*x-b*y)/c
    F=x**3+y**3+z**3+kappa*(x+y+z)
    F=s.expand(F)
    H=s.expand(s.det(s.hessian(F,(x,y))))
    gx,gy=s.diff(F,x),s.diff(F,y)
    G=s.groebner([gx,gy,F-K],x,y,K)
    pk=[s.Poly(g.as_expr(),K) for g in G.polys if g.as_expr().free_symbols=={K}]
    assert len(pk)==1 and pk[0].degree()==4 and s.gcd(pk[0],pk[0].diff()).degree()==0
    assert list(s.groebner([gx,gy,H],x,y))==[1]
    infinity=s.Poly(x**3+y**3+((-a*x-b*y)/c)**3,x,y)
    p=s.Poly(infinity.as_expr().subs(y,1),x)
    assert p.degree()==3 and s.gcd(p,p.diff()).degree()==0
    assert all(h.degree()==3 for h,m in p.factor_list()[1])
    if kappa==0:
        sq=[]
        for e1,e2 in product([1,-1],repeat=2):
            crit=sum(e*wi*s.sqrt(s.Rational(wi,3)) for e,wi in zip([1,e1,e2],v))
            sq.append(s.expand(crit**2))
        assert all(t!=0 for t in sq)
        assert all(s.simplify(3*t*root/S**3-1)==0
                   for t,root in zip(sq,[s.simplify(S**3/(3*t)) for t in sq]))
        assert all(s.simplify(pk[0].as_expr().subs(K,S**3/(3*t)))==0 for t in sq)
    print(v,kappa,"four distinct ordinary nodal values")
# Walsh-square moments uniquely recover the three normal coefficient cubes.
d1,d2,d3=s.symbols("d1 d2 d3")
cs=[d1+e2*d2+e3*d3 for e2,e3 in product([1,-1],repeat=2)]
A,B,C=[d*d for d in (d1,d2,d3)]
S1,S2,S3=A+B+C,A*B+B*C+C*A,A*B*C
for j,form in enumerate([S1,S1**2+4*S2,S1**3+12*S1*S2+48*S3],1):
    assert s.expand(sum(t**(2*j) for t in cs)/4-form)==0
# Picard presentation: H,E11,E12,E13,E21,E22,E23,E31,E32,E33.
rel=[]
for i in range(3):
    for j in range(2):
        row=[0]*10
        row[1+3*i+j],row[2+3*i+j]=1,-1
        rel.append(row)
line=[0]*10
line[0]=1
for i in range(3): line[1+3*i]=-1
rel.append(line)
sn=smith_normal_form(s.Matrix(rel),domain=ZZ)
assert [abs(sn[i,i]) for i in range(7)]==[1]*7
print("degree-three infinity, split rank-three Picard lattice, all checks passed")
