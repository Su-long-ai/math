"""Exact certificate of finite cubeclasses in the unsheared mixed affine reciprocal."""
import sympy as s

x,k,h,a,b,q,K,U=s.symbols("x k h a b q K U")
R,T=x**3-3*k*x-h,a*x*x+b*x-2*a*k
P=s.Poly((x**3+K)*R**2+3*x*x*R*T+3*x*T**2+s.div(T**3,R,x)[0],x)
Q=x*x+q*x+a-2*k+1+q*q
J0=x**3+(a-2*k+1)*x
J=J0+(P.nth(6)-s.Poly(J0**3-3*Q**2*J0+2*Q**3,x).nth(6))/3
F=s.Poly(P.as_expr()-J**3+3*Q**2*J-2*Q**3,x)
assert F.degree()==5
g=a*a*k*k+a*b*h+b*b*k
num=lambda z:s.cancel(z).as_numer_denom()[0]

# The branch k=1; keep the original K here.
assert s.expand(F.nth(5).subs(k,1)-3*(3*q+1)*(q-1))==0
for q0 in [s.Integer(1),s.Rational(-1,3)]:
    Z=[s.factor(F.nth(i).subs({k:1,q:q0})) for i in [4,3,2,1,0]]
    assert s.expand(s.diff(Z[0],h)-a)==0
    h0=s.solve(Z[0],h)[0]
    A,B,C,D,E=[s.factor(z.subs(h,h0)) for z in [g.subs(k,1)]+Z[1:]]
    if q0==1:
        assert C==3*K*(a+1)**2
        assert B.subs(a,-1)==-K*(3*b+2)
        assert A.subs({a:-1,b:s.Rational(-2,3)})==s.Rational(25,9)-2*K/3
        assert E.subs({a:-1,b:s.Rational(-2,3),K:s.Rational(25,6)})!=0
    else:
        assert s.expand(s.diff(C,b)+8)==0
        b0=s.solve(C,b)[0]
        N=[num(z.subs(b,b0)) for z in [A,B,D,E]]
        R0=[s.resultant(N[0],z,K) for z in N[1:]]
        assert s.Poly(s.gcd_list(R0),a).monic().as_expr()==a*a

F0=[s.expand(F.nth(i).subs(K,U-h)) for i in range(5,-1,-1)]
a0=s.solve(F0[0],a)[0]
X=[s.cancel(z.subs(a,a0)) for z in F0[1:]]
b0=s.solve(X[0],b)[0]
Y3,Y2,Y1,Y0=[num(z.subs(b,b0)) for z in X[1:]]
G=num(g.subs(a,a0).subs(b,b0))
E1=-k+2*q-1
E2=-3*k+3*q*q-2*q+2
assert s.expand(s.Poly(Y2,h).nth(1)+3*E1*E2)==0
assert s.degree(Y2,h)==1
h0=s.solve(Y2,h)[0]

# Each denominator degeneration lets the degree-two residual solve U.
for z,z0,w,dg,rv,gg in [
    (q,(k+1)/2,k,2,-20,(k-1)**2),
    (k,(3*q*q-2*q+2)/3,q,1,-50,(q-1)**2*(3*q+1)),
]:
    g0,y3,y2=[s.cancel(p.subs(z,z0)) for p in [G,Y3,Y2]]
    lu=s.Poly(y2,U)
    assert lu.degree()==1 and s.degree(y2,h)==0
    assert s.Poly(s.gcd(lu.nth(1),lu.nth(0)),w).monic()==s.Poly(gg,w).monic()
    u0=s.solve(y2,U)[0]
    A,B=[num(p.subs(U,u0)) for p in [g0,y3]]
    a1,b1=[s.Poly(p.subs(w,2),h,modulus=101) for p in [A,B]]
    assert (s.degree(A,h),s.degree(B,h))==(dg,2)==(a1.degree(),b1.degree())
    assert a1.resultant(b1)==rv

G0,A,B=[num(p.subs(h,h0)) for p in [G,Y3,Y1]]
R1=s.cancel(s.resultant(G0,A,U)/(-9*(k-1)**2*E1**4*E2**2))
R2=s.cancel(s.resultant(G0,B,U)/(-81*(k-1)**4*E1**4*E2**2))
p1=s.Poly(R1,q);p2=s.Poly(R2,q)
assert (p1.degree(),p2.degree())==(32,36)
assert s.gcd_list(p1.all_coeffs())==s.gcd_list(p2.all_coeffs())==1
p1=s.Poly(R1.subs(k,2),q,modulus=101)
p2=s.Poly(R2.subs(k,2),q,modulus=101)
assert (p1.degree(),p2.degree())==(32,36)
assert p1.resultant(p2)==-48
print("Mixed unsheared affine reciprocal finite-cubeclass certificate passed")
