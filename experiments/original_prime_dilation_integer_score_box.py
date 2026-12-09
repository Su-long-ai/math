"""Exact bank-wide reconstruction for prime-dilated integer score boxes."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import isqrt


def is_prime(p):
    return p >= 2 and all(p % d for d in range(2,isqrt(p)+1))


def sdivides(d):
    for k in range(1,isqrt(abs(d))+1):
        if d % k == 0:
            yield k
            yield -k
            if k*k != abs(d):
                yield abs(d)//k
                yield -abs(d)//k


def one_box(fn, src):
    a,b,c,d = fn
    f = lambda x: ((a*x+b)*x+c)*x+d
    roots = list(dict.fromkeys(f(x) for x in src))
    roots = [next(x for x in src if f(x)==t) for t in roots]
    v = min(f(x) for x in roots)
    largest = max(f(x) for x in roots)
    strides=(31,1)
    lengths=(1+(largest-v)//31,31)
    V=lengths[0]*lengths[1]
    vals = {v+sum(d*i for d,i in zip(strides,w))
            for w in product(*(range(L) for L in lengths))}
    assert len(vals)==V and all(f(x) in vals for x in roots)
    counts = []
    for P in (3,6,11):
        UA = list(product(*(range(1+(L-1)//(2*P)) for L in lengths)))
        U = {sum(d*u for d,u in zip(strides,w)) for w in UA}
        assert len(U)==len(UA)
        UB = {v+sum(d*u for d,u in zip(strides,w))
              for w in product(*(range(2*L-1) for L in lengths))}
        bank = {p for p in range(P,2*P+1) if is_prime(p) and a%p}
        aps = {}
        table = defaultdict(list)
        for p in bank:
            fibers = defaultdict(lambda:defaultdict(list))
            for x in roots:
                fibers[f(x)%p][x%p].append(x)
            survivors = {x for row in fibers.values()
                         for x in max(row.values(),key=lambda e:(len(e),-min(e)))}
            aps[p]=survivors
            assert 3*len(survivors)>=len(roots)
            for x,u in product(survivors,U):
                w=f(x)+p*u
                assert w in UB
                table[p,w].append((x,u))
        assert sum(map(len,table.values())) == len(U)*sum(map(len,aps.values()))
        by_incidences = set()
        for (p,w), inc in table.items():
            for (x,u),(y,vv) in product(inc,inc):
                if u==vv:
                    assert x==y
                    continue
                assert (x-y)%p == 0
                by_incidences.add((p,x,y,u,vv))
        normtable=defaultdict(list)
        for x,y in product(roots,roots):
            X,Y=3*a*x+b,3*a*y+b
            normtable[X*X+X*Y+Y*Y].append((x,y))
        by_norm=set()
        for u,vv in product(U,U):
            if u==vv:
                continue
            D=vv-u
            for k in sdivides(D):
                target=9*a*(D//k)-9*a*c+3*b*b
                if target<=0:
                    continue
                for x,y in normtable[target]:
                    if (x-y)%k:
                        continue
                    p=(x-y)//k
                    if p in bank and x in aps[p] and y in aps[p]:
                        by_norm.add((p,x,y,u,vv))
        assert by_norm==by_incidences
        assert Fraction(V,len(U))<=min(lengths[0],2*P+1)*min(lengths[1],2*P+1)
        counts.append(len(by_norm))
    return counts


if __name__ == '__main__':
    print('pure off-diagonal, 3 banks:',one_box((1,0,0,0),list(range(1,14))))
    print('nonpure off-diagonal, 3 banks:',one_box((2,3,2,-4),list(range(-7,9))))
    f=lambda x:x**3+2*x
    # Unscreened score equality modulo p can use distinct raw residues.
    assert f(3)-f(1)==5*6 and (3-1)%5!=0
    print('unscreened nonpure collision:',(5,3,1,6))
