"""Exact arithmetic/CRT fixtures and small complete character spectra."""
from collections import Counter
from fractions import Fraction
from itertools import product,combinations
from math import isqrt,sqrt,pi
from cmath import exp


def chi(u,p):
    k=pow(u%p,(p-1)//2,p)
    return -1 if k==p-1 else k


def primitive(p):
    for a in range(1,p):
        if len({pow(a,j,p) for j in range(p-1)})==p-1:
            return a
    raise AssertionError("no generator")


def square(n):
    return n>=0 and isqrt(n)**2==n


def square_fraction(f):
    return square(f.numerator) and square(f.denominator)


def square_core(n):
    k=1
    for p in range(2,isqrt(n)+1):
        v=0
        while n%p==0:
            v+=1
            n//=p
        if v%2:
            k*=p
    return k*n


def covariance(p,r):
    if r in [0,p-1]:
        return 0
    return chi(r*(r+2),p)


def spectra():
    report=[]
    for p in [7,11,13,17,19,23,29,31,37,43]:
        gen=primitive(p)
        ker=[covariance(p,pow(gen,k,p)) for k in range(p-1)]
        vals=[sum(u*exp(-2j*pi*a*k/(p-1)) for k,u in enumerate(ker))
              for a in range(p-1)]
        bound=(2+2)*sqrt(p)
        assert max(abs(v) for v in vals)<bound
        report.append((p,round(max(abs(v) for v in vals),5)))
    return report


def character_shift(t,s,p):
    if (t*s*(t+s))%p==0:
        return 0
    r=t*pow(s,-1,p)%p
    # Even multiplication clears/inserts the same zeros.
    lifted=t*(t+2*s)*(t*s*(t+s))**2
    assert chi(lifted,p)==covariance(p,r)
    return chi(lifted,p)


def actual_words():
    A=range(3,18)
    f=lambda x:x**3-2*x
    B=Counter(f(x)+f(y) for x,y in product(A,repeat=2))
    square_rows=square_unmarked=0
    score=Counter()
    for t in B:
        for s in B:
            score[t+s]+=B[t]*B[s]
    literal_square=Counter()
    for t,s in product(B,repeat=2):
        u=Fraction(t,t+s)
        v=u*(2-u)
        assert square_fraction(v)==square(t*(t+2*s))
        if square_fraction(v):
            square_rows+=B[t]*B[s]
            literal_square[t+s]+=B[t]*B[s]
    square_unmarked=sum(score[z]*m for z,m in literal_square.items())
    assert square_rows>0
    rows=[]
    for p,q in combinations([11,13,17,19,23],2):
        tfold=Counter()
        for t,b in B.items():
            tfold[t%(p*q)]+=b
        collision=sum(b*b for b in tfold.values())
        exact=sum(B[t]*B[s] * character_shift(t,s,p)*character_shift(t,s,q)
                  for t,s in product(B,repeat=2))
        combined=0
        for t,s in product(tfold,repeat=2):
            if (t*s)%p==0 or (t*s)%q==0:
                continue
            coef=covariance(p,t*pow(s,-1,p)%p)*covariance(q,t*pow(s,-1,q)%q)
            combined+=tfold[t]*tfold[s]*coef
        assert exact==combined
        assert abs(exact)<=16*sqrt(p*q)*collision
        rows.append((p,q,exact,collision))
    return square_rows,square_unmarked,rows


def squareclass_fixture():
    N=0
    for t,s in product(range(1,161),repeat=2):
        k=6
        if square(k*t*s):
            u,v=square_core(t),square_core(s)
            e=k//square_core(u*v)
            assert e==1
            d=__import__("math").gcd(u,v)
            k1,k2=u//d,v//d
            assert k1*k2==k and __import__("math").gcd(d,k)==1
            assert (t+s)%d==0
            assert square(t//(d*k1)) and square(s//(d*k2))
            N+=1
    assert N>0
    return N


if __name__=="__main__":
    print("complete multiplicative Fourier spectra:",spectra())
    print("true homogeneous square owners and exact native square sieve:",actual_words())
    print("monomial square-class norm fixtures:",squareclass_fixture())
