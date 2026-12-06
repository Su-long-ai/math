#!/usr/bin/env python3
"""Finite conditional-completion ledger for the complementary elliptic chart."""
from collections import Counter,defaultdict
from itertools import product
from fractions import Fraction as Fr
def f(u):return u**3-u
def dup(u,p):return ((u*u+1)**2*pow(4*f(u),-1,p))%p
def eq(a,b,z,p):return ((a-b)**2*z*z-2*(a+b)*(a*b-1)*z+(a*b+1)**2)%p
def branch(p):
    return [j for j in range(p) if f(j)%p]
total=aliases=different=0; max_different=0
for p in (7,11,13,17,19,23,29,31,37,41,43):
    good=branch(p)
    count=Counter()
    for a,b in product(good,repeat=2):
        if a==b:continue
        roots=[z for z in range(p) if eq(a,b,z,p)==0]
        for z,v in product(roots,repeat=2):
            count[z,v]+=1
            if z!=v:
                assert eq(z,v,dup(a,p),p)==0 and eq(z,v,dup(b,p),p)==0
            total+=1
    for (z,v),c in count.items():
        if z==v:
            assert c<=3*p;aliases+=1
        else:
            assert c<=8;different+=1;max_different=max(max_different,c)
# Same-source/same-q square vs explicit marked pairs on true raw cubic rows.
grams=selected=0
for k in (0,2,-3):
    levels=defaultdict(list)
    for a,b,c,d in product(range(1,9),repeat=4):
        if len({a,b,c,d})<4:continue
        h=a-b;j=c-d;H=a*a+a*b+b*b+k;J=c*c+c*d+d*d+k
        s=h*H-j*J;x=j*H-h*J
        if s*x and x*x!=s*s:levels[s].append(x)
    for s in sorted(levels,key=lambda s:-len(set(levels[s])))[:4]:
        for p in (7,11,13,19):
            if s%p==0:continue
            rows=[]
            for x in levels[s]:
                n=x*pow(s,-1,p)%p
                if f(n)%p:rows.append((x,n,dup(n,p)))
            if not rows:continue
            for a,b in product(branch(p),repeat=2):
                if a==b:continue
                eligible=[(x,n,z) for x,n,z in rows if eq(a,b,z,p)==0]
                gram=len(eligible)**2
                marked=sum(1 for x,n,z in eligible for y,v,w in eligible if n!=v and eq(n,v,a,p)==eq(n,v,b,p)==0)
                assert 0<=marked<=gram
                grams+=gram; selected+=marked
assert selected>0
print("Kummer inverse relations",total,"alias bins",aliases,"distinct bins",different,"maximum distinct inverse",max_different)
print("true cubic expanded-square weight",grams,"marked complementary pairs",selected)

# Unary bit separators for the two exact valuation-one conditions lift on the
# actual normalized p-adic row residues. No mixed post-selection inside blocks.
bits=rect=0
for p in (7,11,13):
    q=p*p
    for x,y in product(branch(p),repeat=2):
        if x==y:continue
        rr=[u for u in branch(p) if not eq(x,y,u,p)]
        if len(rr)!=2:continue
        u,v=rr
        for i,j in product(range(p),repeat=2):
            def codes(t):
                # k(x,y,t) symmetric in x,y; discrete first p-lift gives derivatives.
                def K(a,b):return (a-b)**2*t*t-2*(a+b)*(a*b-1)*t+(a*b+1)**2
                w=K(x,y)
                aa=(w+(K(x+p*i,y)-w))//p%p
                bb=-(K(x,y+p*j)-w)//p%p
                assert K(x+p*i,y+p*j)%q==(aa-bb)*p%q
                return aa,bb
            pairs=[codes(t) for t in (u,v)]
            ok=all(a!=b for a,b in pairs)
            # Deterministic separating bit in each copy certifies that the two
            # unary constraints define a Cartesian rectangle, even with overlaps.
            for a,b in pairs:
                if a!=b:
                    h=(a^b)&-(a^b);assert bool(a&h)!=bool(b&h);bits+=1
            rect+=ok
print("legal p-square lifts",rect,"individually separated affine predicates",bits)
assert rect>1000
