"""Exact tables for full principal-level genus and fixed cubeclass arithmetic."""
from fractions import Fraction
from math import gcd
from itertools import product

def mod_genus(m):
    I = Fraction(m**3,2)
    for p in [2,3,5,7,11,13]:
        if m%p==0: I*=1-Fraction(1,p*p)
    return I, 1+I/2*(Fraction(1,6)-Fraction(1,m))
def primitive_cusps(m):
    return [(x,y) for x,y in product(range(m),repeat=2)
            if gcd(gcd(x,y),m)==1 and (x,y)<((-x)%m,(-y)%m)]
def P_fixed(m):
    M=m//3
    return sum(((x+M*y)%m,y) in ((x,y),((-x)%m,(-y)%m)) for x,y in primitive_cusps(m))
assert [mod_genus(m) for m in [3,6,9,12]]==[(12,0),(72,1),(324,10),(576,25)]
assert [(len(primitive_cusps(m)),P_fixed(m)) for m in [6,9]]==[(12,3),(36,9)]
# Exact positive roots of one true integer class used by the counting receiver.
roots=(8,3,5,4)
x,y,z,w=roots
a=x**3-y**3
C=a-z**3+w**3
assert C==424 and C==53*2**3 and w**3-53*2**3==z**3-a!=0
print("principal-level genera, cusp witnesses and genuine cubeclass/norm identity PASS")
