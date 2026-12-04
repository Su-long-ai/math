#!/usr/bin/env python3
"""Actual p,q phase, gauges, and arc smoothing on the genuine nongauge fixture."""
from fractions import Fraction as Fr
from itertools import product
from math import isqrt

def g(e): return e[0]**3-e[1]**3
def gap(e): return e[0]-e[1]
def Q(x,y): return x*x+x*y+y*y
def K(e): return Fr(Q(*e),gap(e))
def N(a,b): return gap(a)*Q(*b)-gap(b)*Q(*a)
def D(a,b):
    x,y=a;u,v=b
    return (u-x)*Q(v,y)-(v-y)*Q(u,x)
def phi(a,b): return Fr((b[0]**3-a[0]**3)*N(a,b),D(a,b))
def H(E,F):
    e,i=E;c,d=F
    j,k,r,s=map(gap,(e,i,c,d))
    t,de=g(e)-g(i),g(e)-g(c)
    assert t==g(c)-g(d)
    return de*(Fr(r,j-r)+Fr(k,k-s))-t*(Fr(k,j-k)+Fr(r,r-s))
def V(E,F):
    e,i=E;c,d=F
    return phi(e,c)*phi(i,d)/(phi(e,i)*phi(c,d))
def val(x,p):
    x=Fr(x)
    if not x:
        return None
    def n(z):
        k=0
        while z%p==0:
            z//=p;k+=1
        return k
    return n(x.numerator)-n(x.denominator)
def red(z,p):
    z=Fr(z)
    return z.numerator*pow(z.denominator,-1,p)%p
def prime(p):
    return p>1 and all(p%d for d in range(2,isqrt(p)+1))
def clean(x,q,A):
    for f in (lambda z:z,lambda z:z**3):
        if f(x)%q==0 or any(y!=x and (not (f(x)-f(y))%q or not (f(x)+f(y))%q) for y in A):
            return False
    return True



from math import gcd, pi, sin, log
import cmath

p,q,t=30029,37,-43992485
E=(((195,272),(416,344)),((91,290),(336,260)),
   ((106,340),(348,331)),((687,271),(800,547)))
A=tuple(z for r in E for pair in r for z in pair)
assert len(A)==len(set(A))==16
assert t%p==0 and t%q and prime(p) and prime(q)
assert all(clean(x,p,A) for x in A)
assert len({s*x%q for s in (-1,1) for x in A})==32
assert all(g(e)-g(i)==t and red(Fr(g(e),(gap(e)-1)**2),q)==20 for e,i in E)
edges=((0,2),(0,3),(1,2),(1,3))
hs={(i,j):red(H(E[i],E[j]),p) for i,j in edges}
vs={(i,j):red(V(E[i],E[j]),p) for i,j in edges}
qH=[]
for i,j in edges:
    e,u=E[i];c,v=E[j]
    dk,jj,r,s=gap(u),gap(e),gap(c),gap(v)
    qH.append(red((g(e)-g(c))*(Fr(r,jj-r)+Fr(dk,dk-s)),q))
assert qH==[17,16,34,26] and (qH[0]-qH[1]-qH[2]+qH[3])%q==30
def factor_unique(z):
    p=2;out=[]
    while p*p<=z:
        if not z%p:
            out.append(p)
            while not z%p:
                z//=p
        p+=1
    return out+([z] if z>1 else [])
fac=factor_unique(p-1)
gen=next(a for a in range(2,p) if all(pow(a,(p-1)//d,p)!=1 for d in fac))
ind={pow(gen,j,p):j for j in range(p-1)}

def e(u):return cmath.exp(2j*pi*u)
K=512
eps=.045
err=(1+log(K+1))/(2*(K+1)*eps)
def smooth(x,center,width):
    C=[width]
    for k in range(1,K+1):
        C.append((1-k/(K+1))*sin(pi*k*width)/(pi*k)*sin(2*pi*k*eps)/(2*pi*k*eps))
    return C[0]+2*sum(C[k]*e(k*(x-center)).real for k in range(1,K+1))
def inside(x,c,w):
    return (x-c+.5)%1-.5<=w/2 and (x-c+.5)%1-.5>=-w/2
widths=(.33,.41,.49,.58)
centers=(.01,.19,.37,.83)
count=0
for xi in (1,31,247,p-2):
    for chi in [k for k in (1,5,7,11,19,23,29,p-2) if gcd(k,p-1)==1]:
        theta=[]
        for i,j in edges:
            theta.append((xi*hs[i,j]*(p-1)+p*chi*ind[vs[i,j]])%(p*(p-1))/(p*(p-1)))
        vals=[]; major=[]; minor=[]
        for x,c,w in zip(theta,centers,widths):
            I=int(inside(x,c,w))
            lo=smooth(x,c,w-2*eps)-err
            hi=smooth(x,c,w+2*eps)+err
            assert lo<=I+1e-10 and I<=hi+1e-10
            vals.append(I);major.append(hi);minor.append(lo)
        # Actual four-edge phase in its one shared old mode, not four
        # independent characters. The telescoping polynomial bound is uniform.
        v0=1.0;v1=1.0
        for I,lo,hi in zip(vals,minor,major):
            v0*=I;v1*=(lo+hi)/2
        epsbd=sum(hi-lo for lo,hi in zip(minor,major))*(1+err)**4
        assert abs(v0-v1)<=epsbd+1e-10
        count+=1
print("same true p,q,t",p,q,t,"four old mixed phases and native q alternation",qH)
print("shared primitive mixed modes with exact phase exponents and arc bounds",count)
