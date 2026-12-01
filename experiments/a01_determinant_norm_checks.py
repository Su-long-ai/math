"""Exact checks for the A01 determinant norm / primitive-conductor identities."""
from math import gcd
from itertools import permutations

def P(c,x):
    a,b,c1,d=c
    return ((a*x+b)*x+c1)*x+d

checks=0
for coef in [(1,0,0,0),(1,-2,5,7),(-3,5,1,-2)]:
    for p in (11,13,17,19,23,29):
        a=coef[0]
        if (6*a)%p==0:
            continue
        used=set()
        A=[]
        for x in range(1,min(2*p,28)):
            r=P(coef,x)%p
            if r not in used:
                used.add(r); A.append(x)
        A=A[:9]
        for x,y,z,w in permutations(A,4):
            j=x-y
            jp=z-w
            q=(P(coef,x)-P(coef,y))//j
            qp=(P(coef,z)-P(coef,w))//jp
            t=j*q-jp*qp
            Delta=j*qp-jp*q
            assert t*t-Delta*Delta == (j*j-jp*jp)*(q*q-qp*qp)
            if t%p==0 and Delta%p:
                assert (j-jp)%p and (j+jp)%p
                assert (q-qp)%p and (q+qp)%p
                d=gcd(abs(t),abs(Delta))
                T=t//d
                D=Delta//d
                assert T%p==0 and D%p!=0
                assert Delta != t and Delta != -t
            checks+=1

print(f"PASS: {checks} determinant-norm / primitive-conductor checks")
