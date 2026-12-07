#!/usr/bin/env python3
"""Exact recut linear algebra and physical remaining quartic fixture (SymPy)."""
import sympy as S

j,k,M,N,X,Y,U,V = S.symbols("j k M N x y u v")
vs=(j,k,M,N)
old=(j,k,M,N)
recut=((M-N+j-k)/2,(M-N-j+k)/2,(M+N+j+k)/2,(M+N-j-k)/2)
third=((M+N+j-k)/2,(M+N-j+k)/2,(M-N+j+k)/2,(M-N-j-k)/2)
score=lambda a,b,c,d:3*a*c*c-3*b*d*d+a**3-b**3
assert S.expand(score(*recut)-score(*old))==0
assert S.expand(score(*third)-score(*old))==0
f3=lambda a,b,c,d:[a*a*b,a*b*b,4*a**3+3*b**3-3*b*d*d]
f2=lambda a,b,c,d:[a*c,b*d,a*a,a*b,b*b]
polys = list(map(lambda z:S.Poly(z,*vs), f3(*old)+f3(*recut)+[score(*old)]))
row=[j**3,j*j*k,j*j*M,j*j*N,j*k*k,j*M*M,j*M*N]
assert S.Matrix([[p.coeff_monomial(t) for p in polys] for t in row]).det()==S.Rational(9,8)
def mat(forms):
    ps=[S.Poly(x,*vs) for x in forms]
    m=sorted(set().union(*(set(p.monoms()) for p in ps)))
    return S.Matrix([[p.coeff_monomial(a) for p in ps] for a in m])
assert mat(f2(*old)+f2(*recut)).rank()==8
oldshared=[j*M-k*N,(j-k)**2]
assert mat(oldshared+f2(*recut)).rank()==5
assert mat(oldshared+f2(*third)).rank()==6
assert mat([(j-k)**2]+f2(*third)).rank()==5

C=176
f=lambda t:t**3+t
q=X+Y-2*(U+V)-((X-Y)-(U-V))**2+4
assert q.subs({X:9,Y:7,U:6,V:2})==0
assert f(9)-f(7)-f(6)+f(2)==C
P=S.Poly(3*(j*(2*N+(j-k)**2-4)**2-k*N*N)-(4*C-j*(j*j+4)+k*(k*k+4)),N)
assert P.degree()==2 and S.gcd_list(P.all_coeffs())==1
disc0=S.Poly(P.discriminant().subs(j,0),k)
assert disc0.as_expr()==-12*k**4-48*k**2-48*C*k
assert disc0.eval(0)==0 and disc0.diff().eval(0)!=0
for RS in [(X,Y,U,V),(X,U,Y,V),(X,U,-V,-Y)]:
    s=dict(zip([X,Y,U,V],RS))
    qq=q.subs(s,simultaneous=True)
    oldscore=f(X)-f(Y)-f(U)+f(V)
    assert S.expand(oldscore.subs(s,simultaneous=True)-oldscore)==0
    p1=S.solve(qq.subs({X:(M+j)/2,Y:(M-j)/2}),M)[0]
    p2=S.solve(qq.subs({U:(N+k)/2,V:(N-k)/2}),N)[0]
    assert S.denom(p1).is_number and S.denom(p2).is_number
    F=S.expand(4*(C+f(U)-f(V))-j*(3*p1*p1+j*j+4))
    G=S.expand(4*(f(X)-f(Y)-C)-k*(3*p2*p2+k*k+4))
    for p,g,h,o in [(F,j,U,V),(F,j,V,U),(G,k,X,Y),(G,k,Y,X)]:
        sp=S.Poly(p,o)
        assert sp.degree()==4 and (sp.LC()/g).is_number and sp.LC()!=0
        wp=S.Poly(p.subs({g:1,h:1}),o)
        assert wp.degree()==4 and wp.is_irreducible
print("PASS: two/three-recut homogeneous intersections and all twelve genuine quartic fixtures.")
