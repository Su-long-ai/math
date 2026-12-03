#!/usr/bin/env python3
"""Exact true 8-root nondeep profile and K3 goodness regression."""
from fractions import Fraction as Q
from itertools import combinations
from math import gcd, prod

x = (1725, 921, 25, 648)
y = (1656, 1105, 163, 625)
p, q, r = 83, 683, 23
e = (1,1,-1,-1)
u = tuple(b-a for a,b in zip(x,y))
T = sum(s*a**3 for s,a in zip(e,x))
H = sum(a**3-b**3 for a,b in zip(x[:2],y[:2]))
assert (T,H)==(5642069669,23642045)
assert T%p==H%q==0 and T%q and H%p and T%r
assert sum(s*b**3 for s,b in zip(e,y))==T
assert sum(a**3-b**3 for a,b in zip(x[2:],y[2:]))==H
assert len(set(x+y))==8
def signed_class(v, prime):
    v %= prime
    return min(v,prime-v)
for prime in (p,q):
    assert len({signed_class(z,prime) for z in x+y})==8
    assert len({signed_class(z**3,prime) for z in x+y})==8
score = [sum(v**3 for v in row) for row in (x[:2],x[2:],y[:2],y[2:])]
cells = [(s%p,s%q) for s in score]
assert len(set(cells))==4
for c in cells:
    assert sum(((z1**3+z2**3)%p,(z1**3+z2**3)%q)==c
               for z1,z2 in combinations(x+y,2))==1
assert all(a%r==0 and a%(r*r) for a in u)
assert len({z%r for z in x})==4
assert all(sum(s*(b**j-a**j) for s,a,b in zip(e,x,y))%(r*r)==0 for j in (1,2))
w = [s*a//r for s,a in zip(e,u)]
Pi = [prod(x[i]-x[j] for j in range(4) if j!=i) for i in range(4)]
assert len({(a*b)%r for a,b in zip(w,Pi)})==1
assert all(sum(w[j]**3 for j in range(4) if mask>>j&1)%r for mask in range(1,16))
# Thus all nonempty normalized subset directional sums are nonzero mod r.
# The normalized pure centered quadric mod r is independent of W;
# its vertex is excluded by T, and the infinity-rank criterion is met.
def residue(v, modulus):
    z=Q(v); return z.numerator*pow(z.denominator,-1,modulus)%modulus
def val(z, prime):
    z=abs(z)
    assert z
    ans=0
    while z%prime==0:
        z//=prime
        ans+=1
    return ans
profiles=[]
for i in (0,2):
    a,b = x[i:i+2]
    c,d = y[i:i+2]
    h = c+d-a-b
    d2 = c*c+d*d-a*a-b*b
    J = c**3+d**3-a**3-b**3
    assert J==-H and all(val(z,r)==1 for z in (h,d2,J))
    A=(Q(d2,h)-h)/2
    B=(Q(J,h)+Q(h*h,2)-Q(3*d2,2))/3
    C=A*A-B
    assert (a-A)*(b-A)==(c-A-h)*(d-A-h)==C
    assert residue(C,q) and residue(C,r) and h%q
    assert residue(3*C-3*A*A-3*A*h-h*h,q)==0
    W = (c-a)*(d-b)*(c-b)*(d-a)
    assert W == h*h*C and val(W,r)==2
    assert 12*W==3*d2*d2+h**4-4*h*J
    profiles.append((h,d2,A,C,W))
h1,d1,A1,C1,W1=profiles[0]
h2,d2,A2,C2,W2=profiles[1]
assert (h1-h2)%(r*r)==(d1-d2)%(r*r)==0
assert residue(A1-A2,r)==residue(C1-C2,r)==0
assert W1!=W2 and (W1-W2)%(r**3)==0
print("private 2-axis CRT and nondeep profile verified",p,q,r,T,H)
print("Distinct quartic resultants:",W1,W2,"profiles:",profiles)
