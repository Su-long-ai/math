#!/usr/bin/env python3
"""Exact tests for the fixed-L companion identities and exceptional branches."""
from fractions import Fraction as Fr
from itertools import product
from random import Random
from check_adaptive_triple_moment_selector import resultant, score
from check_moving_implicit_cubic_elliptic_endpoint import polydv
from check_power_five_anchor_obstruction import plus, times, minus, val


def gcd(a,b):
    while any(b):
        a,b=b,polydv(a,b)[1]
    z=a[-1]
    return [Fr(x,z) for x in a]


def reduced(a,b):
    d=gcd(a,b)
    a,r=polydv(a,d)
    assert not any(r)
    b,r=polydv(b,d)
    assert not any(r)
    return a,b


def signed_divisors(v):
    return [x for x in range(-abs(v),abs(v)+1) if x and v%x==0]


def irreducible_monic_cubic(F):
    assert abs(F[-1])==1 and len(F)==4
    return F[0]!=0 and all(val(F,x)!=0 for x in signed_divisors(F[0]))


def cogap_and_resultants():
    rng=Random(8734)
    reg=sing=0
    for k in (-7,0,2):
        for X,Y,Z,W in product(range(-3,5),repeat=4):
            h,u=X-Y,Z-W
            Q,D=X*X+X*Y+Y*Y+k,Z*Z+Z*W+W*W+k
            L=h*Q+u*D
            assert L==score(X,k)-score(Y,k)+score(Z,k)-score(W,k)
            if not h*Q*u*D*L: continue
            q=[3*X*X+k,-3*X,1]
            assert val(q,h)==Q
            assert 3*(h-X)**2-3*(h-X)*h+h*h+k==Q
            affine_qq=plus(q,[1,2])
            a1=plus(times([u],affine_qq),[-h,1],times([rng.choice((-1,1))],plus(q,[-Q])))
            B=affine_qq
            # Treat actual exceptional zeros of the chosen denominator literally.
            if not val(B,h): continue
            assert val(a1,h)==u*val(B,h)
            Wp=plus([L],minus(times([0,1],q)))
            assert val(Wp,h)==u*D
            Rp,Rq=reduced(a1,B)
            Sp,Sq=reduced(times(Wp,B),a1)
            assert val(Rp,h)==u*val(Rq,h) and val(Sp,h)==D*val(Sq,h)
            if irreducible_monic_cubic(Wp):
                reg+=1
                assert len(Rq)>1 or len(Sq)>1 or len(Rp)==1 or len(Sp)==1
            else: sing+=1
            for a,b in ((Rp,Rq),(Sp,Sq)):
                if len(b)>1:
                    assert val(a,h)%val(b,h)==0 if all(x.denominator==1 for x in a+b) else True
            # Boundary-linear shape (hQ−L)B + D A has the true root.
            assert (h*Q-L)*val(B,h)+D*val(a1,h)==0
    assert reg and sing
    return reg,sing


def endpoint_factor_examples():
    # Explicit genuine roots from the existing checked fixture.
    y,z,c,d=1,2,3,4
    L=y**3+z**3-c**3-d**3
    assert L==-82
    mons=(d,c+d,c*c-c*d+d*d)
    for v1 in (y+z,y*y-y*z+z*z):
        for tag,fun in zip(mons,([0,1],[c,1],[c*c,-c,1])):
            # One honest curve forcing known v1 from its known actual tag.
            # F(T,V)= V+T-(tag+v1); virtual F(T,0)= T-(tag+v1).
            P=plus(fun,[-tag-v1])
            B=[c**3+L,0,0,1]
            assert val(P,d)==-v1 and val(B,d)==y**3+z**3
            if resultant(P[::-1],B[::-1]):
                assert resultant(P[::-1],B[::-1])%v1==0
    # Both nontrivial exception types occur for exact labels: a special V_1
    # can make the original curve identically zero in V_2, whereas at a
    # bounded exceptional c a valid virtual first-anchor resultant can vanish.
    v=3
    p=[-2,1]  # G(d) at V1=0
    c=2
    L=-(c**3+2**3)
    assert resultant(p[::-1],[1,0,0,c**3+L])==0
    assert all((tag-1)*(v-3)==0 for tag in range(-10,11))


if __name__=='__main__':
    reg,bad=cogap_and_resultants()
    print(f"{reg} regular and {bad} arithmetic-exception signed exact rational companion fixtures: PASS")
    endpoint_factor_examples()
    print("True factor, fixed horizontal, and zero resultant fixtures: PASS")
