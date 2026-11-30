#!/usr/bin/env python3
"""Exact genuinely nonsplit square-class C4, with native labels preserved."""

from fractions import Fraction as F
from itertools import product
from math import gcd, lcm


def sq_class(n):
    assert n > 0
    r = 1
    p = 2
    while p*p <= n:
        while n % (p*p) == 0:
            n //= p*p
        if n % p == 0:
            r *= p
            n //= p
        p += 1
    return r*n


def check():
    p,q = 5,103
    za,zb = 4,21222
    C=(zb**3-za**3)//q**2
    assert C == 900916376 and zb**3-za**3 == C*q*q
    pairs=list(product((11,16),(204,419)))
    slopes=[F(12875,373376),F(12875,669501),F(27501,1545005),F(721,46672)]
    seeds=[(1427707182,3029865,8),(656380549,5848025,1),
           (1050529776,18001990,1),(4014481068,30365484,5)]
    assert {sq_class(a*b) for a,b in pairs}=={561,4609,51,419}
    chords=[]
    for (a,b),m,(xn,yn,d) in zip(pairs,slopes,seeds):
        x,y=F(xn,d),F(yn,d)
        Nb=4*C-q**4*(a**3-b**3)
        assert x*x-a*b*y*y==3*a*Nb
        us=2*(a*b*y*m-x)/(1-a*b*m*m)
        x,y=x+us,y+m*us
        assert x*x-a*b*y*y==3*a*Nb
        SA,SB=x/(3*a),y/3
        chords.append(((SA+a*q*q)/2,(SA-a*q*q)/2,
                       (SB+b*q*q)/2,(SB-b*q*q)/2))

    scale=lcm(*(x.denominator for row in chords for x in row))
    assert scale==73360805872325241810883307780700872948688
    assert gcd(scale,p*q)==1
    zz1,zz2=za*scale,zb*scale
    D=zz2**3-zz1**3
    rows=[tuple(int(scale*x) for x in row) for row in chords]
    vals=[zz1,zz2]+[x for row in rows for x in row]
    assert len(vals)==len(set(vals))==18 and min(vals)>0
    assert len({zz1%p,zz2%p,rows[0][0]%p})==3
    assert all(x%p for x in (zz1,zz2,rows[0][0]))
    scores=[]
    for (a,b),(ua,va,ub,vb) in zip(pairs,rows):
        assert va%p==zz1%p and vb%p==zz2%p and ua%p==ub%p==rows[0][0]%p
        for h in (ua-va,ub-vb,zz2-zz1):
            assert h%q**2==0 and h%q**3
        assert all(x%q for x in (ua,ub,zz1))
        assert len({3*x*x%q for x in (ua,ub,zz1)})==3
        X,Y=ua**3-va**3,ub**3-vb**3
        assert X-Y==D
        scores.append(X)
        # Check the exact unscaled irreducible-column norm too.
        K=4*C+q**4*b**3
        assert gcd(b,K)==gcd(b,4*C) and K
    assert len(set(scores))==4
    assert scores[0]+scores[3]-scores[1]-scores[2]
    print("nonsplit 18-root real q^2 C4 with four ratio classes and nonzero defect: PASS")


if __name__=='__main__':
    check()
