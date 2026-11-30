"""Exact finite checks for the common quadratic mark."""
from itertools import product


def mark(x, xp, y, yp):
    u, v = x-xp, yp-y
    S, W = x+xp, yp+y
    H = u+v
    d = x**3-xp**3+yp**3-y**3
    J = u*S*S+v*W*W-u*v*H
    assert 4*d-H**3 == 3*J
    Q = u*S+v*W
    N = H*J
    assert N-Q**2 == u*v*((S-W)**2-H**2)
    return d,H,N


for roots in product(range(1,8), repeat=4):
    mark(*roots)
p,q,s=5,11,17
x,xp,y,yp=1,12,6,57
assert (x-y)%p == (yp-xp)%p == 0
assert (x-xp)%q == (yp-y)%s == 0
d,H,N=mark(x,xp,y,yp)
assert (d,H,N)==(183250,40,8920000)
assert d%q and d%s and N%q and N%s
assert len({r*r%(q*s) for r in (x,xp,y,yp)})==4
assert N%q==1 and N%s==15 and pow(N,(s-1)//2,s)==1
print("Verified the exact centered mark and nonzero square residues at two genuine crossings.")
