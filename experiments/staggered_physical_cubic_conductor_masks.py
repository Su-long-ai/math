#!/usr/bin/env python3
from fractions import Fraction
from itertools import product


def norm(t):
    f=t%1
    return min(f,1-f)


def valuation(x,p):
    assert x!=0
    a=0
    while x%p==0:
        a+=1
        x//=p
    return a


def main():
    p=5
    Q=lambda x:x+25*x**3
    Qp=lambda x:1+75*x*x
    R1=lambda x:3*x*x
    e,j,w=2,9,2
    available=[(13,6,1),(16,5,11),(18,7,7),(21,8,3)]
    for a,h in product([1,3,7,9,12],[1,5,7,33,75]):
        u=valuation(h,p)
        b=h//p**u
        for ri,bi,la in available:
            for t in range(e,j+1,e):
                r=j+u+w+t
                if r>2*j or not ri-bi+e<=r<=ri:
                    continue
                x=a+p**j*11
                y=x+p**j*h
                diff=Fraction(la*(Q(y)-Q(x)),p**r)
                assert (diff-Fraction(la*h*Qp(a),p**(r-j))).denominator==1
                assert (diff-Fraction(la*b,p**(t+w))-Fraction(la*b*R1(a),p**t)).denominator==1
    Y={2,4,127,129,252,254,1252,1254}
    levels={valuation(x-y,p) for x,y in product(Y,repeat=2) if x!=y}
    assert len(Y)<=p**len(levels)
    print("staggered physical cubic conductor masks PASS")


if __name__=="__main__":
    main()
