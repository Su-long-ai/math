#!/usr/bin/env python3
"""Finite checks for A03 mutual sum-Sidon reflection classification."""

def inv(a,p):
    return pow(a % p, -1, p)


def H0(u,k,p):
    return (u * (u+k) * (u+k)) % p


def HG(u,v,g,k,p):
    a = (H0(u,k,p)-H0(v,k,p)) % p
    b = (H0(u,k,p)+H0(v,k,p)) % p
    return (a*a - 2*g*g*b + g**4) % p


def curve_points(g,k,p):
    return {(u,v) for u in range(p) for v in range(p) if HG(u,v,g,k,p)==0}


def translate_reflect(S,c1,c2,p):
    return {((c1-u)%p,(c2-v)%p) for u,v in S}


def run():
    p=101

    # Pure cubic: sqrt(-1)=10 mod 101, so H=10G is the genuine exception.
    k=0
    G=1
    H=10
    DG=curve_points(G,k,p)
    DH=curve_points(H,k,p)
    assert DG == translate_reflect(DH,0,0,p)

    # Nonzero kappa: the forced center exists, but no row pair can coincide.
    k=1
    c=(-4*k*inv(3,p)) % p
    curves={g:curve_points(g,k,p) for g in range(1,12)}
    for g,S in curves.items():
        for h,T in curves.items():
            assert S != translate_reflect(T,c,c,p)

    # For a few nonexceptional rows/translations the intersection stays
    # below the Bezout ceiling 36 on image points.
    k=0
    tests=[(1,2,3,7),(1,10,1,0),(2,7,9,11),(3,4,0,0)]
    for g,h,c1,c2 in tests:
        S=curve_points(g,k,p)
        T=translate_reflect(curve_points(h,k,p),c1,c2,p)
        exceptional=(c1%p==0 and c2%p==0 and (h*h+g*g)%p==0)
        inter=len(S & T)
        if not exceptional:
            assert inter <= 36, (g,h,c1,c2,inter)

    print({
        "p":p,
        "pure_cubic_exception_verified":True,
        "nonzero_kappa_coincidence_absent":True,
        "sample_nonexceptional_bezout_checks":True,
    })
    print("A03 mutual sum-Sidon reflection checks: PASS")


if __name__=="__main__":
    run()
