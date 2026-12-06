#!/usr/bin/env python3
"""Exact true-octet regressions; not a test of an asymptotic sieve theorem."""
from fractions import Fraction
from math import prod
import sympy as sp

I, Y = sp.symbols("I Y")
a, b, C = 405, 77, 420  # d=4, r=2; C divisible by 4 and all odd p<=8
def f(x):
    return x**3+2*x
U, V = ((3,13),(6,16)), ((4,10),(9,15))
def score(X):
    x,y=X
    return f(x)-f(y)
def cc(X):
    x,y=X
    return Fraction(score(X),(x-y)**2)
c,d,e,h=map(cc,U+V)
assert score(U[0])-score(U[1]) == score(V[0])-score(V[1])
assert (c-d)*(e-h)/((c-e)*(d-h)) == Fraction(a,b)
def N(A,B):
    t,u=A*A-1152*B*B,18*A*B-288*B*B
    return t*t+t*u-4*u*u
g=I+C*I**2
S=sp.Poly(N(a+b*g,b),I)
assert S.degree()==8
assert all(F.degree()>=4 for F, k in sp.factor_list(S)[1])
P=[b*(Y-I)-a, I*Y+2*I-513, Y-7]
assert sp.expand(P[0].subs(Y,I+sp.Rational(a,b)))==0
R=[]
for T in P:
    Q=sp.Poly(T.subs(Y,g+sp.Rational(a,b)),I).clear_denoms()[1]
    assert not Q.is_zero and Q.degree()<4
    J=sp.resultant(S,Q)
    assert J
    R.append(J)
limit=5000
small=list(sp.primerange(2,limit+1))
hits=[]
for p in sp.primerange(limit+1,100000):
    if p%4!=3 or pow(17,(p-1)//2,p)!=1 or pow(41,(p-1)//2,p)!=1: continue
    if any(J%p==0 for J in R): continue
    rr=pow(17,(p+1)//4,p)
    ss=pow(41,(p+1)//4,p)
    inv2=pow(2,-1,p)
    roots={6*((1+r)*inv2)*((1+s)*inv2-2)%p for r in (rr,-rr) for s in (ss,-ss)}
    if len(roots)!=4: continue
    for z in roots:
        candidates=sp.sqrt_mod((1-4*C*(a*pow(b,-1,p)-z))%p,p,all_roots=True)
        for k in candidates:
            i=int((k-1)*pow(2*C,-1,p)%p)
            while i%4 or i<300: i+=p
            for j in range(i,i+120*p,4*p):
                value=N(a+b*(j+C*j*j),b)
                assert value%p==0 and value%4==3 and value>0
                if value%(p*p)==0 or any(value%l==0 for l in small):continue
                assert all(int(T.subs({I:j,Y:z}))%p for T in P)
                hits.append((p,j,z))
                break
            if hits and hits[-1][0]==p:break
        if hits and hits[-1][0]==p:break
    if len(hits)==3:break
assert len(hits)==3
print("PASS", len(R), "nonzero exact resultants; split/nonsplit lifts",hits)
