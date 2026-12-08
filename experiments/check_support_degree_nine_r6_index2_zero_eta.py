import sympy as S
s,d,p,q,B,C=S.symbols('s d p q B C')
r=s**3+p*s+q; z=(-3*r+B)*s+C*(s*s+2*p/3); u=S.symbols('u')
R=S.rem(z,r,s);cp=S.Poly(S.resultant(r,u-R,s),u); k,l=cp.nth(1),-cp.nth(0)
P=S.Poly(S.div(4*(l-z**3-k*z)-r**3-4*k*r,108*r,s)[0],s)
L=s**4
for i in range(3,-1,-1): L+=S.factor(S.Poly(P.as_expr()-(s-d)*L*L,s).nth(5+i)/2)*s**i
F=S.Poly(P.as_expr()-(s-d)*L*L,s)
Q=S.solve(F.nth(4),q)[0]
f=[S.factor(F.nth(i).subs(q,Q)) for i in range(4)]

def eq(a,b): assert S.cancel(a-b)==0,(a,b)
c,D,P0,U0=S.symbols('c D P u')
def deq(F):
    zz=S.Poly(S.fraction(S.factor(F.subs({C:c*d*d,p:P0*d**2,B:U0*d**3})))[0],d)
    low=min(i for (i,),v in zz.terms())
    return S.factor(sum(v*d**((i-low)%3)*D**((i-low)//3) for (i,),v in zz.terms()))
T0,T1,T2,T3=[deq(x) for x in f]
pivot=-48*P0+16*c*c-24*c-27
eq(S.Poly(T2,U0).nth(1),576*D*c*pivot)
U=S.solve(T2,U0)[0]
A3=S.fraction(S.cancel(T3.subs(U0,U)))[0]
A1=S.fraction(S.cancel(T1.subs(U0,U)))[0]
F0=S.fraction(S.cancel(T0.subs(U0,U)))[0]
Q0=S.Poly(F0,d)
assert Q0.monoms()==[(2,),(0,)]
Y=Q0.nth(0)**3+Q0.nth(2)**3*D**2
R=S.factor_list(S.resultant(A3,A1,D))[1]
H=[z for z,i in R if S.degree(z,P0)>2][0]
assert S.total_degree(H)==18 and S.degree(H,P0)==9
assert set(z for z,i in R if z!=H)=={c,pivot,48*P0+16*c*c-72*c+81}
assert S.polys.polytools.gcd_list(S.Poly(H,P0).all_coeffs()) in [1,-1]
eq(S.Poly(H,P0).LC().subs(c,1),3298534883328)
O=S.resultant(A3.subs(c,1),Y.subs(c,1),D)
assert S.gcd(S.Poly(H.subs(c,1),P0),S.Poly(O,P0)).degree()==0
P1=S.solve(48*P0+16*c*c-72*c+81,P0)[0]
X1=S.factor(A3.subs(P0,P1));X2=S.factor(A1.subs(P0,P1))
assert S.degree(X1,D)==S.degree(X2,D)==1
assert S.resultant(X1,X2,D)!=0
Z=S.symbols('Z')
J=[v for X in [A3,A1] for (e,),v in S.Poly(X,D).terms()]
assert list(S.groebner(J+[Z*c*pivot-1],P0,c,Z,order='grevlex'))==[1]

# Singular B-pivot: first c!=3/4, then the actual exceptional c=3/4.
P2=S.solve(pivot,P0)[0]
lf=S.factor(T2.subs(P0,P2))
assert S.polys.polytools.gcd_list(S.Poly(lf,D).all_coeffs()) in [(4*c-3)/4,(3-4*c)/4]
D0=S.solve(lf,D)[0]
eq(D0.subs(c,-S.Rational(9,4)),0)
x,y=[S.fraction(S.factor(v.subs(P0,P2).subs(D,D0)))[0] for v in [T3,T1]]
eq(S.Poly(x,U0).LC(),2304*(4*c-3)**2*(4*c+9)**4)
assert S.degree(x,U0)==2 and S.resultant(x,y,U0)!=0
pv=-S.Rational(3,4)*d*d; cv=S.Rational(3,4)*d*d
a,b=[S.factor(f[i].subs({p:pv,C:cv},simultaneous=True)) for i in [3,0]]
assert S.degree(a,B)==2 and S.Poly(a,B).LC().is_number
assert S.degree(S.resultant(a,b,B),d)==17
print('PASS: eta=0, index-two D9 branch; all regular and singular pivots give finite shapes.')
