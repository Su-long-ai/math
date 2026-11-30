"""Exact resultant certificate for the sheared A_0=0 affine reciprocal."""
import sympy as s

x,h,a,l,q,K,U=s.symbols("x h a l q K U")
R,T=x**3-h,a*x*x
P=s.Poly(((x+l)**3+K)*R**2+3*(x+l)**2*R*T+3*(x+l)*T**2+s.div(T**3,R,x)[0],x)
Q=x*x+q*x+a+1+(q-l)*q
J0=x**3+l*x*x+(a+1)*x
J=J0+(P.nth(6)-s.Poly(J0**3-3*Q**2*J0+2*Q**3,x).nth(6))/3
F=s.Poly(P.as_expr()-J**3+3*Q**2*J-2*Q**3,x)
assert F.degree() == 5
f=[s.expand(F.nth(i).subs(K,U-h)) for i in range(5,-1,-1)]
assert f[0] == 3*a+3*l*l-12*l*q-2*l*U+4*l+9*q*q-6*q+6
U0=(3*a+3*l*l-12*l*q+4*l+9*q*q-6*q+6)/(2*l)
G=[s.cancel(z.subs(U,U0)) for z in f[1:]]
as_=l*l-1
C=4*l**3*q-4*l**3-7*l*l*q*q+10*l*l*q-l*l+4*l*q**3-8*l*q*q+3*q*q-2*q+1
h1=(2*a+l*l-8*l*q+4*l+6*q*q-4*q+3)/(2*l)
assert s.expand(s.diff(G[0],h)-3*(a-as_))==0
assert s.cancel(G[0].subs(a,as_)-3*C/(2*l))==0
h0=s.solve(G[0],h)[0]
assert s.cancel(h0-h1+C/(2*l*(a-as_)))==0

num=lambda y:s.cancel(y).as_numer_denom()[0]
E0,E1,E2,E3=[num(z.subs(h,h0)) for z in G[1:]]
assert s.Poly(E1,a).LC()==6 and s.degree(E1,a)==4
R1=s.cancel(s.resultant(E0,E1,a)/(-864*l*l*C))
R2=s.cancel(s.resultant(E0,E3,a)/(-128*l**7*C*C))
assert s.degree(R1,q)==17 and s.degree(R2,q)==24
assert s.gcd_list(s.Poly(R1,q).all_coeffs())==1
assert s.gcd_list(s.Poly(R2,q).all_coeffs())==1

C0,C1=[num(z.subs(h,h1)) for z in G[1:3]]
S1=s.resultant(C0,C1,a)
assert s.degree(S1,q)==12
T0,T1=[num(z.subs(a,as_)) for z in G[1:3]]
S2=s.resultant(T0,T1,h)
assert s.degree(S2,q)==5
assert s.degree(T0,h)==s.degree(T1,h)==1
assert s.factor(s.Poly(T0,h).LC())==8*l*l*(-l**3+3*q-2)
assert s.factor(s.Poly(T1,h).LC())==12*l*(l-1)*(-l+2*q-1)

def specialize(z):
    return s.Poly(z.subs(l,3),q,modulus=101)
for A,B,deg_a,deg_b,value in [(R1,R2,17,24,25),(C,S1,3,12,-22),(C,S2,3,5,-9)]:
    A=specialize(A)
    B=specialize(B)
    assert (A.degree(),B.degree())==(deg_a,deg_b)
    assert A.resultant(B)==value
print("Pure A_0=0 sheared affine reciprocal finite-cubeclass certificate passed")
