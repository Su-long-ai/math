#!/usr/bin/env python3
"""Finite exact checks only: no numerical claim about a density-one limit."""
from collections import Counter, defaultdict
from functools import reduce
from itertools import product
from math import gcd, prod

from original_adjacent_stencil import digits, evaluate


def multiply(a,b):
    y=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,z in enumerate(b):
            y[i+j]+=x*z
    return tuple(y)


def affine(g,q,w):
    h=[0]
    for c in reversed(g):
        h=list(multiply(h,(q,w)))
        h[0]+=c
    return tuple(h[:-1])


def remainder(f,g):
    assert g[-1]==1
    v=list(f)
    while len(v)>=len(g):
        a=v[-1]
        for i,y in enumerate(reversed(g)):
            v[-1-i]-=a*y
        assert v.pop()==0
    return tuple(v)


def interpolation():
    cases=[
        (13,6,[(1,1),(1,1),(1,0,1)]),
        (101,-5,[(1,1),(1,2,2),(1,2,2)]),
        (17,9,[(1,0,2),(2,1),(1,0,2)]),
        (4,12,[(2,1),(2,1),(1,1,1)]),
        (71,-6,[(-17,1),(2,0,1)]),
    ]
    coeffs=(-77,-18,-2,0,2,17,23,56,90)
    d=3
    total=0
    for q,w,factors in cases:
        g=reduce(multiply,factors)
        h=len(g)-1
        content=prod(gcd(*affine(v,q,w)) for v in factors)
        m=abs(w)**h//gcd(abs(w)**h,content)
        assert m>1
        readings=[abs(evaluate(g,q+w*s)) for s in range(1,9)]
        assert min(readings)>0
        reps={x%m:x for x in coeffs}
        seen=set()
        for v in product(reps.values(),repeat=d):
            word=tuple(evaluate(v,s)%z for s,z in enumerate(readings,1))
            assert word not in seen
            seen.add(word)
        # The product of primitive parts vanishes at all readings after
        # scaling back by the contents; separate its leading divisor test.
        primitive=(1,)
        for f in factors:
            b=affine(f,q,w)
            primitive=multiply(primitive,tuple(x//gcd(*b) for x in b))
        assert primitive[-1]%m==0
        assert all(content*evaluate(primitive,s)%z==0 for s,z in enumerate(readings,1))
        total+=len(seen)
        print("precision",q,w,"leading modulus",m,"content",content)
    print("interpolation cases",total)


def finite(x,f,p,k,g):
    r=digits(x,p,k)
    v=digits(f(x),p,3*k)
    gi=evaluate(g,p)
    assert gi>0
    a=remainder(r,g)
    b=remainder(v,g)
    assert (evaluate(a,p)-x)%gi==0
    assert (evaluate(b,p)-f(x))%gi==0
    a1=[w%p+(w//p)*p for w in a]
    quotient=evaluate(b,p)//gi
    target=f(evaluate(a1,p))%gi+quotient*gi
    restored=[]
    for j,z in enumerate(b):
        d=target-evaluate(restored,p)
        assert d%p**j==0
        restored.append((d//p**j)%p+z//p*p)
    assert tuple(restored)==b


def chart(xs,f,expected):
    p,k=7,4
    s=Counter(f(x)+f(y) for x,y in product(xs,repeat=2))
    t=Counter()
    for a,b in product(s,repeat=2):
        t[a+b]+=s[a]*s[b]
    actual=sum(v*v for v in t.values())
    if expected is not None:
        assert actual==expected
    patterns=[
        (0,[(0,1),(-1,1),(1,0,1)]),
        (0,[(1,0,2,0,1)]),
        (1,[(-2,1),(1,0,1)]),
        (2,[(0,0,1)]),
        (2,[(1,1),(-1,1)]),
    ]
    ncheck=0
    for r,gs in patterns:
        assert r+sum(len(g)-1 for g in gs)==k
        def project(word):
            return tuple(z%p for g in gs for z in remainder(word,g))+(tuple(word[-r:]) if r else ())
        assert len({project(u) for u in product(range(p),repeat=k)})==p**k
        tops=defaultdict(list)
        for x in xs:
            for g in gs:
                finite(x,f,p,k,g)
                ncheck+=1
            if r:
                a=evaluate(digits(x,p,k)[-r:],p)
                b=evaluate(digits(f(x),p,3*k)[-r:],p)
                tops[a].append(b)
        for a,b in tops.items():
            assert max(b)-min(b)<=20
    print("chart actual",len(xs),"T8",actual,"reconstructions",ncheck)


if __name__=="__main__":
    interpolation()
    chart(tuple(range(1,15)),lambda x:x**3,1000514)
    chart((1,2,3,5,7,8,10,13,14),lambda x:2*x**3-5*x*x+4*x,111545)
    chart(tuple(x*49+701 for x in range(-14,10)),lambda x:x**3, None)
