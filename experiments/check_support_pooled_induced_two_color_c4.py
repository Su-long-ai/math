#!/usr/bin/env python3
from collections import defaultdict, Counter
from fractions import Fraction
from itertools import combinations
from math import gcd, lcm
from sympy import primitive_root

def f(x):return x**3-111*x
C=220
def raw(u):
    return (140*u*u+118*u+17,140*u*u+108*u+17,70*u*u+59*u+10,70*u*u+19*u-10)
def gaps(u):
    x,y,X,Y=raw(u);return x-y,X-Y
def G(u):
    x,y,_,_=raw(u);return f(x)-f(y)
def N(u,v):
    j,r=gaps(u);k,s=gaps(v);return j*k-r*s
def I(u,v):
    j,r=gaps(u);k,s=gaps(v)
    return C*(j-r)*k*s*(k-s)*N(u,v)
def clean(u,v,p):
    roots=raw(u)+raw(v)
    if len({sgn*x%p for x in roots for sgn in [-1,1]})!=16:return False
    if any(not x%p or not (3*x*x-111)%p for x in roots):return False
    if not (u-v)*(70*(u+v)+59)*(70*(u+v)+89)*(210*(u+v)+197)%p:return False
    x,y,X,Y=raw(u);a,b,A,B=raw(v)
    if (f(x)-f(X)-f(a)+f(A))%p==0:return False
    return all((g*(g*g-4*74*74*37))%p for g in [G(u),G(u)-C])
P=[41,43,47,53,59,61,67,71,73,79]
L=lcm(*(p*(p-1) for p in P))
logs={}
for p in P:
    gen=int(primitive_root(p*p)); n=p*(p-1)
    z=1;log={}
    for idx in range(n):log[z]=idx;z=z*gen%(p*p)
    assert len(log)==n and z==1
    logs[p]=log
U=list(range(1,2200,11))
assert len({x for u in U for x in raw(u)})==4*len(U)
assert all(f(raw(u)[0])-f(raw(u)[1])-f(raw(u)[2])+f(raw(u)[3])==C for u in U)
assert len({Fraction(*gaps(u)) for u in U})==len(U)
E=defaultdict(dict)
for u in U:
    for v in U:
        if u==v:continue
        a=I(u,v)
        assert a<-1
        for p in P:
            if (G(u)-G(v))%p or not a%p or not clean(u,v,p): continue
            ell=logs[p][a%(p*p)]
            if ell%p==0:continue
            E[u][v]=(p,a,ell)
            break
book=defaultdict(list)
for u,A in E.items():
    for v,w in combinations(A,2):
        book[v,w].append(u)
H=max(abs(a) for B in E.values() for p,a,ell in B.values())
maxB=8
prec={}
for p in P:
    q=p*p
    while q<=2*H**(2*maxB):q*=p
    prec[p]=q

def phase_order(a,p,q):
    assert a.numerator%p and a.denominator%p
    return a.numerator*pow(a.denominator,-1,q)%q
obs=Counter()
colorAdd=Counter()
for (v,w),U2 in book.items():
    for u,u0 in combinations(U2,2):
        if len({u,u0,v,w})!=4:continue
        vals=[E[u][v],E[u0][v],E[u0][w],E[u][w]]
        cs=Counter(p for p,a,ell in vals)
        Ns=[N(u,v),N(u0,v),N(u0,w),N(u,w)]
        assert all(n<0 for n in Ns)
        add=defaultdict(int)
        for i,(p,_,_) in enumerate(vals):add[p]+=(-1)**i*Ns[i]
        if len(cs)>=2:
            assert any(add.values())
            colorAdd['inducedSeparateColorAnnihilated']+=1
        ex=sum((-1)**i*ell*(L//(p*(p-1))) for i,(p,a,ell) in enumerate(vals))%L==0
        if 1 in cs.values():
            assert not ex
            obs['singleton']+=1
            continue
        m=defaultdict(lambda:Fraction(1))
        for i,(p,a,ell) in enumerate(vals):m[p]*=Fraction(a)**((-1)**i)
        exact_gamma=Fraction(vals[0][1]*vals[2][1],vals[1][1]*vals[3][1])
        assert exact_gamma==Fraction(N(u,v)*N(u0,w),N(u0,v)*N(u,w))
        assert exact_gamma!=1
        if len(cs)==1:
            p=next(iter(cs))
            assert (phase_order(m[p],p,p*p)==1)==ex
            assert phase_order(m[p],p,prec[p])!=1
            obs['mono']+=1;obs['shallowMonoActualOverlap']+=ex
            continue
        assert sorted(cs.values())==[2,2]
        p,q=cs
        d0=gcd(p-1,q-1)
        if vals[0][0]==vals[2][0]:
            branch='opposite'
            assert all(den.numerator!=1 or den.denominator!=1 for den in m.values())
        else:
            branch='adjacent'
            if vals[0][0]==vals[1][0]:
                assert (G(u)-G(u0))%(p*q)==0
            else:
                assert (G(v)-G(w))%(p*q)==0
        if ex:
            assert all(pow(phase_order(m[r],r,r*r),d0,r*r)==1 for r in cs)
        if d0<=maxB and all(pow(phase_order(m[r],r,prec[r]),d0,prec[r])==1 for r in cs):
            # In the exact tall chart, bounded tame order forces ±1 as an
            # exact rational.  Whole signed scalar selected in one sign.
            assert all(m[r]==1 for r in cs)
            # Edge choice in this fixture may retain a repeated I within p;
            # verify the corresponding same-color equality, or that the
            # impossible opposite case never appears.
            assert branch=='adjacent'
            obs['unthinnedTallRepeatedI']+=1
        obs[branch]+=1;obs['shallow'+branch]+=ex
assert all(obs[a]>0 for a in ['singleton','mono','adjacent','opposite'])
print('true first-color edges',sum(map(len,E.values())),'16-root-private rectangles',dict(obs),dict(colorAdd))

# Real exact old-prime example with true short-p^2 tame alignment but no
# overheight alignment.  The two fixed target rows are signed-distinct
# from one another even modulo both actual p's.
from sympy.ntheory.modular import crt
p,q=67,127
m1,m2=p*p,q*q
c=lambda a,b:int(crt([m1,m2,11],[a,b,1])[0])
v1,v2=c(31,22),c(48,62)
def additional(p,t):
    E3=[z for u in t for z in raw(u)]
    for u in range(1,p):
        r=E3+list(raw(u))
        if len({sgn*x%p for x in r for sgn in [-1,1]})!=32:continue
        if any(not x%p for x in r) or (G(u)-G(t[0]))%p==0:continue
        return u
    raise AssertionError("base signed roster needed")
u1=c(4041,additional(q,[6896,22,62]))
u2=c(additional(p,[4041,31,48]),6896)
assert len({x for u in (u1,u2,v1,v2) for x in raw(u)})==16
r1=Fraction(I(u1,v1),I(u1,v2));r2=Fraction(I(u2,v2),I(u2,v1))
for e,r,pp in [(u1,r1,p),(u2,r2,q)]:
    assert (G(e)-G(v1))%pp==0 and (G(e)-G(v2))%pp==0
    assert all(clean(e,v,pp) for v in [v1,v2])
    assert not (G(e)-G(v1))%(p*q)==0
    assert (r.numerator-r.denominator)%(pp*pp)==0 and r!=1
    assert pow(I(e,v1)%(pp*pp),pp-1,pp*pp)!=1
    B=gcd(p-1,q-1)
    ppd=pp*pp
    while ppd<=2*max(abs(r.numerator),r.denominator)**B:ppd*=pp
    assert pow(phase_order(r,pp,ppd),B,ppd)!=1
print('genuine signed-clean shallow adjacent two-colour resonance',[(u1,v1,p),(u2,v2,q)],
      'with tame gcd',gcd(p-1,q-1),'does not lift once the exact ratio is resolved')
