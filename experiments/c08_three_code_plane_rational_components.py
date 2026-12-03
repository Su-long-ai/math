#!/usr/bin/env python3
"""Regression for rational components of affine three-code planes.

The derived rational-root condition reduces to five coefficient equations
in (m, ell, d). Over F_11 every solution is either:
  * the trivial/shared-root cube-root branch (m,ell,d)=(1,0,0), or
  * a fixed-target-sum cylinder m=0 with ell!=0 and
    d=(t0^2-2*kappa)/3, t0=2/(3*ell).
"""

def inv(a,p):
    return pow(a % p, -1, p)

def coeffs(p,k,m,ell,d):
    return [
        -9*ell*ell*m,
        -12*ell*m*m,
        -27*d*ell*ell + 18*k*ell*ell*m - 18*k*ell*ell - 4*m**3 + 4,
        -36*d*ell*m + 24*k*ell*m*m - 24*k*ell*m,
        -12*d*m*m + 8*k*m**3 - 8*k*m*m,
    ]

def solutions(p,k):
    out=[]
    for m in range(p):
        for ell in range(p):
            if m==0 and ell==0:
                continue
            for d in range(p):
                if all(v % p == 0 for v in coeffs(p,k,m,ell,d)):
                    out.append((m,ell,d))
    return set(out)

def expected(p,k):
    out={(1,0,0)}
    inv3=inv(3,p)
    for ell in range(1,p):
        t0=(2*inv(3*ell,p))%p
        d=((t0*t0-2*k)*inv3)%p
        out.add((0,ell,d))
    return out

def main():
    p=11
    for k in range(p):
        got=solutions(p,k)
        want=expected(p,k)
        assert got==want,(k,got^want)
    print("PASS: F_11 rational plane components are exactly shared-root + fixed-sum cylinders.")

if __name__=="__main__":
    main()
