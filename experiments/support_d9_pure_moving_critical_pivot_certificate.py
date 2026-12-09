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

A,d,v=ring('d,v',D)
h=24-12*d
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

E=sum(Q.values())+2*(1-d)*sum(i*g for (i,),g in Q.items())
assert E.degrees()[1]==0
P,x=ring('d',D)
def c_v(g,j):
 return P({(i,):k for (i,v),k in g.items() if v==j})
E=c_v(E,0);a=c_v(F[(4,)],1);b0=c_v(F[(4,)],0)
assert (E.degree(),a.degree(),b0.degree())==(2,2,3)
assert E[(2,)]==D(-3)/2
def num(f):
 return f.numer
G=P.domain.zero
U=D.field.ring
Pterm=U.from_expr(S.Symbol('u'))
N=num(E.resultant(a)).gcd(num(E.resultant(b0)))
assert N==1
Q0=U.zero
for i in [3,2]:
 g=F[(i,)];V=g.degrees()[1]
 J=sum((c_v(g,j)*a**(V-j)*(-b0)**j for j in range(V+1)),P.zero).rem(E)
 r=E.resultant(J);Q0=Q0.gcd(num(r))

assert Q0==1
print('PASS: normalized Delta=24 moving pure cusp empty')
