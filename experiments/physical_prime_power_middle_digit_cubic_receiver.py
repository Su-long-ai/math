#!/usr/bin/env python3
from itertools import product
from math import gcd


def digits(t, B, j):
    t %= B**j
    answer = []
    for _ in range(j):
        answer.append(t%B)
        t //= B
    return answer


def split_and_derive():
    p,L,B = 5,5,25
    R,w,s,j = 5,2,1,4
    # w+s+log_pR=4, two complete B-digit blocks lost by division.
    Q = lambda x: x+25*x**3
    Qp = lambda x: 1+75*x*x
    Qpp0 = lambda x: 6*x
    Q0 = R*B**j
    mod = R*B**(2*j)
    for a in [1, 4, 7, 13, 37, 126]:
        for b in [-11,-1,1,2,7,21]:
            h=p**s*b
            d=(Q(a+Q0*(h+85))-Q(a+Q0*85))%mod
            assert d%Q0==0 and d//Q0==h*Qp(a)%B**j
            difference=(d//Q0-h)%B**j
            assert difference%p**(w+s)==0
            v=difference//p**(w+s)
            assert v==(b*3*a*a)%(B**j//p**(w+s))
            assert (B**j//p**(w+s))==R*B**2
            # At a common full digit both actual response slopes give one affine line.
            a_step=R*B
            for t in [0,1,3,7,B-1]:
                u1=((Q(a+a_step*t)-Q(a))//a_step)%B
                u2=((b*3*(a+a_step*t)**2-b*3*a*a)//a_step)%B
                assert u1==(Qp(a)*t)%B
                assert u2==(b*Qpp0(a)*t)%B
                assert (u2*Qp(a)-u1*b*Qpp0(a))%B==0


def slope_and_tree():
    B,L=25,5
    for m in range(B):
        d0=min(max(abs(x),abs(y)) for x,y in product(range(-B,B+1),repeat=2)
               if (x,y)!=(0,0) and (y-m*x)%B==0)
        for c in range(B):
            hits=sum((y-m*x-c)%B==0 for x,y in product(range(6),repeat=2))
            assert hits<=5*(1+L/d0)
    Y=[0,1,5,6,25,26,30,31]
    bad={1,24,4,21}
    # The radix-tree test finds an actual normalized pair when branch set is rich.
    witness=[]
    for y,z in product(Y,repeat=2):
        if y==z:
            continue
        h=y-z
        while h % B==0:
            h//=B
        if h%B not in bad:
            witness.append((y,z,h))
    assert witness


def carries_and_valuations():
    for B in [25,49]:
        L=int(B**.5)
        for c in range(B**4):
            if c%83:
                continue
            ds=digits(c,B,4)
            if max(ds)>=L:
                continue
            for j in [1,2,3]:
                assert digits(c//B**j,B,4-j)==ds[j:]
    p,kappa=5,-3
    P=lambda x: x**3+kappa*x
    for nu,a in [(1,0),(2,0),(1,6),(1,1)]:
        for z in [0,1,3,26]:
            x=a+p**nu*z
            assert P(x)-P(a)==p**nu*((3*a*a+kappa)*z+3*a*p**nu*z*z+p**(2*nu)*z**3)
            if (3*a*a+kappa)%p**nu==0:
                q=((3*a*a+kappa)//p**nu)*z+3*a*z*z+p**nu*z**3
                assert P(x)-P(a)==p**(2*nu)*q
    for nu,z in [(1,1),(2,4),(3,6),(4,15)]:
        x=p**nu*z
        assert (P(x)//p**nu-kappa*z)%p**(2*nu)==0


if __name__ == "__main__":
    split_and_derive()
    slope_and_tree()
    carries_and_valuations()
    print("physical prime-power middle-digit cubic receiver checks PASS")
