#!/usr/bin/env python3
"""Check true scales and diagonal-cone plane cuts, using exact arithmetic."""
from itertools import product
from math import gcd, prod

A, N, M, J = 12, 61, 720, 40
P = [23, 29, 41, 47]

def cubeclass(x):
    x=abs(x); p=2
    while p**3<=x:
        while x%(p**3)==0: x//=p**3
        p+=1
    return x

def verify():
    xs=[A+k for k in (0,4,7,11)]
    ys=[A+k for k in (1,2,9,10)]
    factors=[gcd(x,y) for x,y in zip(xs,ys)]
    dirs=[(x//d,y//d) for x,y,d in zip(xs,ys,factors)]
    H=[max(x,y) for x,y in dirs]
    h=[x-y for x,y in dirs]
    c=[x**3-y**3 for x,y in dirs]
    assert factors==[1,2,1,1] and c==[-469,169,-2402,1519]
    assert len(set(map(cubeclass,c)))==4
    k=[d*N for d in factors]
    assert sum(a*t for a,t in zip(h,k))==0
    assert sum(a*t**3 for a,t in zip(c,k))==0
    roots=[t*u for (x,y),t in zip(dirs,k) for u in (x,y)]
    assert len(set(roots))==8 and all(M<=r<=2*M for r in roots)
    R=prod(P); assert R>2*M
    b=0
    for t,a,p in zip(k,c,P):
        scaled=a*t**3*pow(7,-1,p)%p
        u=pow(scaled,pow(3,-1,p-1),p)
        assert u!=0
        b+=u*(R//p)*pow(R//p,-1,p)
    C=b%R
    assert all((a*t**3-7*C**3)%p==0 for t,a,p in zip(k,c,P))
    choices=[[t for t in range(1,2*M//j+1) if t%p==k0%p]
             for k0,j,p in zip(k,H,P)]
    true=[s for s in product(*choices) if abs(sum(x*y for x,y in zip(s,h)))<=J
          and sum(x**3*y for x,y in zip(s,c))==0]
    assert tuple(k) in true
    # Nonvertex plane k3=k4=N: a genuine affine cubic whose projectivization
    # is the nonsingular diagonal curve c1 k1^3 + c2 k2^3 + K W^3 = 0.
    K=(c[2]+c[3])*N**3
    assert K!=0 and c[0]*k[0]**3+c[1]*k[1]**3+K==0
    # Vertex plane k=(a,2a,b,b): homogeneous restriction =883(a^3-b^3).
    assert c[0]+8*c[1]==883 and c[2]+c[3]==-883
    radial=[d for d in range(1,2*M//max(xs+ys)+1)
            if all((d*f-t)%p==0 for f,t,p in zip(factors,k,P))]
    assert radial==[N]
    print(f"physical slopes={dirs}, C={C}, native lifts={true}, radial={radial}")

if __name__=="__main__":
    verify()
