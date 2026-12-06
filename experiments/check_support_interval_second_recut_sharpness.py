#!/usr/bin/env python3
"""Finite source/receiver regression; asymptotic interval lift is a proof."""
from collections import Counter, defaultdict
from itertools import product


def f(z,p):
    return z**3 % p


def recut(a,b,c,d,p):
    h,k=(a+b)%p,-(c+d)%p
    H,K=(a*a-a*b+b*b)%p,(c*c-c*d+d*d)%p
    return (h*H-k*K)%p,(k*H-h*K)%p


def kumer_roots(x,y,p):
    return tuple(t for t in range(p)
                 if ((x-y)**2*t*t-2*(x+y)*(x*y-1)*t+(x*y+1)**2)%p==0)


def one_prime(p):
    assert p%3==2
    ch={a: (0 if not a else (1 if pow(a,(p-1)//2,p)==1 else -1))
        for a in range(p)}
    col=[ch[(a**3-a)%p] for a in range(p)]
    values=defaultdict(Counter)
    for a,b,c,d in product(range(1,p),repeat=4):
        if len({min(z,p-z) for z in (a,b,c,d)})<4:
            continue
        s,n=recut(a,b,c,d,p)
        if not s:
            continue
        t,m=recut(a,c,b,d,p)
        assert s==t
        inv=pow(s,-1,p)
        x,y=n*inv%p,m*inv%p
        dd=(n-m)%p
        ee=(2*s-n-m)%p
        if not col[x] or not col[y]:
            continue
        if not dd or ee in (5*dd%p,-5*dd%p):
            continue
        values[s,x][y]+=1
    roots={(x,y):kumer_roots(x,y,p) for x,y in product(range(p),repeat=2)
           if x!=y and col[x] and col[x]==col[y]}
    first=Counter()
    third=defaultdict(Counter)
    for (x,y),ts in roots.items():
        assert len(ts)==2 and ts[0]!=ts[1]
        if any(b in (0,1,p-1) for b in ts):
            continue
        for s in range(1,p):
            a,b=values[s,x],values[s,y]
            for v,w in product(a,b):
                if (v,w) not in roots:
                    continue
                weight=a[v]*b[w]
                first[ts]+=weight
                for t in roots[v,w]:
                    third[ts][t]+=weight
    ts,base=first.most_common(1)[0]
    t3,num=third[ts].most_common(1)[0]
    assert sum(third[ts].values())==2*base
    assert num<=32*p**4 and base<=128*p**5
    assert sum(1 for xy,rs in roots.items() if rs==ts)<=8
    print(f'p={p}: first={base} at {ts}; best true extra recut={num} at {t3}; ratio={num/base:.4f}')


if __name__=='__main__':
    for p in (23,29,41):
        one_prime(p)
