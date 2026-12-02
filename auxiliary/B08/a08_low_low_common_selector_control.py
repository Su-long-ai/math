#!/usr/bin/env python3
"""B08 negative control: low-low linear matching with common (p,t,T,eta).

Standard library only. Run:
    python auxiliary/B08/a08_low_low_common_selector_control.py

This reuses the exact A08.17 affine fixed-level family, then performs
the finite divisor-pair/borrow pigeonhole at p=10007. It demonstrates
that fixing T, eta and both nonzero first-prime rows does not by itself
force either switch height to grow.
"""
from collections import Counter, defaultdict
from math import gcd, isqrt

P = 10007
A0 = (5661696, 10893168, 54336, 2808)
V = (289, 78, 2809, 2808)
C0 = -1111111014653925143040


def F(X):
    x,y,z,w = X
    return x**3-y**3-z**3+w**3


def projective_height(num, den, p=P):
    if den % p == 0:
        raise AssertionError("denominator is not a p-unit")
    alpha = (num * pow(den, -1, p)) % p
    best = p
    for k in range(1, isqrt(p)+2):
        m = (k*alpha) % p
        if m > p//2:
            m -= p
        m = abs(m)
        if m and gcd(k,m)==1:
            best = min(best,max(k,m))
    return best


def main():
    assert P % 3 == 2
    t = P**3 * C0
    chosen = []
    used = set()
    L = isqrt(P)
    for r in range(1,L+1):
        residues = {(r*v)%P for v in V}
        assert len(residues)==4
        if used.isdisjoint(residues):
            chosen.append(r)
            used.update(residues)
    assert len(chosen)==88

    buckets = defaultdict(list)
    records = {}
    for r in chosen:
        X = tuple(P*A0[i]+r*V[i] for i in range(4))
        x,y,z,w = X
        assert min(X)>0 and len(set(X))==4
        assert F(X)==t

        s,rr = x+w,y+z
        a,b = x*x-x*w+w*w, y*y-y*z+z*z
        g0,h0 = gcd(s,rr),gcd(a,b)
        assert g0*h0 and t%(g0*h0)==0
        assert g0%P and h0%P
        T = t//(g0*h0)
        assert T%P==0

        residues = [v**3 % P for v in X]
        eta_num = residues[0]+residues[3]-residues[1]-residues[2]
        assert eta_num%P==0
        eta = eta_num//P
        assert eta in (-1,0,1)
        assert (
            (X[0]**3//P)+(X[3]**3//P)
            -(X[1]**3//P)-(X[2]**3//P)
        ) == t//P-eta

        # Both actual switch ratios are fixed, low and nonzero.
        alpha = (x-y, z-w)
        beta = (x-z, y-w)
        assert alpha == (211*P+211*r, P+r) or (
            alpha[0] == P*(A0[0]-A0[1])+211*r
            and alpha[1] == P*(A0[2]-A0[3])+r
        )
        assert beta[0] == P*(A0[0]-A0[2])-2520*r
        assert beta[1] == P*(A0[1]-A0[3])-2730*r
        H1 = projective_height(alpha[0],alpha[1])
        H2 = projective_height(beta[0],beta[1])
        assert H1 <= 211 and H2 <= 13

        g1 = (x**3-y**3)%P
        g2 = (x**3-z**3)%P
        assert g1 and g2
        key=(g0,h0,eta)
        buckets[key].append(r)
        records[r]=(X,g0,h0,T,eta,g1,g2,H1,H2)

    key,rs=max(buckets.items(),key=lambda kv:len(kv[1]))
    assert len(rs)==14
    g0,h0,eta=key
    Ts={records[r][3] for r in rs}
    assert len(Ts)==1
    T=next(iter(Ts))
    assert T==t//(g0*h0)
    assert eta==0
    assert g0*h0 % P

    # Both first-prime score rows are separately injective on the common cell.
    row1=[records[r][5] for r in rs]
    row2=[records[r][6] for r in rs]
    assert len(set(row1))==len(rs)
    assert len(set(row2))==len(rs)

    # Independent root-residue sets make the common-cell family a matching.
    all_roots=[]
    for r in rs:
        X=records[r][0]
        all_roots.extend(X)
    assert len(all_roots)==4*len(rs)
    assert len({x%P for x in all_roots})==len(all_roots)

    H1=projective_height(211,1)
    H2=projective_height(12,13)
    assert H1<=211 and H2<=13
    print({
        "p":P,"t":t,"g0":g0,"h0":h0,"T":T,"eta":eta,
        "common_selector_records":len(rs),
        "physical_roots":4*len(rs),
        "distinct_first_rows":len(set(row1)),
        "distinct_cross_rows":len(set(row2)),
        "alpha_ratio": "211/1 mod p",
        "beta_ratio": "12/13 mod p",
        "alpha_height_upper":211,
        "beta_height_upper":13,
        "matching_only":True,
        "M_over_n2":max(all_roots)/(4*len(rs))**2,
    })
    print("A08 low-low common-selector control: PASS")


if __name__=="__main__":
    main()
