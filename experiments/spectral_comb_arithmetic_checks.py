"""Finite exact checks for the spectral comb congruence and deck arithmetic."""
from itertools import product
from math import gcd
from random import Random


def valuation(x,p):
    j=0
    while x%p==0 and x:
        x//=p
        j+=1
    return j


def main():
    rng=Random(291)
    fib=0
    for p,e in product([2,3,5,7],range(1,5)):
        mod=p**e
        for _ in range(10):
            a,b,c,k = [rng.randrange(-25,26) for _ in range(4)]
            if not a:
                a=1
            m=max(0,(e-valuation(a,p)+2)//3)
            s = p**m
            fs={}
            for x in range(mod):
                r=((a*x+b)*x*x+c*x+k)%mod
                fs.setdefault(r,set()).add(x%s)
            assert max(map(len,fs.values()))<=3
            fib+=1
    decks=0
    for _ in range(80):
        d1,d2 = rng.randrange(50,300),rng.randrange(5,300)
        g=gcd(d1,d2)
        m=d1//g
        if m<4:
            continue
        step=d2//g
        inv=pow(step,-1,m)
        lift=next(inv+l*m for l in range(g) if gcd(inv+l*m,d1)==1)
        width=rng.randrange(1,m//2+1)
        shift=rng.randrange(m)
        indices={j for j in range(d1) if (step*j-shift)%m<width}
        start=lift*shift
        progressions={(start+l*m+k*lift)%d1 for l in range(g) for k in range(width)}
        assert indices==progressions
        decks+=1
    n=41
    B=[1+2*n*j+(j*j%n) for j in range(n)]
    assert len({B[i]+B[j] for i in range(n) for j in range(i,n)}) == n*(n+1)//2
    print(f"{fib} effective cubic fiber checks, {decks} exact CRT-deck covers, and Sidon comb arithmetic PASS")


if __name__=="__main__":
    main()
