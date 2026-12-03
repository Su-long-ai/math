#!/usr/bin/env python3
"""Finite same-character two-axis Bessel regression."""

import cmath

def characters(p):
    for g in range(2,p):
        if len({pow(g,k,p) for k in range(p-1)})==p-1:
            prim=g
            break
    log={}
    x=1
    for k in range(p-1):
        log[x]=k
        x=x*prim%p
    out=[]
    for m in range(p-1):
        def chi(a,m=m):
            a%=p
            if a==0:
                return 0j
            return cmath.exp(2j*cmath.pi*m*log[a]/(p-1))
        out.append(chi)
    return out

p=13
r0,r1=2,7

# (s0,s1,mass, scalar decoration)
targets=[
    (3,4,.10,1+1j),
    (3,5,.05,2-1j),
    (6,4,.08,-1+2j),
    (9,8,.04,1-.5j),
]

alpha=max(
    sum(m for s0,s1,m,h in targets if s0==rho)
    for rho in range(p)
)
rhs=alpha*sum(m*abs(h)**2 for s0,s1,m,h in targets)

vals=[]
for chi in characters(p):
    # retain s1 as an orthogonal coordinate
    coords={}
    for s0,s1,m,h in targets:
        z=m*chi((s0-r0)%p)*chi((r1-s1)%p)*h
        coords[s1]=coords.get(s1,0j)+z
    vals.append(sum(abs(z)**2 for z in coords.values()))

lhs=sum(vals)/(p-1)
assert lhs <= rhs+1e-10

print("same_character_two_axis_bessel=PASS")
print("lhs",lhs,"rhs",rhs)
