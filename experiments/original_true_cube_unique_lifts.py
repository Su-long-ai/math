"""Integral CRT lifts on both genuine four-cycles. Finite identities only."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import isclose
from cmath import exp, pi


def prime(p):
    return p > 1 and all(p % d for d in range(2, int(p**.5)+1))


def check(A, c, banks, p, use_score, require_proper=False):
    assert all(map(prime, [*banks, p])) and p not in banks
    assert len(set(A)) == len(A)
    score = {x: x**3+c*x for x in A}
    h = score if use_score else {x: x for x in A}
    assert len(set(h.values())) == len(A)
    N = len(banks)
    degree = {x: {q: [y for y in A if x != y and (h[x]-h[y]) % q == 0]
                  for q in banks} for x in A}
    good, lost = {}, 0
    for x in A:
        good[x] = {}
        for q, r in product(banks, repeat=2):
            g = q != r and all((h[x]-h[y]) % (q*r) for y in A if x != y)
            assert g == (q != r and not set(degree[x][q]).intersection(degree[x][r]))
            good[x][q, r] = g
            lost += int(not g and q != r)
    b = {x: sum(good[x].values()) / N**2 for x in A}
    # Iterate around 00,01,11,10, with q_i marking edge i -> i+1.
    stats = Counter()
    layer = defaultdict(Counter)
    witnesses = {}
    for x0 in A:
        for q0 in banks:
            for x1 in degree[x0][q0]:
                for q1 in banks:
                    if not good[x1][q0,q1]:
                        continue
                    for x2 in degree[x1][q1]:
                        for q2 in banks:
                            if not good[x2][q1,q2]:
                                continue
                            for x3 in degree[x2][q2]:
                                for q3 in banks:
                                    if not (good[x3][q2,q3] and good[x0][q3,q0]
                                            and x0 in degree[x3][q3]):
                                        continue
                                    xx = (x0, x1, x2, x3)
                                    qq = (q0, q1, q2, q3)
                                    for i in range(4):
                                        match = [x for x in A
                                                 if (h[x]-h[xx[i-1]]) % qq[i-1] == 0
                                                 and (h[x]-h[xx[(i+1)%4]]) % qq[i] == 0]
                                        assert match == [xx[i]]
                                    d = score[x0]-score[x1]+score[x2]-score[x3]
                                    t = (score[x0]-score[x1]) % p
                                    layer[d,t][xx] += q0*q1*q2*q3
                                    witnesses[xx] = qq
                                    stats['cycles'] += 1
    assert stats['cycles']
    lags = Counter()
    by_lag = defaultdict(list)
    jp = 0
    for (d,t), words in layer.items():
        v = sum(words.values())
        lags[d] += v
        by_lag[d].append((t,v))
        jp += p*v**2
    assert jp >= sum(x*x for x in lags.values())
    # Direct character orthogonality: fixed marked row, no replacements.
    for d, bins in sorted(by_lag.items(), key=lambda a: -len(a[1]))[:10]:
        v = sum(abs(sum(cnt*exp(2j*pi*j*t/p) for t,cnt in bins))**2
                for j in range(p))
        assert isclose(v, p*sum(cnt*cnt for t,cnt in bins), rel_tol=1e-10)
    # Original moment and one actual signed lag.
    pair = Counter(score[x]+score[y] for x in A for y in A)
    r = Counter()
    for d,u in pair.items():
        for e,v in pair.items():
            r[d-e] += u*v
    T8 = sum(x*x for x in r.values())
    assert T8 >= len(A)**8 / (4*(max(score.values())-min(score.values()))+1)
    # Exact term-by-term 2+2 lag merger against a physical nonzero angle.
    angle = 1 / (11*max(score.values()))
    cross = sum(z*r[d]*exp(2j*pi*angle*d) for d,z in lags.items()) / N**4
    assert abs(cross.imag) < 1e-7*abs(cross.real) and cross.real > 0
    # Reweight before choosing the physical crossed shift: c_v r_v versus
    # p sum_t c_vt^2 min(K, r_v/(p c_vt)), integer scaled by N^8.
    K = 256
    restored = {d: sum(min(K*p*v*v, r[d]*N**4*v) for t,v in bins)
                for d,bins in by_lag.items()}
    debt = sum(r[d]*N**4*z-restored[d] for d,z in lags.items())
    assert all(0 <= r[d]*N**4*z-restored[d] for d,z in lags.items())
    assert 4*K*debt <= N**8*T8
    for turn in (0, angle, 1/(3*max(score.values())), 2/47, .488765):
        phase = lambda d: exp(2j*pi*turn*d)
        zz = sum(r[d]*N**4*z*phase(d) for d,z in lags.items())
        w = sum(z*phase(d) for d,z in restored.items())
        assert abs(w-zz) <= debt+1e-10*(1+abs(zz))
        if turn == 1/(3*max(score.values())):
            assert w.real > 0 and any(phase(d).real < -.5 for d in lags)
    # Directly inspect a witness at this native p, testing all strict zero subsums.
    candidate = None
    for (d,t), words in layer.items():
        if d == 0 or candidate:
            continue
        distinct = [x for x in words if len(set(x)) == 4]
        for x,y in combinations(distinct,2):
            if len(set(x+y)) < 8:
                continue
            signs = (1,-1,1,-1,-1,1,-1,1)
            z = tuple(e*score[a] for a,e in zip(x+y,signs))
            if z[0]+z[1]+z[4]+z[5] == 0:
                continue
            assert sum(z) == 0 and (z[0]+z[1]+z[4]+z[5]) % p == 0
            if any(sum(v) == 0 for k in (2,3,4) for v in combinations(z,k)):
                continue
            candidate = (x,y,witnesses[x],witnesses[y],d,t)
            break
    if require_proper:
        assert candidate
    # Sparse class-feature products B_y B_x, not a matrix of surrogate roots.
    bp = {}
    scales = {(q,r): (q*r)**.5/N for q,r in product(banks,repeat=2)}
    for y,x in product(A,repeat=2):
        if x == y:
            continue
        mat = defaultdict(float)
        for k in banks:
            if h[x]%k != h[y]%k:
                continue
            for q,rp in product(banks,repeat=2):
                if good[y][q,k] and good[x][k,rp]:
                    mat[q,h[y]%q,rp,h[x]%rp] += scales[q,k]*scales[k,rp]
        if mat:
            bp[y,x] = mat
    e2 = sum(z*z for v in bp.values() for z in v.values())
    assert e2 > 0
    # Force clipping on the very same counts even if K=256 is inactive.
    clipden = p*(max(v for bins in by_lag.values() for t,v in bins)+1)
    small_debt = sum(r[d]*N**4*z*clipden -
                     sum(min(p*v*v, r[d]*N**4*v*clipden) for t,v in by_lag[d])
                     for d,z in lags.items())
    assert 0 < 4*small_debt <= (clipden**2)*(N**8)*T8
    # Weighted 4-cycle comparison at actual off-grid phases.
    av = sum(banks)/N
    err = 18*av**2*sum((sum(q for q in banks if (h[x]-h[y])%q == 0)/N)**2
                         for x,y in product(A, repeat=2))
    for th in (0, angle, .34, .002301, 1/7, 1/13):
        C = sum(z*exp(2j*pi*th*d) for d,z in lags.items()) / N**4
        F = sum(b[x]*exp(2j*pi*th*score[x]) for x in A)
        assert C.real + err + 1e-5 >= abs(F)**4/2
        Z = defaultdict(complex)
        Es = {x: defaultdict(complex) for x in A}
        phase0 = {x: exp(2j*pi*th*score[x]) for x in A}
        for (y,x),mat in bp.items():
            for k, coeff in mat.items():
                z = phase0[y]*coeff
                Es[x][k] += z
                Z[k] += z*phase0[x].conjugate()
        e1 = sum(abs(z)**2 for v in Es.values() for z in v.values())
        norm = sum(abs(z)**2 for z in Z.values())
        assert abs(C - (norm-2*e1+e2)) <= 1.e-8*(norm+2*e1+e2)
    print(dict(n=len(A), c=c, h="score" if use_score else "raw", p=p,
               lost_offdiagonal=lost, T8=T8, ratio=round(T8/len(A)**5,3),
               cycles=stats['cycles'], bins=len(layer), proper=candidate,
               signed=round(cross.real,2), capped_loss=round(debt/(N**8*T8),6)))
    return candidate, lost


if __name__ == "__main__":
    base = tuple(range(1,49))
    Q = (5,7,11,13,17,19)
    for c in (0, 2):
        for use_score in (False, True):
            witness, lost = check(base, c, Q, 47, use_score, True)
            assert lost and witness
