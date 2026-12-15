#!/usr/bin/env python3
"""Physical Fermat quotient cosets, short-product variance, and signed character lifts."""
from collections import Counter
from itertools import combinations, product
from math import gcd, isqrt, log, prod


def fq(a,p):
    return ((pow(a,p-1,p*p)-1)//p)%p


def cyclo(hist,p):
    q=len(hist)
    m=q//p
    return tuple(hist[r]-hist[r%m+(p-1)*m] for r in range((p-1)*m))


def unit(a,p):
    return a%p!=0


def primes_upto(Y):
    return [j for j in range(2,Y+1) if all(j%d for d in range(2,isqrt(j)+1))]


def coset_fixtures():
    Q=43
    ps=(31,37,41,43)
    checks=fibers=0
    for p in ps:
        q=p*p
        T=[a for a in range(1,q) if unit(a,p)]
        gamma=[a for a in T if fq(a,p)==0]
        assert len(gamma)==p-1 and len({a%p for a in gamma})==p-1
        others=[j for j in ps if j!=p]
        seen={}
        for a,b in product(others,repeat=2):
            if a==b:
                continue
            ratio=a*pow(b,-1,q)%q
            assert ratio not in seen
            seen[ratio]=(a,b)
            assert fq(a*a,p)==2*fq(a,p)%p
        C=(0,1,2)
        union=[a for a in T if fq(a,p) in C]
        diff=Counter((a-b)%q for a,b in product(union,repeat=2) if unit(a-b,p))
        buckets=[{diff[a] for a in T if fq(a,p)==j} for j in range(p)]
        assert all(len(v)==1 for v in buckets)
        assert sum(next(iter(v)) for v in buckets)*(p-1)==sum(diff.values())<=len(union)**2
        # The CRT keeps the actual owner, not just an abstract graph index.
        X=Q**3//10
        ys=primes_upto(int(log(Q/2**0.5)**1.5))
        words={prod(z) for k in range(1,5) for z in combinations(ys,k)
               if prod(z)<=X and gcd(prod(z),prod(ps))==1}
        assert words
        for v in others:
            assert len({(a%q,a%(v*v)) for a in words})==len(words)
            for j in range(1,X//(v*v)+1):
                assert j<p and unit(j*v*v,p)
                assert fq(j*v*v,p)==(fq(j,p)+2*fq(v,p))%p
                fibers+=1
        for k in range(1,4):
            counts=Counter(fq(prod(z),p) for z in combinations(ys,k))
            assert sum(counts.values())==len(list(combinations(ys,k)))
            assert len(counts)<=len({sum(map(lambda z:fq(z,p),a))%p for a in product(ys,repeat=k)})
        checks+=1
    return checks,fibers


def kernel_phase(z,p,k,l,t,lam,fixed):
    q=p*p
    PP=prod(z+fixed)%q
    H=sum(z)+sum(fixed)
    return (H*(t+k*pow(PP,-1,q)+l*PP)-p*sum(L*fq(a,p) for L,a in zip(lam,z)))%q


def kernel_fixtures():
    p=7;q=p*p
    units=[a for a in range(q) if unit(a,p)]
    checks=full=stationary=0
    for lam,fixed in (((0,),(-1,-2,4)),((3,),(1,-2,3)),
                      ((2,3),(-1,4)),((2,3,4),(-1,)),((0,0,0,0),()),
                      ((1,2,3,4),()),((1,1,1,1),())):
        D=len(lam)
        test=(D<=3 or lam==(1,2,3,4))
        hist=[0]*q
        if test:
            for z in product(units,repeat=D):
                hist[kernel_phase(z,p,1,1,0,lam,fixed)]+=1
        rhs=[0]*q
        crit=0
        for z in product(range(1,p),repeat=D):
            P=prod(z+fixed)%p
            A=pow(P,-1,p)+P;B=-pow(P,-1,p)+P
            H=sum(z)+sum(fixed)
            if all((A*x+H*B+ll)%p==0 for x,ll in zip(z,lam)):
                crit+=1
                rhs[kernel_phase(z,p,1,1,0,lam,fixed)]+=p**D
            # Exact linear character on the high digit.
            zz=(z[0]+p,)+z[1:]
            dif=kernel_phase(zz,p,1,1,0,lam,fixed)-kernel_phase(z,p,1,1,0,lam,fixed)
            assert dif%p==0 and (dif//p-(A+(H*B+lam[0])*pow(z[0],-1,p)))%p==0
        assert crit<=6*D+1
        if test:
            assert cyclo(hist,p)==cyclo(rhs,p)
            full+=1
        checks+=1;stationary+=crit
    return checks,full,stationary


def genuine_palette_guard():
    q=19**2;scale=2**10000
    U=[10000+q*j for j in range(4)];V=[20000,20361]
    stock=[scale*u*v for u,v in product(U,V)]
    X=max(stock); y=log(X)**1.5
    assert y>20361 and len(set(stock))==8
    assert all(n>X//2 and n%2==0 and n%19 for n in stock)
    assert len({n%q for n in stock})==1
    for v in V:
        a,b,c,d=(v*scale*U[j] for j in (0,3,1,2))
        assert len({a,b,c,d})==4 and a+b==c+d
    return len(stock)


if __name__=="__main__":
    p,l=coset_fixtures()
    c,b,s=kernel_fixtures()
    a=genuine_palette_guard()
    print(f"Fermat-quotient coset and owner ledger: {p} prime banks, {l} literal short-lift identities")
    print(f"multiplicative stationary kernel: {c} slope cases, {b} exact complete comparisons, {s} stationary residues; {a} genuine product-root guard")
