#!/usr/bin/env python3
"""A08 exact certificate for a fixed-level family with broad ordinary defect.

The identity is a two-anchor extension of Choudhry's four-cube construction.
No third-party packages are required.
"""

from collections import defaultdict

P = 157
K = 5
A = K*K + 1
B = K*K - 1
C = 2*K
S = A + B
T = A**3 + B**3

assert C*C == A*A - B*B
assert T == 2*K*K*(K**4 + 3) == 31400
assert (K**4 + 3) % P == 0
assert T % P == 0


def block(u):
    # Signed polynomial identity at r=-u:
    # x^3 - y^3 - z^3 + w^3 = A^3+B^3.
    x = A + 3*S*u**6 - 3*C*u**3
    y = -B + 3*S*u**6 - 3*C*u**3
    z = 3*S*u**4 - 2*C*u
    w = C*u
    assert x**3 - y**3 - z**3 + w**3 == T
    return (x,y,z,w)


def audit(u):
    x,y,z,w = block(u)
    j = x-y
    jp = z-w
    h = j-jp
    q = x*x-y*y-z*z+w*w
    R = (x-y)*(x-z)*(w-y)*(w-z)

    v1 = x*x-y*y
    v2 = z*z-w*w
    Delta = j*v2-jp*v1

    pair1 = x*x+x*y+y*y
    pair2 = z*z+z*w+w*w
    Omega = j*pair2-jp*pair1

    Nmu = (x+y)-(z+w)
    Exc = h*h+3*Nmu*Nmu
    g = x**3-y**3

    assert j == S
    assert jp == 3*S*u**4-3*C*u
    assert h == S-3*S*u**4+3*C*u

    roots=(x,y,z,w)
    cubes=tuple(pow(a,3,P) for a in roots)
    return dict(
        roots=roots, cubes=cubes, j=j, jp=jp, h=h, q=q, R=R,
        Delta=Delta, Omega=Omega, Exc=Exc, g=g,
    )


# Every listed condition is one of the local generic / active-row cleanups.
good=[]
for rho in range(P):
    D=audit(rho)
    values=(D["j"],D["jp"],D["h"],D["q"],D["R"],D["Delta"],
            D["Omega"],D["Exc"],D["g"])
    if any(v % P == 0 for v in values):
        continue
    if any(c == 0 for c in D["cubes"]):
        continue
    if len(set(a % P for a in D["roots"])) != 4:
        continue
    if len(set(D["cubes"])) != 4:
        continue
    good.append(rho)

assert len(good) == 128

# Conflict graph: require distinct active rows and global cube-score injectivity.
records={rho:audit(rho) for rho in good}
conf={rho:set() for rho in good}
for i,rho in enumerate(good):
    D=records[rho]
    row=D["g"] % P
    cubes=set(D["cubes"])
    for sigma in good[i+1:]:
        E=records[sigma]
        if row == E["g"] % P or cubes.intersection(E["cubes"]):
            conf[rho].add(sigma)
            conf[sigma].add(rho)

# Deterministic min-current-degree greedy independent set.
remaining=set(good)
chosen=[]
while remaining:
    rho=min(remaining, key=lambda x:(len(conf[x] & remaining),x))
    chosen.append(rho)
    remaining.remove(rho)
    remaining.difference_update(conf[rho])

EXPECTED=[62,73,8,77,5,7,90,49,3,51]
assert chosen == EXPECTED

rows=[]
all_cubes=[]
all_roots=[]
exact_h=[]
for rho in chosen:
    u=P+rho
    D=audit(u)
    assert all(a > 0 for a in D["roots"])
    for key in ("j","jp","h","q","R","Delta","Omega","Exc","g"):
        assert D[key] % P != 0
    assert all(c != 0 for c in D["cubes"])
    rows.append(D["g"] % P)
    all_cubes.extend(D["cubes"])
    all_roots.extend(D["roots"])
    exact_h.append(D["h"])

assert len(rows) == len(set(rows)) == len(chosen)
assert len(all_cubes) == len(set(all_cubes)) == 4*len(chosen)
assert len(all_roots) == len(set(all_roots)) == 4*len(chosen)
assert len(exact_h) == len(set(exact_h)) == len(chosen)

# h(u)=S-3Su^4+3Cu is strictly decreasing for u>=1.
ordered=sorted((P+rho,audit(P+rho)["h"]) for rho in chosen)
assert all(ordered[i][1] > ordered[i+1][1] for i in range(len(ordered)-1))

assert rows == [90,30,67,86,70,146,66,81,5,68]
assert max(all_roots) == 34062221821482686

print("PASS")
print("p,k,T:",P,K,T)
print("good residues:",len(good))
print("selected residues:",chosen)
print("active rows:",rows)
print("distinct exact h_-:",len(set(exact_h)))
print("n:",len(all_roots),"M:",max(all_roots))
