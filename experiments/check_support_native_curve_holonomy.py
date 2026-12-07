#!/usr/bin/env python3
"""Actual pure-cubic raw chart: exact six-cycle labels vs Fourier Schatten 6."""
from collections import Counter
from cmath import exp, pi
from math import isclose

def mult(t,u,p):
    return ((t[0]+u[0])%p, t[1]*u[1]%p)

def inv(t,p):
    return (-t[0]%p,pow(t[1],-1,p))

def test(p,a=1,b=3):
    assert p%3==2
    cube={j**3%p:j for j in range(p)}
    E=[(x,cube[(x**3-a)%p],(2*x+1)%p,cube[((2*x+1)**3-b)%p]) for x in range(p)]
    E=[s for s in E if (s[0]-s[2])%p and (s[1]-s[3])%p]
    def labels(E,F):
        x,y,X,Y=E
        u,v,U,V=F
        d,e=(U-u+x-X)%p,(V-v+y-Y)%p
        R=(X-Y)*pow((x-y)%p,-1,p)%p
        B=(U-V)*pow((u-v)%p,-1,p)%p
        m=(1-R*B)%p
        if not (d and e and m): return None
        h=((x**3-X**3+U**3-u**3)*((x-u)*pow(d,-1,p)+(y-v)*pow(e,-1,p)-1))%p
        return h,m
    L=[[labels(e,f) for f in E] for e in E]
    n=len(E)
    H={}
    for i in range(n):
        for j in range(n):
            H[i,j]=Counter(mult(z,inv(w,p),p) for z,w in zip(L[i],L[j]) if z and w)
    t=0
    for i in range(n):
        for j in range(n):
            for k in range(n):
                C=H[k,i]
                t+=sum(n1*n2*C[inv(mult(a,b,p),p)] for a,n1 in H[i,j].items()
                                                   for b,n2 in H[j,k].items())
    g=next(g for g in range(2,p) if len({pow(g,j,p) for j in range(p-1)})==p-1)
    log={pow(g,j,p):j for j in range(p-1)}
    # Optional but real check: explicitly take the third power trace of every Fourier Gram.
    if p<=17:
        value=0
        for c in range(p):
            for d in range(p-1):
                G={(i,j):sum(m*exp(2j*pi*(c*z[0]/p+d*log[z[1]]/(p-1)))
                             for z,m in H[i,j].items())
                   for i in range(n) for j in range(n)}
                value+=sum(G[i,j]*G[j,k]*G[k,i] for i in range(n)
                            for j in range(n) for k in range(n)).real
        assert isclose(value/(p*(p-1)),t,abs_tol=1e-6)
    assert t<6*p**4
    print(p,n,t,round(t/p**4,6))
for p in (11,17,23,29): test(p)
