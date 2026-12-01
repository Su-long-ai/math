#!/usr/bin/env python3
"""Exact certificate for the A08 critical-height affine taxicab obstruction."""

from math import isqrt

P = 10007
V = (289, 78, 2809, 2808)
A0 = (5661696, 10893168, 54336, 2808)

a,b,c,d = V
x0,y0,z0,w0 = A0

assert a**3 + d**3 == b**3 + c**3
assert a**3 - b**3 == c**3 - d**3 == 23663017
assert a*b*c*d == 421668**2

def F(X):
    x,y,z,w = X
    return x**3-y**3-z**3+w**3

assert a*x0*x0-b*y0*y0-c*z0*z0+d*w0*w0 == 0
assert a*a*x0-b*b*y0-c*c*z0+d*d*w0 == 0
C0 = F(A0)
assert C0 == -1111111014653925143040

jv = a-b
jpv = c-d
hv = jv-jpv
qv = a*a-b*b-c*c+d*d
Rv = (a-b)*(a-c)*(d-b)*(d-c)
Deltav = jv*(c*c-d*d)-jpv*(a*a-b*b)
pair1 = a*a+a*b+b*b
pair2 = c*c+c*d+d*d
Omegav = jv*pair2-jpv*pair1
Nmu = (a+b)-(c+d)
Excv = hv*hv+3*Nmu*Nmu
G0 = a**3-b**3

assert (jv,jpv,hv,qv,Rv,Deltav,Omegav,Nmu,Excv,G0) == (
    211,1,210,71820,1451595600,1107750,4992784440,
    -5250,82731600,23663017,
)
assert Nmu == -25*hv

def prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d*d <= n:
        if n % d == 0:
            return False
        d += 2
    return True

assert prime(P) and P % 3 == 2
bad = [jv,jpv,hv,qv,Rv,Deltav,Omegav,Excv,G0]
for i in range(4):
    for k in range(i+1,4):
        bad.append(V[i]-V[k])
assert all(v % P for v in bad)

# Greedy disjoint-root-residue extraction from 1 <= r <= floor(sqrt(P)).
used = set()
chosen = []
for r in range(1, isqrt(P)+1):
    roots_mod = {(r*u) % P for u in V}
    assert len(roots_mod) == 4
    if used.isdisjoint(roots_mod):
        chosen.append(r)
        used.update(roots_mod)

assert len(chosen) == 88

all_roots = []
all_cubes = []
rows = []
hs = []
gap_pairs = []

for r in chosen:
    X = tuple(P*A0[i] + r*V[i] for i in range(4))
    x,y,z,w = X
    assert min(X) > 0
    assert F(X) == P**3*C0

    j = x-y
    jp = z-w
    h = j-jp
    q = x*x-y*y-z*z+w*w
    R = (x-y)*(x-z)*(w-y)*(w-z)
    Delta = j*(z*z-w*w)-jp*(x*x-y*y)
    pair_q1 = x*x+x*y+y*y
    pair_q2 = z*z+z*w+w*w
    Omega = j*pair_q2-jp*pair_q1
    nmu = (x+y)-(z+w)
    Exc = h*h+3*nmu*nmu
    g1 = x**3-y**3
    g2 = z**3-w**3

    assert (g1-g2) % P == 0
    assert g1 % P != 0
    for value in (j,jp,h,q,R,Delta,Omega,Exc):
        assert value % P != 0

    roots_mod = [u % P for u in X]
    cubes = [pow(u,3,P) for u in roots_mod]
    assert len(set(roots_mod)) == 4
    assert len(set(cubes)) == 4

    all_roots.extend(X)
    all_cubes.extend(cubes)
    rows.append(g1 % P)
    hs.append(h)
    gap_pairs.append((j,jp))

assert len(all_roots) == len(set(all_roots)) == 4*len(chosen)
assert len(all_cubes) == len(set(all_cubes)) == 4*len(chosen)
assert len(rows) == len(set(rows)) == len(chosen)
assert len(hs) == len(set(hs)) == len(chosen)
assert len(gap_pairs) == len(set(gap_pairs)) == len(chosen)

n = len(all_roots)
M = max(all_roots)
assert n == 352
assert M == 109007939976

print("PASS")
print("taxicab direction:", V)
print("square product sqrt:", 421668)
print("base:", A0)
print("common base level:", C0)
print("p:", P, "selected records:", len(chosen))
print("n:", n, "M:", M)
print("active rows:", len(set(rows)))
print("distinct exact h_-:", len(set(hs)))
