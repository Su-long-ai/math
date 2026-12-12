"""Small checks for slope covers and angle-wise selection; no asymptotic claim."""
from collections import Counter, defaultdict
from cmath import exp, pi
from fractions import Fraction as Q
from itertools import product
from math import gcd


def f(F, x):
    a, b, c = F
    return ((a*x+b)*x+c)*x


def L(F, x):
    a, b, c = F
    return (3*a*x+2*b)*x+c


def B(F, x):
    return 3*F[0]*x+F[1]


def grouped_cover(F, N, m, D, r, H, U, palette):
    covered = set()
    witness = {}
    cells = 0
    nontrivial_g = 0
    max_g = 1
    for u in range(1, H//U+1):
        g = gcd(D, u)
        for v in range(-H//U, H//U+1):
            points = []
            for y in palette:
                delta = u*L(F,y)-v*L(F,r)
                if delta % D == 0 and abs(delta)*U <= 10*N*m*D*H*H:
                    points.append(y)
            if not points:
                continue
            moduli = {L(F,y)%(D//g) for y in points}
            assert len(moduli) == 1
            split = defaultdict(set)
            pieces = defaultdict(list)
            for y in points:
                t = (y-r)//m
                assert y == r+m*t
                split[t%(D//g)].add(t%D)
                pieces[t%D].append(y)
            assert all(len(sub) <= g for sub in split.values())
            if g>1:
                nontrivial_g += 1
                max_g = max(max_g, g)
            for subset in pieces.values():
                left = min(subset)
                boxes = {(y-left)//(m*D*H) for y in subset}
                cells += len(boxes)
                # |L'| >= N throughout these test shells.
                assert (max(subset)-left)*u*U <= 20*m*D*H*H
                assert len(boxes)*u*U <= u*U+20*H
                for y in subset:
                    k, rem = divmod(y-left, m*D*H)
                    assert k in boxes and rem%(m*D)==0 and rem//(m*D)<H
                    covered.add(y)
                    witness[y] = (u,v)
    direct = {y for y in palette if any(
        (u*L(F,y)-v*L(F,r))%D == 0 and
        abs(u*L(F,y)-v*L(F,r))*U <= 10*N*m*D*H*H
        for u in range(1,H//U+1) for v in range(-H//U,H//U+1))}
    assert covered == direct == set(witness)
    return direct, (cells, nontrivial_g, max_g)


def fourth(F, A):
    diff = Counter(f(F,u)-f(F,v) for u,v in product(A, repeat=2))
    words = Counter()
    for d,a in diff.items():
        for e,b in diff.items():
            words[d+e] += a*b
    return words


def check(F, N, m, D, H, shifts):
    r = next(y for y in range(N,N+20*D) if gcd(D,L(F,y)*B(F,y))==1)
    assert gcd(m,D)==1
    first = [r+m*D*j for j in range(H) if j != 2]
    xs = sorted({r+m*(D*j+e) for j in range(H) for e in shifts})
    assert set(first)<=set(xs) and max(xs)<2*N and min(xs)>=N
    # Use the regular palette itself as terminal sum, so the half bound is exact.
    xs = [y for y in xs if gcd(D,L(F,y)*B(F,y))==1]
    assert min(2*abs(B(F,y)) for y in xs) >= N
    levels = []
    U = 1
    while U <= 2*H:
        levels.append(U)
        U *= 2
    if levels[-1] <= H:
        levels.append(U)
    exc = {}
    gates = []
    words = fourth(F, first)
    for U in levels:
        exc[U], coverage = grouped_cover(F,N,m,D,r,H,U,xs)
        if U>1:
            assert exc[U]<=exc[U//2]
        rest = [x for x in xs if x not in exc[U]]
        tested = fourth(F, rest)
        count = sum(a*tested[-z] for z,a in words.items())
        gates.append((U,len(exc[U]),*coverage,count))
    assert exc[levels[-1]] == set() and gates[-1][-1]>0
    assert any(g[3] for g in gates)
    print("physical covers",F,m,D,H,len(xs),gates)
    checked = Counter()
    for period in (97,199):
        for k in range(period):
            w = {x:(1j**((x+3*x*x+k)%4))*exp(2j*pi*((k*f(F,x))%period)/period)
                 for x in xs}
            whole = sum(w.values())
            if abs(whole)<1e-8:
                continue
            masks = {u:sum(w[x] for x in ys) for u,ys in exc.items()}
            for V in (1,2):
                if abs(masks[V])<abs(whole)/4:
                    chosen = V
                    checked["base"] += 1
                else:
                    t = max(u for u in levels if u>=V and abs(masks[u])>=abs(whole)/4)
                    chosen = 2*t
                    assert abs(whole)<=4*abs(masks[t])+1e-7
                    checked["dyadic"] += 1
                assert abs(whole)<=4*abs(whole-masks[chosen])+1e-7
            if any(abs(masks[u])<abs(masks[2*u])-1e-8 for u in levels[:-1]):
                checked["nonmonotone"] += 1
    print("signed angular pieces",dict(checked))
    return checked


if __name__=="__main__":
    for alpha,nu,bound in ((Q(8,9),Q(2,9),Q(32,3)),(Q(1),Q(2,5),Q(52,5))):
        assert 2*nu<=alpha
        assert 14-4*alpha+nu == Q(19,2)+2*alpha-Q(11,4)*nu == bound
    stats = Counter()
    for case in (((1,0,0),7200,5,14,12,(0,1,2,4,6)),
                 ((1,1,1),6500,3,10,12,(0,1,2,3,4)),
                 ((-2,-1,5),9000,2,35,10,(0,2,3,5,7))):
        stats.update(check(*case))
    assert min(stats[k] for k in ("nonmonotone","base","dyadic")) > 0
    print("exponent and mask checks",dict(stats))
