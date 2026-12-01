"""Finite algebra checks for the A01 primitive determinant specialization."""
from math import gcd

def f(x,kappa=5):
    return x**3+kappa*x

def factors(x,w,kappa=5):
    s=x+w
    a=x*x-x*w+w*w+kappa
    return s,a

checks=0
for x in range(2,15):
    for w in range(2,15):
        s,a=factors(x,w)
        assert s*a == f(x)+f(w)
        for y in range(2,15):
            for z in range(2,15):
                r,b=factors(y,z)
                tau=f(x)+f(w)-f(y)-f(z)
                assert tau == s*a-r*b
                g=gcd(abs(s),abs(r))
                h=gcd(abs(a),abs(b))
                s0=s//g; r0=r//g; a0=a//h; b0=b//h
                assert tau%(g*h)==0
                assert s0*a0-r0*b0 == tau//(g*h)
                checks+=1
print(f"PASS: {checks} primitive determinant identities")
