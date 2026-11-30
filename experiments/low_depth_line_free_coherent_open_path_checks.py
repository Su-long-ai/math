#!/usr/bin/env python3
"""Exact rational, local, and true multi-prime checks for the p-depth-six paths."""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

import sympy as sp

R, S, M = 5, 6, 11
U, V0, C0, B = 1150875, 21032606, 1152, 121*17
z = sp.Symbol("z")


def signed(a):
    a,b,c,d = a
    return a+b-c-d


def crossed(a):
    w,x,y,z = a
    return w-y,x-z,w-z,x-y


def mod(x,p):
    x=F(x)
    return x.numerator*pow(x.denominator,-1,p)%p


def chart():
    r,s=sp.Integer(R),sp.Integer(S)
    inner=(r*z+z*z-r*r,s*z+s*s-z*z,r*z-z*z+r*r,s*z-s*s+z*z)
    A=(r*z+s*s,s*z-r*r,r*z-s*s,s*z+r*r)
    d=2*(s**6-r**6)
    assert sp.expand(signed(x**3 for x in inner))==d==62062
    assert sp.expand(signed(x**3 for x in A))==d
    assert sp.expand(signed(inner))==22
    assert sp.Poly(signed(x*x for x in inner),z).degree()==3
    assert sp.Poly(inner[0]**3+inner[1]**3,z).degree()==5
    w=r**3/s**2
    eta=4*r*r/(s*(r**3+s**3))
    d1,d2=r**4*eta,-s**4*eta
    v=(r*z+d1/2+r,w*z+d2/2+s,r*z-d1/2+r,w*z-d2/2+s)
    assert sp.expand(signed(a*a*b for a,b in zip(A,v)))==0
    C=sp.expand(signed(b**3 for b in v))
    Q=sp.expand(signed(a*b*b for a,b in zip(A,v)))
    assert sp.Poly(C,z).degree()==1
    lam=sp.cancel(-3*Q/C)
    assert sp.cancel(lam-(2823821*z**2-50233392*z-1104840000)/(36828000*z+673043392))==0
    outer=tuple(sp.cancel(a+lam*b) for a,b in zip(A,v))
    assert sp.cancel(signed(a**3 for a in outer)-d)==0
    assert sp.cancel(signed(outer)-(22+lam*(d1+d2)))==0
    assert sp.cancel(signed(a*a for a in outer))!=0
    P=[sp.Poly(sp.cancel(a*C0*(U*z+V0)),z,domain=sp.ZZ) for a in outer]
    lead=tuple(int(a.LC()) for a in P)
    assert lead==(508287780,352977625,508287780,352977625)
    assert all(a.degree()==3 for a in P)
    assert all(P[i].degree()-(P[i]-P[j]).degree()==1 for i,j in [(0,2),(1,3)])
    assert [mod(a.subs(z,0),11) for a in outer]==[4,7,7,4]
    for g in crossed(tuple(a.subs(z,0) for a in outer))[2:]:
        assert mod(g,11)==0 and mod(g/11,11)
    return inner,outer,P,int(d)


def line_free_checks(inner,outer):
    p=17
    xs=[tuple(mod(a.subs(z,k),p) for a in chart) for chart,k in [(inner,3),(outer,6)]]
    assert xs==[(16,11,14,8),(5,16,9,6)]
    quadratic_vals=[[],[]]
    ntest=0
    for i in range(4):
        for tail in product(range(p),repeat=3-i):
            w=(0,)*i+(1,)+tail
            ntest+=1
            if signed(b*b*b for b in w)%p:
                continue
            for a,vals in zip(xs,quadratic_vals):
                if signed(x*x*y for x,y in zip(a,w))%p==0:
                    vals.append(signed(x*y*y for x,y in zip(a,w))%p)
    assert ntest==5220 and list(map(len,quadratic_vals))==[21,17]
    assert all(all(v) for v in quadratic_vals)


def v1(x,p):
    return x%p==0 and x%(p*p)!=0


def check_public(a,b):
    plus,minus=a[:2]+b[2:],a[2:]+b[:2]
    if len(set(plus+minus))!=8 or sum(plus)==sum(minus):
        return False
    for i in (1,2):
        if {x**i+y**i for x,y in combinations(plus,2)}&{x**i+y**i for x,y in combinations(minus,2)}:
            return False
    return not bool(sp.integer_nthroot(sum(x**3 for x in plus[:3]),3)[1])


def true_sample(P,d0):
    tau0,T=363,1000
    assert tau0%121==0 and tau0%17==6
    E=(-(U*tau0+V0))%(U*B)
    y=1+100*U*B
    prime_mod=3*U*B
    least=(E*y*y+U*(T+1)+V0-1)//(U*(T+1)+V0)
    p=((least+1+prime_mod-1)//prime_mod)*prime_mod-1
    while not sp.isprime(p):
        p+=prime_mod
    assert p%3==2 and p%prime_mod==prime_mod-1 and 0<y<p
    j,num=divmod(E*y*y-V0*p,U)
    assert num==0 and j%B==p*tau0%B and j%p
    assert T<=F(j,p)<=T+1
    L=p*y*C0*E
    assert v1(L,p) and L%11 and L%17
    d=L**6*d0
    assert d%p**6==0 and d%p**7 and v1(d,11)
    vals=[]
    for a in P:
        x=F(a.eval(F(j,p)))*L*L/F(C0*(U*F(j,p)+V0))
        assert x.denominator==1 and x>0
        vals.append(x.numerator)
    outer=tuple(vals)
    assert signed(a**3 for a in outer)==d and all(a%p and a%11 for a in outer)
    assert all(v1(g,11) and g%p for g in crossed(outer)[2:])
    assert len({a%11 for a in outer})==2

    def inner(t):
        return (R*L*t+t*t-R*R*L*L,S*L*t+S*S*L*L-t*t,
                R*L*t-t*t+R*R*L*L,S*L*t-S*S*L*L+t*t)

    low=(51*L+9)//10
    pool={}
    cand=[]
    q=p
    for _ in range(200):
        q=int(sp.nextprime(q))
        if q%3!=2 or d%q==0 or len({a%q for a in outer})!=4 or any(a%q==0 for a in outer):
            continue
        top=[25*L*L%q,41*L*L%q,19*L*L%q]
        if any(a%q in top for a in outer):
            continue
        bases=121*17
        b=16*L%121
        b+=121*((3*L-b)*pow(121,-1,17)%17)
        t=b+bases*((5*L-b)*pow(bases,-1,q)%q)
        step=bases*q
        t+=step*((low-t+step-1)//step)
        for _ in range(12):
            if t%p and (t-5*L)%(q*q):
                a=inner(t)
                g1,g2,g3,g4=crossed(a)
                assert min(a)>0 and signed(x**3 for x in a)==d
                assert v1(g3,p) and v1(g4,p) and v1(g1,q)
                assert g2%q and g3%q and g4%q and g1%p and g2%p
                assert v1(g1,11) and v1(g2,11) and g3%11 and g4%11
                assert all(x%p and x%q and x%11 for x in a+outer)
                assert len({x%11 for x in a})==2
                if check_public(a,outer):
                    pool[t]=a
                    cand.append((t,q))
            t+=step
        if len({q for _,q in cand})==12:
            break
    assert len(cand)>=48
    rng=Random(62062)
    sample={t for t in pool if rng.randrange(2)}
    used=set(outer)
    good=[]
    for t,q in cand:
        if t not in sample or used.intersection(pool[t]):
            continue
        cells={a%(p*q) for a in pool[t]+outer}
        assert len(cells)==8
        conflict={s for s in pool if s!=t and any(x%(p*q) in cells for x in pool[s])}
        assert len(conflict)<=128
        if conflict&sample:
            continue
        used.update(pool[t])
        good.append((t,q))
    assert len(good)>=8 and len({q for _,q in good})>=3
    qs={q for _,q in good}
    excluded={q:{x%(p*q) for t,qq in good if q==qq for x in pool[t]+outer} for q in qs}
    actual=used|{x for x in range(1,3001) if x%p and x%11 and all(
        x%q and x%(p*q) not in excluded[q] for q in qs)}
    for t,q in good:
        cells=Counter(x%(p*q) for x in actual)
        assert all(cells[x%(p*q)]==1 for x in pool[t]+outer)
        a=crossed(pool[t])
        b=crossed(outer)
        assert v1(a[0],q) and a[1]%q and a[2]%q and a[3]%q and all(g%q for g in b)
    print(f"Exact p-depth six: {len(good)} disjoint full-public paths across {len(qs)} primes on one actual input.")


if __name__=="__main__":
    i,o,p,d=chart()
    line_free_checks(i,o)
    true_sample(p,d)
