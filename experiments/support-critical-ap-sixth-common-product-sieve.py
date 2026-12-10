#!/usr/bin/env python3
"""Exact cross-sum matches of actual shifted/perturbed cubic sextuples."""
from collections import Counter, defaultdict
from functools import lru_cache
from math import gcd, isqrt, log, prod
from random import Random

@lru_cache(maxsize=32768)
def factors(m):
    out = []
    p = 2
    while p*p <= m:
        if m % p == 0:
            e = 0
            while m % p == 0:
                e += 1
                m //= p
            out.append((p,e))
        p = 3 if p == 2 else p+2
    if m > 1:
        out.append((m,1))
    return tuple(out)

def modulus(g,step,disc):
    # stripping step-supported prime powers by gcd, not primality heuristics
    while (b := gcd(g,step)) > 1:
        g //= b
    # prime powers on the discriminant support alone may lose exponent
    bad = gcd(g, abs(disc))
    if not bad:
        return 1
    saturated = bad
    while (b := gcd(g//saturated,saturated)) > 1:
        saturated *= b
    return (g//saturated)*prod(p**((e+2)//3) for p,e in factors(saturated))

def triple_table(A,r,d,kappa):
    N = len(A)
    pre = [(t, r+d*t, (r+d*t)**3+kappa*(r+d*t)) for t in A]
    table = defaultdict(list)
    # Store only packs with potential same-score matches beyond permutations.
    single = {}
    for i in range(N):
        x,X,u = pre[i]
        for j in range(i,N):
            y,Y,v = pre[j]
            for k in range(j,N):
                z,Z,w = pre[k]
                C = u+v+w
                rec = (x,y,z,X+Y+Z,(X+Y)*(Y+Z)*(Z+X),
                       1 if i == k else (3 if i==j or j==k else 6))
                old = single.get(C)
                if old is None:
                    single[C] = rec
                else:
                    if C not in table:
                        table[C].append(old)
                    table[C].append(rec)
    return table


def strip_step(u,step):
    while (m:=gcd(u,step))>1:
        u//=m
    return u

def lcm(a,b):
    return a//gcd(a,b)*b

def audit_alloc(left,Q,score,disc,kappa,step):
    a,b,c=left
    if not kappa:
        assert score
        g=strip_step(gcd(a,gcd(b,c)),step)
        a,b,c=[z//g for z in (a,b,c)]
        R=gcd(Q,score)
        rem=R//gcd(R,g**3)
        total=rem
        # Every primitive prime can belong to only one pair sum.
        fac=[gcd(rem,u) for u in (b+c,a+c,a+b)]
        assert prod(fac)==rem
        assert all(z**3%q==0 for z,q in zip((a,b,c),fac))
        assert max(fac[0]*fac[1],fac[0]*fac[2],fac[1]*fac[2])**3>=total**2
    else:
        R=gcd(Q,abs(disc))
        rest=R
        out=[]
        for pair in (b+c,a+c,a+b):
            u=gcd(rest,pair)
            out.append(u)
            rest//=u
        assert rest==1
        assert all(((3*z*z+kappa)**2*(3*z*z+4*kappa))%q==0 for z,q in zip((a,b,c),out))
        common=gcd(out[0],gcd(out[1],out[2]))
        assert all((6*kappa)%p==0 for p,e in factors(common))
        for p,e in factors(common):
            assert e <= ordp(2,p)+ordp(4*kappa**3,p)+2
            i=min(range(3),key=lambda j: ordp(out[j],p))
            out[i]//=p**e
        assert max(lcm(out[0],out[1]),lcm(out[0],out[2]),lcm(out[1],out[2]))**2>=R//common

def run(H,d,r,kappa):
    c = 3*r*r+kappa
    assert gcd(c,d)==1
    step = d*d
    A = list(range(1,H+1))
    n = isqrt(H*d)
    eta = log(H/n)/log(n)
    budget = n**(13/4-3*eta/4)
    J = n**((11*eta-1)/4)
    table = triple_table(A,r,d,kappa)
    edges = []
    rawdict = defaultdict(set)
    all_good, all_low, agree_sum, agree_prod = 0,0,0,0
    peak_score = (0,None)
    low_fixture = None
    for C,pack in table.items():
        if len({R[3] for R in pack}) > peak_score[0]:
            peak_score = (len({R[3] for R in pack}),C)
        disc = -4*kappa**3-27*C*C
        for i,left in enumerate(pack):
            a,b,c0,S,U,nl = left
            assert 3*U == S**3+kappa*S-C
            for right in pack[:i]:
                x,y,z,T,V,nr = right
                if T==S:
                    continue
                assert (T-S)%step==0 and 3*(V-U)==(T-S)*(T*T+T*S+S*S+kappa)
                N = gcd(U,V)
                W = modulus(N,step,disc)
                assert (T**3+kappa*T-C)%N==0
                sh = lambda R: [r+d*t for t in R[:3]]
                l,rh = sh(left),sh(right)
                audit_alloc(l,strip_step(N,step),C,disc,kappa,step)
                all_good += W>=J
                all_low += W<J
                agree_sum += bool({l[a]+l[b] for a,b in ((0,1),(0,2),(1,2))} & {rh[a]+rh[b] for a,b in ((0,1),(0,2),(1,2))})
                agree_prod += bool({l[a]*l[b] for a,b in ((0,1),(0,2),(1,2))} & {rh[a]*rh[b] for a,b in ((0,1),(0,2),(1,2))})
                if W==1 and low_fixture is None:
                    low_fixture = dict(left=l,right=rh,actual_score=C,gcd=N,period=W)
                j=len(edges)
                stock=frozenset(left[:3]+right[:3])
                edges.append((stock,2*nl*nr,W))
                for t in stock:
                    rawdict[t].add(j)
    # A genuine n-subset of the original roots chosen by actual induced energy.
    rng=Random(161006+H+19*d+r+kappa)
    random_stock=frozenset(rng.sample(A,n))
    chosen,live=set(A),set(range(len(edges)))
    while len(chosen)>n:
        x=min(chosen,key=lambda t:(len(live & rawdict[t]),-t))
        live.difference_update(rawdict[x])
        chosen.remove(x)
    rand=sum(w for E,w,_ in edges if E<=random_stock)
    greedy=sum(edges[i][1] for i in live)
    return dict(kappa=kappa,H=H,d=d,r=r,n=n,eta_round=round(eta,5),triples=H*(H+1)*(H+2)//6,
                all_cross_unordered=len(edges), all_cross_ordered=sum(w for E,w,W in edges),
                weighted_complete_gated=sum(w for _,w,W in edges if W>=J),
                gated_unordered=all_good, ungated_unordered=all_low, same_pair_sum=agree_sum,
                same_pair_product=agree_prod,max_distinct_sums_one_score=peak_score[0], allocations_checked=len(edges),
                random_n_weight=rand,greedy_n_weight=greedy,
                greedy_ratio=round(greedy/budget,12),max_full_possible_ratio=round(sum(w for E,w,W in edges)/budget,12),
                example_ungated=low_fixture)

def root_ball_tests():
    count=0
    for p,e in [(2,8),(3,6),(5,4),(7,3),(11,3),(17,3)]:
        q=p**e
        for x in [-21,-3,-1,0,1,4,7,12,25,873,1321]:
            for k in [-19,-7,0,1,17]:
                C=x*x*x+k*x
                D=-4*k**3-27*C*C
                L=p**e if D%p else p**((e+2)//3)
                hits={i%L for i in range(q) if (i*i*i+k*i-C)%q==0}
                assert 1<=len(hits)<=3
                count+=1
    return count


def ordp(z,p):
    assert z
    e=0
    while z%p==0:
        e+=1
        z//=p
    return e

def exponent_good(p,e,k,C):
    D = -4*k**3-27*C*C
    if D%p:
        return e
    if k:
        ram=max(0,(e-ordp(k,p)-ordp(3,p)+1)//2)
        return max(ram,e-ordp(D,p)//2) if D else ram
    if not C or C % p**e == 0:
        return (e+2)//3
    b=ordp(C,p)
    assert b%3==0       # all test C values come from an actual modular root
    return e-2*(b//3)

def refined_root_ball_tests():
    states=0
    for p,e in [(2,8),(3,6),(5,4),(7,3),(11,3),(17,3)]:
        q=p**e
        for x in [-21,-3,-1,0,1,4,7,12,25,873,1321]:
            for k in [-81,-49,-19,-18,-12,-7,-2,0,1,3,16,17]:
                C=x*x*x+k*x
                m=exponent_good(p,e,k,C)
                l=p**m
                hits={i%l for i in range(q) if (i*i*i+k*i-C)%q==0}
                cap = 3 if not k or (6*k)%p else 2*p**(ordp(k,p)+ordp(3,p)+3)
                assert 1<=len(hits)<=cap
                states+=1
    return states

if __name__=='__main__':
    print('EXACT ROOT-BALL TESTS:',root_ball_tests(),flush=True)
    print('REFINED ROOT-BALL TESTS:',refined_root_ball_tests(),flush=True)
    settings=[
      (60,13,1,0),(60,11,2,-7),(72,11,1,0),(72,13,2,-7),
      (100,13,1,0),(100,17,2,-7),(124,17,1,0),(124,19,2,-7),
      (150,19,1,0),(150,23,2,-7),(166,19,1,0),(166,23,2,-7),
      (150,16,1,0),(150,25,1,-7),(150,20,1,0),(150,22,2,-7),
    ]
    for H,d,r,k in settings:
        print(run(H,d,r,k),flush=True)
