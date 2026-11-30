"""Exact finite tests of the signed two-projection lift argument."""
from itertools import combinations
from math import gcd, isqrt

def sdiv(n):
    for d in range(1,isqrt(abs(n))+1):
        if n % d == 0:
            yield d
            yield -d
            if d*d != abs(n):
                yield abs(n)//d
                yield -abs(n)//d

def quadratic(a,b,c):
    rad = b*b-4*a*c
    if rad < 0:
        return set()
    d = isqrt(rad)
    if d*d != rad:
        return set()
    return {z//(2*a) for z in (-b+d,-b-d) if z % (2*a) == 0}

def reconstruct(z1,z2,w1,w2):
    u = gcd(w1-z1,w2-z2)
    a,b=(w1-z1)//u,(w2-z2)//u
    assert a*b>0
    found=set()
    for g in sdiv(u):
        if g<0:
            continue
        v1,v2=g*a,g*b
        S = -v1**3-v2**3
        K = -v1**2*z1-v2**2*z2
        Q = -v1*z1**2-v2*z2**2
        for h in sdiv(S):
            if (h**3-S) % (3*h):
                continue
            prod = (h**3-S)//(3*h)
            for r in quadratic(1,-h,prod):
                s=h-r
                if not r or not s:
                    continue
                for x in quadratic(s*r*(r**3+s**3), -2*s*K*r**2, s*K**2-s**4*Q):
                    if (K-r*r*x) % (s*s):
                        continue
                    y=(K-r*r*x)//(s*s)
                    assert r*r*x+s*s*y == K and r*x*x+s*y*y == Q
                    assert r**3+s**3+v1**3+v2**3==0
                    step=u//g
                    z=(z1,z2,x,y)
                    w=(w1,w2,x+step*r,y+step*s)
                    assert sum(t**3 for t in z)==sum(t**3 for t in w)
                    found.add((z,w))
    return found

for t,u in combinations((20, 21, 25, 28, 41, 77),2):
    z=(t+4,2*t-1,-t+4,-2*t-1)
    w=(u+4,2*u-1,-u+4,-2*u-1)
    assert sum(i**3 for i in z)==126 and sum(i**3 for i in w)==126
    assert (z,w) in reconstruct(z[0],z[1],w[0],w[1])
print("Exact signed primitive direction and quadratic projection lifts passed.")
