"""Exact K=J=2 same-subtotal check. Tests four ports per cell, NOT 150."""
from math import isqrt

def triple(t):
    return (6*t**3+1, 6*t**3-1, 6*t*t)

def sub(row, sig):
    return sum(e*x**3 for e,x in zip(sig,row))

def ports(x,y):
    return (x-y, x+y, x*x+x*y+y*y, x*x-x*y+y*y)

def prime(q):
    return q>1 and all(q%d for d in range(2,isqrt(q)+1))

X=[triple(t) for t in (2,3)]
Y=[tuple(37*v for v in triple(t))+(52,34) for t in (1,2)]
assert all(sub(x,(1,-1,-1))==2 for x in X)
assert all(sub(y,(1,-1,-1,-1,1))==2 for y in Y)
assert all(len(set(x+y))==8 for x in X for y in Y)
V=[c for x in X for y in Y for c in ports(x[0],y[2])]
Q=[173,271,62563,43,839,937,64189,61,59,11,181,39667,29,1051,103,13681]
assert len(set(Q))==len(V)==16
for i,p in enumerate(Q):
    assert prime(p) and V[i]%(p*p)!=0
    assert [int(v%p==0) for v in V]==[int(i==j) for j in range(len(V))]
print("same actual cubic subtotal 2; 4 cells x 4 literal ports; private valuation minor = I_16")
