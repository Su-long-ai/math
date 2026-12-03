#!/usr/bin/env python3
"""Exact nonexistence of positive one-place noncube sextics, v != 0 branch."""
import sympy as g

QQ = g.QQ
q = g.Rational
t, s, b, c, k, w, lam, L, j = g.symbols("t s b c k w lam L j")
u = k-c
S = 6*t**3 + b*t+c

# Reconstruct h from the leading five coefficients, independently of the
# field-trace formulas below. The coefficient of the new h_i is 12*18^2.
h = -18*t**5
for i in range(4, -1, -1):
    B0 = S*S+u*S+h+w
    E = g.Poly(4*h**3 + 3*S*B0**2 + lam*S**3, t)
    h -= g.expand(E.nth(10+i)/(12*18**2))*t**i

beta, gam = b/6, (s-c)/6
A = s+k/3+b*b/18-q(7,216)
B = -3*s+b/3-2*k+q(5,18)
field_equation = t**3+beta*t-gam
assert g.expand(g.rem(h+s/4, field_equation, t) -
                (A*t+B*(t*t+2*beta/3))) == 0

# Characteristic polynomial of H=A*t+B*(t*t+2*beta/3).
HH, AA, BB, bb, gg = g.symbols("HH AA BB bb gg")
P = g.Poly(g.resultant(t**3+bb*t-gg, HH-AA*t-BB*(t*t+2*bb/3), t), HH)
Q1 = (3*AA**2*bb-9*AA*BB*gg-BB**2*bb**2)/3
Q0 = (27*AA**3*gg+18*AA**2*BB*bb**2-27*AA*BB**2*bb*gg+
      2*BB**3*bb**3+27*BB**3*gg**2)/27
assert g.expand(P.as_expr()-(HH**3+Q1*HH-Q0)) == 0
specialize = {AA:A, BB:B, bb:beta, gg:gam}
R = s*s+(u-q(1,4))*s+w
R1 = g.Poly(q(3,16)*s*s+q(3,2)*s*R-Q1.subs(specialize), s)
R2 = g.Poly(3*s*R**2+(lam-q(1,16))*s**3-4*L+4*Q0.subs(specialize), s)
assert R1.degree() == 1 and R2.degree() == 3
W = g.solve(R1.nth(1), w)[0]

# b=0: by the constant H-coefficient, c=0 or one of A(0),B(0)=0.
assert g.expand(R1.nth(0).subs(b,0) -
                c*(36*k-5)*(72*k-7)/7776) == 0
rels = [R1.nth(0), R1.nth(1), R2.nth(1), R2.nth(2), R2.nth(3)]
G = g.groebner([v.subs({b:0,c:0}) for v in rels], w, k, lam, domain=QQ)
assert G.reduce(lam)[1] == 0
for kk in (q(7,72), q(5,36)):
    G = g.groebner([v.subs({b:0,k:kk}) for v in rels], w, c, lam, domain=QQ)
    assert tuple(G) == (1,)

# b != 0, L != 0 forces A(0) and B(0) both nonzero via R1(0).
A0, B00 = A.subs(s,0), B.subs(s,0)
assert g.expand(A0+B00/6-(2*b+1)**2/72) == 0
Cr = b*b/(54*j)-b*j/3
Kr = g.solve(A0-j*B00,k)[0]
assert g.cancel(R1.nth(0).subs({c:Cr,k:Kr})) == 0
N = [g.factor(z.subs(w,W)) for z in (R2.nth(1),R2.nth(2))]

# Exceptional j=-1/6 forces b=-1/2 and then k=1/18. But A0=B00=0.
exc = {b:-q(1,2),c:Cr.subs({b:-q(1,2),j:-q(1,6)})}
gcd = g.Poly(g.gcd(*(g.factor(z.subs(exc)) for z in N)), k, domain=QQ)
assert gcd.monic().as_expr() == (k*k-k/9+q(1,324))
assert A0.subs({b:-q(1,2),k:q(1,18)}) == 0
assert B00.subs({b:-q(1,2),k:q(1,18)}) == 0

# In the generic branch j(6j+1)b(2b+1)!=0, strip only the latter
# known nonzero factor where it occurs in the two numerators.
Pj = []
for f in N:
    n, den = g.cancel(f.subs({c:Cr,k:Kr})).as_numer_denom()
    assert set(z for z,_ in g.factor_list(den)[1]) <= {j,6*j+1}
    n = g.Poly(n,b,j,domain=QQ)
    assert [m for z,m in g.factor_list(n.as_expr())[1] if z==2*b+1] in ([4],[2])
    while n.rem(g.Poly(2*b+1,b,j,domain=QQ)).is_zero:
        n = n.exquo(g.Poly(2*b+1,b,j,domain=QQ))
    Pj.append(n.as_expr())
res = g.Poly(g.resultant(*Pj,j),b,domain=QQ)
P20 = res.exquo(g.Poly(b**14*(2*b+1)**16,b,domain=QQ)).clear_denoms()[1].primitive()[1]
assert P20.degree()==20 and int(P20.LC()) % 11 != 0
assert all(int(P20.eval(x)) % 11 for x in range(11))
print("Exact sextic v-nonzero exclusion passed; projective mod-11 obstruction.")
print("Degree-20 primitive resultant factor:",P20.as_expr())
