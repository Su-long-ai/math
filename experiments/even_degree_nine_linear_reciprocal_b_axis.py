"""Exact resultant certificate on B_0=0; depends only on fixed symbolic formulas."""
import sympy as s

x,h,b,l,q,K,U=s.symbols("x h b l q K U")
R,T=x**3-h,b*x
P=s.Poly(((x+l)**3+K)*R**2+3*(x+l)**2*R*T+3*(x+l)*T**2+s.div(T**3,R,x)[0],x)
Q=x*x+q*x+1+(q-l)*q
J0=x**3+l*x*x+x
J=J0+(P.nth(6)-s.Poly(J0**3-3*Q**2*J0+2*Q**3,x).nth(6))/3
F=s.Poly(P.as_expr()-J**3+3*Q**2*J-2*Q**3,x)
assert F.degree() == 5
f=[s.expand(F.nth(i).subs(K,U-h)) for i in range(5,-1,-1)]
assert f[0] == 3*l*l-12*l*q-2*l*U+4*l+9*q*q-6*q+6
U0=(l*(3*l-12*q+4)+9*q*q-6*q+6)/(2*l)
G=[s.cancel(z.subs(U,U0)) for z in f[1:]]
assert s.diff(G[0],b) == -3
b0=s.cancel((G[0]+3*b)/3)
assert b0.subs(l,1).factor() == 2*(q-1)**3
A,B,C=[s.cancel(z.subs(b,b0))*m for z,m in zip(G[1:4],[4*l*l,4*l,4])]
A,B,C=[s.cancel(z) for z in [A,B,C]]
assert s.factor(s.Poly(A,h).LC()) == -12*l*l*(l-1)*(l+1)
assert s.factor(B.subs(l,1)) == -9*(q-1)**4
assert s.Poly(B.subs(l,-1),h).LC() == 48*q
assert B.subs({l:-1,q:0}) == 39
P1=s.cancel(s.resultant(A,B,h)/(36*l*l*(l-1)))
P2=s.cancel(s.resultant(A,C,h)/(-36*l*l))
p1=s.Poly(P1,q);p2=s.Poly(P2,q)
assert (p1.degree(),p2.degree()) == (8,10)
assert s.gcd_list(p1.all_coeffs()) == s.gcd_list(p2.all_coeffs()) == 1
ap=s.Poly(P1.subs(l,3),q,modulus=101); bp=s.Poly(P2.subs(l,3),q,modulus=101)
assert ap.all_coeffs()==[-14,-27,-29,34,10,31,-30,23,-10]
assert bp.all_coeffs()==[-45,37,22,-48,-30,-39,9,40,50,10,-37]
assert ap.resultant(bp) == -14
print("Pure B_0=0 affine reciprocal finite-cubeclass certificate passed")
