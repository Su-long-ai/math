"""Exact finite-cubeclass certificate when normalized affine shear is 1."""
import sympy as s

x,k,h,a,b,l,q,K,U=s.symbols("x k h a b l q K U")
R,T=x**3-3*k*x-h,a*x*x+b*x-2*a*k
P=s.Poly(((x+l)**3+K)*R**2+3*(x+l)**2*R*T+3*(x+l)*T**2+s.div(T**3,R,x)[0],x)
Q=x*x+q*x+a-2*k+1+(q-l)*q
J0=x**3+l*x*x+(a-2*k+1)*x
J=J0+(P.nth(6)-s.Poly(J0**3-3*Q**2*J0+2*Q**3,x).nth(6))/3
F=s.Poly(P.as_expr()-J**3+3*Q**2*J-2*Q**3,x)
assert F.degree()==5
g=a*a*k*k+a*b*h+b*b*k
num=lambda z:s.cancel(z).as_numer_denom()[0]
X=[s.expand(F.nth(i).subs(K,U-h)) for i in range(5,-1,-1)]
U0=s.solve(X[0],U)[0]
Y=[s.cancel(z.subs(U,U0)) for z in X[1:]]
assert s.expand(s.diff(Y[0],b)-3*(k-1))==0

# k != 1; eliminate b before taking reduced numerators in the ambient chart.
b0=s.solve(Y[0],b)[0]
G,C3,C2,C1,C0=[s.factor(num(z.subs(b,b0)).subs(l,1)) for z in [g]+Y[1:]]
D=s.cancel(C2/(-3*(k-1)))
assert s.degree(D,h)==0 and s.expand(s.Poly(D,a).LC()-2*(k-1))==0
assert s.expand(s.Poly(G,h).LC()-4*a*a)==0
A=s.cancel(s.resultant(G,C3,h)/(16*(k-1)**2*a*a))
B=s.cancel(s.resultant(G,C1,h)/(144*(k-1)**4*a*a))
E=q-k-1
S=s.cancel(s.resultant(D,A,a)/(-512*(k-1)**3*E**11))
T=s.cancel(s.resultant(D,B,a)/(256*(k-1)**2*E**11))
sp=s.Poly(S,q); tp=s.Poly(T,q)
assert (sp.degree(),tp.degree())==(23,29)
assert s.gcd_list(sp.all_coeffs())==s.gcd_list(tp.all_coeffs())==1
sp=s.Poly(S.subs(k,2),q,modulus=101)
tp=s.Poly(T.subs(k,2),q,modulus=101)
assert (sp.degree(),tp.degree())==(23,29) and sp.resultant(tp)==43
assert s.expand(D.subs(q,k+1)-a*a*(k-1)*(2*a-3*k+3))==0
si={q:k+1,a:s.Rational(3,2)*(k-1)}
r=s.resultant(G.subs(si,simultaneous=True),C3.subs(si,simultaneous=True),h)
assert s.factor(r)!=0

# k = 1; g forces cube score at q=2. Otherwise solve f3 for b or use a known root.
YY=[s.factor(z.subs({k:1,l:1})) for z in Y]
assert s.diff(YY[0],h)==3*a
h0=s.solve(YY[0],h)[0]
G,C3,C2,C1,C0=[s.factor(z.subs(h,h0)) for z in [g.subs(k,1)]+YY[1:]]
assert s.factor(G.subs(q,2))==(a+b)**2
assert s.expand(C2+3*(q-2)*(-6*a*a*q+3*q**3-14*q*q+20*q-8)/4)==0
assert s.factor(s.diff(C3,b)+(q-2)*3*(2*a+2*q*q-5*q+2)/a)==0
bs=s.solve(C3,b)[0]
assert s.factor(s.resultant(num(G.subs(b,bs)),num(C2.subs(b,bs)),a))!=0
ab=-q*q+s.Rational(5,2)*q-1
assert s.factor(C2.subs(a,ab))==3*(q-2)**3*(12*q**3-12*q*q-3*q+4)/8
print("Mixed affine reciprocal normalized unit shear certificate passed")
