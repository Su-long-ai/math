#!/usr/bin/env python3
"""Exact fixture for the gap-plane resultant and literal additive pole decoder."""
from fractions import Fraction as F
from itertools import product
from sympy import symbols, resultant, Poly

x, X, Y = symbols("x X Y")
def f(z,kap=0):
    return z**3+kap*z
def score(c,kap=0):
    return f(c[0],kap)-f(c[1],kap)
def gap(c):
    return c[0]-c[1]
def val(n,q):
    assert n
    v=0
    while n%q==0:
        n//=q
        v+=1
    return v

def resultant_cases():
    samples=0
    for kap in (0,2,-5):
        coords=[(a,b,s,u) for a,b,s,u in product(range(1,7),repeat=4) if len({a,b,s,u})==4]
        for a,b,c,d in coords[::5]:
            j,k=a-b,c-d
            t=score((a,b),kap)-score((c,d),kap)
            if not (t and score((c,d),kap)): continue
            polynomial=f(x,kap)-f(x-X,kap)-t
            for G in (Y-3*X+3*j-k, Y-X**2+j*j-k, Y**2-X**3+j**3-k*k):
                assert G.subs({X:j,Y:k})==0
                S=resultant(G.subs(Y,0),polynomial,X)
                assert S and Poly(S,x).degree()<=2*Poly(G.subs(Y,0),X).degree()
                assert S.subs(x,a)%k==0
                samples+=1
    assert samples>=300
    return samples

def pole():
    E=((225,465),(33,447))
    T=((51,24),(10,19))
    t=score(E[0])-score(E[1])
    assert t==score(T[0])-score(T[1])!=0
    j,k=map(gap,E)
    r,s=map(gap,T)
    D=score(E[0])-score(T[0])
    H=D*(F(r,j-r)+F(k,k-s))+t*(F(k,k-j)+F(r,s-r))
    q=89
    assert ((r-j)%q,k-s)==(0,-405) and (k-s)%q
    raw=sum(E+T,())
    for p in (q,353,1223):
        for g in (lambda z:z,lambda z:f(z)):
            assert len(set(i*g(a)%p for a in raw for i in (-1,1)))==16
    a=val(H.denominator,q)
    assert a==val(r-j,q)==1
    h=(r-j)//q**a
    poleunit=(H.numerator*pow(H.denominator//q**a,-1,q))%q
    D1=-poleunit*h*pow(j,-1,q)%q
    assert D1==D%q
    targetScore=(score(E[0])-D1)%q
    targetGap=j%q
    surviving=[(c,d) for c,d in product(raw,repeat=2)
        if (c-d)%q==targetGap and (f(c)-f(d))%q==targetScore]
    assert T[0] in surviving and len(surviving)<=2
    roots=[(c,d) for c,d in product(raw,repeat=2) if score((c,d))==score(T[0])-t]
    assert T[1] in roots
    return {"q":q,"t":t,"gapcofactor":h,"H":[H.numerator,H.denominator],
            "native_Delta":D1,"actual_c":surviving,"actual_d":roots}

print({"resultant_cases":resultant_cases(),"pole":pole()})
