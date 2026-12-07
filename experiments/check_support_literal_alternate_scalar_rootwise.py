#!/usr/bin/env python3
"""Exact alternate scalar factorization and the real quadratic Gauss axis."""
from math import isclose
from sympy import factor, symbols
import numpy as np

a,b,c,d,H,Delta=symbols("a b c d H Delta")
D=(a-c)*(b-d)
assert factor(Delta/2*((a+c)/(a-c)+(b+d)/(b-d))-Delta*(a*b-c*d)/D)==0
assert factor(Delta*(a*b-c*d)*(a-c)*(b-d)*b*d
              -(Delta*(a*b-c*d)/D)*D**2*b*d)==0
def test(p):
    g=next(g for g in range(2,p) if len({pow(g,j,p) for j in range(p-1)})==p-1)
    logs={pow(g,j,p):j for j in range(p-1)}
    char=lambda x,e: 0 if x%p==0 else np.exp(2j*np.pi*(e*logs[x%p]%(p-1))/(p-1))
    ep=lambda x:np.exp(2j*np.pi*(x%p)/p)
    exps=[e for e in (1,2,(p-1)//2,p-2) if e not in (0,p-1)]
    for e in exps:
        for L,xi in ((1,1),(2,3)):
            # a=b=1 after row unaries; characters are literal on D' and b d.
            K=np.zeros((p-1,p-1),dtype=complex)
            for r in range(2,p):
                for s in range(2,p):
                    h=L*((1+r)*pow((1-r)%p,-1,p)+(1+s)*pow((1-s)%p,-1,p))%p
                    den=(1-r)*(1-s)%p
                    A=h*den*den*s%p
                    K[logs[r],logs[s]]=ep(xi*h)*char(A,e)
            eig=np.fft.fft2(K)
            quad=e==(p-1)//2
            if quad:
                G=sum(char(x,e)*ep(x) for x in range(p))
                nul=p*G*char(xi,e)
                exceptional=eig[0,e]
                # Removing four lines leaves each one one Gauss sum, with intersections.
                assert abs(exceptional-nul)<=4*np.sqrt(p)+4+1e-7
                eig[0,e]-=nul
                assert isclose(abs(nul),p**1.5,rel_tol=1e-10)
            assert np.max(np.abs(eig))<=8*p
    print(p,"literal high-order and centered quadratic 2D Mellin axes verified")
for p in (11,17,29,41,61): test(p)
