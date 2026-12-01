"""Integer/exact-rational checks of convolution and two-comb intersection."""
from itertools import product
from fractions import Fraction as F
from collections import Counter, defaultdict
from math import gcd,lcm


def chord_check(A):
    bank=Counter()
    unweighted=Counter()
    for a,b in product(A,repeat=2):
        v=a**3-b**3
        unweighted[v]+=1
        if a!=b:bank[v]+=(-1)**(a+b//2)*(1+(a*b)%3)
    h=Counter()
    c=Counter()
    for x,y in product(bank,repeat=2):h[x-y]+=bank[x]*bank[y]
    for x,y in product(unweighted,repeat=2):c[x-y]+=unweighted[x]*unweighted[y]
    # weights above have modulus <=3; rescaling them by 3 is exact.
    assert all(abs(w)<=9*c[l] for l,w in h.items())
    return len(h),len(c)


def grid_test(q,r,b,c,w,z,T=840):
    assert w<=F(1,q) and z<=F(1,r)
    def belongs(x,d,center,width):
        delta=(d*(x-center))%1
        return min(delta,1-delta)<d*width/2
    L=lcm(q,r);g=gcd(q,r)
    cohorts=defaultdict(list)
    for i in range(T):
        x=F(2*i+1,2*T)
        if belongs(x,q,b,w) and belongs(x,r,c,z):
            aa=round(q*(x-b));bb=round(r*(x-c))
            diff=F(aa,q)-F(bb,r)
            assert diff*L==int(diff*L)
            cohorts[diff].append(i)
            assert belongs((x+F(1,g))%1,q,b,w) and belongs((x+F(1,g))%1,r,c,z)
    assert len(cohorts)<=1+(L*(w+z)).__floor__()
    return g,len(cohorts),sum(map(len,cohorts.values()))


if __name__=='__main__':
    print('signed chord correlation',chord_check([1,2,3,7,10,12,16]))
    for params in [(12,18,F(0),F(0),F(1,180),F(1,180)),(12,18,F(1,300),F(0),F(1,10**2),F(1,120)),
                   (7,8,F(1,3),F(2,3),F(1,9),F(1,11)),(1,2,F(0),F(1,4),F(9,10),F(9,20))]:
        print('comb overlap',grid_test(*params))
