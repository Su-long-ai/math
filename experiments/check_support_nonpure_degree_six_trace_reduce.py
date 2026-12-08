"""Exact normal-form checks for the remaining degree-six nonpure one-place quadric."""
from sympy import Poly, Rational as Q, expand, factor, symbols, solve, resultant
s,A,B,U,V,D,E,k,L,g,X=symbols("s A B U V D E k L g X")
Us=s+U
Vs=Q(2,3)*g*s+V
T=s-B
lam=s*s+D*s+E
C0=g*g*s/3
coef2=-A*A*Us**2/3-3*T*Us*Vs+A*Vs**2
norm=Us**3*(T*T+Q(2,27)*A**3)-A*T*Us**2*Vs+Q(2,3)*A*A*Us*Vs**2+T*Vs**3
want2=k-2*g*s*lam-g**4*s*s/3
want3=C0**3-g*g*s*C0**2+(k-2*g*s*lam)*C0-Q(16,27)*s**3-Q(4,3)*k*s-L-s*lam**2
eq2=Poly(coef2-want2,s)
eq3=Poly(norm+want3,s)
ds=-A*g/3-B+Q(3,2)*U-Q(5,27)*g**3
vs=U*g/3-(3*A+g*g)**2/81
es=(A*A*U/3-Q(2,3)*A*V*g-B*U*g-Q(3,2)*B*V+Q(3,2)*U*V)/g
ks=-A*A*U*U/3+3*B*U*V+A*V*V
red=lambda x: factor(x.subs({D:ds,V:vs,E:es,k:ks}, simultaneous=True).subs(V,vs))
assert all(red(eq2.nth(j))==0 for j in range(4))
assert red(eq3.nth(4))==0
q3=red(eq3.nth(3))
assert factor(q3.subs(A,-g*g/3)+Q(1,108)*(27*U*U+64))==0
q3x=factor(q3.subs(A,(X-g*g)/3))
assert factor(q3x.coeff(B) if q3x.is_Add else expand(q3x).coeff(B))==-X*X/(27*g)
# g=0: trace comparison gives V=-A²/9, U=-B, k=A⁵/81.
ng=norm.subs({g:0,V:-A*A/9,U:-B})
assert factor(ng - ((s-B)**5+Q(5,27)*A**3*(s-B)**3+Q(5,729)*A**6*(s-B)))==0
B2=-(4*A**3+64)/27
assert factor(B2**2+A**3*B2/9-Q(4,729)*A**6-Q(4,243)*A**5+Q(4,729)*(3*A**5-80*A**3-1024))==0
print({"trace": "PASS", "zero_X": "no real", "zero_g": "rational valuation obstruction",
       "remaining": "two exact reduced equations in U,X,g"})
