#!/usr/bin/env python3
"""Finite regression for the A07 fixed-level moment-shift code."""

from collections import Counter, defaultdict
from itertools import permutations

def f(u, kappa):
    return u**3 + kappa*u

def resultant4(a,b,c,d):
    # sign pattern ++-- on (a,b,c,d)
    return (a-c)*(a-d)*(b-c)*(b-d)

def audit(U, kappa):
    score_pairs = Counter()
    for x in U:
        for w in U:
            score_pairs[f(x,kappa)+f(w,kappa)] += 1

    by_tau = defaultdict(list)
    for r in permutations(U, 4):
        u1,u2,u3,u4 = r
        tau = f(u1,kappa)-f(u2,kappa)-f(u3,kappa)+f(u4,kappa)
        if tau == 0:
            continue
        S = f(u1,kappa)+f(u4,kappa)
        s = u1+u4
        q = u1*u1+u4*u4
        by_tau[tau].append((r,S,s,q))

    for tau,recs in by_tau.items():
        m=len(recs)
        cS=Counter(x[1] for x in recs)
        shift=Counter()

        for r0,S0,s0,q0 in recs:
            for r1,S1,s1,q1 in recs:
                delta=S1-S0
                alpha=s1-s0
                beta=q1-q0
                shift[(alpha,beta,delta)] += 1

                if delta != 0:
                    x,w = r1[0],r1[3]
                    y,z = r0[0],r0[3]
                    R=resultant4(x,w,y,z)
                    rhs=alpha**4 + 4*kappa*alpha**2 + 3*beta**2 - 4*alpha*delta
                    assert 12*R == rhs

        zero_delta=sum(v*v for v in cS.values())
        assert zero_delta == sum(v for (a,b,d),v in shift.items() if d==0)

        # For nonzero shifts, compare against direct outer-pair candidate counts
        # times the maximum binary same-sign score fibre for each inner side.
        outer=Counter()
        for x,w in permutations(U,2):
            for y,z in permutations(U,2):
                alpha=(x+w)-(y+z)
                beta=(x*x+w*w)-(y*y+z*z)
                delta=(f(x,kappa)+f(w,kappa))-(f(y,kappa)+f(z,kappa))
                if delta != 0:
                    outer[(alpha,beta,delta)] += 1

        B=max(score_pairs.values(), default=0)
        for sig,val in shift.items():
            if sig[2] != 0:
                assert val <= outer[sig] * B * B

        print("PASS", {
            "kappa":kappa,
            "tau":tau,
            "records":m,
            "nonzero_shift_support":sum(1 for sig in shift if sig[2]!=0),
            "max_nonzero_shift_fibre":max((v for sig,v in shift.items() if sig[2]!=0), default=0),
            "zero_delta_pairs":zero_delta,
        })

def main():
    fixtures=[
        (list(range(5,10)),0),
        ([5,7,9,12,16],2),
        ([8,11,15,20,26],-3),
    ]
    for U,kappa in fixtures:
        audit(U,kappa)

if __name__=="__main__":
    main()
