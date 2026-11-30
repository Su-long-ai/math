"""Exact resultant certificate for k=1 in the genuine affine reciprocal chart."""
import sympy as s

x,h,a,b,l,q,K,U=s.symbols("x h a b l q K U")
R,T=x**3-3*x-h,a*x*x+b*x-2*a
P=s.Poly(((x+l)**3+K)*R**2+3*(x+l)**2*R*T+3*(x+l)*T**2+s.div(T**3,R,x)[0],x)
Q=x*x+q*x+a-1+(q-l)*q
J0=x**3+l*x*x+(a-1)*x
J=J0+(P.nth(6)-s.Poly(J0**3-3*Q**2*J0+2*Q**3,x).nth(6))/3
F=s.Poly(P.as_expr()-J**3+3*Q**2*J-2*Q**3,x)
assert F.degree()==5
FF=[s.expand(F.nth(i).subs(K,U-h)) for i in range(5,-1,-1)]
assert s.diff(FF[0],U)==-2*l
U0=s.solve(FF[0],U)[0]
G=[s.cancel(f.subs(U,U0)) for f in FF[1:]]
num=lambda f:s.cancel(f).as_numer_denom()[0]
g=a*a+a*b*h+b*b
z=l*l-1
B=q-l-1
J1=3*q-l+1
C=l**3-3*l*l*q+3*l*l+4*l*q*q-4*l*q+l-3*q-1
h1=(l*l-4*l*q+2*l+3*q*q-2*q-1)/l
assert s.expand(s.diff(G[0],h)-3*(a-z))==0
assert s.cancel(G[0].subs(a,z)-3*B*C/(2*l))==0
h0=s.solve(G[0],h)[0]
assert s.cancel(h0-h1+B*C/(2*l*(a-z)))==0

# a != z, with q=l+1 or q different.
if s.cancel(h0.subs(q,l+1))!=2:
    raise AssertionError("cube-class specialization changed")
g0=num(g.subs(h,h0))
Y=[num(f.subs(h,h0)) for f in G[1:]]
assert s.expand(s.Poly(Y[1],b).nth(1)+24*l*(l-1)*(a-z)*B)==0
b0=s.solve(Y[1],b)[0]
Z=[num(f.subs(b,b0)) for f in [g0,Y[0],Y[2],Y[3]]]

def cert(A,B,var,spec=3,degree=None,expected=None):
    A0,B0=[s.Poly(f.subs(l,spec),var,modulus=101) for f in [A,B]]
    assert (A0.degree(),B0.degree())==degree==(s.degree(A,var),s.degree(B,var))
    assert A0.resultant(B0)==expected

# J1=0: two fixed residuals in a already give a nonzero polynomial in l.
AJ,BJ=[num(f.subs(q,(l-1)/3)) for f in Z[:2]]
cert(AJ,BJ,a,degree=(4,2),expected=-26)

# C=0 with a != z: replace h by h1 first to remove the artifact.
CY=[s.cancel(f.subs(h,h1)) for f in [g]+G[1:]]
cb=s.solve(CY[2],b)[0]
CR=[num(f.subs(b,cb)) for f in CY]
cert(C,s.resultant(CR[0],CR[1],a),q,degree=(2,20),expected=5)

# a=z, q != l+1: C=0; f2 sets h=b+function(l,q).
A=[s.factor(f.subs(a,z)) for f in [g]+G[1:]]
ha=s.solve(A[2],h)[0]
assert s.cancel(s.diff(ha,b)-1)==0
ga=s.cancel(A[0].subs(h,ha))
assert s.expand(s.Poly(ga,b).LC()-l*l)==0
AR=[num(f.subs(h,ha)) for f in A]
cert(C,s.resultant(AR[0],AR[1],b),q,degree=(2,10),expected=-28)

# a=z, q=l+1: either h=2 (cube), or another forced b and a nonzero f0.
AZ=[s.factor(f.subs(q,l+1)) for f in A]
assert s.expand(AZ[1]-(h-2)*(3*b-2*l**3+2))==0
bz=2*(l**3-1)/3
hz=s.solve(AZ[0].subs(b,bz),h)[0]
assert s.cancel(AZ[-1].subs(b,bz).subs(h,hz))!=0

# Generic complement. Exact quotients; the finite-field computation is
# only a witness to the characteristic-zero resultant being nonzero.
R1=s.cancel(s.resultant(Z[0],Z[1],a)/(-1048576*(l-1)**8*J1**2*B**10*C**4))
R2=s.cancel(s.resultant(Z[0],Z[2],a)/(-3131031158784*(l-1)**14*J1**4*B**10*C**4))
assert s.gcd_list(s.Poly(R1,q).all_coeffs())==s.gcd_list(s.Poly(R2,q).all_coeffs())==1
cert(R1,R2,q,degree=(24,29),expected=-3)
print("Mixed affine reciprocal normalized unit field certificate passed")
