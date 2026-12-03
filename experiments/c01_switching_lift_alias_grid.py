#!/usr/bin/env python3
"""C01 exact-to-modular switching alias regression."""

from collections import defaultdict

def grid(n, p):
    nu={}
    for r in range(1,n+1):
        for k in range(1,n+1):
            nu[r+p*k]=1/(n*n)

    rho=defaultdict(float)
    xs=list(nu.items())
    for C,a in xs:
        for D,b in xs:
            rho[D-C]+=a*b

    R=defaultdict(float)
    for tau,v in rho.items():
        R[tau%p]+=v

    exact=sum(v*v for v in rho.values())
    modular=sum(v*v for v in R.values())
    return exact,modular

for n in [5,10,20,40]:
    p=10*n*n+7
    exact,modular=grid(n,p)
    # exact ~ n^-2, modular ~ n^-1
    assert exact*n*n > 0.1
    assert modular*n > 0.1
    assert modular/exact > n/4
    print(n, exact, modular, modular/exact)

print("switching_lift_alias_grid=PASS")
