import sympy as s
a,L,l,X,h,b,d,k=s.symbols('a L l X h b d k')
C=2*a*L+a*a-1
D=3*a*L*L+3*a*a*L+a**3-1
assert s.expand(C.subs(L,l-a/2)+1-2*a*l)==0
assert s.expand(D.subs(L,l-a/2)+1-3*a*l*l-a**3/4)==0
assert s.expand(4*a*(D+1)-3*(C+1)**2-a**4)==0
f=lambda x:x**3+k*x
assert s.expand(f(b+(L+a)*d)-f(b+L*d)-f(b+d)+f(b)
                -D*d**3-3*C*b*d*d-(a-1)*(3*b*b+k)*d)==0
a0,a1,c0,c1,d0,d1,T=s.symbols('a0 a1 c0 c1 d0 d1 T')
P=4*(a0+a1*T)*(d0+d1*T+1)-3*(c0+c1*T+1)**2-(a0+a1*T)**4
assert s.Poly(P,T).nth(4)==-a1**4
assert s.Poly(P.subs(a1,0),T).nth(2)==-3*c1*c1
assert s.Poly(P.subs({a1:0,c1:0}),T).nth(1)==4*a0*d1
print("non-pure two-value rooted capture equations and genuine line exclusion checked")
