"""Exact quotient span, fixed-score cyclic parametrization and immersion checks."""
import sympy as s

u, h, j, c, d, sig, ell, L = s.symbols("u h j c d sig ell L")
C = u**3 - 3*h*u - j
R = c*u**2 + d*u - 2*c*h
S = sig*C
Z = (u + ell)*S + R
G = c*c*h*h + c*d*j + d*d*h
rem = s.rem(R**3 - L, C, u).expand()
assert s.expand(rem.coeff(u, 2) - 3*c*G) == 0
assert s.expand(rem.coeff(u, 1) - 3*d*G) == 0
# Compute the polynomial quotient before imposing R^3 = L modulo C.
p = (s.div(Z**3-L, S, u)[0] + S*S/4).expand()
for basis, degree in ((S**3, 9), (Z**2, 8), (S*Z, 7), (S**2, 6),
                      (Z, 4), (S, 3)):
    basis = basis.expand()
    p = (p - s.cancel(p.coeff(u, degree)/basis.coeff(u, degree))*basis).expand()
assert p.coeff(u, 5) == 0
assert p.coeff(u, 2) == 0
assert s.expand(p.coeff(u, 1) - 3*G) == 0

a, x, J, e = s.symbols("a x J e")
P = 4*e*x**3 + (1+4*J+12*e)*x**2 + 12*(J+e)*x + 12*J+4*e
double = (P.subs(x, a), P.diff(x).subs(x, a))
det = s.det(s.Matrix(double).jacobian((J, e)))
assert s.factor(det) == 16*(a+1)**2*(a*a+4*a+6)
ja = -a*(a-2)/(4*(a*a+4*a+6))
ea = -3*a*(a+2)/(4*(a+1)**2*(a*a+4*a+6))
b = (2-a*a)/(a*(a+2))
assert s.cancel(P.subs({J: ja, e: ea})-4*ea*(x-a)**2*(x-b)) == 0
assert s.diff(ja*ea**3, a).subs(a, 1) != 0

J0, e0, b0 = (z.subs(a, 1) for z in (ja, ea, b))
U, V = J0+e0, J0+e0*b0
assert (J0, e0, U, V) == tuple(map(s.Rational, ("1/44","-9/176","-5/176","1/176")))
assert 1-J0/e0 == s.Rational(13,9)
for i in (U, V):
    assert s.gcd(u**3-i, 3*u*u) == 1
assert s.gcd(u**3-U, u**3-V) == 1
print("exact noncube quotient span, cyclic genus-two equation and variable immersive contact: PASS")

# Lagrange coefficient test in the actual reciprocal functional.
rv = (s.Integer(-2), s.Integer(1), s.Integer(5))
vv = s.prod(u-r for r in rv)
ww = u**3 + 4*u + 4
inv = s.invert(ww, vv, u)
node_sum = sum(1/(ww.subs(u,r)*s.diff(vv,u).subs(u,r)) for r in rv)
assert node_sum == s.Poly(inv,u).coeff_monomial(u**2) != 0
vv, ww = u**3-U, u**3-V
assert s.degree(s.invert(ww,vv,u),u) == 0
print("nonflat Abel-Jacobi reciprocal and flat cyclic check: PASS")
