#!/usr/bin/env python3
"""Exact tests on real, finite smooth books. No experiment proves an exponent."""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import gcd


def smooth(n, primes):
    for p in primes:
        while n % p == 0:
            n //= p
    return n == 1


def smooth_part(n, primes):
    assert n != 0
    n = abs(n)
    out = 1
    for p in primes:
        while n % p == 0:
            n //= p
            out *= p
    return out


def book_scores(stock, sign):
    rows = defaultdict(list)
    for u, v in product(stock, repeat=2):
        h = u + sign * v
        if h:
            rows[h].append((u, v))
    return rows


def is_psd(matrix):
    a = [[Fraction(x) for x in row] for row in matrix]
    for i in range(len(a)):
        d = a[i][i]
        assert d >= 0
        if not d:
            assert all(a[i][j] == 0 for j in range(i + 1, len(a)))
            continue
        c = [a[k][i] / d for k in range(i + 1, len(a))]
        for j, q in zip(range(i + 1, len(a)), c):
            if q:
                for k in range(i + 1, len(a)):
                    a[j][k] -= q * a[i][k]


def foreign_kernel_test(primes, stock):
    local_checks = psd_checks = 0
    for sign in (-1, 1):
        rows = book_scores(stock, sign)
        for h, books in rows.items():
            if len(books) < 3:
                continue
            # An arbitrary deterministic restriction of real books.
            xs = [x for x, y in books if (x + 2 * y) % 7 != 3][:11]
            if len(xs) < 3:
                continue
            for x, z in product(xs, repeat=2):
                for p in (2, 3, 5):
                    for i, j in ((1, 1), (2, 1), (3, 1), (3, 2)):
                        qi, qj = p**i, p**j
                        mi, mj = (x - z) % qi == 0, (x - z) % qj == 0
                        li, lj = (x + z - h) % qi == 0, (x + z - h) % qj == 0
                        cx, cz = (2*x-h) % qj == 0, (2*z-h) % qj == 0
                        assert mi * lj + li * mj == cx * (int(mi)+int(li)) * cz
                        local_checks += 1
            # Full multiplicative coefficients on words at a joint cap, not
            # independently capped orientations. Use integer Euler increments.
            all_d = [d for d in range(1, 29) if smooth(d, (2, 3, 5))]
            inc = {1: 1}
            for d in all_d[1:]:
                inc[d] = sum(inc[q] for q in all_d if 1 <= q < d and d % q == 0)
            for cap in (12, 28):
                terms = [(d, e, inc[d]*inc[e]) for d, e in product(all_d, repeat=2)
                         if d*e <= cap]
                a = [[sum(c for d, e, c in terms
                          if (x-z) % d == 0 and (x+z-h) % e == 0)
                      for z in xs] for x in xs]
                is_psd(a)
                for i,x in enumerate(xs):
                    assert a[i][i] == sum(c for d,e,c in terms if (2*x-h) % e == 0)
                psd_checks += 1
    return local_checks, psd_checks



def local_rank_one_features(p, h, books):
    """Extended strict-unit vs true-owner coefficients, with j=1."""
    xs = [u for u,v in books]
    out = [(1, p**0, p**0, frozenset(range(len(xs))))]
    def J(e):
        return p**(e-1)*(p-1) if e else 1
    for i in (1, 2):
        mod = p**i
        if h%p:
            ix = frozenset(k for k,x in enumerate(xs) if x%mod==0 or (x-h)%mod==0)
            if ix:
                out.append((J(i), mod, 1, ix))
        for j in range(i+1):
            subst = defaultdict(set)
            for k,x in enumerate(xs):
                if x*(x-h)%p==0 or (2*x-h)%(p**j):
                    continue
                r = x%mod
                rr = (h-r)%mod
                subst[min(r,rr)].add(k)
            for r,ix in subst.items():
                multiplicity = 2 if (2*r-h)%mod==0 else 1
                z = Fraction(J(i)*J(j)*multiplicity, 2 if i==j else 1)
                out.append((z, 1, p**(i+j), frozenset(ix)))
    return out


def direct_rank_one_poly(p, h, x, z):
    """Coefficient enumerator before collecting the local exponent orbits."""
    terms = Counter({(1,1):1})
    def J(e):
        return p**(e-1)*(p-1) if e else 1
    if h%p:
        for e in (1,2):
            m=p**e
            terms[m,1] += J(e)*sum(u%m==v%m==0 for u,v in product((x,x-h),(z,z-h)))
    if x*(x-h)*z*(z-h)%p:
        for i,j in product(range(3),repeat=2):
            if i+j and (x-z)%p**i==0 and (x+z-h)%p**j==0:
                terms[1,p**(i+j)] += J(i)*J(j)
    return terms


def joint_owner_repair_test(stock):
    n=raw_classes=pruned=proper_entries=0
    for sign in (-1,1):
        rows=book_scores(stock,sign)
        for h,books0 in rows.items():
            books=[p for p in books0 if p[0]!=p[1]][:13]
            if len(books)<4:
                continue
            m=len(books)
            proper={(i,j) for i,j in product(range(m),repeat=2)
                    if len(set(books[i]+books[j]))==4}
            p2=local_rank_one_features(2,h,books)
            p3=local_rank_one_features(3,h,books)
            raw=[[0]*m for _ in range(m)]
            reduced=[[0]*m for _ in range(m)]
            for (c1,o1,s1,I),(c2,o2,s2,J) in product(p2,p3):
                if o1*o2>18 or s1*s2>36: continue
                X=I&J
                if not X: continue
                p=any((i,j) in proper for i,j in product(X,repeat=2))
                raw_classes+=1
                pruned+=not p
                for i,j in product(X,repeat=2):
                    raw[i][j]+=c1*c2
                    if p: reduced[i][j]+=c1*c2
            is_psd(raw)
            is_psd(reduced)
            o=sum(reduced[i][j] for i,j in proper)
            d=sum(reduced[i][j] for i,j in product(range(m),repeat=2) if (i,j) not in proper)
            assert d<=30*o
            for i,j in product(range(m),repeat=2):
                x,z=books[i][0],books[j][0]
                t2=direct_rank_one_poly(2,h,x,z)
                t3=direct_rank_one_poly(3,h,x,z)
                target=sum(c1*c2 for ((o1,s1),c1),((o2,s2),c2) in product(t2.items(),t3.items())
                           if o1*o2<=18 and s1*s2<=36)
                assert raw[i][j]==target
                if (i,j) in proper:
                    assert raw[i][j]==reduced[i][j]
                    proper_entries+=1
            n+=1
    assert min(n,raw_classes,pruned,proper_entries)>0
    return n,raw_classes,pruned,proper_entries


def physical_transport(primes, stock):
    N = H = M = F = A = 0
    for sign in (-1, 1):
        rows = book_scores(stock, sign)
        low = defaultdict(list)
        for h, books in rows.items():
            for x,y in books:
                g = gcd(x, y)
                if g == 1:
                    low[h].append((x,y))
        inverse = Counter()
        for h, books in rows.items():
            if len(books) < 5:
                continue
            for p in books:
                for q in books:
                    if gcd(gcd(*p), gcd(*q)) != 1 or len(set(p+q)) != 4:
                        continue
                    # Choose low in its actual full normalized score, allowing
                    # both true orders for a sum book.
                    gq = gcd(*q)
                    if len(low[h//gq]) > 4:
                        continue
                    for r in books:
                        if len(set(p+r)) != 4:
                            continue
                        m = gcd(gcd(*p), gcd(*r))
                        out = tuple(x//m for x in p+r)
                        assert gcd(gcd(out[0],out[1]),gcd(out[2],out[3])) == 1
                        assert len(set(out)) == 4 and max(out) <= max(stock)
                        assert out[0] + sign*out[1] == out[2] + sign*out[3] == h//m
                        assert smooth_part(h, primes) == m*smooth_part(h//m, primes)
                        key = (out,m)
                        inverse[key] += 1
                        N += 1
                        M += m>1
                        H += len(books)>8
                        # Two positive complementary owner orientations.
                        for perm, rr in ((q,r),(q[::-1],r[::-1])):
                            d1,d2 = gcd(p[0],perm[0]), gcd(p[1],perm[1])
                            if (d1,d2) == (1,1):
                                continue
                            if (rr[0]-perm[0])%d1 or (rr[1]-perm[1])%d2:
                                continue
                            assert gcd(m,d1*d2) == 1
                            assert (p[0]//m)%d1 == (rr[0]//m)%d1 == 0
                            assert (p[1]//m)%d2 == (rr[1]//m)%d2 == 0
                            F += 1
                        raw_t = p[0]-q[0]
                        for s in (2,3,5,7,11):
                            if raw_t % s or gcd(s,p[0]*p[1]*q[0]*q[1]) != 1:
                                continue
                            if (r[0]-q[0]) % s:
                                continue
                            assert m % s and (out[0]-out[2])%s == 0
                            A += 1
        for (out,m), k in inverse.items():
            h = m*(out[0]+sign*out[1])
            old_cap = sum(len(low[h//d]) for d in range(1,abs(h)+1) if h%d==0
                          and len(low[h//d]) <= 4)
            assert k <= old_cap
    assert min(N,H,M,F,A)>0
    return N,H,M,F,A


def exact_margins():
    a,beta = Fraction(334,1000),Fraction(748,1000)
    k = beta-a
    c = Fraction(1,3)
    assert k > c and beta > c
    assert 2*c-Fraction(1,12)+Fraction(1,200)+Fraction(1,200)+a*Fraction(46,100)<beta
    cutoff = (beta-c)/(a+c)
    assert Fraction(62,100)<cutoff<Fraction(623,1000)
    assert 1- (2*c-a)*Fraction(75,100) > beta
    assert 1- (2*c-a)*Fraction(76,100) < beta
    return str(cutoff)


def main():
    primes = (2,3,5,7,11)
    stock = [n for n in range(1,71) if smooth(n,primes)]
    l,p = foreign_kernel_test(primes,stock)
    assert l>1000 and p>100
    print("positive joint two-score identity local evaluations:", l)
    print("genuine cropped exact PSD score matrices:", p)
    print("joint owner/strict scores: rows, classes, pruned, retained proper entries:",
          *joint_owner_repair_test(stock))
    print("physical proper stars, hot, nontrivial peel, owner retentions, unit score retentions:",
          *physical_transport(primes,stock))
    print("fixed-exponent trace endpoint:",exact_margins())


if __name__ == '__main__':
    main()
