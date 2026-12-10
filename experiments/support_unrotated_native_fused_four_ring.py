#!/usr/bin/env python3
"""Integer proof-of-shape and independent continuous Gram checks.

No cyclic approximation of the original high band, and no claim that a small
fixture has an eighth-moment excess or beats the asymptotic full-self bound.
"""
from collections import Counter, defaultdict
from itertools import product
from math import cos, fsum, isclose, pi, sin, sqrt


def score(x):
    return x**3


def diff(pair):
    x, y = pair
    return score(x)-score(y)


def sinc(t):
    return sin(t)/t if t else 1.0


def four_positive_level(A, c, K):
    chords = defaultdict(list)
    for x, y in product(A, repeat=2):
        d = diff((x,y))
        if d and c(d) >= .5:
            chords[d].append((x,y))
    acc = Counter()
    for d, rr in chords.items():
        for g, ss in chords.items():
            acc[d-g] += len(rr)*len(ss)
    assert acc[0] == sum(len(rr)**2 for rr in chords.values())
    S = {x for x, a in acc.items() if x and K <= a < 2*K and c(x) >= .5}
    return dict(chords), S


def exact_origins(S, link):
    step = [diff(pair) for pair in link]
    assert sum(step) == 0
    off = (0,step[0],sum(step[:2]),sum(step[:3]))
    assert len(set(off)) == 4
    return off, sorted(s for s in S if all(s+d in S for d in off))


def proper(link):
    labeled = [x for pair in link for x in pair]
    vals = [0]
    for i,x in enumerate(labeled):
        vals += [v+(1 if i%2==0 else -1)*score(x) for v in vals]
    return len(set(labeled)) == 8 and vals[-1] == 0 and 0 not in vals[1:-1]


def clean_representatives(A, p, link):
    required = {x for pair in link for x in pair}
    assert len({score(x)%p for x in required}) == len(required)
    keep = {}
    for x in sorted(A,key=lambda x: (x not in required,x)):
        keep.setdefault(score(x)%p,x)
    assert required <= set(keep.values())
    # For this finite check, one can retain one raw representative per
    # residue; the construction's preceding prime average is separate.
    return set(keep.values())


def build_paths(S, chords, c, p, keep):
    edges = {s: [] for s in S}
    for s in S:
        for d, pairs in chords.items():
            if s+d in S:
                edges[s].extend((s+d,pair) for pair in pairs if set(pair)<=keep)
    blocks = defaultdict(list)
    for s,row in edges.items():
        for v,first in row:
            for e,second in edges[v]:
                u, r = diff(first), -diff(second)
                assert c(u) > 0 and c(r) > 0 and u-r == e-s
                b = c(u)*c(r)*c(v)*sqrt(c(s)*c(e))
                blocks[s,e,u%p].append((u,r,b,first,second))
    return blocks


def exact_rooted_digit_data(S, blocks, c, p, j, target, expected_origins):
    modulus = p**j
    digit = defaultdict(list)
    target_marks = []
    tracecount = 0
    for (s,e,res), paths in blocks.items():
        for E, F in product(paths,repeat=2):
            u,r,b,x,y = E
            up,rp,bp,xp,yp = F
            t = u-up
            assert t == r-rp and t%p == 0 and u%p == res
            octet = (x,y,yp[::-1],xp[::-1])
            assert sum(map(diff,octet)) == 0
            digit[(t//p)%modulus].append(b*bp*c(t)/len(S))
            tracecount += 1
            if octet == target:
                assert e-s == sum(map(diff,target[:2]))
                assert t == diff(target[0])+diff(target[3])
                assert t and (e-s)%p
                target_marks.append((s,t,c(t)))
    assert sorted(s for s,_,_ in target_marks) == expected_origins
    groups = {g: fsum(w) for g,w in digit.items()}
    assert all(isclose(y,groups.get((-g)%modulus,0.0), rel_tol=1e-12, abs_tol=1e-12)
               for g,y in groups.items())
    return groups, target_marks, tracecount


def independent_continuous_psd(S, blocks, intervals, p, j, a):
    # Composite Simpson integrates actual angle intervals of an independent
    # sum of positive squares. The other side uses analytic sinc only.
    divisions = 24
    offset = a/p**(j+1)
    widths = sum(w for _,w in intervals)
    terms = []
    for center,w in intervals:
        vals = []
        for i in range(divisions+1):
            theta = center-w + 2*w*i/divisions + offset
            blocks_sq = []
            for paths in blocks.values():
                arg = [(2*pi*((u*theta)%1), b) for u,_,b,_,_ in paths]
                x = fsum(b*cos(a0) for a0,b in arg)
                y = fsum(b*sin(a0) for a0,b in arg)
                blocks_sq.append(x*x+y*y)
            vals.append(fsum(blocks_sq))
        area = fsum((1 if i in (0,divisions) else 4 if i%2 else 2)*v
                    for i,v in enumerate(vals))/(3*divisions)
        terms.append((w/widths)*area/len(S))
    return fsum(terms)


def compare_gram(A, S, chords, c, intervals, link, origins, offsets, p, signed=False):
    S0 = {s+x for s in origins for x in offsets}
    blocks = build_paths(S0,chords,c,p,clean_representatives(A,p,link))
    assert blocks
    for j in (1,2):
        digit, marks, count = exact_rooted_digit_data(S0,blocks,c,p,j,link,origins)
        assert len(digit) >= 2
        if signed:
            assert all(ct < 0 for _,_,ct in marks)
        else:
            assert all(ct > 0 for _,_,ct in marks)
        for a in (0,1,5) if j==1 else (0,1,p,p+5):
            analytic = fsum(v*cos(2*pi*((a*g)%(p**j))/(p**j)) for g,v in digit.items())
            positive_square = independent_continuous_psd(S0,blocks,intervals,p,j,a)
            assert analytic >= -1e-8
            assert isclose(analytic,positive_square,rel_tol=1e-8,abs_tol=1e-8), (
                p,j,a,analytic,positive_square)
        print(f"p={p}, j={j}: {len(blocks)} exact endpoint/residue blocks, "
              f"{count} marked pairs, {len(digit)} populated digits, literal target={marks}")


def twenty_four_root_fixture():
    A = list(range(1,43))
    width = 1/(8*42**3)
    c = lambda z: sinc(2*pi*width*z)
    chords,S = four_positive_level(A,c,128)
    assert len(S) == 642
    link = ((1,10),(5,2),(12,3),(8,11))
    assert proper(link)
    off, origins = exact_origins(S,link)
    assert off == (0,-999,-882,819) and origins == [-721,784]
    t,C,p = -1818,-882,101
    assert t == diff(link[0])+diff(link[3]) == -18*p and C%p
    assert len({score(x)%p for x in A}) == len(A)
    support = [(33,34,15,9),(6,17,32,31),(26,18,37,40),(16,13,24,25)]
    # Each support is read + - + -. The second D0 chord uses the
    # reverse direction so that these are exact U-R vertices.
    for z,(x,y,u,v) in zip(off,support):
        U,R = (x,y),(v,u)
        assert U in chords[diff(U)] and R in chords[diff(R)]
        assert diff(U)-diff(R) == origins[0]+z
    roots = {x for pair in link for x in pair} | {x for row in support for x in row}
    assert roots <= set(A) and len(roots) == 24
    compare_gram(A,S,chords,c,[(0,width)],link,origins,off,p)
    print("24 private genuine roots, 2 exact translated origins and one real native p=101")


def negative_fifth_reading_fixture():
    A = sorted(list(range(5,91,5)) + [4,6,8,11,13,14])
    eps = 1/(1000*90**3)
    intervals = [(0,3*eps), (1/5,3.5*eps), (-1/5,3.5*eps)]
    c = lambda z: .3*sinc(6*pi*z*eps) + .7*cos(2*pi*(z%5)/5)*sinc(7*pi*z*eps)
    # Both nonzero centers and the whole continuous windows lie in the
    # same actual dyad [15,30) for this 24-root polynomial.
    center = sum(cos(2*pi*(score(x)%5)/5) for x in A)
    assert center - len(A)*7*pi/1000 > 15 and len(A) < 30
    chords,S = four_positive_level(A,c,2)
    assert len(S) == 7524
    link = ((4,5),(8,6),(15,14),(11,13))
    assert proper(link)
    off, origins = exact_origins(S,link)
    assert off == (0,-61,235,866) and len(origins)==30 and -1045 in origins
    p = 103
    assert diff(link[0])+diff(link[3]) == -9*p and 235%p
    # The entire level has 30 lifts. Keep an induced two-origin fixture
    # to test the raw signs/quotients and continuous PSD independently.
    subset = {s+x for s in (-1045,690) for x in off}
    assert set(exact_origins(subset,link)[1]) == {-1045,690}
    compare_gram(A,subset,chords,c,intervals,link,[-1045,690],off,p,signed=True)
    print("negative, unmodified c_t on a genuine proper native octet with positive link and level signs")


twenty_four_root_fixture()
negative_fifth_reading_fixture()
