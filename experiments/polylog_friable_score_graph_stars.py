"""Exact residual score-star transport; rational low-low cut exponents."""
from fractions import Fraction as F
from itertools import combinations, product
from math import gcd, log

from polylog_friable_owner_tilt import smooth
from polylog_friable_primitive_score import part, score
from polylog_friable_score_singletons import primes


def ordered_star(Y,Z,g,sign):
    v,w=score(Y,sign),score(Z,sign)
    assert v!=w and v%g==w%g==0 and gcd(*Y)==gcd(*Z)==1
    b,c=v//g,w//g
    d=gcd(b,c)
    L=tuple(c//d*r for r in Y)
    R=tuple(b//d*r for r in Z)
    assert score(L,sign)==score(R,sign)==g*b*c//d
    assert gcd(*L)==c//d and gcd(*R)==b//d
    assert tuple(r//gcd(*L) for r in L)==Y
    assert tuple(r//gcd(*R) for r in R)==Z
    assert len(set(L+R))==4
    return L,R,d


def literal_example():
    ps=primes(7)
    X,Y,Z=(1,3),(7,8),(9,16)
    A,b,c,g=4,15,25,1
    L,R,d=ordered_star(Y,Z,g,1)
    assert (L,R,d)==((35,40),(27,48),5)
    old=tuple(b*r for r in X)+tuple(A*r for r in Y)
    H=max(old)
    Hp=max(L+R)
    assert sum(old[:2])==sum(old[2:])==60
    sB=part(60,ps)
    tB=part(75,ps)
    assert F(tB,sB)==F(c,A*d)
    assert F(Hp,H)<=F(c,A*d)
    assert all(smooth(x,primes(int(log(H)**1.5))) for x in old)
    assert all(smooth(x,primes(int(log(Hp)**1.5))) for x in L+R)
    print("actual compatible real score-star example:",old,L+R)


def enumerate_stars():
    ps=(2,3,5,7)
    stock=[x for x in range(1,15) if smooth(x,ps)]
    n0=ndiff=ncoprime=0
    for sign in (1,-1):
        pairs=[(a,b) for a,b in product(stock,repeat=2)
               if a!=b and gcd(a,b)==1 and score((a,b),sign)>0]
        for Y,Z in combinations(pairs,2):
            v,w=score(Y,sign),score(Z,sign)
            if v==w:
                continue
            common=gcd(v,w)
            # Use actual g=1 and the common score divisor itself when distinct.
            for g in sorted({1,common}):
                b,c=v//g,w//g
                if not smooth(b,ps) or not smooth(c,ps):
                    continue
                L,R,d=ordered_star(Y,Z,g,sign)
                assert smooth(gcd(*L),ps) and smooth(gcd(*R),ps)
                assert part(score(L,sign),ps)==part(g,ps)*b*c//d
                n0+=1
                ndiff+=sign==-1
                ncoprime+=d>1
    assert n0 and ndiff and ncoprime
    print("exact actual primitive star transforms (all/difference/shared-prefix):",
          n0,ndiff,ncoprime)


def cut_exponents():
    a,beta=F(167,500),F(187,250)
    k=beta-a
    mu=F(2,3)+a/2-beta
    assert 3*k>1
    thin=mu-(k+mu)/2*F(36,100)
    dead=F(2,3)+a/2+(a/2-F(1,3))*F(52,100)-beta
    bare=F(2,3)+max(F(0),a-F(1,3))-beta
    assert max(thin,dead,bare)<0
    print("thin, one-sided and bare absolute margins:",-thin,-dead,-bare)


if __name__=='__main__':
    literal_example()
    enumerate_stars()
    cut_exponents()
