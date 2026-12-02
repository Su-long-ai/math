import sympy as s
P,l,m,rho,sig,beta,H,C,D,T=s.symbols('P l m rho sig beta H C D T')
b=beta+l*P+m*P**2
r=rho*P+sig*P**2
G=s.Poly(s.expand(D*r**3+3*b*C*r*r+(3*b*b-3*beta*beta)*H*r-P*P),P)
rr=-H*l/C
mm=D/(18*beta*beta*H*C)
L2=-C/(3*beta*H*H)
assert s.expand(G.nth(2).subs(rho,rr)+(3*beta*H*H*l*l/C)+1)==0
no=s.together(G.nth(3).subs({rho:rr,m:mm})).as_numer_denom()[0]
assert s.rem(no,l*l-L2,l)==0
U,V=s.symbols('U V')
F=3*beta*C*V*V+6*beta*U*H*V-1
F1=6*beta*C*V+6*beta*U*H
J=s.Matrix([F,F1]).jacobian([U,V])
assert s.expand(J.det().subs({U:l,V:rr})-36*beta*beta*H*C*rr)==0
c,d,h=s.symbols('c d h')
quartic=4*(h+1)*(d*h**3+1)-3*(c*h*h+1)**2-(h+1)**4
assert s.expand(quartic-h*h*((-3*c*c+4*d-1)*h*h+(4*d-4)*h-6*(c+1)))==0
p=31;X,Y,A,B=1,2,3,20
f=lambda x:x**3+x
t=f(A)-f(B)-f(Y)+f(X)
H=A-B-Y+X;C=(A-X)**2-(B-X)**2-(Y-X)**2;D=(A-X)**3-(B-X)**3-(Y-X)**3
Delta=9*C*C-12*H*D
assert len({x%p for x in [X,Y,A,B]})==len({f(x)%p for x in [X,Y,A,B]})==4
assert (t,H,C,D,Delta)==(-7998,-18,-358,-6852,-326556)
assert t%p==0 and t%(p*p) and H*C*D*Delta%p
beta=14;assert (3*beta*beta+1)%p==0
L2=-C*pow(3*beta*H*H,-1,p)%p
M=D*pow(18*beta*beta*H*C,-1,p)%p
assert L2==13**2%p and M==9
print("depth-one genuine ramified branch jets and bounded shape reconstruction checked")
