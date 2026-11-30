"""Exact unsheared pure-A_0=0 exclusion in the affine reciprocal stratum."""
import sympy as s

x, h, a, q, d, r, D = s.symbols("x h a q d r D")
S, T = x**3-h, a*x**2
P = s.Poly((x**3+s.Rational(1,4))*S**2 + 3*x*x*S*T + 3*x*T*T
           + s.div(T**3,S,x)[0], x)
Q = x*x+q*x+a+d*d+q*q
J0 = x**3+(a+d*d)*x
J = J0+(P.nth(6)-s.Poly(J0**3-3*d*d*Q**2*J0+2*d**3*Q**3,x).nth(6))/3
F = s.Poly(P.as_expr()-J**3+3*d*d*Q**2*J-2*d**3*Q**3,x)
assert F.degree() == 5
assert s.factor(F.nth(5)) == 3*d*d*(a+2*d*d-2*d*q+3*q*q)

def resid(i, scale):
    a0 = -d*d*(2-2*r+3*r*r)
    return s.cancel(F.nth(i).subs({a:a0,q:r*d})/scale).expand().subs(d**3,D)

u4 = 9*r**4-12*r**3+13*r**2-8*r+3
u5 = 9*r**4-9*r**3+6*r**2-4*r+2
F6 = 9*r**6-27*r**5+44*r**4-42*r**3+26*r*r-10*r+2
A = -r*(3*r-2)*h+2*r*(3*r*r-3*r+1)*D+(6*r*r-4*r+3)/4
B = -8*u4*h+8*r*u5*D+u4
assert s.expand(resid(4,d*d)-A) == 0
assert s.expand(resid(2,-d**4/4)-B) == 0
assert A.subs(r,0) == s.Rational(3,4)
M, rhs = s.linear_eq_to_matrix([A,B],h,D)
assert s.expand(M.det()-24*r*F6) == 0
MD = s.Matrix.hstack(M[:,0],rhs)
assert s.expand(MD.det()+3*(3*r*r-2*r+2)*u4) == 0
h0 = -(9*r**6-9*r**5+5*r**4-r+1)/(4*F6)
D0 = -(3*r*r-2*r+2)*u4/(8*r*F6)
assert s.cancel(A.subs({h:h0,D:D0})) == 0
assert s.cancel(B.subs({h:h0,D:D0})) == 0
U = 9*r**4-15*r**3+18*r*r-13*r+5
G = -3*(2*r*r-2*r+1)**2*(3*r*r-2*r+2)**2*(3*r*r-r+1)**3*U/(64*r*r*F6**2)
assert s.cancel(resid(1,d*d).subs({h:h0,D:D0})-G) == 0
assert s.expand(u4-(3*r*r-2*r+1)**2-(3*r*r-4*r+2)) == 0
assert s.expand(U-(3*r*r-5*r/2+1)**2-(23*r*r/4-8*r+4)) == 0
print("Affine reciprocal / unsheared pure-axis checks passed")
