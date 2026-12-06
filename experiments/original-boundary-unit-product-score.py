"""Exact receiver, genus-positive examples and non-torsion scope checks."""
from fractions import Fraction as F
from itertools import permutations
from math import gcd

def primes(z):
    z=abs(z); d=2; ret=set()
    while d*d<=z:
        if z%d==0:
            ret.add(d)
            while z%d==0:z//=d
        d+=1
    if z>1:ret.add(z)
    return ret

def trim(a):
    while a and a[-1]==0:a.pop()
    return a
def squarefree7(deg):
    a=[225,-30,1]+[0]*(deg-3)+[288];a=trim([v%7 for v in a])
    b=trim([(i*a[i])%7 for i in range(1,len(a))])
    while b:
        r=a[:]; bi=pow(b[-1],-1,7)
        while len(r)>=len(b):
            k=len(r)-len(b);m=r[-1]*bi
            for i,v in enumerate(b):r[k+i]=(r[k+i]-v*m)%7
            trim(r)
        a,b=b,r
    return len(a)==1

def main():
    checked=offS=0
    for x,y,u,v in permutations(range(1,10),4):
        j,k=x-y,u-v;Z=j*k;g=x**3-y**3;t=g-u**3+v**3
        if not t:continue
        for m in (-1,1,2):
            A,B=g-m*Z,g-t+m*Z
            if not A*B:continue
            for deg in (3,5):
                # Clear h's denominator: A'=den*A, B'=B.
                h=F(A*B,Z**deg)
                ap=h.denominator*A
                assert ap*B==h.numerator*Z**deg
                uni=F(ap,j**deg)
                bad=abs(h.numerator*t*h.denominator*t*t)
                assert all(bad%p==0 for p in primes(uni.numerator)|primes(uni.denominator))
                if any(bad%p for p in primes(Z)):offS+=1
                checked+=1
    assert checked>10000 and offS
    for deg in (3,5,6,7):assert squarefree7(deg)
    Z,g,t=1,-7,30
    assert all((g-Z)*(g-t+Z)==288*Z**d for d in (3,5,6,7))
    # Separate genuinely nonautomatic torsion example, same four roots.
    a,b=g*(g-t)//Z-Z**2,(t//2)**2
    assert (g-t//2)**2==Z**3+a*Z+b and 4*a**3+27*b*b!=0
    x2=F(a,t)**2
    assert (a,b,x2)==(258,225,F(1849,25))
    print('true factor packets',checked,'rows/degree with prime of Z outside fixed bad support',offS)
    print('squarefree mod 7 degrees 3,5,6,7; independent nonintegral doubling x =',x2)
    print('PASS')
if __name__=='__main__':main()
