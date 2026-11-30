"""Exact symbolic invariants and finite incidence checks; not a proof of growth."""
from collections import defaultdict
from fractions import Fraction as F
from itertools import product
from math import gcd
import sympy as sp

a, b, h, k, d = sp.symbols('a b h k d')
Q = lambda a,b: a*a+a*b+b*b
U = lambda a,b: a*b*(a+b)
D = lambda a,b,k,d: (a*b)**2*((a+b)**2-3*a*b+3*k)-a*b*(a+b)*d+d*d
L = lambda a,b,k,d: Q(a,b)*(U(a,b)+d)+3*k*U(a,b)
W = h**3+k*h-d
P = W*((W-3*k*h)**2+9*k*h**4)
assert sp.factor(P/(h**3)-(h**6+6*k*h**4-3*d*h**3+9*k*k*h*h-3*k*d*h+
                 4*k**3+3*d*d-3*k*d*d/h**2-d**3/h**3)) == 0
assert sp.factor(L(a,b,k,d)+3*k*d-(Q(a,b)+3*k)*(U(a,b)+d)) == 0
assert sp.factor(L(a,b,k,d)-L(a,-a-b,k,d)) == 0
assert (sp.Poly(P,h).nth(0), sp.Poly(P,h).nth(9)) == (-d**3, 1)

def jj(x,k,d):
    p = F(x**3+k*x-d,3*x)
    return p*((p-k)**2+k*x**2)

numbers = tuple(h for h in range(-12, 13) if h)
stat = defaultdict(int)
for k,d in product((-3,0,2), (-9,4,11)):
    binsD,binsL=defaultdict(list),defaultdict(list)
    scores={a:jj(a,k,d) for a in numbers}
    for a,b in product(numbers, repeat=2):
        de,le=D(a,b,k,d),L(a,b,k,d)
        binsD[de].append((a,b));binsL[le].append((a,b))
        assert (de-d*d)%(a*b)==0
        if de==d*d:
            g=gcd(a,b);u,v=a//g,b//g
            assert d % (u*v) == 0
            assert g*u*v*(g*g*(u*u-u*v+v*v)+3*k)==d*(u+v)
        if le==-3*k*d:
            assert Q(a,b)==-3*k or U(a,b)==-d
        val=scores[a]-scores[b]
        if val:
            assert 27*d**6*val.numerator % de==0
        for r,s in ((1,1),(1,2),(2,1),(3,2)):
            # Synthesize the constant C from this pair, then test both
            # primitive-divisor arguments on exactly cleared coefficients.
            c=scores[a]**r-scores[b]**s
            g=gcd(a**(3*r),b**(3*s));x,y=a**(3*r)//g,b**(3*s)//g
            mult=c.denominator*27**max(r,s)
            u0=mult*(-d**3)**r//(27**r)
            v0=mult*(-d**3)**s//(27**s)
            assert u0**(3*r)%x==v0**(3*s)%y==0
            stat['primitive certificates']+=1
    stat['singular D pairs'] +=len(binsD[d*d])
    stat['singular L pairs'] +=len(binsL[-3*k*d])
print(dict(stat))
