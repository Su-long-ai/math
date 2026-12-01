"""Finite exact regressions for local arithmetic and Fourier-core steps; not a
computer proof of the asymptotic cubic theorem or of the imported BSG theorem."""
from collections import Counter
from fractions import Fraction as Q
from itertools import product
from math import comb
from random import Random

def cubics_and_cosets():
    tot=0
    for p in [2,3,5,7,11]:
        for a,b,c in [(1,0,0),(3,2,-7),(6,-4,-3),(10,0,-10),(-35,0,1)]:
            v=0;q=abs(a)
            while q%p==0:v+=1;q//=p
            for e in range(1,6 if p<=5 else 4):
                md=p**e; low=p**((max(0,e-v)+2)//3)
                bins={}
                for x in range(md):bins.setdefault((((a*x+b)*x+c)*x)%md,set()).add(x%low)
                assert all(len(ys)<=3 for ys in bins.values())
                tot+=len(bins)
    return tot

def subspace_height():
    rng=Random(1127);checked=0
    def det(m):
        (a,b,c),(d,e,f),(g,h,i)=m
        return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)
    for _ in range(500):
        L=rng.randrange(3,35); d=[rng.randrange(-10000,10001) for _ in range(3)]
        ks=[[rng.randrange(L) for _ in range(3)] for _ in range(4)]
        D=[[b-a for a,b in zip(ks[0],v)] for v in ks[1:]]
        z=[sum(a*b for a,b in zip(d,v)) for v in D]
        if det(D):
            for i in range(3):
                A=[[y if j!=i else z[h] for j,y in enumerate(row)] for h,row in enumerate(D)]
                assert det(A)==det(D)*d[i]
            assert max(map(abs,d))<=6*(L-1)**2*max(map(abs,z))
            checked+=1
    return checked

def highfold():
    # Fourier on Z/4Z calculated in Gaussian integers, not floating point.
    roots=[(1,0),(0,1),(-1,0),(0,-1)]
    nr=0
    for mask in range(1,16):
        B=[i for i in range(4) if mask>>i&1];N=len(B)
        for signs in product([-1,1],repeat=N):
            vals=[sum(sum(sign*roots[t*b%4][j] for b,sign in zip(B,signs))**2 for j in [0,1]) for t in range(4)]
            for lam in [Q(1,3),Q(2,3),Q(1)]:
                mu=Q(sum(x>=lam**2*N**2 for x in vals),4)
                if not mu: continue
                mult=Counter({0:1})
                for m in range(1,7):
                    d=Counter()
                    for a,r in mult.items():
                        for b in B:d[(a+b)%4]+=r
                    mult=d; threshold=lam**(2*m)*mu/8
                    good=[r for r in mult.values() if r>threshold*N**m]
                    assert len(good)*threshold<=1
                    assert sum(good)>=lam**m*N**m/2
                    nr+=1
    return nr

def signed_tower():
    rng=Random(7);nr=0
    for _ in range(24):
        S={x**3-4*x for x in rng.sample(range(1,20),7)}
        h=2; H={x+y for x in S for y in S};D={a-b for a in H for b in H}
        W={a+d for a in H for d in D}
        for q in [2,3,4,6,9,13,15,19,25,32,53,64,101]:
            assert len({b%q for b in H})*sum(t%q==0 for t in D)<=len(W);nr+=1
    return nr
if __name__=='__main__':
    print('PASS prime-power occupied prefixes',cubics_and_cosets())
    print('PASS full-rank height witnesses',subspace_height())
    print('PASS exact signed high-fold truncations',highfold())
    print('PASS modular signed-core bounds',signed_tower())
