#!/usr/bin/env python3
"""True unweighted native Gram, complete proper pruning and exact arc menus."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import cos, fsum, gcd, isclose, isqrt, pi, sin


def score(x):
    return x**3


def proper_octet(e, f):
    raw = e + f
    if len(set(raw)) != 8 or len({abs(score(x)) for x in raw}) != 8:
        return False
    signs = (1,-1,-1,1,-1,1,1,-1)
    values = [0]
    for x, s in zip(raw, signs):
        values += [v+s*score(x) for v in values]
    assert values[-1] == 0
    return 0 not in values[1:-1]


def native_folds(A, p, j):
    q = p**j
    by_t = defaultdict(list)
    for a,b,c,d in product(A,repeat=4):
        t = score(a)-score(b)-score(c)+score(d)
        by_t[t].append((a,b,c,d))
    self = len(by_t[0])**2
    complete, bad, good, good_exact = Counter(),Counter(),Counter(),Counter()
    complete[0] = self
    for t, rows in by_t.items():
        if t == 0 or t % p:
            continue
        g = (t//p) % q
        complete[g] += len(rows)**2
        for e,f in product(rows,repeat=2):
            if proper_octet(e,f):
                good[g] += 1
                good_exact[t] += 1
            else:
                bad[g] += 1
    assert complete == good + bad + Counter({0:self})
    return self, complete, bad, good, good_exact


def native_full_gram(A, p, j):
    q = p**j
    chords = Counter(score(x)-score(y) for x,y in product(A,repeat=2))
    blocks = defaultdict(Counter)
    for u,r in product(chords,repeat=2):
        blocks[u-r,u%p][u] += chords[u]*chords[r]
    grams = Counter()
    for row in blocks.values():
        for (u,w),(up,wp) in product(row.items(), repeat=2):
            assert (u-up)%p == 0
            grams[((u-up)//p)%q] += w*wp
    return grams, blocks


def real_dft(weights, a, q):
    return fsum(w*cos(2*pi*((a*g)%q)/q) for g,w in weights.items())


def psd_value(blocks, a, p, j):
    den = p**(j+1)
    total = 0.0
    for row in blocks.values():
        phases = [(2*pi*((a*u)%den)/den,w) for u,w in row.items()]
        re = fsum(w*cos(z) for z,w in phases)
        im = fsum(w*sin(z) for z,w in phases)
        total += re*re + im*im
    return total


def divisors(u):
    small = [d for d in range(1,isqrt(u)+1) if u%d==0]
    return sorted(set(small+[u//d for d in small]))


def lattice_menus(A, m):
    # Enumerate a small finite alphabet exhaustively, not a proposed
    # large-A algorithm. For each g retain the tightest normalized span.
    spans, checked = {}, 0
    for k in range(m,len(A)+1):
        for B in combinations(A,k):
            scores = [score(x) for x in B]
            g0 = gcd(*(x-scores[0] for x in scores))
            assert g0 > 0
            nspan = max(scores)-min(scores)
            for g in divisors(g0):
                h = nspan//g
                spans[g] = min(h,spans.get(g,h))
            checked += 1
    return spans, checked


def dist_num(n,d):
    r=n%d
    return min(r,d-r)


def rational_excision(spans, p, hs, denominator):
    q=p*p
    assert all(gcd(h*g,p)==1 for h,g in product(hs,spans))
    taboo = {a for a in range(q) if any(denominator*w*dist_num(h*g*a,q)<=p*q
                                        for h,(g,w) in product(hs,spans.items()))}
    # For a fixed quotient label a/q, all lifts theta=(a+kq)/(pq),
    # k mod p, are tested with exact integer distances.
    for h,(g,w) in product(hs,spans.items()):
        individual = {a for a in range(q) if denominator*w*dist_num(h*g*a,q)<=p*q}
        # Counting exactly when bound has not yet covered all residues.
        radius=(p*q)//(denominator*w)
        assert len(individual)==min(q,1+2*radius)
        pq=p*q
        ns=(pq//(denominator*w))
        # Rather than scan q*p angles, invert multiplication by h*g.
        inv=pow(h*g,-1,pq)
        for small in range(-ns,ns+1):
            lift = small*inv % pq
            a = lift % q
            assert a in individual
    return taboo


def main_fixture():
    A=[1,2,3,5,8,10,11,12]
    p=101
    self, complete, bad, good, exact_good=native_folds(A,p,2)
    q=p*p
    assert self==14400 and sum(complete.values())-self==200
    assert sum(good.values())==64 and sum(bad.values())==136
    assert exact_good == {-1818:32,1818:32}
    assert not good[0] and all(t%p==0 and t%(p*p) for t in exact_good)
    assert complete[0]==self
    # Explicit proper 8-root record inherited from a real Prouhet mapping.
    assert proper_octet((1,10,11,8),(2,5,12,3))
    assert score(1)-score(10)-score(11)+score(8)==-1818
    assert score(2)-score(5)-score(12)+score(3)==-1818

    gramm, blocks=native_full_gram(A,p,2)
    assert gramm==complete
    spans,count=lattice_menus(A,6)
    assert count==37 and spans=={1:999}
    taboo=rational_excision(spans,p,[1,2],20)
    assert len(taboo)==155 and 1 in taboo
    # Choose a witnessed proper winner outside the explicit menu; the
    # coincident full-ledger increment in this fixture is NOT universal.
    a=3967
    assert 0<a<q and a%p and a not in taboo
    yp=real_dft(good,a,q)
    yfull=real_dft(complete,a,q)
    assert 63.99<yp<=64 and yfull>self
    assert isclose(yfull,psd_value(blocks,a,p,2),rel_tol=1e-12)
    # Ordinary whole-input (not p-filtered) proper polynomial, sampled
    # at every real lift of the one genuinely outside numerator.
    _,_,_,_,all_proper = native_folds(A,1,1)
    lifts = []
    for k in range(p):
        lift = a+k*q
        assert all(20*span*dist_num(h*g*lift,p*q)>p*q
                   for h,(g,span) in product((1,2),spans.items()))
        lifts.append(real_dft(all_proper,lift,p*q))
    assert isclose(fsum(lifts)/p,yp,rel_tol=1e-11)
    assert max(lifts) >= yp - 1e-8
    print(f"all {p} real lifts detuned; unmasked proper lift average= {fsum(lifts)/p:.10f}, "
          f"maximum={max(lifts):.10f}")
    # On the very same actual alphabet, neither type of positive winner
    # transfers pointwise to the other, even outside the arc menu.
    ap, af = 6344, 2437
    assert all(v%p and v not in taboo for v in (ap,af))
    assert real_dft(good,ap,q)>21 and real_dft(complete,ap,q)-self < -22
    assert real_dft(good,af,q)<-19 and real_dft(complete,af,q)-self > 21
    for a0 in range(q):
        f=real_dft(complete,a0,q)
        gp=real_dft(good,a0,q)
        assert f>=-1e-8 and gp >= -self-sum(bad.values())-1e-8
        assert isclose(f,self+gp+real_dft(bad,a0,q),abs_tol=1e-8)
    print(f"self={self}, nonzero-native=200, proper=64, bad=136, q={q}")
    print(f"all {count} rich subalphabets exhausted, taboo={len(taboo)}, "
          f"outside a={a}, proper={yp:.10f}, full increment={yfull-self:.10f}")
    print(f"pointwise nontransference outside taboo: a={ap} "
          f"proper={real_dft(good,ap,q):.8f}, full inc={real_dft(complete,ap,q)-self:.8f}; "
          f"a={af} proper={real_dft(good,af,q):.8f}, full inc={real_dft(complete,af,q)-self:.8f}")


def depth_and_hidden_lattice_controls():
    p=101
    deep=[p*x for x in [1,2,3,5,8,10,11,12]]
    self, complete,bad,good,exact_good=native_folds(deep,p,2)
    assert exact_good and all(t and t%p**3==0 for t in exact_good)
    assert len(good)==1 and 0 in good and complete[0]-self>=good[0]>0
    assert all(real_dft(good,a,p*p)==good[0] for a in (0,1,p,p+1,3967))

    core=list(range(5,41,5))
    A=[1]+core
    assert gcd(*(score(x)-score(1) for x in A))==1
    spans,count=lattice_menus(A,6)
    gcore=gcd(*(score(x)-score(core[0]) for x in core))
    assert gcore==125 and set([1,5,25,125])<=set(spans)
    assert spans[gcore]<= (score(core[-1])-score(core[0]))//gcore
    taboo=rational_excision(spans,p,[1,2],20)
    assert taboo and len(taboo)<p*p
    print(f"val>=3 control collapses {good[0]} proper original octets on "
          f"{len(exact_good)} distinct nonzero integer lags to digit zero")
    print(f"primitive-padding control: {count} raw subsets, hidden step 125, "
          f"{len(spans)} admissible divisor names, taboo={len(taboo)}")


def nonmonic_local_divided_difference_check():
    # Independent finite check of the pitch used in the normalized-span
    # lemma. The proof handles arbitrary heights/prime powers.
    f=lambda x:12*x*x*x-x*x+2*x+1
    for p in (2,3,5,7):
        a=12
        v=0
        while a%p==0:
            a//=p
            v+=1
        for e in range(1,5):
            ell=max(0,(e-v+2)//3)
            buckets=defaultdict(set)
            for x in range(p**e):
                buckets[f(x)%p**e].add(x%p**ell)
            assert all(len(classes)<=3 for classes in buckets.values())
    print("nonmonic pitch check passed on 16 prime powers")

main_fixture()
depth_and_hidden_lattice_controls()
nonmonic_local_divided_difference_check()
