"""Regressions for the physical address-dual proof, not an asymptotic test."""
from collections import Counter
from fractions import Fraction as Q
from itertools import product
from math import cos, exp, gcd, pi, sqrt


def dot(u,v):
    return sum(a*b for a,b in zip(u,v))


def actual_addresses():
    # Integer projected addresses in a nonproper raw power chart, then an
    # invertible integral mixing. The multiplier can also be a nonunit.
    seen=Counter()
    for d in [3,5,7,9,14,21,25,32,45,65,100]:
        q=d**3
        for hgt in [1,2,5]:
            for b in [0,2,-17]:
                for x0 in [-93,0,47]:
                    xs=[x0+j*d for j in range(-12,13)]
                    scores=[hgt*(x**3+b*x) for x in xs]
                    # Gamma=Z^3; reading hgt*(u+2v-3w); honest kernel directions.
                    # This block tests the character and exact recovery, not its size.
                    z=[(z0//hgt-2*i+3*i*i,i,i*i)
                       for i,z0 in enumerate(scores)]
                    z0=z[12]
                    form=[hgt,2*hgt,-3*hgt]
                    assert all(dot(form,u)==t for u,t in zip(z,scores))
                    v=[Q(a,q) for a in form]
                    for a in [(2,-1,0),(3,0,1),(q//gcd(hgt,q),0,0)]:
                        assert dot(v,a).denominator==1
                    for x,u in zip(xs,z):
                        diff=tuple(a-bb for a,bb in zip(u,z0))
                        h=x-x0
                        Q2=hgt*((3*x0*x0+b)*h+3*x0*h*h)
                        y=dot(v,diff)-Q(Q2,q)
                        assert y.denominator==1 and y==hgt*(h//d)**3
                        assert q*y+Q2==dot(form,diff)
                        seen[gcd(q,hgt)>1]+=1
    print("cyclic dual Taylor recovery unit/nonunit",seen)
    assert min(seen.values())>100


def small_readings():
    # Two independent exact dual characters and actual cubic hits on one raw
    # residue class. No interpolated or formal roots.  The body is a 2D box.
    # Gamma=Z^2, pi(u,v)=u+b*v. Columns are modular multiples of pi/d^3.
    # A third coordinate with zero reading punches a short kernel direction.
    checked=0
    for d,b in [(11,37),(13,47),(17,67),(19,83)]:
        q=d**3
        k=round(q/b)
        forms=[(Q(1,q),Q(b,q),0),(Q(k,q),Q(k*b,q)-1,0)]
        pi_read=(1,b,0)
        for sign in [1,-1]:
            for c in [-2,0,3]:
                # Real polynomial independently checked; its integer coefficients
                # are chosen to expose repeated raw residues on these finite boxes.
                # Translation by x0=0 is not assumed for the second check below.
                f=lambda x:sign*x**3+c*x
                candidates=[]
                for x in range(-400,401):
                    f0=f(x)
                    v=round(Q(f0,b))
                    u=f0-b*v
                    z=(u,v,x*x+3)
                    assert dot(pi_read,z)==f0
                    if all(abs(dot(t,z))<Q(1,32) for t in forms):
                        candidates.append((x,z))
                assert any(x==0 for x,z in candidates)
                for x,g in candidates:
                    for a,v in zip([1,k],forms):
                        Q2=f(x)-sign*(x-x%d)**3
                        y=dot(v,g)-Q(a*Q2,q)
                        assert y.denominator==1
                        assert abs(y+Q(a*Q2,q))<Q(1,32)
                    assert q*dot(forms[0],g)==f(x)
                    checked+=1
    print("independent dual readings, true small-error hits",checked)
    assert checked>=24


def nontrivial_single_cell():
    # A genuine same-cell two-axis example with a significant gap between
    # the truth and ordinary interpolation. The encoded slope is a convergent
    # of the physical reading. There are two hits separated by the raw modulus.
    n=0
    for d in [41,43,47,53,59,61]:
        q=d**3
        for c in [0,2,-7]:
            f=lambda x:x**3+c*x
            for x0 in range(1,5*d):
                x1=x0+d
                b=f(x1)-f(x0)
                # Find a multiplier r with tiny rb mod q via the attained gcd.
                g=gcd(b,q)
                if q//g<=32:
                    continue
                r=pow(b//g,-1,q//g)
                v1=(Q(1,q),Q(b,q)-round(Q(b,q)))
                v2=(Q(r,q),Q(r*b,q)-round(Q(r*b,q)))
                if max(abs(v1[1]),abs(v2[1]))>=Q(1,32):
                    continue
                if v1[0]*v2[1]==v1[1]*v2[0]:
                    continue
                # actual level f(x)-f(x0) in the translated address set
                for x,Z in [(x0,(0,0)),(x1,(0,1))]:
                    h=x-x0
                    F2=(3*x0*x0+c)*h+3*x0*h*h
                    assert dot((1,b),Z)==f(x)-f(x0)
                    for v,a in [(v1,1),(v2,r)]:
                        y=dot(v,Z)-Q(a*F2,q)
                        assert y.denominator==1 and abs(y+Q(a*F2,q))<Q(1,32)
                n+=1
    # The purpose is to test the supplied small readings, not their necessity.
    # Here the second axis was chosen using the attained difference b.
    print("two-hit physical same-cell instances",n)
    assert n>0


def theta_check():
    for a,b,c in [(1,0,1),(2,1,2),(3,1,5)]:
        det=a*c
        t=Q(3,2)
        dual=[(Q(i,a),Q(a*j-b*i,det))
              for i,j in product(range(-95,96),repeat=2)]
        for x in [(0,0),(Q(1,2),0),(Q(1,3),Q(1,4))]:
            primal=sum(exp(-pi*float(t)**2*float((a*i+b*j-x[0])**2+(c*j-x[1])**2))
                       for i,j in product(range(-8,9),repeat=2))
            spectral=sum(exp(-pi*float(dot(v,v)/t**2))*cos(2*pi*float(dot(v,x)))
                         for v in dual)/float(t**2*det)
            assert abs(primal-spectral)<1e-9
        print("Gaussian Poisson sign and reciprocal scaling",a,b,c)


if __name__=="__main__":
    actual_addresses()
    small_readings()
    nontrivial_single_cell()
    theta_check()
