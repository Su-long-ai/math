#!/usr/bin/env python3
"""Exact native companion squares, plus finite torus spectral smoke tests."""
import cmath
from fractions import Fraction as F
from itertools import combinations, permutations
from math import sqrt

def f(x):return x*x*x+2*x
def g(x,y):return f(x)-f(y)
def Q(x,y):return x*x+x*y+y*y+2

R={}
for x,y,u,v in permutations(range(2,16),4):
    s=g(x,y)-g(u,v); h=x-y; k=u-v
    N=k*Q(x,y)-h*Q(u,v)
    if s and N not in (0,s,-s):
        R.setdefault(s,[]).append(((x,y,u,v),N))
def leg(a,p):
    a%=p
    if not a:return 0
    return 1 if pow(a,(p-1)//2,p)==1 else -1
def residue(z,p):
    return z.numerator*pow(z.denominator,-1,p)%p
count=0
hits={}
for s,rows in R.items():
    for (E,x),(G,y) in combinations(rows,2):
        if len(set(E+G))!=8 or x==y:continue
        X,Y=F(x,s),F(y,s)
        U=(X*Y+1)/(X-Y)
        T=2*(X+Y)*(X*Y-1)/(X-Y)**2
        for c in (-1,1):
            L=(X*Y+c*(X+Y)-1)/(X-Y)
            assert L*L==U*U+1+c*T
            A=2*(x+y)*(x*y-s*s)-c*s*(x-y)**2
            assert A==(x+y+2*c*s)*(2*x*y-c*s*(x+y))
            for p in (13,17,29,37,41,53,61,73,89,97):
                if A%p or (s*(x-y)*x*y*(x*x-s*s)*(y*y-s*s)*(x*x+s*s)*(y*y+s*s))%p==0:continue
                if residue(L,p)==0:continue
                xx,yy=residue(X,p),residue(Y,p)
                DD=(xx+yy+2*c)%p
                PP=(2*xx*yy-c*(xx+yy))%p
                if DD==PP==0:continue
                if DD==0:
                    branch=1
                    LL=-( (xx+c)**2+2 )*pow(2*(xx+c)%p,-1,p)%p
                    assert yy==(-xx-2*c)%p
                else:
                    branch=2
                    LL=c*(3*xx*xx-2*c*xx+1)*pow(2*xx*(xx-c)%p,-1,p)%p
                    assert yy==(c*xx*pow((2*xx-c)%p,-1,p))%p
                    assert ((2*xx-c)*(2*yy-c))%p==1
                assert residue(L,p)==LL
                D=(residue(U,p)**2+2)%p
                assert D==LL*LL%p and leg(D,p)==1
                # fourth character on a square = Legendre of its chosen root
                v=pow(D,(p-1)//4,p)
                assert v==(leg(LL,p)%p)
                hits.setdefault((c,branch),(s,E,G,p,LL))
        count+=1
        if count>=5000 and len(hits)==4:break
    if count>=5000 and len(hits)==4:break
assert count>=5000 and len(hits)==4

for p in [11,13,19,29,41,59,67,101]:
    if p%4==1:
        unit=1
        elems=list(range(1,p))
        def mul(x,y):return x*y%p
        def kernel(z):
            return 0 if z==1 else leg((z*z-6*z+1)*pow((z-1)**2%p,-1,p),p)
    else:
        unit=(1,0)
        def mul(x,y):return ((x[0]*y[0]-x[1]*y[1])%p,(x[0]*y[1]+x[1]*y[0])%p)
        elems=[(a,b) for a in range(p) for b in range(p) if (a*a+b*b)%p==1]
        def kernel(z):
            if z==unit:return 0
            # V=i(z+1)/(z-1) belongs to F_p on the norm-one torus.
            den=((z[0]-1)%p,z[1]);con=(den[0],-den[1]%p)
            den_inv=pow(mul(den,con)[0],-1,p)
            V=mul(mul((0,1),((z[0]+1)%p,z[1])),con)
            assert V[1]==0
            return leg((V[0]*den_inv)**2+2,p)
    for z in elems:
        orbit=[unit]
        for _ in range(1,len(elems)):orbit.append(mul(orbit[-1],z))
        if len(set(orbit))==len(elems):break
    assert len(set(orbit))==len(elems)
    vals=[kernel(z) for z in orbit]
    m=len(vals)
    bound=max(abs(sum(w*cmath.exp(2j*cmath.pi*k*j/m) for j,w in enumerate(vals))) for k in range(m))
    assert bound<=5*sqrt(p)
print("PASS",count,"physical companion squares, all four nonprincipal unary forecast tests",hits)


# Exact full coefficient average on the same physical fixture.
checks=0
s,E,G,_,_=hits[(1,1)]
def native(E):
    x,y,u,v=E
    return (u-v)*Q(x,y)-(x-y)*Q(u,v)
x,y=native(E),native(G)
A0=2*(x+y)*(x*y-s*s)
B=s*(x-y)**2
for p in (7,11,19,23,31,43,47,59,67,71,79,83,103,107):
    if B%p==0:continue
    U=F(x*y+s*s,s*(x-y))
    a=(residue(U,p)**2+1)%p
    assert a!=0
    t=A0*pow(B,-1,p)%p
    bb=[b for b in range(p) if b not in (0,1,p-1)]
    chi=lambda b:leg(a*a-b*b,p)
    assert sum(chi(b) for b in range(p))==-leg(-1,p)
    numerator=sum((p-1 if (A0-b*B)%p==0 else -1)*chi(b) for b in bb)
    good=int(t not in (0,1,p-1) and chi(t)!=0)
    if good:assert chi(t)==1
    assert numerator==p*good-sum(chi(b) for b in bb)
    checks+=1
assert checks>=8
print("PASS",checks,"exact no-principal coefficient averages on native raw records")
