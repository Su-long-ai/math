from itertools import product
from fractions import Fraction
import random
rng=random.Random(326510)
E=(1,1,-1,-1)
N=0
for r in ((1,3,4,5),(1,12,9,10),(3,4,5,6)):
    for a,b,c,e in ((1,0,2,-3),(-3,17,-2,1),(2,-5,4,11)):
        P=lambda u: ((a*u+b)*u+c)*u+e
        for D,H in ((1,4),(7,3),(47,2)):
            G=D*(H+1)**2
            h=[rng.randrange(-D+1,D) for _ in r]
            base=[G*ri+hi for ri,hi in zip(r,h)]
            D0=sum(ei*P(ni) for ei,ni in zip(E,base))
            for ts in product(range(-H,H+1),repeat=4):
                d=sum(ei*P(ni+D*ti) for ei,ni,ti in zip(E,base,ts))
                assert (d-D0)%D==0
                L=sum(ei*ri**2*ti for ei,ri,ti in zip(E,r,ts))
                Q=sum(ei*ri*ti**2 for ei,ri,ti in zip(E,r,ts))
                C=sum(ei*(G*(6*a*ri*hi+2*b*ri)*ti+(3*a*hi**2+2*b*hi+c)*ti
                          +D*(3*a*hi+b)*ti**2+a*D**2*ti**3)
                      for ei,ri,hi,ti in zip(E,r,h,ts))
                A=(d-D0)//D-3*a*G*G*L
                fac=3*a*G*D
                q0=A//fac
                assert A==fac*Q+C
                assert C+fac*(Q-q0)==A-fac*q0
                assert abs(Q-q0)<=1+abs(Fraction(C,fac))
                N+=1
print(f"PASS: {N} exact nonidentical-residue common-pitch true-score lift fixtures")
