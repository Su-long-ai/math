#!/usr/bin/env python3
"""Finite checks of signed square–cubic elimination and the sharp 2-adic lanes."""
from itertools import combinations_with_replacement
from random import Random


def v2(t):
    return (abs(t) & -abs(t)).bit_length() - 1 if t else float("inf")


def moments(t):
    return sum(x*x for x in t), sum(x**3 for x in t)


def check_elimination(x,y,z,k):
    K,L=moments((x,y,z))
    L+=k*(x+y+z)
    U=K-x*x-y*y
    V=L-x**3-y**3-k*(x+y)
    assert V*V == U*(U+k)**2
    assert U == z*z
    assert V == (U+k)*z


def compute_lanes(t,L,B):
    r=1<<(B-1)
    b=(L//2) % r
    # For 2**e, raising to an inverse of 3 modulo 2**(e-1)
    # inverts cubing on all odd units, even without using a chosen generator.
    root=pow(b,pow(3,-1,r//2),r)
    q=1<<(B//2)
    return q,root%q


def check_lane(t):
    K,L=moments(t)
    D=K**3-2*L**2
    if not D and K:
        assert K==2*(L//K)**2 and L==2*(L//K)**3
        assert sorted(t)==sorted((0,L//K,L//K))
    if v2(L)!=1:
        return False
    B=20 if not D else v2(D)-2
    if B<4:
        return False
    q,r=compute_lanes(t,L,B)
    assert sorted(x%q for x in t)==sorted((0,r,r)), (t,L,B,q,r)
    return True


def main():
    lane_hits=exact=0
    for t in combinations_with_replacement(range(-68,69),3):
        K,L=moments(t)
        exact+=K!=0 and K**3==2*L**2
        lane_hits+=check_lane(t)
    rng=Random(8113)
    for _ in range(10000):
        check_elimination(*(rng.randint(-500,500) for _ in range(4)))
    for m in range(2,100):
        d=1<<m
        t=d+3
        roots=(t+d,t-d,2*d)
        K,L=moments(roots)
        assert v2(L)==1 and v2(K**3-2*L**2)==2*m+3
        q,r=compute_lanes(roots,L,2*m+1)
        assert q==d and r==t%d
        assert sorted(x%(q*2) for x in roots)!=sorted((0,t%(q*2),t%(q*2)))
        assert check_lane(roots)
    for _ in range(5000):
        r = tuple(rng.randint(-500,500) for i in range(3))
        j0 = rng.randrange(1,17)
        t = tuple(x<<j0 for x in r)
        K,L = moments(t)
        D = K**3-2*L**2
        if not L or (D and v2(D)<2*v2(L)+4):
            continue
        j, rem = divmod(v2(L),3)
        assert rem==1 and v2(K)==2*j+1
        assert all(x%(1<<j)==0 for x in t)
        assert check_lane(tuple(x>>j for x in t))
    print(f"10,000 signed sextic lifts; {exact} exact and {lane_hits} near-singular lanes; 98 positive sharp examples: PASS")


if __name__=='__main__':
    main()
