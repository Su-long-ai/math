"""Check true finite orbits and two-level pruning. No limiting claim."""
from cmath import exp, pi
from collections import Counter, defaultdict
from itertools import product
from math import sqrt


def e(x):
    return exp(2j*pi*(x % 1.0))


def fixture(q, j, X, abc, d):
    a, b, c = abc
    f = lambda x: a*x**3+b*x*x+c*x+7
    A = lambda r: 3*a*r+b
    D = lambda r: 3*a*r*r+2*b*r+c
    regular = [r for r in range(q) if A(r)*D(r) % q]
    Xr = {r: [x for x in X if x % q == r] for r in regular}
    n = len(X)
    nstar = sum(map(len, Xr.values()))
    m = {r: len(Xr[r]) for r in regular}
    assert nstar and min(m.values())
    pair = {(r, s) for r in regular for s in regular
            if (A(r)*D(s)-A(s)*D(r)) % q}
    assert pair
    for r in regular:
        assert sum((r, s) not in pair for s in regular) <= 2

    # Hensel lifting on the entire finite residue system.
    fibres = Counter(f(x) % (q**3) for x in range(q**3) if x % q in regular)
    assert max(fibres.values()) <= 3
    N = q**(j+3)
    u = 0.37
    vals = {x: f(x) for x in X}
    # k=(h+q^j l)+q^(j+2)t. Use tables at the genuine fixed u.
    tphase = [e(h/q) for h in range(q)]
    base = {x: e(u*vals[x]/N) for x in X}
    dphase = {x: e(d*vals[x]) for x in X}
    assert len({a*h % q**j for h in range(q**j)}) == q**j
    for r in regular:
        assert len({D(r)*l % q**2 for l in range(q**2)}) == q**2

    V, top = 2.0, 2.0*sqrt(n)
    good = defaultdict(dict)
    rare = 0
    aligned_records = defaultdict(dict)
    for h in range(q**j):
        raw = defaultdict(complex)
        score = defaultdict(complex)
        for r in regular:
            for x in Xr[r]:
                z = base[x]*e((h*vals[x] % N)/N)
                raw[x % q**3] += z
                score[vals[x] % q**3] += z
        R = sum(abs(z)**2 for z in raw.values())
        S = sum(abs(z)**2 for z in score.values())
        assert S <= 3*R + 1e-6
        actual = 0
        for l in range(q**2):
            k0 = h+q**j*l
            amps = {}
            for r in range(q):
                row = [x for x in X if x % q == r]
                B = [base[x]*e((k0*vals[x] % N)/N) for x in row]
                amps[r] = (sum(B), sum(z*dphase[x] for x, z in zip(row, B)))
                # Numerical phases below use the same h, l on the two sides.
                for side in (0, 1):
                    z = 0j
                    for x in row:
                        y = (x-r)//q
                        arg = ((u+h)*(a*y**3/q**j + A(r)*y**2/q**(j+1)
                                      + D(r)*y/q**(j+2))
                               + l*(A(r)*y**2/q + D(r)*y/q**2))
                        z += e(arg+side*d*(vals[x]-f(r)))
                    assert abs(abs(z)-abs(amps[r][side])) < 1e-6
            all_t, sq, dsq = [], [0, 0], [0, 0]
            aligned = []
            for t in range(q):
                star, whole = [], []
                positive = []
                for side in (0, 1):
                    z = [amps[r][side]*tphase[t*f(r) % q] for r in range(q)]
                    star.append(abs(sum(z[r] for r in regular)))
                    y = sum(z)
                    whole.append(abs(y))
                    dsq[side] += abs(y)**2
                    positive.append({r for r in regular
                                     if (z[r]*y.conjugate()).real >=
                                     V*abs(y)/(4*q)})
                    sq[side] += star[-1]**2
                actual += star[0]**2
                if min(star) >= V/2 and min(whole) >= V and max(whole) <= top:
                    all_t.append(t)
                    aligned.append((t, positive))
            if aligned:
                # One top lift for all rows on each side; do not mix lifts.
                aligned_records[h][l] = aligned[0]
            for side in (0, 1):
                assert len(all_t)*V**2 <= dsq[side]+1e-6
                assert dsq[side] <= 3*q*sum(abs(amps[r][side])**2
                                            for r in range(q))+1e-6
                assert sq[side] <= 3*q*sum(abs(amps[r][side])**2 for r in regular)+1e-6
                if all_t:
                    assert len(all_t)*(V/2)**2 <= sq[side]+1e-6
            if all_t:
                # Use a separate finite threshold, stronger than the soft
                # gate for this fixture. Only count actual common witnesses.
                live = [{r for r in regular if abs(amps[r][s]) >= sqrt(m[r])}
                        for s in (0, 1)]
                if not all(live):
                    rare += 1
                    continue
                good[h][l] = (len(all_t), live)
        assert abs(actual/q**3-S) < 1e-5

    def menu(rs):
        r, s = rs
        cells = {}
        for h, block in aligned_records.items():
            kept = {l: t for l, (t, live) in block.items()
                    if r in live[0] and s in live[1]}
            if len(kept) >= 2:
                cells[h] = kept
        return cells

    chosen = max(pair, key=lambda rs: len(menu(rs)))
    cells = menu(chosen)
    assert len(cells) >= 2
    for side, r in enumerate(chosen):
        C = []
        for h, row in cells.items():
            for l, t in row.items():
                k = h+q**j*l+q**(j+2)*t
                z = {x: base[x]*e((k*vals[x] % N)/N)*dphase[x]**side for x in X}
                w = sum(z.values())
                assert abs(w)+1e-7 >= V
                C.append(sum(z[x] for x in Xr[r])*w.conjugate()/abs(w))
        assert min(z.real for z in C)+1e-7 >= V/(4*q)
        assert abs(sum(C)/len(C))**2 + 1e-7 >= V**2/(16*q*q)
    print("PASS true aligned same-top menus", q, j, chosen, len(cells),
          min(map(len, cells.values())), sum(map(len, cells.values())))

    levels = Counter()
    for row in good.values():
        for Dhl, live in row.values():
            levels[Dhl.bit_length()-1] += Dhl
    lev = max(levels, key=levels.get)
    L = 2**lev
    retained = {h: {l: rec for l, rec in block.items() if L <= rec[0] < 2*L}
                for h, block in good.items()}
    floor_size = sum(map(len, retained.values()))/(2*q**j)
    retained = {h: block for h, block in retained.items() if len(block) >= floor_size}
    lots = {}
    for r, s in pair:
        H = {}
        for h, block in retained.items():
            left = {l for l, (_, live) in block.items() if r in live[0]}
            right = {l for l, (_, live) in block.items() if s in live[1]}
            joint = left & right
            if joint and min(len(left), len(right)) >= 2:
                H[h] = (len(left), len(right), len(joint))
        lots[r, s] = H
    best = max(lots, key=lambda rs: len(lots[rs]))
    H = lots[best]
    assert len(H) >= 2 and all(min(v[:2]) >= 2 and v[2] for v in H.values())
    print("PASS fixed offset true orbit", q, j, len(X), N,
          "top-dyad", L, "rows", best, "heads", len(H),
          "menu minima", tuple(map(min, zip(*H.values()))), "omitted", rare)


def packed_raw():
    # Recount the squared Fourier norm BEFORE taking the norm, including
    # genuine nonzero raw triples q^3 | x-y; all arithmetic here is exact.
    primes = (5, 7, 11)
    X = sorted({4800+q**3*j+i for q in primes for j in range(4)
                for i in range(4)})
    f = lambda x: x**3+2*x*x-7*x+3
    indiv = []
    for p in primes:
        Y = [x for x in X if (3*x+2)*(3*x*x+4*x-7) % p]
        c = Counter(f(x)-f(y) for x in Y for y in Y
                    if x != y and (x-y) % p**3 == 0)
        assert 0 not in c and c
        assert sum(c.values()) <= len(Y)*2*((max(X)-min(X))//p**3)
        indiv.append(c)
    total = sum(indiv, Counter())
    assert sum(v*v for v in total.values()) <= max(total.values())*sum(total.values())
    direct = sum(C[z]*D[z] for C, D in product(indiv, repeat=2) for z in C)
    assert direct == sum(v*v for v in total.values())
    def convolution(c):
        out = Counter()
        for x, vx in c.items():
            for y, vy in c.items():
                out[x+y] += vx*vy
        return out

    C2 = Counter(f(x)-f(y) for x in X for y in X)
    assert total[0] == 0 and all(v <= C2[z] for z, v in total.items())
    # Each nonzero difference in this fixture has < (5*7)^3 span,
    # so it is charged at most once even before averaging over primes.
    assert max(X)-min(X) < (5*7)**3
    fourth = sum(v*v for v in convolution(total).values())
    eighth = sum(v*v for v in convolution(C2).values())
    assert 0 < fourth <= eighth
    for kind in ("raw", "score"):
        projected = Counter()
        for p in primes:
            projected.update(f(x)-f(y) for x in X for y in X
                             if x != y and ((x-y) if kind == "raw"
                                           else (f(x)-f(y))) % p == 0)
        worst = max(sum(v % p == 0 for p in primes)
                    for v in (abs((x-y) if kind == "raw" else f(x)-f(y))
                              for x in X for y in X if x != y))
        count = sum(v*v for v in convolution(projected).values())
        assert projected[0] == 0 and all(v <= worst*C2[z] for z, v in projected.items())
        assert 0 < count <= worst**4*eighth
        print("PASS top projection", kind, worst, count)
    print("PASS exact nonzero raw packing", len(X), len(total), direct,
          "fourth dominated by actual eighth", fourth, eighth)


if __name__ == "__main__":
    packed_raw()
    fixture(7, 2, list(range(28, 56)), (1, 0, 0), 1/257)
    fixture(5, 3, list(range(20, 40)), (1, 1, 1), 1/131)
