#!/usr/bin/env python3
"""Finite checks only: full-interval actual words and a separate field calibration."""
from collections import defaultdict,Counter
from itertools import product,combinations,permutations
from math import gcd
from random import Random

rng=Random(732)
slots=tuple(range(4))


def dot(x,y):
    return sum(a*b for a,b in zip(x,y))


def det(x,y,z):
    return x[0]*(y[1]*z[2]-y[2]*z[1])-x[1]*(y[0]*z[2]-y[2]*z[0])+x[2]*(y[0]*z[1]-y[1]*z[0])


def cof(rows):
    c=tuple((-1)**i*det(*(x[:i]+x[i+1:] for x in rows)) for i in slots)
    assert all(dot(c,x)==0 for x in rows)
    return c


def disc(c):
    a,b,u,v=[t**3 for t in c]
    return ((a+b-u-v)**2-4*(a*b+u*v))**2-64*a*b*u*v


def radical_check(q):
    # Evaluate the signed square-root condition over F_(q^2) for every base vector.
    d=next(i for i in range(2,q) if pow(i,(q-1)//2,q)==q-1)
    roots=defaultdict(list)
    for u,v in product(range(q),repeat=2):
        if (2*u*v)%q==0:
            roots[(u*u+d*v*v)%q].append((u,v))
    assert len(roots)==q
    values=0
    for c in product(range(q),repeat=4):
        ok=any(sum(t[0] for t in X)%q==sum(t[1] for t in X)%q==0
               for X in product(*(roots[a**3%q] for a in c)))
        assert ok==(disc(c)%q==0)
        values+=ok
    print("signed cofactors q, tests, vanishing",q,q**4,values)


def integer_case(pool,a,b,c,p,q,tw):
    f=lambda t:a*t**3+b*t**2+c*t
    k=3*(3*a*c-b*b)
    g=lambda t:t**3+k*t
    bins=defaultdict(list)
    levels=Counter()
    for P in product(pool,repeat=4):
        x=tuple(3*a*t+b for t in P)
        assert min(x)>0
        z=sum(map(g,x))
        bins[z,(f(P[0])+f(P[1]))%p].append(x)
        levels[z]+=1
    T=sum(t*t for t in levels.values())
    W=sum(len(t)**2 for t in bins.values())
    assert (T,W)==tw
    pairs=triples=deg=dep=aliases=good=closed=0
    # Include actual four-owner charts with both possible ways to swap.
    all_perm=list(permutations(slots))
    for (z,r),L in sorted(bins.items(),key=lambda it:-len(it[1]))[:70]:
        menu=[]
        for i,x in enumerate(L):
            hit=set()
            for j,h in enumerate((1,4)):
                perm=all_perm[(sum(x)+i**2+11*j)%24]
                v=tuple(x[t] for t in perm)
                U=sum(t**3 for t in x)
                for index,y in enumerate(L):
                    V=sum(t**3 for t in y)
                    R=3*dot(tuple(t*t for t in v),y)-2*U-V
                    S=3*dot(v,tuple(t*t for t in y))-U-2*V
                    if ((1-h)*R+h*S)%q==0:
                        hit.add(index)
            menu.append(hit)
        lhs=sum(sum(idx in H for H in menu)**3 for idx in range(len(L)))
        rhs=sum(len(U&V&W_) for U,V,W_ in product(menu,repeat=3))
        assert lhs==rhs
        closed+=lhs
        pairs+=len(L)**2
        for rows in combinations(L,3):
            triples+=1
            C=cof(rows)
            D=disc(C)
            if not any(C):
                dep+=1
            elif D==0:
                neg=[i for i,t in enumerate(C) if t<0]
                pos=[i for i,t in enumerate(C) if t>0]
                assert len(neg)==len(pos)==2
                assert C[neg[0]]==C[neg[1]] and C[pos[0]]==C[pos[1]]
                ratio=set()
                for v in rows:
                    U=sum(v[i] for i in pos)
                    V=sum(v[i] for i in neg)
                    a1=v[pos[0]]-v[pos[1]]
                    a2=v[neg[0]]-v[neg[1]]
                    assert z%gcd(U,V)==0
                    assert 3*U*a1*a1+3*V*a2*a2==4*z-U**3-V**3-4*k*(U+V)
                    ratio.add((U//gcd(U,V),V//gcd(U,V)))
                assert len(ratio)==1
                deg+=1
            elif D%q==0:
                aliases+=1
            else:
                good+=1
    assert min(pairs,deg,aliases,good,closed)>0
    print("real n,T,W,selected,triples,dependent,ratio,aliases,good,cube",len(pool),T,W,pairs,triples,dep,deg,aliases,good,closed)


def field_case(q,k):
    domain=range(q)
    g=lambda t:(t**3+k*t)%q
    D=lambda z:z*(27*z*z+16*k**3)*(27*z*z+64*k**3)
    z=next(z for z in range(1,q) if D(z)%q)
    X=[x for x in product(domain,repeat=4) if sum(map(g,x))%q==z]
    smooth=[x for x in X if all(sum(t**3 for t in J)%q for i in range(1,5) for J in combinations(x,i))]
    assert len(smooth)>10
    selected=rng.sample(smooth,min(len(smooth),36))
    y_sq=[tuple(t*t%q for t in y) for y in X]
    matches=[]
    anchor=rng.randrange(len(X))
    for v in selected:
        A=tuple(rng.randrange(q) for _ in slots)
        c=-dot(v,y_sq[anchor])-dot(A,X[anchor])
        hit={j for j,y in enumerate(X) if (dot(v,y_sq[j])+dot(A,y)+c)%q==0}
        assert anchor in hit
        matches.append(hit)
    maximum=0
    for i,j in combinations(range(len(selected)),2):
        v,u=selected[i],selected[j]
        if any((v[a]*u[b]-v[b]*u[a])%q for a,b in combinations(slots,2)):
            count=len(matches[i]&matches[j])
            assert count<=12*q
            maximum=max(maximum,count)
    good=highest=0
    for i,j,l in combinations(range(len(selected)),3):
        C=cof([selected[i],selected[j],selected[l]])
        if disc(C)%q:
            good+=1
            count=len(matches[i]&matches[j]&matches[l])
            assert count<=24
            highest=max(highest,count)
    assert good and highest
    print("field q,k,z,candidates,good,maximum pair/triple",q,k,z,len(smooth),good,maximum,highest)


if __name__=="__main__":
    for q in (5,7,11):
        radical_check(q)
    integer_case(range(1,15),1,0,0,11,13,(1000514,193418))
    integer_case((1,2,3,5,7,8,10,13,14),2,-5,4,11,17,(111545,32785))
    for pair in ((11,0),(13,1),(19,-3)):
        field_case(*pair)
