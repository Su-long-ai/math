#!/usr/bin/env python3
"""Exact actual repeated-contact selector and smoothness witness."""
from check_power_five_anchor_obstruction import plus, times, minus, val, cubic
from check_adaptive_triple_moment_selector import resultant
from check_moving_implicit_cubic_elliptic_endpoint import polydv, true_fixtures


def modpoly(p,mod):
    return plus([c%mod for c in p])


def divmod_mod(p,q,mod):
    p=list(p)
    while len(p)>=len(q) and any(p):
        k=len(p)-len(q)
        c=p[-1]*pow(q[-1],-1,mod)
        p=modpoly(plus(p,[0]*k+times([-c],q)),mod)
    return p


def degree_gcd_mod(p,q,mod):
    while any(q):
        p,q=q,divmod_mod(p,q,mod)
    return len(p)-1


def main():
    true_fixtures()
    h,k,R=-4,-20,-12
    L=[0,6,1]
    D=plus(minus(cubic([3,1])),[-55])
    B,C,A=[29],[743,70,-2],[6724,-30,-2,28]
    F_v=plus(cubic(L),times(B,L,L),times(C,L),A)
    assert F_v==times(D,D)
    assert k**3+29*k*k+val(C,h)*k+val(A,h)==0
    J=plus(times([3],L,L),times([2],B,L),C)
    assert polydv(J,D)[1]==[5,-71,2]
    assert abs(resultant(D[::-1],J[::-1]))==38152701
    assert 4*val(J,h)%R==0 and 2*val(D,h)%R==0
    assert resultant(times([2],D)[::-1],times([4],J)[::-1])%R==0
    # Disc_K(K^3+BK^2+CK+A).
    DK=plus(times(B,B,C,C),times([-4],cubic(C)),
            times([-4],cubic(B),A),times([-27],A,A),times([18],B,C,A))
    DK5=modpoly(DK,5)
    assert DK5==[4,0,0,2,0,2,4]
    assert degree_gcd_mod(DK5,modpoly([j*DK5[j] for j in range(1,len(DK5))],5),5)==0
    assert (-4*(-2)**3-27*28**2)==-21136 and (-21136)%5!=0
    print("Actual smooth cubic through the three virtual points twice: PASS")
    print("Derivative fixed-divisor separator; affine and infinity smoothness modulo 5: PASS")


if __name__=='__main__':
    main()
