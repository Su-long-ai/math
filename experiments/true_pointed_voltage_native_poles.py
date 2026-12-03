"""Exact symbolic regression for actual two-axis B04/B09 companion Gram."""
import sympy as s

a,x,y,z,k,Y,Z=s.symbols("a x y z k Y Z")
Q=lambda u,v:u*u+u*v+v*v+k
P=lambda u:u**3+k*u
z0=x+y-a
t=P(x)+P(y)-P(a)-P(z)
H=z0-z
L=(x-z)*Q(-y,-a)-(a-y)*Q(x,z)
M=(x+y)*Q(-a,z)-(a+z)*Q(-y,x)
lam=Q(-y,-a)/Q(x,z)-(a-y)/(x-z)
mu=Q(-a,z)/Q(-y,x)-(a+z)/(x+y)
zet=(a-y)*t/H
th=lam/mu
assert s.cancel(th-L*(x+y)*Q(-y,x)/((x-z)*Q(x,z)*M))==0
assert s.expand(t.subs(z,z0)+3*(x-a)*(y-a)*(x+y))==0
assert s.expand(Q(-y,-a)-Q(x,z0)-3*(a-x)*(x+y))==0
assert s.expand(Q(-a,z0)-Q(-y,x)-3*(x-a)*(y-a))==0
assert s.limit(zet/z**2,z,s.oo)==a-y
assert s.factor(s.limit(th*z**3,z,s.oo)-(a-y)*Q(-y,x))==0

N=a*a*x+a*a*y-a*k-a*x*x+2*a*x*y+k*x+2*k*y+x*x*y+2*y**3
formula=3*(x-a)*(y-a)*(a+x)**2*(x+y)*N
assert s.expand(s.resultant(L,M,z)-formula)==0
assert s.Poly(s.discriminant(M,z),y).LC()==1
assert s.expand(s.Poly(M.subs(z,x),y).coeff_monomial(y**2)+a+x)==0
assert s.Poly(L.subs({z:Z,y:Y}),Y).coeff_monomial(Y**2)==x-Z
assert s.Poly(M.subs({z:Z,y:Y}),Y).coeff_monomial(Y**2)==-a-Z
print("exact B04/B09 poles, resultant, and competing-row coefficient checks passed")
