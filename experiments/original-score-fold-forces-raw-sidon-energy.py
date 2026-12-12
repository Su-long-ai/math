from collections import Counter
from itertools import product


def ev(f, x):
    out = 0
    for c in f:
        out = out*x+c
    return out


def differences(A, B=None):
    B = A if B is None else B
    return Counter(a-b for a in A for b in B)


def add_set(A, B):
    return {a+b for a in A for b in B}


def exercise(X, f, delta):
    S = {ev(f,x) for x in X}
    lab = min(S)
    B = {x+y-lab+delta for x,y in product(S,repeat=2)}
    assert {s+delta for s in S} <= B
    D = differences(B)
    # The proof needs only 3B−2B; membership can be tested on selected pairs.
    pair_sums = add_set(B, B)
    triple_sums = add_set(B, pair_sums)
    check_W = lambda t: any(t+v in triple_sums for v in pair_sums)
    X2 = {x for x in X if x%3 or x%5 == 1}
    pairs = differences(X2)
    n = len(X2)
    assert sum(pairs.values()) == n*n
    observations = 0
    for h in sorted(set(pairs)):
        if h <= 0:
            continue
        A_h = {x for x in X2 if x+h in X2}
        m = len(A_h)
        assert m == pairs[h]
        normalized = {x:(ev(f,x+h)-ev(f,x))//h for x in A_h}
        assert all(ev(f,x+h)-ev(f,x) == h*y for x,y in normalized.items())
        C = set(differences([h*y for y in normalized.values()]))
        for x,z in product(A_h,repeat=2):
            u = normalized[x]-normalized[z]
            if u:
                assert x != z and u % (x-z) == 0
            if len(f)==4:
                a,b,_,_ = f
                assert u == (x-z)*(3*a*(x+z)+3*a*h+2*b)
        reps = {}
        for b in B:
            reps.setdefault(b%h,b)
        T = add_set(set(reps.values()), C)
        assert len(T) == len(reps)*len(C) and all(check_W(t) for t in T)
        d_h = sum(mult for d,mult in D.items() if d and d%h == 0)
        assert len(reps)*(len(B)+d_h) >= len(B)**2
        observations += 1
    return observations


def score_mod_raw(X, f, g, q, bound):
    raw = Counter(x%q for x in X)
    score = Counter(ev(f,x)%g for x in X)
    joint = Counter((ev(f,x)%g,x%q) for x in X)
    for s in score:
        assert sum(1 for a,r in joint if a==s) <= bound
    a = sum(n*n for n in score.values())
    b = sum(n*n for n in joint.values())
    c = sum(n*n for n in raw.values())
    assert a <= bound*b and b <= c
    d = differences(X)
    assert c == sum(n for h,n in d.items() if h%q==0)


def main():
    us = [{-5,-4,-2,-1,0,2,3}, {0,1,3,4,7,8,11}, {-6,-2,0,1,2,5,6}]
    fs = [(1,0,0,0), (1,-2,3,1), (-3,0,4,8), (1,3,0,-1,2)]
    total = 0
    for X,f,z in product(us,fs,(0,-11,20)):
        total += exercise(X,f,z)
    X = set(range(-26,45)) - {5,11,18,19,20}
    for g,q,bound in [(360,30,27),(1575,105,27),(675,15,9)]:
        score_mod_raw(X,(1,0,0,0),g,q,bound)
    for g,q,bound in [(1225,35,9),(1715,245,9)]:
        score_mod_raw(X,(1,3,0,0),g,q,bound)
    print("checked",total,"fixed true raw gaps, their mixed score layers, and true composite raw/score fibers")


if __name__ == "__main__":
    main()
