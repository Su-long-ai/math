"""Verify a projective good locus by a split finite-field witness.
All coordinates below belong to F_p; no point counts are extrapolated.
"""

from itertools import combinations, product
from random import Random


def scan(X, c, p, sq, roots):
    L = [(x*x+c)%p for x in X]
    if not L[3] or not sum(l*l*pow(x,-1,p) for l,x in zip(L,X))%p:
        return
    if any(not (L[i]*r + L[j])%p for i,j in combinations(range(4),2) for r in roots):
        return
    a,b,d = [-l*pow(L[3],-1,p)%p for l in L[:3]]
    A=(X[2]+X[3]*d*d)%p
    if not A:
        return
    sites=[]
    inv=pow(A,-1,p)
    for y in range(p):
        s=(a+b*y)%p
        B=(X[3]*s*d)%p
        C=(X[0]+X[1]*y*y+X[3]*s*s)%p
        for r in sq[(B*B-A*C)%p]:
            z=(r-B)*inv%p
            t=(s+d*z)%p
            if (1+y**3+z**3+t**3)%p==0:
                sites.append((1,y,z,t))
                if len(sites)>6: return
    if len(sites)!=6:
        return
    for U in sites:
        assert not sum(l*z for l,z in zip(L,U))%p
        assert not sum(x*z*z for x,z in zip(X,U))%p
        assert not sum(z**3 for z in U)%p
    for U,V in combinations(sites,2):
        for i,j,k,l in [(0,1,2,3),(0,2,1,3),(0,3,1,2)]:
            for r,s in product(roots,repeat=2):
                if not ((U[i]-r*U[j])*(V[k]-s*V[l])-(V[i]-r*V[j])*(U[k]-s*U[l]))%p:
                    return
    return sites


if __name__ == "__main__":
    rng=Random(84583)
    for c in (0,1):
        found=False
        for p in (103,151,211,307,409,601):
            roots=[r for r in range(1,p) if (r**3+1)%p==0]
            assert len(roots)==3
            sq=[[] for j in range(p)]
            for j in range(p):
                sq[j*j%p].append(j)
            for _ in range(10000):
                X=rng.sample(range(1,p),4)
                sites=scan(X,c,p,sq,roots)
                if sites is not None:
                    print("PASS c,p,X,sites",c,p,X,sites,flush=True)
                    found=True
                    break
            if found: break
        assert found
