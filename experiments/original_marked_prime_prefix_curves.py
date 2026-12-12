"""Finite checks for the physical marked-prefix receiver (not the theorem)."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product
from math import pi
from cmath import exp


def eval_poly(poly, x, y, u):
    return sum(c * x**i * y**j * u**k for (i, j, k), c in poly.items())


def clean(poly):
    return {m: c for m, c in poly.items() if c}


def remainder_y(poly, f):
    """Monic (f(X)+f(Y)-U)/a division, then clear by a^d."""
    a, b, c, e = f
    degree = max(sum(m) for m in poly)
    frontier = defaultdict(Fraction, poly)
    terms = [
        (0, 2, 0, Fraction(-b, a)), (0, 1, 0, Fraction(-c, a)),
        (3, 0, 0, -1), (2, 0, 0, Fraction(-b, a)),
        (1, 0, 0, Fraction(-c, a)), (0, 0, 0, Fraction(-2*e, a)),
        (0, 0, 1, Fraction(1, a)),
    ]
    for j_max in range(degree, 2, -1):
        for (i, j, k), value in list(frontier.items()):
            if j != j_max or not value:
                continue
            del frontier[i, j, k]
            for di, dj, dk, factor in terms:
                frontier[i+di, j-3+dj, k+dk] += value * factor
    ans = {m: c*a**degree for m, c in clean(frontier).items()}
    assert all(Fraction(c).denominator == 1 for c in ans.values())
    assert all(i + j + 3*k <= degree and j <= 2 for i, j, k in ans)
    return ans, degree


def value(f, x):
    a, b, c, e = f
    return a*x**3 + b*x**2 + c*x + e


def remainder_checks():
    t, product_primes = 19, 29*47
    pset = [7, 11, 23, 29, 31, 47, 53]
    F = {(3, 0, 0): 1, (0, 3, 0): 1, (0, 0, 0): -t,
         (0, 4, 0): product_primes}
    R, _ = remainder_y(F, (1, 0, 0, 0))
    assert R == {(0, 0, 1): 1, (0, 0, 0): -t,
                 (3, 1, 0): -product_primes, (0, 1, 1): product_primes}
    # The monic linear component U-t and constant -29*47 give resultant -29*47.
    group = {(i,j) for (i,j,k) in R}
    hits = [
        (p, mod_t) for p in pset for mod_t in range(p)
        if all(sum(c*mod_t**k for (ii,jj,k),c in R.items()
                   if (ii,jj)==(i,j)) % p == 0 for i,j in group)
    ]
    assert hits == [(29, t % 29), (47, t % 47)]
    score_level = {(3, 0, 0): 1, (0, 3, 0): 1, (0, 0, 0): -t}
    assert remainder_y(score_level, (1,0,0,0))[0] == {
        (0,0,1): 1, (0,0,0): -t
    }

    checked = 0
    more_F = {(2,4,0): -12, (1,6,0): 3, (0,10,0): -3,
              (0,0,0): 6, (7,0,0): 11, (0,1,0): 2}
    for f in [(1,0,0,0), (2,-3,5,7), (-5,2,9,-4)]:
        for G in [F, more_F]:
            R, d = remainder_y(G, f)
            for x,y in product(range(-6,7), repeat=2):
                u = value(f,x) + value(f,y)
                assert eval_poly(R,x,y,u) == f[0]**d * eval_poly(G,x,y,u)
                checked += 1
    return checked, hits


def mark_and_phase_checks():
    A = range(1, 21)
    f = (2,-3,5,7)
    binary = defaultdict(list)
    for x,y in product(A,repeat=2):
        binary[value(f,x)+value(f,y)].append((x,y))
    quartets = defaultdict(list)
    for s1,P in binary.items():
        for s2,Q in binary.items():
            quartets[s1+s2].extend(p+q for p,q in product(P,Q))
    big = sorted(quartets,key=lambda z: (-len(quartets[z]),z))[:65]
    pset = [17,19,23,29,31,37,41,43]
    compared = blanks = weight_tests = 0
    for z in big:
        rows = quartets[z]
        by_score = defaultdict(set)
        for x,y,w,v in rows:
            by_score[value(f,x)+value(f,y)].add((x,y))
        # True common-open score, one exact representative per score.
        reps = {s:min(P) for s,P in by_score.items()}
        marked = defaultdict(list)
        for p in pset:
            bins = defaultdict(list)
            for s,P in reps.items():
                bins[s % p].append((s,P))
            # Deliberately choose a real curve after seeing its particular bin.
            # The same curve may also geometrically contain unmarked points.
            for t,inside in bins.items():
                line = Counter(x for _,(x,y) in inside).most_common(1)[0][0]
                tagged = [s for s, (x,y) in inside if x == line]
                blanks += sum(x == line and s % p != t for s,(x,y) in reps.items())
                for s1,s2 in combinations(sorted(tagged),2):
                    marked[s1,s2].append(p)
        for (s1,s2),primes in marked.items():
            assert s1 != s2 and len(primes) == len(set(primes))
            assert all((s1-s2) % p == 0 for p in primes)
            assert abs(s1-s2) % __import__("math").prod(primes) == 0
            compared += 1

        # Actual ordered four-root words. The marked pair and phase pair differ.
        phases = [exp(2j*pi*((value(f,y)+value(f,w)) % 211)/211)
                  for x,y,w,v in rows]
        for p in pset:
            rt = Counter()
            U,V = defaultdict(complex),defaultdict(complex)
            deleted = 0
            for word,phase in zip(rows,phases):
                x,y,w,v = word
                t = (value(f,x)+value(f,y)) % p
                rt[t] += 1
                U[t] += phase
                if (2*x+y+3*w+v+z) % 13:
                    V[t] += phase
                else:
                    deleted += 1
            N = len(rows)
            lam = {t:Fraction(N,N+p*rt[t]) for t in range(p)}
            assert sum(1/l for l in lam.values()) == 2*p
            assert all(lam[t]*rt[t] <= Fraction(N,p) for t in range(p))
            before = sum(float(lam[t])*abs(U[t])**2 for t in range(p))
            after = sum(float(lam[t])*abs(V[t])**2 for t in range(p))
            assert before+1e-8 >= abs(sum(U.values()))**2/(2*p)
            assert abs(after-before) <= 2*N*deleted/p+1e-8
            weight_tests += 1
    assert compared > 0 and blanks > 0 and weight_tests == len(big)*len(pset)
    return compared, blanks, weight_tests


if __name__ == "__main__":
    print("physical remainder and bad labels:", remainder_checks())
    print("nonzero marked pairs, unmarked incidences, phase cells:", mark_and_phase_checks())
