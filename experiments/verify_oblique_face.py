#!/usr/bin/env python3
from math import gcd, prod
from itertools import product
from collections import Counter
def witness(p):
    n=p**15; L=p**10; g=p**18;u,v=1,2
    while u<p**50:u,v=v,u+v
    R=p**80+1
    while any(gcd(a,b)!=1 for a,b in [(R,R+g*u),(R,R+g*v),(R+g*u,R+g*v)]):R+=1
    assert R<2*p**80
    d=(R,R+g*u,R+g*v)
    assert R>g*(L-1)*(u+v) and min(u,v)>L and gcd(u,v)==1
    assert gcd(d[0],d[1])==gcd(d[0],d[2])==gcd(d[1],d[2])==1
    assert gcd(d[1]-d[0],d[2]-d[0])==g
    T=(3*L-2)*(1+g*(L-1)*(u+v)/(n**4*g))
    if p<=3:
        # Min two-coordinate form in a box; nearest choice of first coefficient
        # with |i|<=L automatically dominates other choices.
        m=u
        for j in range(1,L+1):
            w=(v*j)//u
            for k in [min(L,w),min(L,w+1)]:
                m=min(m,abs(v*j-u*k))
        assert m*L>u//4
    return (p,R-p**80, round(T/n,8))
def congruences():
    checks=0
    for d in [(9,16,25),(13,27,47),(12,18,30),(100,101,103),(-24,5,21),(7,12,19)]:
        L=(4,6,9);box=list(product(*(range(-h+1,h) for h in L)))
        for q in range(1,161):
            actual=sum(sum(z*s for z,s in zip(d,x))%q==0 for x in box)
            quotients=[q//gcd(abs(x),q) for x in d]
            bound=min(((2*L[i]-2)//quotients[i]+1)*prod(2*L[k]-1 for k in range(3) if k!=i) for i in range(3))
            assert actual<=bound;checks+=1
    return checks
if __name__=='__main__':
    print('actual integer congruence-volume checks:',congruences())
    for p in [2,3,5,7,11,17,31]:
        print('oblique parameter certificate (prime, R shift, unweighted regular-face occupancy expression / n):',witness(p))
