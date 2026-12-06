"""Actual four raw curvatures; moving multiquadratic filter and its elliptic quotient over Q."""
from fractions import Fraction as Q
from sympy import symbols, Poly, resultant, discriminant, factor_list, primerange, sqrt_mod
from math import gcd,prod
u,X,V=symbols('u X V')
a,b,c,e=2,3,5,7
# phi=1+sqrt(a)+sqrt(b); R(theta)=2e+16ec phi^2/(phi^2-c)^2
A=(u-1)**4-2*(a+b)*(u-1)**2+(a-b)**2
G=Poly(resultant(A,(X-2*e)*(u*u-c)**2-16*e*c*u*u,u),X).primitive()[1]
assert G.degree()==4 and discriminant(G.as_expr(),X)!=0
F=sum(co*(V**4+e*e)**i[0]*V**(2*(4-i[0])) for i,co in G.terms())
FP=Poly(F,V)
assert FP.degree()==16 and FP.is_irreducible
z=Q(405,77)
P,Z,T,W=((3,13),(6,16),(4,10),(9,15))
f=lambda x:x**3+2*x
g=lambda E:f(E[0])-f(E[1])
C=lambda E:Q(g(E),(E[0]-E[1])**2)
cp,cz,ct,cw=map(C,(P,Z,T,W))
assert g(P)-g(Z)==g(T)-g(W) and z==(cp-cz)*(ct-cw)/((cp-ct)*(cz-cw))
def val(poly,rat):
 return sum(Q(int(co))*rat**i[0] for i,co in poly.terms())
for i in range(-3,4):
 t=z+i
 assert val(FP,t)==t**8*val(G,(t**4+e**2)/t**2)
# Good finite-field roots of F necessarily split all four characters. The first check also
# treats the empty-root assertion at nonsplitting p (not only known split primes).
bad=abs(int(discriminant(FP.as_expr(),V))*int(FP.LC())*2*a*b*c*e)
cnt=0; split=0; examples=[]
for p in primerange(11,800):
 if bad%p==0:continue
 coeffs=[int(x)%p for x in FP.all_coeffs()]
 def ev(v):
  s=0
  for k in coeffs:s=(s*v+k)%p
  return s
 roots={v for v in range(p) if ev(v)==0}
 fully=all(pow(m,(p-1)//2,p)==1 for m in (a,b,c,e))
 assert len(roots)==(16 if fully else 0)
 cnt+=1
 if fully:
  split+=1
  aa,bb,cc,dd=[sqrt_mod(m,p) for m in (a,b,c,e)]
  built=set()
  for l in (-1,1):
   for k in (-1,1):
    phi=(1+l*aa+k*bb)%p
    for j in (-1,1):
     for h in (-1,1):
      built.add((h*dd*(phi+j*cc)*pow((phi-j*cc)%p,-1,p))%p)
  assert built==roots
  if len(examples)<3:
   raw=(z.numerator*pow(z.denominator,-1,p))%p
   examples.append((int(p),min((rx-raw)%p for rx in roots)))
print('quartic=',G.as_expr(),'degree 16 irreducible; checked',cnt,'good primes;',split,'split examples (q,shift)',examples)
