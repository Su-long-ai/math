#!/usr/bin/env python3
"""Exact checks for the polarized chart, cone, and prime-power width."""
from sympy import Symbol, expand
A,B,E,c,k = map(Symbol, ("a","b","e","c","k"))
U, S = A+B, A-B
X = U+2*E
H = U-c-E
V = X+2*c
t = A**3+B**3-E**3+k*(U-E)
d0 = t-c**3-k*c
D = lambda h: d0-h**3-3*c*h**2-(3*c*c+k)*h
Q = A**2+B**2-c*c-E*E
L = H**2+2*c*H
W = E*U-S*S+4*c*c
A2 = V*V-4*c*V+4*(3*c*c+k)
N0 = 2*S*S+U*U-U*X+X*X


def val(x,p):
    if x == 0:
        return 100
    j=0
    while x%p==0:
        x//=p
        j+=1
    return j


def test_algebra():
    assert expand(W-3*(H+c)*U+2*Q+2*L)==0
    assert expand((2*H+V)*W-H*A2-c*V*V+4*d0)==0
    assert expand(V*A2/2-c*V*V+4*d0-4*D(-V/2))==0
    assert expand(N0+4*k-(A2-2*W))==0
    assert expand(3*(N0+4*k)*U-X**3-4*k*X-8*t)==0
    assert expand((N0-4*(2*A*A+4*A*E+3*E*E)).subs(B,-A-2*E))==0
    assert expand((N0-(2*(A-B)**2+(A+B)**2)).subs(E,-(A+B)/2))==0


def test_local():
    for p in (2,3,5,7):
        for j in range(1,4):
            m=p**j
            for a in range(1,7):
                for b in range(-8,9):
                    if __import__("math").gcd(a,b)!=1: continue
                    for t in range(-8,9):
                        g=min(j,val(b,p),val(t,p))
                        r=max(0,(j-g+1)//2-(2 if p in (2,3) else 0))
                        rows={x%p**r for x in range(m) if (a*x**3+4*b*x+8*t)%m==0}
                        assert len(rows)<=3, (p,j,a,b,t,rows)
    for p in (3,5,7,11,13):
        for lam in range(p):
            if (2*lam*lam+4*lam+3)%p: continue
            lam2=(-2-lam)%p
            assert (lam**3+lam2**3-1)%p==0
    print("polarized chart identities and small local pitch checks: pass")


if __name__=="__main__":
    test_algebra()
    test_local()
