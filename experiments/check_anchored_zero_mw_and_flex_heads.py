#!/usr/bin/env python3
"""Integral restriction lattice and actual degree-two raw projections."""
from fractions import Fraction
from sympy import Matrix, Poly, Rational, cancel, expand, symbols

# Ordered invariant generators H,E0,E1+E2.  Columns F,O,nonzero components.
H,E0,E12=Matrix([1,0,0]),Matrix([0,1,0]),Matrix([0,0,1])
F=H-E0-E12
vertical=3*F-(H-3*E0)
assert vertical==2*H-3*E12
assert abs(Matrix.hstack(F,E0,vertical).det())==1

U,J,S,A,k,X,Y=symbols('U J S A k X Y')
v,V=(S-J)/2,(S+J)/2
f=lambda z:z**3+k*z
assert expand(4*(f(V)-f(v))-J*(J**2+3*S**2+4*k))==0
assert expand((X**3-12*k*X**2-432*A**2-Y**2).subs(
   {X:12*A/J,Y:36*A*S/J})-432*A**2/J**3*(4*A-J*(J**2+3*S**2+4*k)))==0

for kappa in (0,1,-3,7):
    g=lambda z:z**3+kappa*z
    real_U,real_v,real_V,head=4,2,5,9
    K=g(real_V)-g(real_v)-g(real_U)
    C=K+g(head)
    a=g(U)+K
    assert C!=0 and Poly(a,U).is_irreducible
    if kappa:
        Z=symbols('Z')
        wres=Z*(Z-18)**2+108+Rational(729*K*K,kappa**3)
        assert Poly(wres,Z).is_irreducible
    for constant_gap in (False,True):
        real_gap=real_V-real_v
        Q0=real_V**2+real_V*real_v+real_v**2+kappa
        j=real_gap if constant_gap else a/Q0
        rhs=cancel((4*a/j-j*j-4*kappa)/3)
        assert rhs.subs(U,real_U)==(real_V+real_v)**2
        p=Poly(rhs,U)
        assert p.degree()==(3 if constant_gap else 6)
        assert p.gcd(p.diff()).degree()==0
        assert Fraction(int(a.subs(U,real_U)),real_gap)==Q0
        assert int(a.subs(U,real_U))==g(real_V)-g(real_v)
        print(f"kappa={kappa}, C={C}, K={K}, {'flex' if constant_gap else 'norm'} genus={(p.degree()-1)//2}")

x,y,a,b=symbols('x y a b')
assert expand(f(x)+f(b-x)+f(y)+f(a-y)
          -(f(a)+f(b)+3*b*x*x-3*b*b*x+3*a*y*y-3*a*a*y))==0
assert expand(f(a-y)+f(b+y-a)
          -(f(b)+3*b*a*a-3*b*(b+2*y)*a+3*b*y*(b+y)))==0
print("PASS: unimodular restriction, actual norm/flex covers, and cross tensors")
