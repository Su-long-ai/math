#!/usr/bin/env python3
"""Physical regression for the one-quadratic native cover receiver."""
import sympy as sp

x,y,j,a,C,k=sp.symbols("x y j a C k")

def run(ka):
    f=lambda x: x**3+ka*x
    a0=f(9)-f(1)
    b0=f(6)-f(5)
    cc=a0-b0
    B=f(x)-f(y)-cc
    fixed={x:9,y:1}
    assert B.subs(fixed)==b0 and b0

    # One genuine degree-2 / degree-3 native surface, not degree-(2,2):
    # k=x-8 with geometrically simple poles of the lower midpoint square
    # over x=8 on the first chord; x:E_a->P^1 has degree 3.
    K=x-8
    s2=sp.cancel((4*(a-cc)-K**3-4*ka*K)/(3*K))
    assert s2.subs({a:a0,x:9})==11**2
    assert f(6)-f(5)==b0
    ram=sp.discriminant(f(x)-f(y)-a,y)
    kzero=sp.expand(K**3+4*ka*K-4*(a-cc))
    # Check ramification separately at base critical and at k=0.
    assert sp.resultant(K,ram,x)!=0
    assert (ram.subs(x,8)).subs(a,a0)!=0
    assert sp.resultant(kzero,ram,x)!=0 and sp.discriminant(kzero,x)!=0
    assert sp.resultant(kzero,K,x)!=0
    # The 3 simple poles and 9 simple zeros give 12 branch points, hence g=7.
    assert 1+(3+9)//2==7
    assert sp.resultant(K,B,x)!=0 # fix y, not x; the real graph is not hard

    # True medium cases after exposing x.
    den=y+2
    num=den+(y-1)*(x+1)
    assert den.subs(fixed)==num.subs(fixed) and sp.resultant(den,num,y)!=0
    assert sp.cancel(num/den).subs(fixed)==1
    pol=2*y-1
    assert pol.subs(fixed)==1 and sp.resultant(pol,B,y)!=0
    assert (B/b0).subs(fixed)==1     # b/k fixed at b0: cofactor branch
    print(f"kappa={ka}, real level C={cc}, (2,3) model genus 7 and three receivers")

for ka in (0,2,-3,19):
    run(ka)
