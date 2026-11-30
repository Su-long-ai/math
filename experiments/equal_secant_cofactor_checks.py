"""Exact algebra for local true cofactor, signed secant, and reverse orientation."""
from sympy import symbols, expand, factor
from fractions import Fraction
P,U,k,r= symbols('P U k r')
D=3*P*P+3*P*U+U*U+k
Knum=U*(3*P+(1+r)*U)
assert expand(D.subs({P:P+U,U:-U}, simultaneous=True)-D)==0
assert expand(Knum.subs({P:P+U,U:-U,r:1-r},simultaneous=True)+Knum)==0

P=(-12,20,22)
Q=(-19,16,27)
r=2
u=[y-x for x,y in zip(P,Q)]
Gs=[y**3-x**3 for x,y in zip(P,Q)]
Ks=[Fraction(a*(3*x+(1+r)*a),3*x*x+3*x*a+a*a) for x,a in zip(P,u)]
assert len(set(map(abs,P+Q)))==6 and all(Gs)
assert sum(Gs)==0 and sum(g*s for g,s in zip(Gs,Ks))==0
assert len(set(Ks))==3
assert Fraction(Gs[0],Gs[1])==(Ks[1]-Ks[2])/(Ks[2]-Ks[0])
for p,a,s in zip(P,u,Ks):
    z=Fraction(p,a)
    assert 3*s*z*z+(3*s-3)*z+s-1-r==0
print('true signed cofactor conservation and reversed parameter algebra pass')
