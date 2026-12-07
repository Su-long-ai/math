#!/usr/bin/env python3
"""Exact CM companion valuations for the anchored one-pole sextic."""
from sympy import symbols, factor, cancel, Poly, Rational
from fractions import Fraction as F
x,s=symbols("x s")
D=(3*s*s+1)*(s*s-1)/(8*s**3)
V=-(1+s*s)/(2*s)
L=D*(x-1)**2+V*(x-1)+s
H=factor((x**3+3*x*L**2-(1+3*s*s))/(x-1)**3)
Q=cancel(H/(1+3*s*s))
Q0=Poly(Q,x)
# At 1+3s²=0, Q is 3x+1. At σ infinity, H/σ² has the denominator-branch reduction.
for (j,),c in Q0.terms():
    assert factor(cancel(c-[1,3,0][j])).subs(s**2,-Rational(1,3))==0
assert cancel((H/(s*s)).limit(s,+float('inf')) - 3*(9*x*x-33*x+64)/64)==0
assert factor(64-x*(3*x*x-10*x+15)**2)==-(x-1)**3*(9*x*x-33*x+64)

def val(x,p):
    m,n=abs(x.numerator),x.denominator
    assert m
    v=0
    while m%p==0: v+=1; m//=p
    while n%p==0: v-=1; n//=p
    return v
def powp(p,k): return F(p)**k
def is_cube_unit(x,p):
    assert val(x,p)==0
    u=x.numerator*pow(x.denominator,-1,p)%p
    return p%3==2 or pow(u,(p-1)//3,p)==1

seen=[0,0,0,0]
sharp=[]
for p in [7,11,13,17,19,29,31,37,41,59,71,89]:
    for ss in list(range(-4,0))+[0,1]:
        if ss==0: units=range(1,p*p)
        else: units=range(1,10)
        for s0 in units:
            if s0%p==0: continue
            S=F(s0)*powp(p,ss)
            eps=1+3*S*S
            for rr in range(-2,8):
                rho=powp(p,rr)
                K=rho**3*eps/4
                t=val(K,p)
                if t<=0 or t%3==0: continue
                A=(3*S*S+1)*(S*S-1)/(8*S**3*rho)
                v=-(1+S*S)/(2*S)
                for dd in range(0,9):
                    for a0 in [1,2,3]:
                        a=F(a0)*powp(p,dd)
                        b=A*(a-rho)**2+v*(a-rho)+rho*S
                        if b and val(b,p)<0: continue
                        Z3=K-(a**3+3*a*b*b)/4
                        if not Z3: continue
                        z3=val(Z3,p)
                        if z3<0 or z3%3 or not is_cube_unit(Z3/powp(p,z3),p): continue
                        seen[0]+=1
                        if z3==0:
                            assert p%3==1 and t==4*rr and val(eps,p)==rr>=1
                            seen[1]+=1
                        if p%3==2:
                            assert dd>=1 and z3>=3
                            seen[2]+=1
                            if pow(5,(p-1)//2,p)==1:
                                assert t>=8 and dd<rr and z3==t-5*(rr-dd)
                                seen[3]+=1
                                if t==8 and len(sharp)<3: sharp.append((p,t,dd,z3//3))
assert all(seen) and (11,8,3,1) in sharp
print("locally admissible samples / unit z / inert / restricted inert:",seen)
print("valuation-eight witnesses (p,v(K),v(a),v(z)):",sharp)
