"""Symbolic certificate for no-Q-infinity plane versus native conics."""
import sympy as S
a,b,t,v,r=S.symbols('a b t v r')
B=a+b*t
F=S.Poly(B**3-1-t**3,t)
s=B-1-t
q=B**2-1-t*t

R=S.rem(S.Poly(s*q,t),F)
al=S.factor(S.solve(R.nth(2),a)[0])
assert S.factor(al-(b+1)*(b*b+b+1)/(b*b+4*b+1))==0
W=S.factor(R.nth(1).subs(a,al))
assert S.factor(W+b*(b-1)*(2*b+1)*(b*b+4*b+7)/(b*b+4*b+1)**2)==0
assert (al.subs(b,0),al.subs(b,S.Rational(-1,2)))==(1,S.Rational(-1,2))

Q=S.rem(S.Poly(q*q-v*s,t),F)
V=S.solve(Q.nth(0),v)[0]
f=S.factor(Q.nth(1).subs(v,V)).as_numer_denom()[0]
g=S.factor(Q.nth(2)).as_numer_denom()[0]
H=16*b**7+72*b**6+129*b**5+154*b**4+261*b**3+366*b**2+244*b+54
assert S.factor(S.resultant(f,g,a)+b*(b-1)**6*(b+2)*(2*b+1)*(b*b+b+1)**2*H)==0
assert [int(H.subs(b,i))%5 for i in range(5)]==[4,1,2,3,1]
for b0,degree in ((0,1),(-2,0),(S.Rational(-1,2),0)):
    Z=S.gcd(S.Poly(f.subs(b,b0),a),S.Poly(g.subs(b,b0),a))
    assert Z.degree()==degree
    if degree==1: assert Z.monic().as_expr()==a-1

D=S.diag(1,-1,-1)
B0=S.Matrix((1,-1,-1))
assert S.factor((D-r*B0*B0.T).det()-1-r)==0
x,y,z=S.symbols('x y z')
assert S.expand(x*x-y*y-z*z+(x-y-z)**2-2*(x-y)*(x-z))==0
print('all pole-group and direction obstruction certificates verified')
