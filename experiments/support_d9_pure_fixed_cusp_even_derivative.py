import time
import sympy as S
from sympy.polys.rings import ring
D=S.QQ.frac_field('u')
u=D.gens[0]
R,s=ring('s',D)
p=D(-3);q=u+1/u; b=3*(u-1)**2/(u+2); c=b/u
r=s**3+p*s+q
l=-27*(u-1)**9*(u+1)**3/(u**5*(u+2)**3)
Z=(-3*r+b)*s+c*(s*s-2)
f,rr=(4*(l-Z**3)).div(r)
assert rr==0

A,h,v=ring('h,v',D)
d=A.one
C,t=ring('t',A)
r=C(dict((i,A(a)) for i,a in r.items()))
Z=C(dict((i,A(a)) for i,a in Z.items()))-A(h/4)*r
F,rem=(4*(C(A(l))-Z**3)-C(v)*r**3).div(108*r)
assert rem==0
Q=t**4
for i in (3,2,1,0):
 F0=F-(t-C(d))*Q**2
 Q+=C(F0.get((i+5,),A.zero)/2)*t**i
F=F-(t-C(d))*Q**2

E=sum(Q.values())
P,x=ring('h',D)
def c_v(g,j):
 return P({(i,):k for (i,v),k in g.items() if v==j})
a=c_v(E,1);b0=c_v(E,0)
assert a== (x-12)/1728
# h=12 pivot was independently excluded by previous Delta=24 check.
U=D.field.ring
V0=U.zero
J={}
for (i,),g in sorted(F.items(),reverse=True):
 V=g.degrees()[1]
 J[i]=sum((c_v(g,j)*a**(V-j)*(-b0)**j for j in range(V+1)),P.zero)
 while J[i]:
  q0,er=J[i].div(x-12)
  if er:break
  J[i]=q0

for i in [3,2]:
 v0=J[4].resultant(J[i])
 V0=V0.gcd(v0.numer)


U=S.Symbol('u')
K=12*U**4-16*U**3-48*U**2+24*U+1
assert S.Poly(V0.as_expr(),U).monic()==S.Poly((U-1)**20*K*K,U,domain=S.QQ).monic()
assert K.coeff(U,4)%5
assert all(K.subs(U,j)%5 for j in range(5))
print("PASS: rational pure fixed cusp cannot also have r'(d)=0")
