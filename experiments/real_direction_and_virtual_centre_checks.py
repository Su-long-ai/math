#!/usr/bin/env python3
"""A real locked cubic pair with exact opposite virtual-centre certificates.

This checks arithmetic identities and finite-field kernel prerequisites, not
the character-sieve estimates, which require their full prime averages.
"""
from itertools import combinations
from math import gcd, prod
import sympy as sp


def check_identities():
    d,h,z,r,k,x,xp,y,yp = sp.symbols("d h z r k x xp y yp")
    f = lambda x: x**3+k*x
    G = lambda h,z: d-f(z)+f(z-h)
    assert sp.expand(G(h,z)-G(h,r)+3*h*(z-r)*(z+r-h)) == 0
    got = G(x-xp+yp-y,x).subs(d,f(x)-f(xp)+f(yp)-f(y))
    assert sp.expand(got-3*(yp-y)*(yp-xp)*(y+xp)) == 0
    assert sp.expand(h*(4*(f(z)-f(z-h))-h**3-4*k*h)-3*h*h*(2*z-h)**2) == 0
    assert sp.discriminant(G(h,z),z).expand() == sp.expand(3*h*(4*d-h**3-4*k*h))


def check_actual_pair():
    p,q,s = 5,11,17
    first,second = (9,317,249,402),(13,46,23,261)
    (x0,xp0,y0,yp0),(x1,xp1,y1,yp1) = first,second
    assert len(set(first+second)) == len({z*z%(q*s) for z in first+second}) == 8
    for x,xp,y,yp in (first,second):
        assert (x-y)%p == (yp-xp)%p == (x-xp)%q == (yp-y)%s == 0
        assert (x-xp)%s and (yp-y)%q
    d = x0**3-xp0**3+yp0**3-y0**3
    assert d == x1**3-xp1**3+yp1**3-y1**3 == 17672275 and d%q and d%s
    u0,v0,h0 = -308,153,-155
    u1,v1,h1 = -33,238,205
    assert (x0-xp0,yp0-y0) == (u0,v0)
    assert (x1-xp1,yp1-y1) == (u1,v1)
    assert h0 == u0+v0 and h1 == u1+v1
    A,B = u0*v1,u1*v0
    area = A-B
    cube_f = A*A+A*B+B*B
    assert area*cube_f == A**3-B**3
    m1,m3 = 73,457
    assert area%m1 == cube_f%m3 == 0 and gcd(m1*m3,6*d*A*B)==1
    assert all(sp.isprime(m) for m in (m1,m3))
    assert gcd(m1,m3)==1 and m3%3 == 1
    for m in (m1,m3,m1*m3):
        v0i,v1i = pow(v0,-1,m),pow(v1,-1,m)
        r0,r1 = u0*v0i%m,u1*v1i%m
        zeta = r1*pow(r0,-1,m)%m
        assert pow(zeta,3,m)==1
        if m==m1: assert zeta==1
        if m==m3: assert zeta!=1
        S0,S1 = (x0+xp0)*v0i%m,(x1+xp1)*v1i%m
        W0,W1 = (y0+yp0)*v0i%m,(y1+yp1)*v1i%m
        a = pow(zeta,2,m)*S1%m
        assert (4*d*(v0i**3-v1i**3)-3*(r0*(S0-a)*(S0+a)+(W0-W1)*(W0+W1)))%m == 0
    G = lambda h,z: d-z**3+(z-h)**3
    assert G(h1,x1) == 3*v1*(yp1-xp1)*(y1+xp1)
    excluded = (6*d*h0*h1*(h0-h1)*u0*v0*u1*v1
                *prod(G(h1,z) for z in second)
                *prod(d-z**3-r**3 for z,r in combinations(second,2))
                *prod((z-r)*(z+r) for z,r in combinations(first+second,2)))
    assert excluded != 0
    mods = (1097,139,431,15661)
    for z,m in zip(second,mods):
        assert sp.isprime(m) and gcd(m,excluded)==1 and G(h0,z)%m==0
        assert all(G(h0,r)%m for r in second if r!=z)
        assert (int(h0*(4*d-h0**3)//3)-h0*h0*(2*z-h0)**2)%m==0
        assert z-h0 not in first+second
    assert all(gcd(a,b)==1 for a,b in combinations(mods,2))
    print(f"Same exact d={d}; direction moduli {(m1,m3)}; four private virtual mates {mods}.")


def check_finite_kernel_prerequisites():
    X=sp.symbols("X")
    for p in (7,11,17,23):
        for d,k in ((5,0),(3,2)):
            rows=[]
            for h in range(p):
                g=sp.Poly(d-h*(3*X*X-3*h*X+h*h+k),X,modulus=p)
                if h and (4*d-h**3-4*k*h)%p:
                    assert g.degree()==2 and g.gcd(g.diff()).degree()==0
                    rows.append(g.monic())
            assert len(rows)>=p-4
            assert all(a.gcd(b).degree()<2 for a,b in combinations(rows,2))


if __name__=="__main__":
    check_identities()
    check_actual_pair()
    check_finite_kernel_prerequisites()
