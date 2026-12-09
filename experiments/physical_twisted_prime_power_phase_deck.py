#!/usr/bin/env python3
from fractions import Fraction
from itertools import product
from math import gcd


def diff_mod_one(x, y):
    return (x-y).denominator==1


def main():
    p,B,R,j,w,s=5,25,5,4,2,1
    v=(w+s+1)//2
    assert v==2 and (w+s+1)%2==0
    Q=lambda x:x+25*x**3
    Qp=lambda x:1+75*x*x
    R1=lambda x:3*x*x
    R1p=lambda x:6*x
    axes=[1,2,4,3,7,9,13,17]
    assert all(gcd(t,B)==1 for t in axes)
    for a,b,y1 in product([1,2,7,13],[-3,1,12],[40,100]):
        u=1
        h=p**s*B**u*b
        y2=y1+h
        x1=a+R*B**j*y1
        x2=a+R*B**j*y2
        for i in range(1,j-u-v+1):
            k=u+v+i
            mu=axes[j+k-1]
            J=R*B**(j+k)
            first=Fraction(mu*(Q(x2)-Q(x1)),J)
            second=Fraction(mu*h*Qp(a),B**k)
            assert diff_mod_one(first,second)
            actual=second-Fraction(mu*p**s*b,B**(k-u))
            assert diff_mod_one(actual,Fraction(mu*b*R1(a),R*B**i))
            rho=axes[i-1]
            yd=R*B**i
            for z in range(6):
                r=(rho*(Q(a+yd*z)-Q(a))//yd)%B
                t=(mu*b*(R1(a+yd*z)-R1(a))//yd)%B
                assert (r*mu*b*R1p(a)-t*rho*Qp(a))%B==0
    d=3
    raw={sum(axes[i]*z[i]*B**(d-i-1) for i in range(d))%B**d
         for z in product(range(5),repeat=d)}
    assert len(raw)==5**d
    print("twisted prime-power actual digit tests PASS")


if __name__=="__main__":
    main()
