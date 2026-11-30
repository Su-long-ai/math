"""Exact Sylvester certificate for the flat constant reciprocal chart."""
import sympy as s

x, H, C, l, K, j, c, d = s.symbols("x H C l K j c d")

def residual(S, Z, coeff):
    F = (s.div(Z**3, S, x)[0]+coeff*S**2).expand()
    v2 = F.coeff(x,8)/3
    v1 = F.coeff(x,7)/3-v2**2
    V = x**3+v2*x*x+v1*x
    A = (F-V**3).expand()
    A = (A-A.coeff(x,6)*V**2).expand()
    A = (A-A.coeff(x,3)*V).expand()
    return (v2,v1), [A.coeff(x,i) for i in (5,4,2,1)]

S = x**3-j
Z = (x+l)*S+c*x*x+d*x
_, (f5,f4,f2,f1) = residual(S,Z,s.Rational(1,4))
assert s.expand(f5+(4*j+1)*l/2) == 0
assert s.expand(f4.subs({c:0,j:-s.Rational(1,4)})-3*l*l/4) == 0
assert s.expand(f4.subs({d:0,l:0})-c*(j-s.Rational(1,2))) == 0
assert s.expand(f2.subs({d:0,l:0,j:s.Rational(1,2)})-3*c*c/4) == 0
assert s.expand(f4.subs({d:0,j:-s.Rational(1,4)})-3*(l*l-c)/4) == 0
assert s.expand(f2.subs({d:0,j:-s.Rational(1,4),c:l*l})+l**4/2) == 0

S = x**3-3*H*x+H*(H+1)
Z = (x+l)*S+C*(x*x+x-2*H)
tops,(f5,f4,f2,f1) = residual(S,Z,K)
assert s.expand(tops[0]-l) == 0 and s.expand(tops[1]-C+2*H) == 0
assert s.expand(f5-(-3*C*H+2*H*(H+1)*l-3*H**2-2*K*l)) == 0
assert s.expand(f4.subs({l:0,C:-H})-3*H**3) == 0
C_star = (2*H*(H+1)*l-3*H**2-2*K*l)/(3*H)
A,B,G = [s.cancel((3*H)**d*f.subs(C,C_star)).expand()
         for d,f in zip((2,3,3),(f4,f2,f1))]
R1=s.cancel(s.resultant(A,B,K)/l**3).expand()
R2=s.cancel(s.resultant(A,G,K)/l**2).expand()
for R in (R1,R2):
    assert s.Poly(R,l,H,domain=s.ZZ).total_degree()>0
assert (s.degree(R1,l),s.degree(R2,l)) == (8,9)
P,Q = [s.Poly(R.subs(H,2),l,modulus=101) for R in (R1,R2)]
assert tuple(P.all_coeffs()) == (38,46,-26,20,49,29,35,-12,33)
assert tuple(Q.all_coeffs()) == (-24,-37,3,33,-28,8,27,12,-46,14)
assert (P.degree(), Q.degree()) == (8,9)
assert s.resultant(P,Q)%101 == 82
print("flat constant reciprocal exact and modular elimination: PASS")
