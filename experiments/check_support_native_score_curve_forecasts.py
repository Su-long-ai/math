#!/usr/bin/env python3
"""Projective pole tables and leading-coefficient replay for actual receiver."""
from itertools import product
from random import Random

def inv(a,p):
    return pow(a%p,-1,p)

def eqp(a,b,p):
    return (a[0]*b[1]-a[1]*b[0])%p==0

def cross(z,a,p):
    return ((z-1)%p,(z-a)%p)

def F(a,r,p):
    return r*(a-1)*inv((r-1)*(r-a),p)%p

# Independently compute which first-jet Möbius alternatives simultaneously
# match both polar parts, and both projected Mellin zero/pole locations.
rel=0
for p in (7,13,17,19,29,53,73,97):
    for a,b in product(range(2,p),repeat=2):
        for inverse in (False,True):
            if inverse:
                C=-(a-1)*inv(a*(b-1),p)%p
                mir=lambda z: (C*cross(z,a,p)[1]%p,cross(z,a,p)[0])
                residue=(inv(a-1,p)+b*C*inv(b-1,p))%p
            else:
                C=-(a-1)*inv(b-1,p)%p
                mir=lambda z: (C*cross(z,a,p)[0]%p,cross(z,a,p)[1])
                residue=(a*inv(a-1,p)+b*C*inv(b-1,p))%p
            act=(residue==0 and eqp(mir(-2*a),cross(-2,b,p),p)
                 and eqp(mir(-2),cross(-2*b,b,p),p))
            pred=(a*b%p==1) if inverse else (a==b and (a*a+7*a+1)%p==0)
            assert act==pred,(p,a,b,inverse)
            if act:
                values=set()
                for r in range(p):
                    n,d=mir(r)
                    if r in (1,a) or n==d: continue
                    s=(b*n-d)*inv(n-d,p)%p
                    assert s not in (1,b)
                    values.add((F(a,r,p)+F(b,s,p))%p)
                    if inverse: assert s==r*inv(a,p)%p
                assert len(values)==1
                if inverse: assert values=={0}
            rel+=1

# Absolute receiver: for every finite lambda the coefficients of the
# projection s_0(r) give nonzero determinant and cannot give r or -r.
abs_cases=0
for p in (7,13,17,31,53):
    for j,k,la in product(range(1,p),range(1,p),range(p)):
        # s_0 = (r*n_1+n_0)/(r*d_1+d_0)
        n1,n0=-k*la,k*(la-1)*j
        d1,d0=-(la+1),la*j
        assert (n1*d0-n0*d1)%p == (-k*j)%p != 0
        for eps in (-1,1):
            assert any(u%p for u in (eps*d1,eps*d0-n1,n0))
        abs_cases+=1

# Independent finite leading-coefficient simplification, taking actual
# square-root choices of BOTH moment quadratics when they exist.
p=101
rng=Random(7334)
lead=0
for _ in range(24000):
    j,k,a,b=(rng.randrange(1,p) for _ in range(4))
    r=4*inv(3*a*a,p)%p
    s=4*inv(3*b*b,p)%p
    if not ((2*j+r)*(2*k+s)*(r+s)*(b-a))%p: continue
    ca=-3*j*a**3*inv(8*(2*j+r),p)%p
    cb=-3*k*b**3*inv(8*(2*k+s),p)%p
    cv=-(r+s)*(b-a)*inv(4*r*s,p)%p
    compact=-j*k*inv((2*j+r)*(2*k+s)*(r+s)*(inv(a,p)-inv(b,p)),p)%p
    # The actual fixed vertical phi(a,b) is another fixed nonzero scalar;
    # it is set to one in this replay.
    assert ca*cb*inv(cv,p)%p == compact
    lead+=1
print(f"absolute Möbius cases={abs_cases}; relative table={rel}; two-sheet leading={lead}")
