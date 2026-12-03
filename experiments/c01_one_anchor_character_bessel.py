#!/usr/bin/env python3
"""Finite regression for one-anchor cofactor-character Bessel."""

import cmath

def chars(p):
    # primitive root by brute force
    for g in range(2,p):
        seen={pow(g,k,p) for k in range(p-1)}
        if len(seen)==p-1:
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

p=11
r0=3
# target tuples (r, mass, scalar Hilbert vector)
targets=[
    (4,0.10,1+2j),
    (4,0.05,-1j),
    (6,0.08,2-1j),
    (9,0.04,-2+0.5j),
]
alpha=max(
    sum(m for r,m,h in targets if r==rho)
    for rho in range(p)
)
rhs=alpha*sum(m*abs(h)**2 for r,m,h in targets)

vals=[]
for chi in chars(p):
    z=sum(m*chi((r-r0)%p)*h for r,m,h in targets)
    vals.append(abs(z)**2)
lhs=sum(vals)/(p-1)

assert lhs <= rhs+1e-10
print("one_anchor_character_bessel=PASS")
print("lhs",lhs,"rhs",rhs)
