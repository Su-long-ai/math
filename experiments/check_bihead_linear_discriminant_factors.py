#!/usr/bin/env python3
"""Check antipodal cubic factors in actual affine linear-discriminant charts."""
from itertools import product
from fractions import Fraction
from math import isqrt, gcd
from sympy import Poly, symbols, factor_list, Rational

U,z,a,b,c,d=symbols("U z a b c d")
L=U**3+b*U**2+c*U+d
J=U**3-b*U**2+c*U-d
assert Poly(L*J-U**6-(2*c-b*b)*U**4-(c*c-2*b*d)*U**2+d*d,U).is_zero
assert Poly(L.subs({U:-b/2,c:(a+b*b)/2,d:b*(b*b+2*a)/8},simultaneous=True),a,b).is_zero

counts=[0,0,0]
for A0,B0,C0 in product(range(-6,7),range(-9,10),range(-100,1)):
    D=Poly(U**6+A0*U**4+B0*U*U+C0,U)
    # Enumerate the coefficient b through a known small range, not generic factoring.
    for b0 in range(-10,11):
        if (A0+b0*b0)%2: continue
        c0=(A0+b0*b0)//2
        if b0:
            if (c0*c0-B0)%(2*b0):continue
            d0=(c0*c0-B0)//(2*b0)
            if -d0*d0!=C0:continue
            if A0*A0!=4*B0:
                assert (A0*A0-4*B0)%b0==0
                counts[0]+=1
            else:
                assert Poly(U**3+b0*U**2+c0*U+d0,U).eval(Fraction(-b0,2))==0
                counts[1]+=1
        elif c0*c0==B0 and isqrt(-C0)**2==-C0:
            assert A0*A0==4*B0
            counts[2]+=1

def normcheck(f,lc,offset,alpha,shift):
    # y^2 = alpha * (z-offset); normalized even sextic has integer coefficients.
    beta=-alpha*offset
    z_of_U=(U**2-lc*lc*beta)/(lc*lc*alpha)
    Q=Poly(Rational((lc*lc*alpha)**3,lc)*(f.subs(z,z_of_U)-shift),U,domain="QQ")
    assert Q.LC()==1 and all(c.q==1 for c in Q.all_coeffs())
    A0,B0=Q.nth(4),Q.nth(2)
    assert A0*A0==4*B0
    pieces=factor_list(Q)[1]
    assert sorted((g.degree(),c) for g,c in pieces)==[(3,1),(3,1)]
    assert all(g.nth(2)==0 for g,c in pieces)
    A1=f.subs(z,offset)
    assert Poly(f-A1-lc*(z-offset)*(z+Rational(offset,2))**2,z).is_zero
    return int(Q.nth(0))

fixtures=[normcheck(z**3-3*z,1,2,1,51),normcheck(2*z**3-6*z,2,2,1,102)]

# Genuine forward/reverse square charts at individual physical roots:
# if reverse chart makes (u-u0) a square multiple, derivative-critical
# factorization makes f(u)-f(u0) a quadratic norm coordinate.
f=lambda x:2*x**3-6*x
norm_ct=0
for Y in range(2,40):
    u=2+Y*Y
    reverse=(u+1)*Y
    assert f(u)-f(2)==2*reverse*reverse
    for b0 in range(2,22):
        for h0 in range(2,22):
            if b0==h0:continue
            shifted=f(u)+f(b0)-f(h0)-f(-2)
            if shifted<0 or isqrt(shifted)**2!=shifted:continue
            x=isqrt(shifted)
            assert x*x-2*reverse*reverse==f(2)+f(b0)-f(h0)-f(-2)
            norm_ct+=1
assert all(v>0 for v in counts) and norm_ct>0
print("noncritical_divisor",counts[0],"critical_b_nonzero_rational_root",counts[1],
      "critical_square_factor",counts[2],"normalized_sextic_constants",fixtures,
      "literal_norm_coordinates",norm_ct)
