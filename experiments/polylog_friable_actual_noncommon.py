#!/usr/bin/env python3
"""Physical late cells, annihilator rank, and exact finite Newton fingerprints."""
from collections import defaultdict
from itertools import product,combinations
from math import prod


def dot(a,b):
    return sum(x*y for x,y in zip(a,b))


def source():
    U=tuple(product(range(1,7),repeat=4))
    a,b=2**20,3**13
    v=(3*a,2*b,-2*a,-3*b)
    physical=[u for u in U if dot(u,v)==0]
    assert len(physical)==4
    b1=(3,0,-2,0); b2=(0,2,0,-3)
    assert all(dot(u,b1)==dot(u,b2)==0 for u in physical)
    assert any(u[0]*w[1]!=u[1]*w[0] for u,w in combinations(physical,2))
    for p in (101,251,509,1009):
        residue=[u for u in U if dot(u,v)%p==0]
        assert all(u in residue for u in physical)
        assert any((v[i]*b1[j]-b1[i]*v[j])%p for i,j in combinations(range(4),2))
    return len(physical),len(U)


def hetero():
    p=5
    b=(1,-1,0,0)
    checks=hzero=0
    for u in product(range(1,p),repeat=4):
        D=(u[0]*u[3]-u[1]*u[2])%p
        if not D:
            continue
        for v in product(range(1,p),repeat=4):
            H=dot(u,v)%p
            R=(D*prod(v))%p
            X=H*pow(R,-1,p)%p
            J=H*R%p
            extra=dot(b,u)*u[0]**2*v[0]**5%p
            Y=(J+extra+2*J**2+3*J**3)%p
            if (-X+3*Y)%p==0 and (-3*X+5*Y)%p==0:
                assert H==0 and extra==0
                A=(pow(R,-1,p)+R)%p
                assert any((A*z+u[0]**2*v[0]**5*w)%p for z,w in zip(v,b))
                hzero+=1
            checks+=1
    assert hzero
    return checks,hzero


def newton():
    p=101
    tags=(-23,-7,1,8,19,22)
    checks=0
    for s in (2,3,4):
        fingerprints={}
        for digits in product(tags,repeat=s):
            sig=tuple(sum(pow(j,d,p) for j in digits)%p for d in range(2,2*s+2))
            target=tuple(sorted(digits))
            assert fingerprints.get(sig,target)==target
            fingerprints[sig]=target
            checks+=1
    return checks


if __name__=="__main__":
    m,N=source()
    n,h=hetero()
    print(f"true late source: {m} exact short solutions in {N} literal candidates; {n} finite heterogeneous cells, {h} Euler-candidate cells excluded transversally; {newton()} Newton fingerprints")
