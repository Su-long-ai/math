"""Exact singleton witnesses and elementary high-primary exponent LP."""
from fractions import Fraction as F
from math import gcd, log, isqrt

from polylog_friable_owner_tilt import smooth, val
from polylog_friable_primitive_score import cross_inverse, cross_transport


def primes(bound):
    return tuple(a for a in range(2,bound+1)
                 if all(a%d for d in range(2,isqrt(a)+1)))


def marked_difference_row(x,y,D1,D2,ps):
    H=max(x,y)
    score=x-y
    stock=[n for n in range(1,H+1) if smooth(n,ps)]
    return [(u,u-score) for u in stock if u%D1==0
            and 1<=u-score<=H and (u-score)%D2==0
            and smooth(u-score,ps)]


def witness(H, roots, p, marks):
    ps=primes(int(log(H)**1.5))
    a,b,c,d=roots
    assert p in ps and len(set(roots))==4
    assert all(H/2<x<=H and smooth(x,ps) for x in roots)
    assert a+b==c+d and gcd(gcd(a,b),gcd(c,d))==1
    Gs=[gcd(a,b)*gcd(c,d),gcd(a,c)*gcd(b,d),gcd(a,d)*gcd(b,c)]
    assert Gs[0]>max(Gs[1:])
    assert val(a,p)==val(b,p)==1 and c%p!=0 and d%p!=0
    G1,G2=gcd(a,b),gcd(c,d)
    assert val((a+b)//G1,p)==0 and val((c+d)//G2,p)==1
    actual,data=cross_transport(*roots)
    assert cross_inverse(*actual)==roots
    A,C,D,B=actual
    assert A%p!=0 and C%p!=0 and B%p==0
    assert marked_difference_row(A,C,*marks,ps)==[(A,C)]
    assert marked_difference_row(D,B,*marks,ps)==[(D,B)]
    print(f"full genuine dyad H={H}, roots={roots}, true G={Gs}, p={p}, "
          f"transport={actual}, gcds/u={data}, actual singleton marks={marks}")


def star():
    # A selected true cross unit label and both selected cross divisors survive.
    x=(2,3)
    p,q=13,17
    yp,yq=(56,9),(4,81)
    assert sum(yp)==p*sum(x) and sum(yq)==q*sum(x)
    d1,d2=2,3
    h=5
    for r,y in [(p,yp),(q,yq)]:
        assert gcd(*y)==1 and gcd(r,sum(x))==1
        assert x[0]%d1==y[0]%d1==x[1]%d2==y[1]%d2==0
        assert (r*x[0]-y[0])%h==0 and all(z%h for z in [r*x[0],r*x[1],*y])
    out=tuple(q*z for z in yp)+tuple(p*z for z in yq)
    a,b,c,d=out
    assert len(set(out))==4 and a+b==c+d
    assert gcd(a,b)==q and gcd(c,d)==p
    assert gcd(gcd(a,b),gcd(c,d))==1
    assert gcd(a,c)%d1==0 and gcd(b,d)%d2==0
    assert (a-c)%h==0 and all(z%h for z in out)
    assert all(smooth(z,primes(17)) for z in out)
    print("actual two-neighbor star preserves selected cross and strict unit labels:",out)


def lp():
    beta,a,gamma=F(187,250),F(17,50),F(31,100)
    e0=(1-beta)/2
    c1=a+F(1,6)-gamma/2-F(1,2)
    c2=a+F(1,3)-beta/2-F(1,2)
    cs=gamma/2-F(1,3)
    assert cs<0
    a1=a-gamma
    a2=a+F(1,3)-beta
    # A>=0 and tau>=0 imply r2<=t*r1, or r2<=l*(r1+r2).
    t=a1/(-a2)
    l=t/(1+t)
    d1=2*a-gamma-F(1,3)
    d2=2*a+F(1,3)-beta
    base=gamma*e0/(-cs)
    slope_rho=d1+gamma*c1/(-cs)
    slope_r2=d2-d1+gamma*(c2-c1)/(-cs)
    assert slope_r2>0
    upper_slope=slope_rho+l*slope_r2
    assert upper_slope<0
    unit_max=base+F(39,50)*upper_slope
    assert unit_max<beta-F(2,3)
    # Repeat-only: no sigma, maximize (d1+d2*t)/(−c1−c2*t).
    assert d2*(-c1)>d1*(-c2)
    bare_max=e0*(d1+d2*t)/(-c1-c2*t)
    assert bare_max<beta-F(2,3)
    unit_min=(beta-F(2,3)-bare_max)/(gamma+(gamma/2)*(bare_max/e0)-(bare_max/e0)/3)
    assert unit_min>F(1,100)
    print("exact LP high-primary unit and all-primary bare low/high gaps:",
          beta-F(2,3)-unit_max,beta-F(2,3)-bare_max,
          "required unit exponent",unit_min)


if __name__=='__main__':
    witness(154,(99,154,128,125),11,(125,14))
    witness(1375,(1274,1326,1225,1375),13,(11,51))
    star()
    lp()
