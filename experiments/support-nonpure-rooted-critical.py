#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product

# Synthetic integral cubic coefficients with rational critical parameter r,
# choose T0 from the exact repeated-root equations, then audit reconstruction.
cases=0
for a,U,W,r in product((F(1),F(2),F(-3),F(1,4)),range(-5,6),range(1,5),(F(-1),F(2),F(1,2),F(3,2))):
    V=-(3*W*r*r+a*U)/(2*r)
    t=U+V+W
    T0=a*U*r+V*r*r+W*r**3
    if not t or not T0:continue
    u=1/r
    den=u*u-2*u+1/a
    N=u*u*(t+T0*u*u-2*T0*u/a)
    assert W*den==N
    assert a*U==W/u**2+2*T0*u
    assert V==-T0*u**2-2*W/u
    cases+=1

# Pin the identities on true distinct roots (not arbitrary polynomial shape).
phys=0
for X,Y,A,B in product(range(1,9),repeat=4):
    if len({X,Y,A,B})!=4: continue
    for k in (-5,1,4):
        H=A-B-Y+X
        Q=A*A-B*B-Y*Y+X*X
        v=(A-X)**2-(B-X)**2-(Y-X)**2
        w=(A-X)**3-(B-X)**3-(Y-X)**3
        t=A**3-B**3-Y**3+X**3+k*H
        assert 3*v*v-4*H*w==3*Q*Q-4*H*(t-k*H)
        deriv=H*(3*X*X+k)+6*X*v+3*w
        assert deriv==3*(t-X*Q)-2*k*H
        assert deriv-3*(Y-X)*Q==3*(t-Y*Q)-2*k*H
        S=B+Y-A
        Qp=B*B+Y*Y-A*A
        Lp=B**3+Y**3-A**3
        assert S==X-H and Qp==X*X-Q and Lp==X**3+k*X-t-k*S
        assert 2*(Lp-S**3)==3*(Qp-S*S)*(B+Y)
        assert S**3-Lp==3*(B+Y)*(B-A)*(Y-A)
        phys+=1

# A genuine positive distinct-root interpolation basepoint on the non-pure curve.
X,Y,A,B,k,b=34,35,11,4,882,24
H=A-B-Y+X
Q=A*A-B*B-Y*Y+X*X
v=Q-2*X*H
W=(A-X)**3-(B-X)**3-(Y-X)**3
U=(3*X*X+k)*H
V=3*X*v
t=U+V+W
assert (H,v,W,t)==(6,-372,14832,2988)
raw=F(1,2)
assert (3*b*b+k)*H*raw+3*b*v*raw**2+W*raw**3==t
assert (3*b*b+k)*H+6*b*v*raw+3*W*raw**2==0
ratio=F(b,X)
a=(3*X*X+k/ratio**2)/(3*X*X+k)
T0=t/ratio**3
u=ratio/raw
assert u*u-2*u+1/a==t+T0*u*u-2*T0*u/a==0
alpha=T0*u*u/X
beta=2*X-2*a*u*(3*X*X+k)/(3*X)
assert alpha and Q==beta*H+alpha
assert 33**3+k*33<X**3+k*X-t==66304<34**3+k*34
print("ok:", cases, "critical reconstructions;", phys, "true distinct-root checks; 1 physical interpolation basepoint")
