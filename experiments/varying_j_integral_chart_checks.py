"""Genuine R off-diagonal with varying smooth j and exact integral transport."""
from sympy import Poly, Rational, cancel, discriminant, expand, factor, symbols

H,V = symbols("H V")
target=(3,4,5,8)
source=(1,10,6,11)
def score(z): return z[0]**3+z[1]**3-z[2]**3-z[3]**3
def res(z): return (z[0]-z[2])*(z[0]-z[3])*(z[1]-z[2])*(z[1]-z[3])
assert len(set(target+source))==8
assert score(target)==score(source)==-546
assert (res(target),res(source))==(40,-200)
d=score(target); c=target[2]
assert Poly(-(H+c)**3+c**3+d,H).is_irreducible
h,v=-6,33
js=[]
for C in (0,2):
    t=Rational(C*C,2184);A=-Rational(2*C,3)+11*t-Rational(10,3)
    B=t-c-A/4
    P=V*V+(4*t-2*(4*c+B))*V+4*(3*c*c-C)
    J=t*V*V-2*C*V-4*d
    F=A*H*H+P*H+J
    assert F.subs({H:h,V:v})==0
    dp=discriminant(F,V)
    assert dp.subs(H,0)==0 and discriminant(dp,H)
    assert discriminant(P*P-4*A*J,V)
    qa,qb,qc=Poly(F,V).all_coeffs()
    z=(2*qa*v+qb).subs(H,h)
    assert qa.subs(H,h)!=0 and z*z==dp.subs(H,h)
    aa,bb,cc,dd=Poly(dp,H).all_coeffs()
    aa2=aa*cc-bb*bb/3; bb2=2*bb**3/27-aa*bb*cc/3+aa*aa*dd
    xx=aa*h+bb/3; yy=aa*z
    assert yy*yy==xx**3+aa2*xx+bb2
    assert (bb/3)**3+aa2*(bb/3)+bb2==0
    L=1
    for k in (aa2,bb2,xx,yy): L*=int(k.q)
    assert all(k.is_Integer for k in (L**4*aa2,L**6*bb2,L**2*xx,L**3*yy))
    js.append(cancel(1728*4*aa2**3/(4*aa2**3+27*bb2*bb2)))
assert js[0]!=js[1]
print("actual R-off-diagonal, two distinct smooth j's, rational 2-torsion, integral transport pass")
