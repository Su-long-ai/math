"""Exact finite calibration of factor projections and true mixed readings."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import gcd, isqrt


def f(x, k=0):
    return x**3 + k*x


def factors(x, y, k):
    return x+y, x*x - x*y + y*y + k


def factor_fixture():
    A = range(4, 19)
    k = -4
    cases = other_factors = zeros = 0
    raw_fibres = defaultdict(set)
    for x,y,w,v in product(A, repeat=4):
        U,B = factors(x,y,k)
        V,C = factors(w,v,k)
        z = f(x,k)+f(y,k)+f(w,k)+f(v,k)
        assert z == U*B+V*C and min(U,B,V,C)>0
        N = 4*z-U*(U*U+4*k)-V*(V*V+4*k)
        assert N == 3*U*(x-y)**2+3*V*(w-v)**2 and N>=0
        canon = (*sorted((x,y)),*sorted((w,v)))
        raw_fibres[z,U,V].add(canon)
        if not N:
            assert x==y and w==v
            zeros += 1
        assert (2*x-y)**2+3*y*y==4*(B-k)
        cases += 1
    # Definite raw-sum fibre decodes precisely from both square readings.
    for (z,U,V),words in raw_fibres.items():
        if len(words)<2:
            continue
        for x,y,w,v in words:
            d2,xother = U*U-4*x*y, V*V-4*w*v
            assert isqrt(d2)==y-x and isqrt(xother)==v-w
            other_factors += 1
    assert cases and zeros and other_factors
    return cases, zeros, other_factors


def ratio_fixture():
    pairs = defaultdict(list)
    for x in range(1, 45):
        for y in range(x, 45):
            U,B = factors(x,y,0)
            pairs[Fraction(B,U**2)].append((x,y,U,B))
    checks = 0
    for L in pairs.values():
        for x,y,U,B in L:
            for s,t,V,C in L:
                if U*B==V*C:
                    continue
                gU,gB = gcd(U,V),gcd(B,C)
                r,rr=U//gU,V//gU
                assert (r*r,rr*rr)==(B//gB,C//gB)
                delta=U*B-V*C
                assert delta==gU*gB*(r**3-rr**3)
                assert delta % (gU*gB*(r-rr))==0
                checks+=1
    assert checks>50
    return checks


def row(x,y,s,t,k):
    d1,d2=x-s,y-t
    Z1,Z2=3*(x+s),3*(y+t)
    v=f(x,k)+f(y,k)-f(s,k)-f(t,k)
    h0,h1=d1**3+d2**3,(x-t)**3+(y-s)**3
    N=12*v-3*h0-12*k*(d1+d2)
    assert d1*Z1*Z1+d2*Z2*Z2==N
    return v,h0,h1,N


def orientation_fixture():
    assert row(21,6,19,14,0)==(-126,-504,-1854,0)
    assert row(7,9,6,10,0)[0]!=0 and row(7,9,6,10,0)[1]==0
    safety=0
    report=[]
    for k in [0, -4, 7]:
        hist=defaultdict(Counter)
        same_zero=0
        for x,y,s,t in product(range(4,22), repeat=4):
            v,h0,h1,N=row(x,y,s,t,k)
            d1,d2=x-s,y-t
            if h0:
                assert d1+d2 and h0%(d1+d2)==0
            if h0 and N==0 and d1*d2:
                same_zero+=1
            hist[v][h0,h1]+=1
            safety+=1
        for q0,q1 in [(11,13),(13,17),(17,19)]:
            a=b=c=d=0
            for dist in hist.values():
                H0,H1,J=Counter(),Counter(),Counter()
                for (h0,h1),mult in dist.items():
                    H0[h0]+=mult
                    H1[h1]+=mult
                    J[h0%q0,h1%q1]+=mult
                tot=sum(dist.values())
                a+=tot*tot
                b+=sum(v*v for v in H0.values())
                c+=sum(v*v for v in H1.values())
                d+=sum(v*v for v in J.values())
            assert 0<d<=a and 0<b<=a and 0<c<=a
            report.append((k,q0,q1,same_zero,b,c,d))
    return safety, report


def decoder_fixture():
    checked = max_box = 0
    for q in [7,11,13,17,19]:
        for x,y in product(range(q),repeat=2):
            if x==y==0:
                continue # conic quadratic part could vanish
            for swap in [False,True]:
                hits=Counter()
                for w,v in product(range(q),repeat=2):
                    if swap:
                        w,v=v,w
                    score=(w**3+v**3)%q
                    if score==0:
                        continue  # singular target Fermat level explicitly excluded
                    h=((x-w)**3+(y-v)**3)%q
                    hits[score,h]+=1
                largest=max(hits.values())
                assert largest<=6
                max_box=max(max_box,largest)
                checked+=len(hits)
    return checked,max_box


if __name__=="__main__":
    print("physical factor fibres:", factor_fixture())
    print("nonzero actual projective ratio divisors:", ratio_fixture())
    safety, report=orientation_fixture()
    print("signed midpoint rows:",safety)
    print("axis collision calibration:",report)
    print("good finite orientation decoder cells and max:",decoder_fixture())
