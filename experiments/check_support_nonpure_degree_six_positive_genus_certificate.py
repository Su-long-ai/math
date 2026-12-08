"""Exact normal-form checks for the remaining degree-six nonpure one-place quadric."""
from sympy import Poly, Rational as Q, expand, factor, symbols, solve, resultant
s,A,B,U,V,D,E,k,L,g,X=symbols("s A B U V D E k L g X")
Us=s+U
Vs=Q(2,3)*g*s+V
T=s-B
lam=s*s+D*s+E
C0=g*g*s/3
coef2=-A*A*Us**2/3-3*T*Us*Vs+A*Vs**2
norm=Us**3*(T*T+Q(2,27)*A**3)-A*T*Us**2*Vs+Q(2,3)*A*A*Us*Vs**2+T*Vs**3
want2=k-2*g*s*lam-g**4*s*s/3
want3=C0**3-g*g*s*C0**2+(k-2*g*s*lam)*C0-Q(16,27)*s**3-Q(4,3)*k*s-L-s*lam**2
eq2=Poly(coef2-want2,s)
eq3=Poly(norm+want3,s)
ds=-A*g/3-B+Q(3,2)*U-Q(5,27)*g**3
vs=U*g/3-(3*A+g*g)**2/81
es=(A*A*U/3-Q(2,3)*A*V*g-B*U*g-Q(3,2)*B*V+Q(3,2)*U*V)/g
ks=-A*A*U*U/3+3*B*U*V+A*V*V
red=lambda x: factor(x.subs({D:ds,V:vs,E:es,k:ks}, simultaneous=True).subs(V,vs))
assert all(red(eq2.nth(j))==0 for j in range(4))
assert red(eq3.nth(4))==0
q3=red(eq3.nth(3))
assert factor(q3.subs(A,-g*g/3)+Q(1,108)*(27*U*U+64))==0
q3x=factor(q3.subs(A,(X-g*g)/3))
assert factor(q3x.coeff(B) if q3x.is_Add else expand(q3x).coeff(B))==-X*X/(27*g)
# g=0: trace comparison gives V=-A²/9, U=-B, k=A⁵/81.
ng=norm.subs({g:0,V:-A*A/9,U:-B})
assert factor(ng - ((s-B)**5+Q(5,27)*A**3*(s-B)**3+Q(5,729)*A**6*(s-B)))==0
B2=-(4*A**3+64)/27
assert factor(B2**2+A**3*B2/9-Q(4,729)*A**6-Q(4,243)*A**5+Q(4,729)*(3*A**5-80*A**3-1024))==0

# Integer resultant certificate. Remove only the two forbidden coordinate factors,
# not a factor picked by algebraic guessing.
from sympy import fraction, QQ, GF
bs=solve(q3x,B)[0]
polys=[]
for j in [1,2]:
    z=fraction(factor(red(eq3.nth(j)).subs(A,(X-g*g)/3).subs(B,bs)))[0]
    if j==2:
        assert factor(red(eq3.nth(j)).subs(A,(X-g*g)/3).subs(B,bs).expand().coeff(U,4)-Q(81,16)*g/X**2)==0
    p0=Poly(z,U,X,g,domain=QQ).clear_denoms()[1].primitive()[1]
    polys.append(p0.as_expr())
assert [Poly(p,U).degree() for p in polys]==[6,4]
r=Poly(resultant(*polys,U),X,g,domain=QQ)
assert tuple(min(mon[i] for mon,_ in r.terms()) for i in (0,1))==(8,2)
P=Poly.from_dict({(a-8,b-2):c for (a,b),c in r.terms()},(X,g),domain=QQ)
P=P.clear_denoms()[1].primitive()[1]
assert (P.degree(X),P.degree(g),P.total_degree(),len(P.terms()))==(32,20,37,243)

p=31
F=Poly(P.as_expr(),X,g,modulus=p)
assert (F.degree(X),F.degree(g),F.total_degree())==(32,20,37)
co=[Poly(h,X,modulus=p) for h in Poly(F.as_expr(),g).all_coeffs()]
co_gcd=co[0]
for h in co[1:]: co_gcd=co_gcd.gcd(h)
assert co_gcd.degree()==0
T=Poly(F.as_expr().subs(X,15),g,modulus=p).monic()
assert T.degree()==20
def powmod(z,e,m):
    v=Poly(1,g,modulus=p)
    while e:
        if e&1:v=(v*z).rem(m)
        e//=2
        if e:z=(z*z).rem(m)
    return v
# Rabin irreducibility criterion: prime factors 2 and 5 of 20.
tg=Poly(g,g,modulus=p)
assert (powmod(tg,p**20,T)-tg).is_zero
assert all((powmod(tg,p**(20//q),T)-tg).gcd(T).degree()==0 for q in [2,5])
def ev(H,x,y):
    return sum(int(c)*pow(x,a,p)*pow(y,b,p) for (a,b),c in H.terms())%p
Fx=F.diff(X)
Fg=F.diff(g)
smooth=[(i,j) for i in range(p) for j in range(p) if ev(F,i,j)==0 and (ev(Fx,i,j) or ev(Fg,i,j))]
assert len(smooth)==44 and len(smooth)>p+1
print({"resultant_live_degrees":[32,20,37],"terms":243,"prime":31,
       "X_specialization":15,"rabin":True,
       "monic_coefficients":[int(c)%p for c in T.all_coeffs()],
       "smooth_affine_count":len(smooth),"smooth_affine_points":smooth})
