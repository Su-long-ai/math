#!/usr/bin/env python3
"""Exact tests on true visible norm sections, cone rulings and pair-sum quadrics."""
from itertools import product
from sympy import Poly, symbols, expand

def test_f(x,kappa):
    return x*x*x+kappa*x

def private(row):
    return 0 not in row and len(set(map(abs,row)))==4

counts=[0,0,0]
for kappa in (0,1,-3,7):
    for y,z,w in product(range(2,12),range(2,12),range(15,18)):
        x=2*z*z-3*y*y
        if not private((x,y,z,w)):
            continue
        C=sum(test_f(t,kappa) for t in (x,y,z,w))
        if C:
            assert -3*x==(3*y)**2-6*z*z
            assert test_f(w,kappa)==C-sum(test_f(t,kappa) for t in (x,y,z))
            counts[0]+=1
    for d,u,v,w in product(range(1,5),range(1,9),range(1,9),range(13,16)):
        x,y,z=5-d*(u-v)**2,-5+d*u*u,7+d*v*v
        if not private((x,y,z,w)):
            continue
        assert (x+y+z-7)**2==4*(y+5)*(z-7)
        t=sum(test_f(r,kappa) for r in (x,y,z))-test_f(7,kappa)
        if t:
            assert t%(d*v)==0
            counts[1]+=1
    for x,z,w in product(range(1,8),range(2,13),range(2,13)):
        U=z*z+w*w
        y=U-x
        if not private((x,y,z,w)):
            continue
        C=sum(test_f(t,kappa) for t in (x,y,z,w))
        N,L=C-test_f(w,kappa),kappa-w*w
        resultant=N*N+w*w*L*L
        assert resultant % U == 0
        if C and resultant:
            counts[2]+=1

d,u,v,k=symbols("d u v k")
def f(t):
    return t**3+k*t
# The two coefficient regimes at the actual signed cancelling direction.
for velocities,tail in [((2,0,0),(0,1,1)),((0,0,1),(1,0,0))]:
    U=(-1,1,0)
    vertex=(5,-5,7)
    coords=[c+d*(a*u*u+b*u*v+e*v*v) for c,a,b,e in zip(vertex,U,velocities,tail)]
    residual=expand(sum(f(z) for z in coords)-f(7))
    assert all(dd>0 and vv>0 for (dd,uu,vv,kk),_ in Poly(residual,d,u,v,k).terms())
    expected=5 if velocities[0]+velocities[1] else 4
    assert Poly(residual,u).degree()==expected
assert all(c>100 for c in counts)
print("PASS: true private rows in norm, balanced cone and resultant classes",counts)

# A full-rank four-active Q=U(2x-U)+z^2+w^2, with a genuine nonzero x coefficient.
from math import isqrt
rank4=0
for kappa in (0,1,-3,7):
    for x,z,w in product(range(1,30),repeat=3):
        square=x*x+z*z+w*w
        y=isqrt(square)
        if y*y!=square or not private((x,y,z,w)):
            continue
        U=x+y
        C=sum(test_f(t,kappa) for t in (x,y,z,w))
        assert C
        assert U*(2*x-U)+z*z+w*w==0
        assert ((C-test_f(w,kappa))**2 + w*w*(kappa-w*w)**2)%U==0
        rank4+=1
assert rank4>100
A,B,D,U=symbols("A B D U")
x=A*U+B+D/U
y=U-x
assert expand(Poly(expand(U**3*(f(x)+f(y))),U).LC()-A**3-(1-A)**3)==0
print("PASS:",rank4,"true full-rank private quadric rows and exact Laurent score leading coefficient")
