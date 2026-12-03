#!/usr/bin/env python3
"""Exact conormal witness for C02 fixed-target relative rank drop.

For Phi=(C,zeta1,theta1,zeta2,theta2), a projective normal lambda is a
critical covector.  A nondegenerate Hessian of lambda.Phi proves that the
projectivized conormal projection to P^4 is locally dominant, hence
generically finite (source and target both dimension 4).

The main symbolic chart covers every rational kappa except 165,-12,-49.
Those three values are checked exactly at a second center point.
"""

import sympy as sp
from sympy.polys.domains import QQ

k=sp.symbols("k")
X,j1,j2=sp.symbols("X j1 j2")
vars3=(X,j1,j2)

def P(x):
    return x**3+k*x

def Q(a,b):
    return a*a+a*b+b*b+k

def zeta(x,j,z,w):
    y=x-j
    r=z-w
    return sp.cancel((P(x)-P(y)-P(z)+P(w))*r/(j-r))

def theta(x,j,z,w):
    y=x-j
    r=z-w
    lam=Q(z,w)/Q(x,y)-r/j
    mu=Q(w,y)/Q(z,x)-(w-y)/(z-x)
    return sp.cancel(lam/mu)

def score(x,a,b):
    return sp.expand(P(x-a)+P(x-b))

phi=[
    score(X,j1,j2),
    zeta(X,j1,11,7),
    theta(X,j1,11,7),
    zeta(X,j2,13,9),
    theta(X,j2,13,9),
]

def jac_at(point, kval=None):
    subs={X:point[0],j1:point[1],j2:point[2]}
    if kval is not None:
        subs[k]=sp.Rational(kval)
    return sp.Matrix([
        [sp.cancel(sp.diff(f,v).subs(subs)) for v in vars3]
        for f in phi
    ])

def hessians_at(point, kval=None):
    subs={X:point[0],j1:point[1],j2:point[2]}
    if kval is not None:
        subs[k]=sp.Rational(kval)
    return [sp.hessian(f,vars3).subs(subs) for f in phi]

# Main symbolic chart.
point=(5,2,3)
J=jac_at(point)
normals=J.T.nullspace()
assert len(normals)==2

Hs=hessians_at(point)
Kfield=QQ.frac_field(k)
cert=[]
for lam in normals:
    H=sp.zeros(3,3)
    for i in range(5):
        H += lam[i]*Hs[i]
    detK=sp.polys.matrices.DomainMatrix.from_Matrix(H).convert_to(Kfield).det()
    num=sp.Poly(detK.numer.as_expr(),k,domain=QQ)
    den=sp.Poly(detK.denom.as_expr(),k,domain=QQ)
    cert.append((num,den))

N1,D1=cert[0]
N2,D2=cert[1]

assert N1.degree()==13
assert N2.degree()==27
assert sp.gcd(N1,N2).degree()==0

common_den=sp.gcd(D1,D2)
common_fac=sp.factor(common_den.as_expr())
Q4=281*k**4-3554*k**3-6932248*k**2-704374782*k+163724720031
assert sp.rem(Q4, k-165, domain=QQ)!=0
assert sp.Poly(Q4,k,domain=QQ).ground_roots()=={}
for r in [165,-12,-49]:
    assert common_den.eval(r)==0

# There are no other rational roots in the common denominator.
fac=sp.factor_list(common_den.as_expr())[1]
rat_roots=set()
for f,e in fac:
    poly=sp.Poly(f,k,domain=QQ)
    if poly.degree()==1:
        a,b=poly.all_coeffs()
        rat_roots.add(sp.Rational(-b,a))
assert rat_roots=={sp.Rational(165),sp.Rational(-12),sp.Rational(-49)}

def numeric_witness(kval,point):
    Jn=jac_at(point,kval)
    assert Jn.rank()==3
    ns=Jn.T.nullspace()
    HsN=hessians_at(point,kval)
    for lam in ns:
        H=sp.zeros(3,3)
        for i in range(5):
            H += lam[i]*HsN[i]
        d=sp.cancel(H.det())
        if d!=0:
            return d
    for c in [1,2,-1,3]:
        lam=ns[0]+c*ns[1]
        H=sp.zeros(3,3)
        for i in range(5):
            H += lam[i]*HsN[i]
        d=sp.cancel(H.det())
        if d!=0:
            return d
    raise AssertionError("no nondegenerate conormal normal found")

expected={
    165:sp.Rational(
        360156821625447216224467465937558819456,
        10329081060266414385611525955,
    ),
    -12:sp.Rational(
        2694291330837808598896272480872,
        262123983134674148583984375,
    ),
    -49:sp.Rational(
        234347445634194675030271941690932,
        11433540588034830596631,
    ),
}

for kval,val in expected.items():
    assert numeric_witness(kval,(4,1,2))==val

print("relative_rankdrop_conormal=PASS")
print("hessian_numerator_degrees:",N1.degree(),N2.degree())
print("numerator_gcd_degree:",sp.gcd(N1,N2).degree())
print("common_rational_poles:",sorted(rat_roots))
print("pole_replacement_witnesses=PASS")
