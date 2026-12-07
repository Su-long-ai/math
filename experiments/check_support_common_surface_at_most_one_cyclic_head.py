#!/usr/bin/env python3
"""Two independent exact algebra checks for the common-surface cyclic gate."""
from sympy import Poly, Rational, expand, factor, gcd, groebner, symbols
r,a,y,w = symbols("r a y w")
# Mutually singleton case: divided difference of leading fifth powers.
q=Poly(expand(((r+a)**5-r**5)/a),r,a)
assert q.total_degree()==4
qr=Poly(q.as_expr().subs(a,1),r)
assert qr.degree()==4 and gcd(qr,qr.diff()).degree()==0

# Distinct-base-pole external case: literal leading score and two derivatives.
f1=expand((1-y-w)**3+y**3+w**3)
f2=2*y**3+(1-2*y)*w**2
f3=5*y**3+w*(1-2*y)**2-y*w**2
assert list(groebner([f1,f2,f3],w,y,domain="QQ"))==[1]
# The same formulas follow directly from the homogeneous y(A) and w(A)
# at A=1 on the asymptotic branch, with the x-coordinate kept fixed.
Y=y*a*a
W=a-(1-y-w)-Y
S=expand(Y**3+W**3)
assert expand(S.diff(a).subs(a,1)/3-f2)==0
assert expand(S.diff(a,2).subs(a,1)/6-f3)==0
print("mutual-singleton square obstruction and distinct-pole leading ideal verified")
