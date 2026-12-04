#!/usr/bin/env python3
"""The CP94 literal companion multiplicative derivative has an exact lift."""
from fractions import Fraction as Q

def q(x,y,k=0): return x*x+x*y+y*y+k
def f(x,k=0): return x*x*x+k*x

def score(a,k=0): return f(a[0],k)-f(a[1],k)

def phi(e,d,k=0):
    x,y=e; a,b=d
    j=x-y; r=a-b
    N=j*q(a,b,k)-r*q(x,y,k)
    B=(a-x)*q(b,y,k)-(b-y)*q(a,x,k)
    return Q((f(a,k)-f(x,k))*N,B)

def nu(e,d,k=0):
    x,y=e; a,b=d
    lam=Q(q(a,b,k),q(x,y,k))-Q(a-b,x-y)
    mu=Q(q(b,y,k),q(a,x,k))-Q(b-y,a-x)
    return lam/mu

def volts(e,d,k=0):
    return Q((score(e,k)-score(d,k))*(d[0]-d[1]),(e[0]-e[1])-(d[0]-d[1]))

def mod(a,p):
    return a.numerator*pow(a.denominator,-1,p)%p

r0,r1=(74,5,55,103),(64,77,2,13)
s0,s1=(81,25,88,67),(34,40,69,16)
p=107
assert len(set(r0+r1+s0+s1))==16
for rec in [r0,r1,s0,s1]:
    x,w,y,z=rec
    assert (x**3+w**3-y**3-z**3)%p==0

for i,expect in [(2,(52,53)),(3,(16,89))]:
    c0,c1=(r0[0],r0[i]),(r1[0],r1[i])
    d0,d1=(s0[0],s0[i]),(s1[0],s1[i])
    for c in [c0,c1]:
        for d in [d0,d1]:
            assert nu(c,d)==phi(c,d)/score(c)
    literal=nu(c1,d1)*nu(c0,d0)/(nu(c0,d1)*nu(c1,d0))
    exact=phi(c1,d1)*phi(c0,d0)/(phi(c0,d1)*phi(c1,d0))
    az=volts(c1,d1)-volts(c0,d1)-volts(c1,d0)+volts(c0,d0)
    assert exact==literal and (mod(az,p),mod(exact,p))==expect
    assert exact.numerator and exact.denominator
    print(f"port={i}; exact rational lift={exact}; native pair={expect}")

# Also non-pure kappa and disjoint ordinary integer endpoints.
k=4
c0,c1,d0,d1=(2,5),(7,11),(13,17),(19,23)
for c in [c0,c1]:
    for d in [d0,d1]:
        assert nu(c,d,k)==phi(c,d,k)/score(c,k)
assert nu(c1,d1,k)*nu(c0,d0,k)/(nu(c0,d1,k)*nu(c1,d0,k))==(
      phi(c1,d1,k)*phi(c0,d0,k)/(phi(c0,d1,k)*phi(c1,d0,k)))
