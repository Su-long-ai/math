"""Exact degree-nine r-degree-six quadratic-subfield reduction, two special pivots."""
import sympy as S
s,d,p,q,B,C,h=S.symbols('s d p q B C h')
X=S.symbols('X')
def eq(a,b): assert S.cancel(a-b)==0,(a,b)
def residual(h,C):
    r=s**3+p*s+q
    z=(-3*r+B)*s+C*(s*s+S.Rational(2,3)*p)-h*r/4
    Z0=S.rem(z,r,s)
    cp=S.Poly(S.resultant(r,X-Z0,s),X)
    assert cp.nth(2)==0
    k,l=cp.nth(1),-cp.nth(0)
    W2,rem=S.div(4*(l-z**3-k*z)-r**3-4*k*r,108*r,s)
    assert rem==0 and S.Poly(W2,s).LC()==1
    Q=s**4
    for i in range(3,-1,-1):
        Q+=S.factor(S.Poly(W2-(s-d)*Q*Q,s).nth(5+i)/2)*s**i
    F=S.Poly(W2-(s-d)*Q*Q,s)
    assert F.degree()==4
    return F,k,l
F,k,l=residual(h,C)
eq(S.Poly(F.nth(4),q).nth(1),(12*d+h)**2/192)
assert S.degree(F.nth(4),q)==1
F,k,l=residual(-12*d,C)
assert F.nth(4).diff(p)!=0 and F.nth(4).diff(p).is_number
p0=S.solve(F.nth(4),p)[0]
F3=F.nth(3).subs(p,p0)
assert F3.diff(q)!=0 and F3.diff(q).is_number
q0=S.solve(F3,q)[0]
f=[S.fraction(S.factor(F.nth(i).subs(p,p0).subs(q,q0)))[0] for i in range(3)]
assert [S.degree(a,B) for a in f]==[4,3,2]
eq(S.Poly(f[0],B).LC(),-15116544)
D1=S.resultant(f[2],f[1],B)
D0=S.resultant(f[2],f[0],B)
assert S.total_degree(D1)==20 and S.total_degree(D0)==25
assert S.gcd(D1,D0).is_number and S.gcd(D1,D0)!=0
assert S.polys.polytools.gcd_list(S.Poly(f[2],B).all_coeffs()) in [1,-1]

F,k,l=residual(0,0)
eq(k,B**2*p); eq(l,-B**3*q)
eq(F.nth(4).subs(d,0),-p/108)
Q=S.solve(F.nth(4),q)[0]
G=[S.factor(F.nth(i).subs(q,Q)) for i in range(4)]
eq(G[2],d*d*(729*d**5+432*d**3*p+32*p)/18432)
P0=S.solve(G[2],p)[0]
eq(P0,-729*d**5/(16*(27*d**3+2)))
linear=S.factor(G[1]-G[3]*S.cancel(S.Poly(G[1],B).nth(2)/S.Poly(G[3],B).nth(2)))
coef=S.factor(S.Poly(linear,B).nth(1))
eq(coef,p/324)
A=S.solve(linear,B)[0]
eq(A.subs(p,P0),-27*d**3*(54*d**3-5)/(64*(27*d**3+2)))
a,b=[S.fraction(S.factor(G[i].subs(B,A).subs(p,P0)))[0] for i in [3,0]]
assert S.degree(a,d)==12 and S.degree(b,d)==18 and S.gcd(a,b)==1
print('PASS: quadratic subfield, singular pivot two resultants degrees 20/25, B-content 1; eta=C0=0 gcd1.')
