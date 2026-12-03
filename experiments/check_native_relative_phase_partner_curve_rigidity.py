"""Exact coefficients for old relative B09 phase target graph rigidity."""
import sympy as s
a,v,x,y,b,k,t,lam,beta,c=s.symbols("a v x y b k t lam beta c", nonzero=True)
P=lambda x:x**3+k*x
Q=lambda a,v:a*a+a*v+v*v+k
N=lambda a,v,x,y:Q(a,v)-Q(x,y)/(x-y)*(a-v)
C=lambda a,v,x,y:(a-x)*Q(v,y)-(v-y)*Q(a,x)
row=lambda a,v,x,y:(P(a)-P(x))*N(a,v,x,y)/C(a,v,x,y)
V=beta+c/(a-b)
Vx=V.subs(a,x)
assert s.cancel(s.diff(C(a,V,x,Vx),a).subs(a,x)-(s.diff(P(y),y).subs(y,Vx)-s.diff(V,a).subs(a,x)*s.diff(P(x),x)))==0
f=s.cancel(t**3*row(1/t,V.subs(a,1/t),x,y))
lead=s.cancel(s.limit(f,t,0))
assert s.cancel(lead-1/(y-beta))==0
cor=s.cancel(s.limit((f/lead-1)/t,t,0))
expected=beta-Q(x,y)/(x-y)-x-(Q(beta,y)-c)/(y-beta)
assert s.cancel(cor-expected)==0
differential=expected.subs({y:Vx,k:-3*c-3*beta**2})
revised=(3*x-y-Q(x,y)/(x-y)-beta-4*b).subs({y:Vx,k:-3*c-3*beta**2})
assert s.cancel(differential-revised)==0

# Undescended T_V: affine pure common ray rows.
pure=s.cancel(row(a,lam*a,x,lam*x).subs(k,0))
assert s.diff(s.cancel(pure/(a*(a-x))),a)==0
# Affine target conjugate-root cancellation coefficient test.
assert s.expand((Q(lam*a+beta,y)-lam**2*Q(a,x)).subs(y,lam*x-2*beta) - (3*beta*(beta-lam*x)+(1-lam**2)*k))==0
# T_V descent test: the only possible remaining denominator is Q(a,b).
D=Q(a,b)
VV=a+c*(a-b)/D
T=Q(a,VV)/(a-VV)
num=-(3*a*a+k)*D**2/c-3*a*(a-b)*D-c*(a-b)**2
assert s.cancel(T*(P(a)-P(b))-num)==0
F=s.Poly(s.expand(num+3*P(a)**2/c),a)
assert s.cancel(F.coeff_monomial(a**5)+6*b/c)==0
assert s.cancel(F.coeff_monomial(a**4).subs(b,0)-(-k/c-3))==0
assert s.cancel(F.coeff_monomial(a**2).subs({b:0,c:-k/3})-10*k/3)==0
# Genuine two-sheet target curve: clear the reduction determinant.
X,Y,T,S=s.symbols("X Y T S")
cc=lambda a,x:Q(a,x)/(a-x)
L=lambda x,y:y-cc(a,x)-a-T
M=lambda x,y:y*y+y*cc(a,x)-a*a+a*T
det=s.cancel((a-x)*(a-X)*(L(x,y)*M(X,Y)-L(X,Y)*M(x,y)))
des=s.Poly(det,a)
assert s.expand(des.coeff_monomial(a**4)+(2*(X-x)+(Y-y)))==0
assert s.diff(des.coeff_monomial(a**3),T)==2*X-2*Y-2*x+2*y
after=s.Poly(s.expand(det.subs({y:S-2*x,Y:S-2*X})),a)
assert s.factor(after.coeff_monomial(a**3)-3*(x-X)*(x+X-2*S-2*T))==0
# Equal-order pole with a finite T pole: reduce the leading LL' expression.
m,n=s.symbols("m n")
expr=(m+1)*n*(n-1)+(n+1)*m*(m-1)
tot,prod=s.symbols("tot prod")
assert s.expand(expr - (prod*tot+tot*tot-4*prod-tot).subs({prod:m*n,tot:m+n}))==0
assert s.expand((prod*tot+tot*tot-4*prod-tot).subs({prod:lam+1,tot:lam-1})-(2*lam**2-7*lam-3))==0
# T grows affinely: required coefficient identity at the physical target mate.
Tx=lam*x+beta; TXX=lam*X+beta
v=s.symbols("v")
yy=x+Tx; dY=(1+lam)*(x-X)
assert s.cancel(Q(v,yy)+cc(x,X)*dY-(v*v+(x+Tx)*v+x*x+k-x*Tx)-(Tx*(3*x+Tx)+(1+lam)*Q(x,X)))==0
assert s.expand(Tx*(3*x+Tx)-TXX*(3*X+TXX)-(x-X)*(lam*(lam+3)*(x+X)+(2*lam+3)*beta))==0
print("relative B09 graph: zero orders, rational graph cases and all quadratic target-cover coefficient tests pass")
