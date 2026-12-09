import sympy as S
from sympy.polys.rings import ring
D=S.QQ.frac_field('a')
a=D.gens[0]; u=a**3
A,v=ring('v',D); C,s=ring('s',A)
l=-27*(u-1)**9*(u+1)**3/(u**5*(u+2)**3)
q=u+1/u
b=3*(u-1)**2/(u+2);c=b/u
r=s**3-3*s+C(A(q))
Z0=(-3*r+C(A(b)))*s+C(A(c))*(s*s-2)
d=-a-1/a
def ev(f,b):
 return sum((k*b**i for (i,),k in f.items()),A.zero)
rdp=ev(r.diff(s),d)
H=4*ev(Z0.diff(s),d)/rdp
Z=Z0-C(H/4)*r
F,rem=(4*(C(A(l))-Z**3)-C(v)*r**3).div(108*r)
assert rem==0
assert not ev(F,d)
Q=s**4
for i in (3,2,1,0):
 Q+=C((F-(s-C(A(d)))*Q**2).get((5+i,),A.zero)/2)*s**i
F=F-(s-C(A(d)))*Q**2
f4=F[(4,)]
assert f4.degrees()==(1,) and f4[(1,)]
ee=S.symbols('a')
from functools import reduce
def numerator(x):return S.Poly(x.numer.as_expr(),ee,domain=S.QQ).monic().as_expr()
def gcdlist(lst):return reduce(lambda x,y:S.Poly(S.gcd(x,y),ee,domain=S.QQ).monic().as_expr(), lst)
V0=-f4[(0,)]/f4[(1,)]

J=[numerator(ev0.evaluate(v,V0)) for (i,),ev0 in F.items() if i<4]
assert S.expand(gcdlist(J)-(ee**3-1)**5)==0
K=gcdlist([numerator(f4[(0,)]),numerator(f4[(1,)])])
assert K==ee**2+ee+1
print("PASS: moving pure cusp cannot have r(d)=0")
