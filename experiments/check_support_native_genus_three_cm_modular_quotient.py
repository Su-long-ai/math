#!/usr/bin/env python3
"""Exact projective deck fixed-point test for the small full levels."""
from itertools import product
from math import prod
from sympy import factorint


def mul(A, B, n):
    a,b,c,d=A
    e,f,g,h=B
    return ((a*e+b*g)%n,(a*f+b*h)%n,(c*e+d*g)%n,(c*f+d*h)%n)


def small_quotient(n):
    W=(0,n-1,1,n-1)  # omega on the CM lattice
    W2=mul(W,W,n)
    G=[x for x in product(range(n),repeat=4)
       if (x[0]*x[3]-x[1]*x[2])%n==1]
    mu=len(G)//2
    assert 2*mu*prod(p*p for p in factorint(n)) == n**3*prod(p*p-1 for p in factorint(n))
    assert (sum((W[i]-W2[i])%n!=0 for i in range(4)))>0
    # For n>=4 trace(W)=-1 is neither +-2, so no conjugacy to cusp inertia.
    assert n>=4 and (sum(W[i] for i in (0,3))-2)%n and (sum(W[i] for i in (0,3))+2)%n
    cc=sum(mul(g,W,n)==mul(W,g,n) for g in G)
    ci=sum(mul(g,W2,n)==mul(W,g,n) for g in G)
    assert (cc+ci)%6==0
    ram=(cc+ci)//6
    twice_genus_less_two=mu*(n-6)//(6*n)
    assert mu*(n-6)%(6*n)==0
    assert (twice_genus_less_two-2*ram)%6==0
    return mu, ram, 1+twice_genus_less_two//2, 1+(twice_genus_less_two-2*ram)//6


if __name__=='__main__':
    expected={7:(168,2,3,1),8:(192,4,5,1),9:(324,3,10,3),
              10:(360,6,13,3),11:(660,4,26,8),12:(576,6,25,7)}
    for n,out in expected.items():
        assert small_quotient(n)==out
        print(n,out)
    print("small levels: all deck fixed-point and quotient genus receipts exact")
