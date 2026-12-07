#!/usr/bin/env python3
"""True integer chord fixtures for the genus-three double-bielliptic price."""
from collections import defaultdict
from fractions import Fraction
from math import isqrt

import sympy as sp


def f(x, kap):
    return x**3 + kap*x


def weierstrass(a, kap, z):
    return z**3 - 12*kap*z**2 - 432*a**2


def divisors_signed(t):
    vals = set()
    for k in range(1, isqrt(abs(t)) + 1):
        if t % k == 0:
            vals.update((k, -k, abs(t)//k, -abs(t)//k))
    return vals


def receiver(c, kap):
    """All integer k,l with 4a=k^3+4κk,4b=l^3+4κl,a-b=c."""
    out = set()
    for d in divisors_signed(4*c):
        # With k=l+d, solve 3l²+3dl+d²+4κ=4C/d.
        disc = -3*d*d - 48*kap + 48*c//d
        if disc < 0 or isqrt(disc)**2 != disc:
            continue
        for r in (isqrt(disc), -isqrt(disc)):
            if (-3*d+r) % 6 == 0:
                ell = (-3*d+r)//6
                k = ell+d
                assert k**3+4*kap*k-ell**3-4*kap*ell == 4*c
                out.add((k, ell))
    return out


def native_fixture():
    kap = 2
    x, y, u, v = 19, 11, 77, 29
    a, b = f(x, kap)-f(y, kap), f(u, kap)-f(v, kap)
    k, ell = 28, 120
    ha, hb = 12*kap+3*k*k, 12*kap+3*ell*ell
    assert 4*a == k**3+4*kap*k and 4*b == ell**3+4*kap*ell
    xa, xb = Fraction(12*a,x-y), Fraction(12*b,u-v)
    ya, yb = Fraction(36*a*(x+y),x-y), Fraction(36*b*(u+v),u-v)
    assert ya*ya == weierstrass(a,kap,xa)
    assert yb*yb == weierstrass(b,kap,xb)
    lam = (xa-ha)/(xb-hb)
    # Common coordinate z=X_a-ha=lam*(X_b-hb). Both covers
    # branch at 0 and infinity; distinguish the other four branches.
    z=sp.symbols('z')
    pol_a=sp.Poly(weierstrass(a,kap,z+ha),z,domain='QQ')
    pol_b=sp.Poly(weierstrass(b,kap,z/lam+hb),z,domain='QQ')
    assert pol_a.gcd(pol_a.diff()).degree() == pol_b.gcd(pol_b.diff()).degree() == 0
    assert pol_a.gcd(pol_b).monic() == sp.Poly(z,z,domain='QQ')
    assert xa-ha == lam*(xb-hb) != 0
    assert (k,ell) in receiver(a-b,kap)
    # Union of branch loci: 3+3-1 finite points, and infinity.
    r=pol_a.degree()+pol_b.degree()-pol_a.gcd(pol_b).degree()+1
    assert r==6 and 1+(-8+2*r)//2==3
    return len(receiver(a-b,kap)), (a,b,lam)


def exhaustive():
    count=0
    for kap in (0,2,-111):
        M=130
        key = defaultdict(list)
        for k in range(-4*M,4*M+1):
            big = k**3+4*kap*k
            if big % 4 == 0:
                a=big//4
                if a and 16*kap**3+27*a*a:
                    h=12*kap+3*k*k
                    assert h and weierstrass(a,kap,h)==0 and Fraction(12*a,h)==k
                    key[a].append(k)
        data=[]
        for x in range(1,M+1):
            for y in range(-M,M+1):
                if x==abs(y) or y==0:
                    continue
                a=f(x,kap)-f(y,kap)
                data += [(x,y,a,k) for k in key[a]]
        for x,y,a,k in data:
            for u,v,b,ell in data:
                if a==b or len({abs(x),abs(y),abs(u),abs(v)})!=4:
                    continue
                assert (k,ell) in receiver(a-b,kap)
                count+=1
    return count


if __name__=='__main__':
    print("genuine genus-three linked fibre:",native_fixture())
    print("genuine private physical divisor receipts:",exhaustive())
