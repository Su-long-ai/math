"""Symbolic checks on the true pure mixed tail-known H,V phase."""
from fractions import Fraction as F
import sympy as s
a,b,c,d,x,y,r,rj,rk,alpha,Ai,Aj,Ak=s.symbols("a b c d x y r r_j r_k alpha A_i A_j A_k")
Q=lambda x,y:x*x+x*y+y*y
def N(c,d,x,y): return (c-d)*Q(x,y)-(x-y)*Q(c,d)
def D(c,d,x,y): return (x-c)*Q(y,d)-(y-d)*Q(x,c)
pole=b+alpha-Aj
assert s.Poly(D(Ak,b,alpha,pole),b).nth(2)==3*(alpha-Ak)
assert s.expand(s.Poly(N(Ak,b,alpha,pole),b).nth(2)-(2*Ak+Aj-3*alpha))==0
assert s.expand(Q(alpha,alpha-(c-d))-Q(c,d)-3*(alpha-c)*(alpha+d))==0
pol=s.Poly(s.div(r*(x**3-y**3-c**3+d**3),x-y-r,y)[0],y)
assert pol.nth(2)==r and s.expand(pol.nth(1)-r*(x-r))==0

# Exact shared-root resultant, and the fixed-S divisor encoding.
core=a*a*(c-d)-a*(2*c*d+d*d)+2*c**3+c*d*d
res=3*(a-c)*(a-d)**2*(a+d)*(c-d)*core
assert s.expand(s.resultant(N(a,b,c,d),D(a,b,c,d),b)-res)==0
U=a+d+4*c; V=a+d-2*c; H=a-d
S=a**3-c**3+d**3
assert s.rem(3*U*H**2-V*(U**2+U*V+V**2),core,c).expand()==0
form=U**4+33*U**3*V+75*U**2*V**2+71*U*V**3+36*V**4
assert s.rem(216*S*U-form,core,c).expand()==0

E=(12,127,34,79); Z=(230,86,243,107)
x,y,u,v=E; a,b,c,d=Z
lev=lambda R:R[0]**3-R[1]**3-R[2]**3+R[3]**3
assert lev(E)==lev(Z)==-1592920
j=x-y;k=u-v;r=a-b;s0=c-d
DU=x**3-y**3-a**3+b**3; DL=u**3-v**3-c**3+d**3
assert DU==DL and j!=r and k!=s0
H=DU*(F(r,j-r)+F(k,k-s0))
assert H==DU*F(r,j-r)+DL*F(s0,k-s0)+DL
print("pure mixed literal H, generic shared-tail pole coefficients, and exact resultant divisor package")
