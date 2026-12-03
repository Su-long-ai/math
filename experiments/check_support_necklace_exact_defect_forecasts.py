#!/usr/bin/env python3
from fractions import Fraction
import sympy as sy

w, z = sy.symbols('w z')
checked = 0
for q in (w**3-8, w**3-3*w+2, -w**3+w-1, w**3+2*w+7):
    for c in (-4, 0, 1, 8):
        for N,D in ((z-2,1),(z-1,1),(1, z),(z*z+1,z-1),
                    (z-3,z*z+2),(z**3+z-5,z*z+3)):
            D, N = map(sy.sympify, (D,N))
            assert sy.degree(sy.gcd(N,D), z) == 0
            for e in (-1,1):
                R=sy.expand(D.subs(z,q)*(e*w+c)+N.subs(z,q))
                B=sy.expand(D.subs(z,q)*q)
                G=sy.Poly(sy.gcd(R,B),w).monic()
                assert G.degree() <= 1
                gr=G.as_expr()
                assert all(c.q == 1 for c in G.all_coeffs())
                R1=sy.div(R,gr,w)[0]
                B1=sy.div(B,gr,w)[0]
                K=sy.resultant(R1,B1,w)
                assert K and sy.degree(R1,w) >= 2
                for i in range(-9,10):
                    qq=int(q.subs(w,i))
                    dd=int(D.subs(z,qq))
                    rr=int(R.subs(w,i))
                    if not all((qq,dd,rr)) or rr % dd != 0 or qq % (rr//dd):
                        continue
                    assert int(K) % int(R1.subs(w,i)) == 0
                checked+=1
print(checked, 'score forecast resultant instances passed')

# A common simple root of R and q despite a repeated q root.
q=w**3-3*w+2
R=q+w-1
assert sy.factor(q)==(w-1)**2*(w+2)
assert sy.Poly(sy.gcd(q,R),w).monic().as_expr() == w-1
assert abs(sy.resultant(sy.div(R,w-1,w)[0],sy.div(q,w-1,w)[0],w)) == 1

# This is genuinely the fixed-gap omitted case, on positive actual roots.
for s in range(1,81):
    X,t=1,433
    w0,u,v=36*s*s, 36*s**3+6, 36*s**3-6
    assert len({X,w0,u,v})==4 and min(X,w0,u,v)>0
    assert u**3-v**3 == w0**3+432
    assert X**3+u**3-w0**3-v**3 == t
    H=X+u-w0-v
    assert H==13-w0
print('80 fully distinct actual constant-gap obstruction records passed')

# A real quadratic-factor exceptional forecast, not an identity overlap.
X,t,w0,u,v=2,7,9,12,10
qv=t-X**3+w0**3
assert len({X,w0,u,v})==4 and qv==u**3-v**3
assert Fraction(2,91)*(w0*w0+w0+1)==u-v
Q4=sy.Poly(3*z*z+((sy.Rational(2,91))*(w*w+w+1))**2
           -4*sy.Rational(91,2)*(w-1),w,z)
assert Q4.total_degree()==4 and Q4.eval({w:w0,z:u+v})==0
print('actual quadratic-divisor normalized quartic passed')
