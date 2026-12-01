"""Exact finite scan of the A01 active-row statistic.

This is a regression / counterexample search, not a proof of the row theorem.
For P(x)=x^3 and p == 2 mod 3, cubing is injective on F_p, so every displayed
set automatically satisfies the first-prime injectivity condition.
"""
from collections import defaultdict

def is_prime(q):
    if q < 2:
        return False
    if q % 2 == 0:
        return q == 2
    d = 3
    while d*d <= q:
        if q % d == 0:
            return False
        d += 2
    return True

def next_prime_2mod3(m):
    q=m+1
    while not (q % 3 == 2 and is_prime(q)):
        q += 1
    return q

def active_row_max(A,p):
    rows=defaultdict(list)
    for x in A:
        for y in A:
            if x == y:
                continue
            s=x**3-y**3
            rows[s % p].append((s,x,y))

    by_t=defaultdict(set)
    for g,vals in rows.items():
        for s,x,y in vals:
            for r,z,w in vals:
                if s == r:
                    continue
                if len({x,y,z,w}) < 4:
                    continue
                t=s-r
                assert t % p == 0
                by_t[t].add(g)

    if not by_t:
        return 0,None,max((len(v) for v in rows.values()),default=0)
    t=max(by_t,key=lambda u:len(by_t[u]))
    return len(by_t[t]),t,max(len(v) for v in rows.values())

for n in (20,30,40,50,60):
    M=n*n
    p=next_prime_2mod3(M)
    families={
        "low_interval": list(range(1,n+1)),
        "critical_AP": [1+i*n for i in range(n)],
        "squares": [i*i for i in range(1,n+1)],
    }
    for name,A in families.items():
        R,t,rowmax=active_row_max(A,p)
        print(
            f"n={n:2d} p={p:4d} {name:12s} "
            f"Rmax={R:3d} Rmax/n={R/n:6.3f} "
            f"max_row={rowmax:2d} t={t}"
        )
