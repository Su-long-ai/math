"""Exact local algebra used for two-component pure cubic native fibres."""
import sympy as s
from itertools import product
assert [(m,n) for m,n in product(range(4),repeat=2) if m+2*n==3]==[(1,1),(3,0)]
r,p,q,l,d,h,R,S,T,k,b,e,f,g,L=s.symbols("r p q l d h R S T k b e f g L")
old=k*(T**2+p*R+q*S+d)+r*R**2+l*R+h
form=s.expand(old.subs(R,T-S))
A=form.coeff(T,2); B=form.coeff(T,1); C=form.coeff(T,0)
assert s.expand(A-k-r)==0 and s.expand(B-k*p+2*r*S-l)==0
# The exact compatibility is q*S=p*S-r*S**2/k+L*b/k**2.
C2=d*k-l*S+h+L*b/k
D=s.expand((p*k-2*r*S+l)**2-4*(k+r)*C2)
D=s.expand(D.subs(b,k*(e*S**2+f*S*k+g*k**2)).subs(L,r/e))
assert s.factor(D.coeff(S,2))==-4*r*k
assert s.expand(D.coeff(S,1)-4*k*(l-r*p-r*r*f/e-r*f/e*k))==0
# Parallel lower case: rewrite the true degree-two terms via T=R+c*k.
c,U,al,be,M,aa,s0=s.symbols("c U al be M aa s0", nonzero=True)
j0=s.symbols("j0",nonzero=True)
T0=R+c*k
pieces=k*(T0**2+U+q*c*k+d)+R*(U-q*R)/c+al*U+be*R+h
factor=k*T0**2+T0*(U+q*(c*k-R))/c+d*k+al*U+be*R+h
assert s.expand(pieces-factor)==0
# At moving lower branch k^3=4b versus actual Fermat infinity; discriminant cannot vanish at both.
ratio=s.symbols("ratio",nonzero=True)
m2inf= -ratio**2/3
m2branch= -(ratio**3+1)/(3*ratio)
assert s.factor(m2branch-m2inf)==-1/(3*ratio)
# Degenerate M=0 leading: j=k+T/d_A and M=sqrt(k)*m => next score coefficient.
ma=s.symbols("ma")
j=k+T/j0
ss=s.expand((j**3+3*j*k*ma**2-k**3)/4)
assert s.factor(ss.coeff(k,2)-s.Rational(3,4)*(T/j0+ma**2))==0
print("split infinity pattern, quadratic discriminant and moving branch jets verified")
