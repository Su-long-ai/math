"""Exact SymPy certificate for the degree-nine, degree-three r receiver."""
import sympy as S
r,t,z,p,q,B,C,D,E,h,k,l,V,W,Z = S.symbols('r t z p q B C D E h k l V W Z')
A,U=-3,6
Rmod=t**3+p*t+q-r
X=(A*r**2+B*r+C)*t+(D*r+E)*(t*t+S.Rational(2,3)*p)
T=U*r**3+V*r*r+W*r+Z
poly=S.Poly(S.resultant(Rmod,z-X+h*h*r/4,t),z)
tar=S.Poly(z**3+3*r*h*h*z*z/4+(3*r*h*T/2+k)*z
           +(3*r*T*T+r**3+4*k*r-4*l)/4,z)
Ts=[S.factor(S.Poly(poly.nth(1)-tar.nth(1),r).nth(i)) for i in range(5)]
Ns=[S.factor(S.Poly(poly.nth(0)-tar.nth(0),r).nth(i)) for i in range(8)]
def eq(x,y): assert S.cancel(x-y)==0,(x,y)
g={D:h-p,V:-3*(B+q),E:(B-3*q)*(-h+2*p)/6}
for i in [Ts[4],Ns[6],Ts[3]]: eq(i.subs(g),0)
eq(Ns[7],0)
eq(S.Poly(poly.as_expr()-tar.as_expr(),z).nth(2),0)

# h=0 trace route (p=0 would force k=0).
g0={h:0,D:-p,E:p*(B-3*q)/3}
eq(Ts[2].subs(g0),-p*(p**3-27*q*q+9*B*q+9*C)/3)
c0=S.solve(Ts[2].subs(g0),C)[0]
f10=S.factor(Ts[1].subs(g0).subs(C,c0))
eq(S.solve(f10,B)[0],6*q)
g0[B]=6*q
g0[C]=S.factor(c0.subs(B,6*q))
g0[E]=p*q
g0[k]=p**7/81
eq(Ts[0].subs(g0,simultaneous=True),0)
g0[V]=-21*q
g0[W]=S.solve(Ns[5].subs(g0,simultaneous=True),W)[0]
g0[Z]=S.solve(Ns[4].subs(g0,simultaneous=True),Z)[0]
f3=S.factor(Ns[3].subs(g0,simultaneous=True))
f2=S.factor(Ns[2].subs(g0,simultaneous=True))
f1=S.factor(Ns[1].subs(g0,simultaneous=True))
eq(f3,(112*p**6+4536*p**3*q*q+25515*q**4-432)/1728)
eq(f2,-7*q*(4*p**3+27*q*q)*(4*p**3+153*q*q)/576)
eq(f1,(1792*p**9-2304*p**7+99792*p**6*q*q+2245320*p**3*q**4+11160261*q**6)/186624)
assert S.Rational(9,7)**3!=S.Rational(27,7)
P3=S.symbols('p3')
eq(S.expand(f3).subs(p**6,P3**2).subs(p**3,P3).subs(P3,-27*q*q/4),-S.Rational(1,4))
f3bad=S.factor(S.expand(f3).subs(p**6,P3**2).subs(p**3,P3).subs(P3,-153*q*q/4))
eq(S.solve(f3bad,q**4)[0],S.Rational(4,147))
f1bad=S.factor(S.expand(f1).subs({p**9:P3**3,p**7:p*P3**2,p**6:P3**2,p**3:P3}).subs(P3,-153*q*q/4))
pbad=S.solve(f1bad,p)[0]
eq(pbad,-9947*q*q/1156)
assert S.factor((pbad**3+153*q*q/4)/q**2).subs(q**4,S.Rational(4,147))!=0

# Pivot exceptional h=2p !=0. The r^5 norm and r^2 trace force B=3q.
eq(Ns[5].subs(g,simultaneous=True).subs(h,2*p)
   -Ts[2].subs(g,simultaneous=True).subs(h,2*p)*3/p,-3*(B-3*q)**2/4)
g1={D:p,E:0,V:-12*q,B:3*q,h:2*p}
g1[W]=S.solve(Ts[2].subs(g1,simultaneous=True),W)[0]
g1[Z]=S.solve(Ts[1].subs(g1,simultaneous=True),Z)[0]
eq(Ns[3].subs(g1,simultaneous=True),(9*C**2-1)/4)
eq(Ns[2].subs(g1,simultaneous=True),-9*C**2*q/2)
eq(Ns[0].subs(g1,simultaneous=True),C**3*q+l)

# The pivot at 2p-h != 0. All unassigned lower coefficients triangular.
g.update(S.solve([Ts[2].subs(g),Ns[5].subs(g)],[C,W]))
g[Z]=S.factor(S.solve(Ns[4].subs(g,simultaneous=True),Z)[0])
g[k]=S.factor(S.solve(Ts[0].subs(g,simultaneous=True),k)[0])
g[l]=S.factor(S.solve(Ns[0].subs(g,simultaneous=True),l)[0])
f=[S.factor(eq0.subs(g,simultaneous=True)) for eq0 in [Ts[1],Ns[3],Ns[2],Ns[1]]]

P,u,R=S.symbols('P u R')
def dimensionless(eq0,e, qzero=False):
    n=S.fraction(S.factor(eq0))[0]
    if qzero:
        n=S.Poly(n.subs(p,P*h),B)
    else:
        n=S.Poly(n.subs({B:u*q,p:P*h}),q)
    assert all((i-e)%2==0 and i>=e for (i,),v in n.terms())
    return S.Poly(S.expand(sum(v*(R*h**3)**((i-e)//2) for (i,),v in n.terms())),h)
d=[dimensionless(x,i%2==0) for i,x in enumerate(f)]
assert [list(map(lambda x:x[0][0],x.terms())) for x in d]==[[5],[8,2],[8],[12,10]]
T0,T1=[S.factor(S.Poly(d[0].nth(5),R).nth(i)) for i in (0,1)]
eq(T0,(2*P-1)**2*(2*P+1)*(8*P**2*u-48*P**2-2*P*u+6*P+u+3))
eq(T1,12*(u-3)**2*(P*u-9*P+3))
eq(T0.subs(u,3),-6*(2*P-1)**3*(2*P+1)**2)
eq(T0.subs(u,9-3/P),3*(2*P-1)**5*(2*P+1)/P)
eq(d[1].nth(2),-1728*(2*P-1)**2)
for uv in [3,15]:
    n2=S.factor(d[2].nth(8).subs({P:-S.Rational(1,2),u:uv}))
    n3=S.factor(d[1].nth(8).subs({P:-S.Rational(1,2),u:uv}))
    if uv==3: eq(n3,0)
    else: eq(n2,-55296*R*(1161*R-23))
R0=-T0/T1
F0=S.fraction(S.cancel(d[2].nth(8).subs(R,R0)))[0]
fac=S.factor_list(F0)[1]
F=[x for x,e in fac if S.degree(x,u)==4][0]
assert S.polys.polytools.gcd_list(S.Poly(F,u).all_coeffs()) in [1,-1]
assert S.degree(F,u)==4 and S.Poly(F,u).LC().subs(P,2)==1907
factors=[S.factor(x) for x,e in fac if x!=F]
assert set(factors)=={2*P+1,2*P-1,4*P*P*u-24*P*P+3}
N3numer=S.fraction(S.cancel(d[1].nth(8).subs(R,R0)))[0]
assert all(S.rem(N3numer,x,u if S.degree(x,u)>0 else P)==0 for x in factors)
def at(i,pow): return S.cancel(d[i].nth(pow).subs(P,2).subs(R,R0.subs(P,2)))
# Only the chart T1!=0 is used. Multiplying by any T1 factor cannot spoil gcd.
F2=S.Poly(F.subs(P,2),u)
eq(F2.as_expr(),1907*u**4-76506*u**3+800712*u**2-1428246*u-6259275)
assert S.gcd(F2,S.Poly(T1.subs(P,2),u)).degree()==0
g2=S.fraction(S.cancel(at(3,10)**3*at(1,8)-at(3,12)**3*at(1,2)))[0]
assert S.gcd(F2,S.Poly(g2,u)).degree()==0

# q=0 and B!=0. B=0 instead forces ell=0.
eq(g[l].subs({q:0,B:0}),0)
d0=[dimensionless(x.subs(q,0),i%2==0,True) for i,x in enumerate(f)]
A0,A1=[S.factor(S.Poly(d0[0].nth(5),R).nth(i)) for i in (0,1)]
eq(A0,(2*P-1)**2*(2*P+1)*(8*P*P-2*P+1))
eq(A1,12*P)
F0=S.factor(d0[2].nth(8).subs(R,-A0/A1))
eq(F0,-S.Rational(4,3)*(2*P-1)**4*(2*P+1)*(96*P**5-208*P**4+280*P**3-32*P*P+24*P+3))
eq(d0[1].nth(2),-1728*(2*P-1)**2)
print('PASS: h=0 excluded; h=2p has ell=0; first pivot quartic gcd1; two exceptional u menus; q=0 quintic.')
