#!/usr/bin/env python3
"""Finite regression for the fixed-character/native-Bessel order no-go."""

import cmath

def chars(p):
    # primitive root by brute force, enough for tiny regression primes
    def factors(n):
        fs=[]
        d=2
        while d*d<=n:
            if n%d==0:
                fs.append(d)
                while n%d==0:n//=d
            d+=1
        if n>1:fs.append(n)
        return fs
    phi=p-1
    g=next(a for a in range(2,p)
           if all(pow(a,phi//q,p)!=1 for q in factors(phi)))
    log={}
    x=1
    for k in range(phi):
        log[x]=k
        x=x*g%p
    out=[]
    for j in range(phi):
        out.append({c: cmath.exp(2j*cmath.pi*j*log[c]/phi)
                    for c in range(1,p)})
    return out

def main():
    p=11
    cs=chars(p)
    chi_star=cs[1]
    b=1/p
    # h_c = conjugate chi_star(c)
    vals=[]
    for chi in cs:
        z=sum(b*chi[c]*chi_star[c].conjugate() for c in range(1,p))
        vals.append(abs(z)**2)
    fixed=vals[1]
    avg=sum(vals)/(p-1)
    expected_fixed=((p-1)/p)**2
    expected_avg=(p-1)/(p*p)
    assert abs(fixed-expected_fixed)<1e-10
    assert abs(avg-expected_avg)<1e-10
    assert fixed/avg == p-1 or abs(fixed/avg-(p-1))<1e-10
    print("PASS", "fixed=", fixed, "average=", avg, "ratio=", fixed/avg)

if __name__ == "__main__":
    main()
