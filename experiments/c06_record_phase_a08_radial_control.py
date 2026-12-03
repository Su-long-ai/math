#!/usr/bin/env python3
"""C06 regression: physical exact-record phase sign on the A08 radial family."""

from collections import Counter

BASE = (5661696, 10893168, 54336, 2808)
DIR = (289, 78, 2809, 2808)
CARRY = 1111111014653925143040

def inv(a,p):
    a %= p
    assert a
    return pow(a,p-2,p)

def P(x):
    return x**3

def theta(c,d,p):
    x,y = c
    z,w = d
    g = (P(x)-P(y)) % p
    h = (P(z)-P(w)) % p
    assert g and h and g != h
    j = (x-y) % p
    r = (z-w) % p
    assert j and r
    alpha = j*inv(r,p) % p
    assert alpha not in (0,1)
    lam = (h*inv(g,p)*alpha - inv(alpha,p)) % p
    assert lam
    def Q(a,b):
        return (a*a+a*b+b*b) % p
    N = ((z-x)*Q(w,y) - (w-y)*Q(z,x)) % p
    D = (P(z)-P(x)) % p
    assert N and D
    mu = N*inv(D,p) % p
    assert mu
    return lam*inv(mu,p) % p

def K(a,b,p):
    return a*a*inv(b*(a-b),p) % p

def run(p, R):
    fam = []
    t0 = -CARRY*p**3
    for rr in range(1,R+1):
        x,y,z,w = [p*BASE[i] + rr*DIR[i] for i in range(4)]
        assert (P(x)-P(y))-(P(z)-P(w)) == t0
        fam.append((((x,y),(z,w)), (P(x)-P(y))%p, rr))

    assert len({g for _,g,_ in fam}) == R
    kratio = K(DIR[0],DIR[1],p)*inv(K(DIR[2],DIR[3],p),p) % p

    max_product_fibre = 0
    ratio_values = set()
    for i,(q,g,rr) in enumerate(fam):
        product = Counter()
        for j,(d,h,ss) in enumerate(fam):
            if i == j:
                continue
            th1 = theta(q[0],d[0],p)
            th2 = theta(q[1],d[1],p)
            ratio_values.add(th1*inv(th2,p) % p)
            product[th1*th2 % p] += 1
        max_product_fibre = max(max_product_fibre, max(product.values()))

    assert ratio_values == {kratio}
    assert max_product_fibre <= 4
    return kratio, max_product_fibre

checks = [(10007,100),(10067,80),(10079,80)]
for p,R in checks:
    ratio,maxfib = run(p,R)
    print({"p":p,"records":R,"inverse_phase_constant":ratio,
           "physical_product_max_rooted_fibre":maxfib})

print("PASS c06 exact-record phase sign / A08 radial control")
