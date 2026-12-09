"""D9 index-two unscaled Delta=0 pure quartic and its exact physical-level pole order."""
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

kp=S.Poly(S.fraction(S.factor(k.subs(p,p0).subs(q,q0)))[0],B,C,d).primitive()[1].as_expr()
G=S.groebner([*f,kp],B,C,d,order='grevlex')
J4=15116544*B**4-933120*B**3+38880*B**2+432*B+1
assert tuple(G)==(J4,C,d)
assert S.Poly(J4,B,domain=S.QQ).is_irreducible
qp=(3888*B**2-216*B-1)/432
assert S.cancel(q0.subs({C:0,d:0})-qp)==0
assert p0.subs({C:0,d:0})==0
F,k,l=residual(h,C)
base={C:0,d:0,h:0,p:0,q:qp}
def rm(f): return S.rem(S.cancel(f),J4,B)
assert S.gcd(rm(l.subs(base)),J4)==1
assert all(rm(F.nth(i).subs(base))==0 for i in range(5))
vars=[p,q,B,C,h]
A=S.Matrix([[rm(F.nth(i).diff(z).subs(base)) for z in vars] for i in range(5)])
det=rm(A.det())
assert S.gcd(det,J4)==1
# No first-order derivative in d after freezing all the other coordinates.
assert all(rm(F.nth(i).diff(d).subs(base))==0 for i in range(5))
rhs=S.Matrix([-rm(F.nth(i).diff(d,2).subs(base)/2) for i in range(5)])
w2=(A.adjugate()*rhs).applyfunc(rm).applyfunc(lambda e:rm(e*S.invert(det,J4,B)))
k2=rm(sum(rm(k.diff(z).subs(base))*w2[i] for i,z in enumerate(vars)))
assert rm(k2+(36*B+1)**2*(252*B+1)/13824)==0
assert S.gcd(k2,J4)==1
print("PASS: pure quartic reduced closed point, invertible Jacobian and exact k order two")

