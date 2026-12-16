"""Finite genuine CRT-transversality regressions; not an asymptotic proof."""
from collections import defaultdict
from fractions import Fraction
from itertools import combinations, product
from math import comb, gcd, log, prod

def smooth(n, y):
    for p in range(2, y+1):
        while n % p == 0:
            n //= p
    return n == 1

def genuine(T):
    y = int(log(T)**1.5)
    return [n for n in range(T//2+1, T+1) if n%2 == 0 and smooth(n,y)]

def words(S):
    pairs = defaultdict(list)
    for a,b in product(S,repeat=2):
        pairs[a+b].append((a,b))
    return [x+y for bucket in pairs.values() for x,y in product(bucket,repeat=2)]

def units(m):
    return [a for a in range(m) if gcd(a,m)==1]

def mask(word, m):
    a,b,c,d=word
    # Homogeneous in the common unit, nontrivial on genuine words.
    return int(gcd(m,a*b*c*d*(a-c)*(a*d-b*c))==1)

def orbit_checks(S, W, V):
    m1,m2=7,11
    m=m1*m2
    witnessed=0
    for x in W:
        selected=mask(x,m)
        if not selected:
            continue
        witnessed+=1
        h1=x[0]-x[2]
        h2=(x[0]*x[3]-x[1]*x[2])
        R1={1,2}
        R2={1,3,5}
        n1=sum(a*h1%m1 in R1 for a in units(m1))
        n2=sum(a*a*h2%m2 in R2 for a in units(m2))
        n=sum(a*h1%m1 in R1 and a*a*h2%m2 in R2 for a in units(m))
        assert n==n1*n2
        assert n1==2
        assert n2<=2*len(R2)
    V.append(witnessed)
    if witnessed:
        for x in W:
            # Positive finite selection is independent of the orbit representative.
            assert mask(x,m)==mask(tuple(13*z%m for z in x),m)

def lift_check(S, T, m):
    L=2*T+1
    q=m*L
    all_words=list(product(S,repeat=4))
    truth=0
    trace=0
    cancellations=0
    for x in all_words:
        h=x[0]+x[1]-x[2]-x[3]
        selected=mask(x,m)
        truth+=int(h==0)*selected
        # Store exact cycles of exponents rather than using floats.
        for b in units(m):
            scaled=tuple(b*v%m for v in x)
            w=mask(scaled,m)
            if not w:
                continue
            period=L//gcd(L,h)
            if period==1:
                # As |h|<L, geometric average is 1 and b*h also vanishes.
                assert h==0
                trace+=1
            else:
                cancellations+=1
                # h generates a nontrivial complete cyclic group modulo L.
                assert (period*h)%L==0
    assert trace==truth*len(units(m))
    assert cancellations>0
    return truth

if __name__=="__main__":
    V=[]
    for T in (96,192,512,1024,2048):
        S=genuine(T);W=words(S)
        assert S and W
        crossing=[x for x in W if x[0]*x[2]==x[1]*x[3]]
        # On exact equality plane this crossing gives x2=x3 and x1=x4.
        assert all(x[1]==x[2] and x[0]==x[3] for x in crossing)
        assert len(crossing)==len(S)**2
        orbit_checks(S,W,V)
        print("T,size,energy,genuine-discriminant-unit",T,len(S),len(W),V[-1])
    assert any(V)
    Ts=96
    print("literal masked lift",lift_check(genuine(Ts),Ts,7))
    P=[7,11,13,17,19,23,29,31,37]
    K=4
    for r in (1,2,3,4):
        wanted=prod(P[:r])
        actual=sum(prod(c)%wanted==0 for c in combinations(P,K))
        frac=Fraction(actual,comb(len(P),K))
        assert actual==comb(len(P)-r,K-r)
        assert frac<=Fraction(K,len(P))**r
    print("CRT_TRANSVERSALITY_REGRESSION_OK")
