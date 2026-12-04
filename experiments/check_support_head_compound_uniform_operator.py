#!/usr/bin/env python3
"""Exact physical defect-weighted compounds and complete head trace normalization."""
from fractions import Fraction
from itertools import product
from math import log, sqrt
import numpy as np
from sympy import symbols, expand

N=3
x=symbols("x0:3")
a=symbols("a0:3")
F=sum((x[i]-x[(i+1)%N])*a[i]**3+(x[i]**3-x[(i+1)%N]**3)*a[i] for i in range(N))
for i in range(N):
    xi,xj=x[i],x[(i+1)%N]
    ai,ah=a[i],a[(i-1)%N]
    assert expand(F.diff(ai)-(xi-xj)*(3*ai*ai+xi*xi+xi*xj+xj*xj))==0
    assert expand(F.diff(xi)-(ai-ah)*(3*xi*xi+ai*ai+ai*ah+ah*ah))==0

# Same original true h and native p/q score-private dictionary. All
# literal graph and cofactor factors on our three prescribed physical
# ports are live, including the signed role.
p,q,h=41,29,1421
R=(48,93,76,78)
T=(59,95,102,5)
P=lambda x:x**3
Q=lambda x,y:x*x+x*y+y*y
S=lambda r:P(r[0])+P(r[1])
for s in (R,T):
    x,w,y,z=s
    assert P(x)+P(w)-P(y)-P(z)==h
for ell in (p,q):
    assert len({min(x%ell,-x%ell) for x in R+T})==8
    assert len({P(x)%ell for x in R+T})==8
assert h%q==0 and h%p and (S(R)-S(T))%p==0 and (S(R)-S(T))%q!=0
x,w,y,z=R
a,b,c,d=T
ports0=((x,y),(x,z),(x,-w))
ports1=((a,c),(a,d),(a,-b))
Dz=[]
for E,Tp in zip(ports0,ports1):
    X,Y=E
    A,C=Tp
    j,r=X-Y,A-C
    G,g=P(X)-P(Y),P(A)-P(C)
    U=P(A)-P(X)
    Nc=j*Q(A,C)-r*Q(X,Y)
    Bc=(A-X)*Q(C,Y)-(C-Y)*Q(A,X)
    assert all(z%q for z in (j,r,j-r,G,g,G-g,U,Nc,Bc))
    Dz.append((j-r)*Fraction((A-X)*(G-g),j-r))
assert Dz[0]-Dz[1]==(a-x)*((P(z)-P(y))-(P(d)-P(c)))
assert sum(Dz)==2*(a-x)*(P(x)-P(a))
assert ((a-x)*(P(x)-P(a)) - x*a**3 - x**3*a) == -x**4-a**4

for q in (17,29,41,67,97,131):
    u=np.arange(q,dtype=np.int64)
    x=u[:,None]
    a=u[None,:]
    F=(x*a**3+x**3*a+6*x*a)%q
    K=np.exp(2*np.pi*1j*F/q)
    G=K@K.conj().T
    eig=np.linalg.eigvalsh(G)
    assert np.allclose(np.diag(G),q)
    assert np.linalg.norm(K,2)/sqrt(q)<4
    if q==17:
        tr=np.sum(eig**2)
        direct=0j
        for i,j,b,c in product(range(q),repeat=4):
            direct+=np.exp(2*np.pi*1j*(F[i,b]-F[j,b]+F[j,c]-F[i,c])/q)
        assert abs(tr-direct)<1e-5
    r=int(log(q)/(4*log(3)))
    if r>=2:
        d=2*r-2
        assert 4*d*3**(d-1)<q
print("three real signed CRT ports, head trace-gradient and spectral normalization pass")
