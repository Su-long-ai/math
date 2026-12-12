"""Finite exact checks for an honest thinned digit model, not a cubic model."""
from collections import Counter, defaultdict
from itertools import product
from math import comb
from random import Random


def fold(c, data):
    ans=Counter()
    for t,k in c.items():
        for s in data:
            ans[t+s] += k
    return ans


def score(x,w):
    return sum(u*v for u,v in zip(x,w))


def val(x,q):
    assert x
    a=0
    while x%q==0:
        x//=q
        a+=1
    return a


def check():
    rnd=Random(934211)
    L,r,Q=4,3,19
    stride=[Q**i+Q**r*rnd.randrange(10**10,2*10**10) for i in range(r)]
    words=list(product(range(L),repeat=r))
    B={score(word,stride):word for word in words}
    assert len(B)==L**r
    for x,y in product(words,repeat=2):
        if x==y:
            continue
        j=next(i for i in range(r) if x[i]!=y[i])
        assert val(score(x,stride)-score(y,stride),Q)==j
    # Actual chosen address differences at all branching levels.
    assert len({score(v,stride) for v in product(range(Q),repeat=r)})==Q**r

    one=Counter({s:1 for s in B})
    digit2=fold(Counter({t:1 for t in range(L)}),range(L))
    digit4=fold(fold(digit2,range(L)),range(L))
    two=fold(one,B)
    four=fold(fold(two,B),B)
    assert sum(x*x for x in two.values())==sum(x*x for x in digit2.values())**r
    assert sum(x*x for x in four.values())==sum(x*x for x in digit4.values())**r
    assert len(four)==(4*L-3)**r

    # A retained physical sample; deliberately retain legitimate collisions
    # between two small prime tags (2w0 divided by 2, 3w0 divided by 3).
    keep={0,2*stride[0],3*stride[0],stride[1],stride[2]}
    keep|={s for s in B if rnd.random()<1/8}
    primes=(2,3,5,7,11,13,17,19,23,29,31,37,41,43)
    by=defaultdict(dict)
    for x,y in product(keep,repeat=2):
        if x==y:
            continue
        delta=x-y
        moment=tuple(a-b for a,b in zip(B[x],B[y]))
        for q in primes:
            if delta%q==0:
                by[delta//q][q]=moment
    assert 2 in by[stride[0]] and 3 in by[stride[0]]
    for z, qq in by.items():
        if len(qq)>1:
            assert all(q<L for q in qq)
        for p,q in product(qq,repeat=2):
            assert tuple(q*x for x in qq[p])==tuple(p*x for x in qq[q])

    K=6
    trigonometric_coeff=Counter()
    for a in product(range(-K+1,K),repeat=r):
        trigonometric_coeff[score(a,stride)]+=prod_int(K-abs(v) for v in a)
        if any(a):
            assert score(a,stride)!=0
    assert trigonometric_coeff[0]==K**r

    return dict(real_fourth=sum(x*x for x in two.values()),
                real_eighth=sum(x*x for x in four.values()),
                distinct_Q_adic_lattice_words=Q**r,
                marked_physical_score_quotients=len(by),
                retained_allowed_small_prime_quotient_collisions=sum(len(x)>1 for x in by.values()),
                exact_finite_Fejer_product_constant=trigonometric_coeff[0],
                sparse_sample_labels=len(keep))


def prod_int(it):
    out=1
    for a in it:
        out*=a
    return out


if __name__=="__main__":
    print(check())
