"""Finite checks of hexagon Vandermonde and homogeneous shape identities."""

from itertools import product
from math import gcd, prod
from random import Random


def vandermonde(seq):
    return prod(seq[i]-seq[j] for i,j in ((0,1),(0,2),(1,2)))


def split_cube(number):
    cube_class = scale = 1
    p = 2
    while p*p <= number:
        a=0
        while number % p == 0:
            number//=p
            a+=1
        cube_class*=p**(a%3)
        scale*=p**(a//3)
        p+=1
    return cube_class*number,scale


def check_shapes():
    cases = 0
    for u,v in product(range(1,61),repeat=2):
        g=gcd(u,v)
        a,b=u//g,v//g
        assert gcd(a,b)==gcd(a,a+b)==gcd(b,a+b)==1
        d1,r=split_cube(a)
        d2,s=split_cube(b)
        d3,t=split_cube(a+b)
        assert d1*r**3+d2*s**3==d3*t**3
        assert gcd(gcd(r,s),t)==1
        assert split_cube(u*v*(u+v))[0]==d1*d2*d3
        for signs in product((-1,1),repeat=3):
            shifts=(0,a,a+b)
            A,B,C,D = (sum(s*h**k for s,h in zip(signs,shifts)) * [1,3,3,1][k]
                       for k in range(4))
            disc = B*B*C*C-4*A*C**3-4*B**3*D-27*A*A*D*D+18*A*B*C*D
            assert disc != 0
            for z in (1,5):
                assert sum(s*(z+h*g)**3 for s,h in zip(signs,shifts))==A*z**3+B*z*z*g+C*z*g*g+D*g**3
        cases+=1
    return cases


def check_cyclic_tag():
    rng=Random(669192)
    cases=0
    for p,q in ((3,5),(5,7),(7,19),(13,17),(17,29),(23,43)):
        for _ in range(100):
            x=[rng.randrange(1,1001) for _ in range(3)]
            y=[]
            for i in range(3):
                base=x[i]%p
                y.append(base+p*(((x[(i+1)%3]-base)*pow(p,-1,q))%q)+p*q*rng.randrange(4))
            assert all(y[i]%p==x[i]%p and y[i]%q==x[(i+1)%3]%q for i in range(3))
            assert (vandermonde(x)-vandermonde(y))%(p*q)==0
            cases+=1
    return cases


if __name__ == "__main__":
    print(f"{check_shapes()} normalized gap shapes; {check_cyclic_tag()} signed Vandermonde CRT tags")
