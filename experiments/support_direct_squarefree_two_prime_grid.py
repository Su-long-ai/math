"""Independent true-root squarefree physical-grid and crossed native phases."""

from cmath import exp
from collections import Counter, defaultdict
from itertools import combinations
from math import ceil, cos, gcd, prod, sin, sqrt, tau


A = tuple(range(1, 17))
B = A[:-2]
A3, B3 = tuple(x**3 for x in A), tuple(x**3 for x in B)
ca, cb = 0.48 * len(A), 0.48 * len(B)


def assert_close(x, y, scale=1.0):
    assert abs(x - y) < 2e-8 * max(scale, abs(x), abs(y)), (x, y)


def lag_hist(scores):
    pairs = Counter(x + y for x in scores for y in scores)
    r = Counter()
    for x, a in pairs.items():
        for y, b in pairs.items():
            r[x - y] += a * b
    return r


def proper_hist(scores):
    # Enumerate the two actual unordered 4-root shores only once. Then
    # choose their first unordered 2-root cells; each split has 2^4
    # ordered presentations. This is the identical true raw ledger.
    by_sum = defaultdict(list)
    for roots in combinations(range(len(scores)),4):
        shore = tuple(scores[i] for i in roots)
        total = sum(shore)
        if not total:
            continue  # whole one-sided raw proper subsum vanishes
        subset = [0]
        for s in shore:
            subset += [a+s for a in subset]
        if any(subset.count(t) != 1 for t in (0,total)):
            continue
        roots_mask = sum(1 << i for i in roots)
        pairs = tuple(a+b for a,b in combinations(shore,2))
        by_sum[total].append((roots_mask,set(subset),pairs))
    result = Counter()
    for total,shores in by_sum.items():
        for (mask_l,sub_l,pairs_l),(mask_r,sub_r,pairs_r) in combinations(shores,2):
            if mask_l & mask_r or sub_l & sub_r != {0,total}:
                continue
            for a in pairs_l:
                for b in pairs_r:
                    t = a-b
                    assert t
                    result[t] += 16
                    result[-t] += 16
    assert result and result == Counter({-t: v for t, v in result.items()})
    return result


def filt(hist, p, q=None):
    return {t: v for t, v in hist.items() if t and t % p == 0
            and (q is None or t % q)}


def realft(hist, ell, y):
    return sum(v * cos(tau * ((t * ell) % y) / y) for t, v in hist.items())


def fsq(scores, l, y):
    phases = [tau * ((x * l) % y) / y for x in scores]
    return sum(cos(z) for z in phases)**2 + sum(sin(z) for z in phases)**2


def physical_grid(p, q, ell):
    y = p * q
    # Strictly above the difference of any two Fourier frequencies of U.
    N = y * ceil((8 * (max(B3) - min(B3)) + 1) / y)
    vals_a = [fsq(A3, 2 * i + 1, 2 * N) for i in range(N)]
    vals_b = [fsq(B3, 2 * i + 1, 2 * N) for i in range(N)]
    cut = [a > ca**2 and b > cb**2 for a, b in zip(vals_a, vals_b)]
    g = [b**2 if ok else 0.0 for b, ok in zip(vals_b, cut)]
    U = [b**4 / cb**4 for b in vals_b]
    assert all(u + 1e-10 >= z for u, z in zip(U, g))

    def corr(v, l):
        step = l * (N // y)
        return sum(z * v[(i + step) % N] for i, z in enumerate(v) if z) / N

    step = ell * (N // y)
    hits = [i for i in range(N) if cut[i] and cut[(i + step) % N]]
    da, db = tau * sum(A3), tau * sum(B3)
    certified_overlap = 0.0
    for i in hits:
        j = (i + step) % N
        margin = min((vals_a[i]**0.5 - ca) / da,
                     (vals_a[j]**0.5 - ca) / da,
                     (vals_b[i]**0.5 - cb) / db,
                     (vals_b[j]**0.5 - cb) / db)
        # Strict inequalities and disjoint open arcs of half-width at most 1/(4N).
        certified_overlap += 2 * min(margin / 2, 1 / (4 * N))
    return N, corr, g, U, len(hits), certified_overlap


def whole_generator(p, q, ell):
    # Fixed proper 3-by-2 box on three literal cube scores of the same A.
    # This is an engineered arithmetic regression, not a box supplier.
    g = (2072, 3250)
    H = (3, 2)
    root_box = (5, 13, 15)
    box = {j*g[0] + k*g[1] for j in range(H[0]) for k in range(H[1])}
    assert len(box) == H[0]*H[1]
    assert {x**3 - 5**3 for x in root_box} <= box
    y = p*q
    assert (p, q, ell) == (23, 47, 925)
    radii = [min((v*ell) % y, (-v*ell) % y) / y for v in g]
    assert all(0 < (h-1)*r < 0.025 for h, r in zip(H, radii))

    def dirprod(j):
        out = 1.0
        for v, h in zip(g, H):
            phase = [tau * ((a*v*j) % y) / y for a in range(h)]
            out *= (sum(cos(z) for z in phase)**2
                    + sum(sin(z) for z in phase)**2) / h**2
        return out

    m = 64
    output = []
    probs = []
    for h in H:
        step = Counter(j-k for j in range(h) for k in range(h))
        cur = {0: 1.0}
        for _ in range(2*m):
            new = defaultdict(float)
            for j, u in cur.items():
                for k, v in step.items():
                    new[j+k] += u * v / h**2
            cur = new
        assert_close(sum(cur.values()), 1)
        var = sum(j*j*w for j, w in cur.items())
        assert_close(var, 2*m*(h*h-1)/6)
        inside = sum(w for j, w in cur.items() if abs(j) <= sqrt(2*m)*h)
        probs.append(inside)
        output.append(cur)
    mean_direct = sum(dirprod(j)**(2*m) for j in range(y)) / y
    mean_fold = sum(u*v for i,u in output[0].items() for j,v in output[1].items()
                    if (g[0]*i + g[1]*j) % y == 0)
    assert_close(mean_direct, mean_fold)
    assert probs[0]*probs[1] > 0.75

    real_lag = lag_hist(tuple(x**3 for x in root_box))
    assert min(realft({t: 1}, ell, y) for t in real_lag) > 0.98
    print(f"whole generator widths={[(h-1)*r for h,r in zip(H,radii)]}; "
          f"D={dirprod(ell):.8f}; exact Fourier-folded 128th mean={mean_fold:.8f}; "
          f"one true root box={root_box}")


def kernel_axis_rebase():
    # Literal cubes with a deliberately huge representation. Its unused
    # coordinate label is divisible by EVERY actual prime in the bank.
    bank = [p for p in range(100, 1100)
            if all(p % b for b in range(2, int(p**0.5)+1))]
    huge = prod(bank)
    H = (3, 3, 2)
    old = (huge, 13-huge, 124)
    roots = (1, 3, 5)
    coords = ((0,0,0), (2,2,0), (0,0,1))

    def phys(c, g):
        return sum(a*b for a,b in zip(c,g))

    def box_support(g):
        return {phys((i,j,k),g) for i in range(H[0]) for j in range(H[1])
                for k in range(H[2])}

    labels = tuple(x**3 - roots[0]**3 for x in roots)
    assert tuple(phys(c,old) for c in coords) == labels
    assert len(box_support(old)) == prod(H)
    assert all(huge % p == 0 for p in bank)
    # Pivot on columns 2,3 in the two nonzero real rows: determinant 2.
    # The free residue mod determinant preserves integrality; add a bounded
    # determinant multiple so no unused box coordinates collide either.
    det = 2
    first = old[0] % det + det*201
    assert (labels[1]-2*first) % det == 0
    new = (first, (labels[1]-2*first)//det, labels[2])
    assert len(box_support(new)) == prod(H)
    assert tuple(phys(c,new) for c in coords) == labels
    assert max(map(abs,new)) < 500
    assert max(sum(t % p == 0 for p in bank)
               for t in box_support(new) if t) < 4
    print(f"proper huge/rebased hosts: old stride digits={len(str(huge))}, "
          f"old stride divides bank={len(bank)}, rank-minor={det}, rebase={new}")


def kernel_axis_small_primary():
    # Both genuine angular factors, but use the high-powered BOX kernel
    # rather than H' to charge the nonunit axes.
    p, q, m = 17, 1009, 192
    modulus = p*q
    h = (3, 2)
    g = (7, 26)
    box_vol = prod(h)
    ascores = (1, 8, 27, 64)  # cubes of 1,2,3,4
    bscores = ascores[:-1]
    assert {a - bscores[0] for a in bscores} <= {
        j*g[0]+k*g[1] for j in range(h[0]) for k in range(h[1])}
    assert m > 10*p and box_vol*m*12 < modulus

    def one_coord(v):
        step = Counter(j-k for j in range(v) for k in range(v))
        out = {0:1.0}
        for _ in range(2*m):
            nxt = defaultdict(float)
            for j,a in out.items():
                for k,b in step.items():
                    nxt[j+k] += a*b/v**2
            out = nxt
        return out

    kernel = defaultdict(float)
    for t,a in one_coord(h[0]).items():
        for u,b in one_coord(h[1]).items():
            kernel[g[0]*t + g[1]*u] += a*b
    central = kernel[0]
    assert_close(sum(kernel.values()), 1)
    assert central > 1/(box_vol*m)
    # Exact projected coefficient comparison on all names from actual
    # double convolutions of the true B fourth-power spectral support.
    box_names = set(lag_hist(bscores))
    actual_shifts = {a+b for a in box_names for b in box_names}
    worst = min(kernel[t]/central for t in actual_shifts)
    assert worst > 0.90

    def dprod(ell):
        out = 1.0
        for v,s in zip(g,h):
            phases = [tau*((a*v*ell) % modulus)/modulus for a in range(s)]
            out *= (sum(cos(z) for z in phases)**2
                    + sum(sin(z) for z in phases)**2)/s**2
        return out

    powers = [dprod(ell) for ell in range(modulus)]
    kernel_grid = [x**(2*m) for x in powers]
    finite_B = sum(kernel_grid)/modulus
    finite_half = sum(x**m for x in powers)/modulus
    assert 1 < finite_half / finite_B < 2
    # Finite BOHR doubling: active axes only. A length-one dummy stride
    # floor(J/2) has no phase effect; keeping it as a constraint would
    # incorrectly delete the near-identity unit numerator ell=1.
    radii = [max(s * min((v*l) % modulus, (-v*l) % modulus)
                 for v,s in zip(g,h)) for l in range(modulus)]
    assert ((modulus//2) % modulus)/modulus > 0.49
    for radius in (0.001, 0.013, 0.041, 0.25, 0.7):
        count = sum(z <= radius*modulus for z in radii)
        for dil in (2, 3, 5, 12):
            expanded = sum(z <= dil*radius*modulus for z in radii)
            assert 1 <= count <= expanded <= (2*dil+1)**2*count
    aliases = defaultdict(float)
    for t,a in kernel.items():
        aliases[t % p] += a
    assert aliases[0] > 20*central and min(
        aliases[z % p]/aliases[0] for z in actual_shifts) > 0.95
    for z in (0, min(actual_shifts), max(actual_shifts), 7, 26):
        fourier_grid = sum(a*cos(tau*((z*l) % modulus)/modulus)
                           for l,a in enumerate(kernel_grid))/modulus
        folded = sum(a for t,a in kernel.items() if (t-z) % modulus == 0)
        assert_close(fourier_grid, folded)
        assert fourier_grid/finite_B > 0.90

    for v in (p,q):
        claimed = v*sum(a for t,a in kernel.items() if t % v == 0)
        counted = sum(kernel_grid[j*(modulus//v)] for j in range(v))
        assert_close(claimed, counted)
        remainder = v*sum(a for t,a in kernel.items() if t and t % v == 0)
        assert_close(counted, v*central + remainder)
        assert remainder <= 1.01
    assert_close(sum(kernel_grid)/modulus,
                 sum(a for t,a in kernel.items() if t % modulus == 0))

    # One actual near-full interval fixed before searching the shift.
    # Every A-score phase is at most 64/600 turns from 0 on this interval.
    # Its H' sample folds actual midpoint pairs only after pairing.
    assert cos(tau*max(ascores)/600) > 0.77
    N = 4*modulus
    live = [[] for _ in range(4)]
    for i in range(N):
        j = min(2*i+1, 2*N-(2*i+1))
        if 600*j <= 2*N:
            live[i % 4].append((i, fsq(bscores,2*i+1,2*N)**2))
    hh = [0.0]*modulus
    for row in live:
        for i,x in row:
            for j,y in row:
                hh[((j-i)//4) % modulus] += x*y/N
    nn = len(ascores)**8
    joint = [(v/hh[0])**2*(fsq(ascores,j,modulus)**4/nn)**2*kernel_grid[j]
             for j,v in enumerate(hh)]
    bad = {j for j in range(modulus) if gcd(j,modulus) > 1}
    bad_sum = sum(joint[j] for j in bad)
    weighted_bound = sum(kernel_grid[j] for j in bad)
    good_sum = sum(joint)-bad_sum
    assert 0 < bad_sum <= weighted_bound < good_sum
    winners = [j for j in range(modulus) if j not in bad and powers[j] >= 1-4/m
               and (hh[j]/hh[0])*(fsq(ascores,j,modulus)**4/nn) >= 0.55]
    assert len(winners) >= modulus*finite_B/4
    assert all(radii[j]/modulus <= 2/sqrt(m) for j in winners)
    ell = max(winners,key=joint.__getitem__)
    delta = min(ell,modulus-ell)/modulus
    assert 2/600-delta > 0  # asserts positive true interval overlap independent of sample
    assert min(hh[ell]/hh[0], fsq(ascores,ell,modulus)**0.5/len(ascores)) > 0.85
    assert min((v*ell) % modulus for v in g) > 0
    assert max((s-1)*min((v*ell) % modulus,(-v*ell) % modulus)/modulus
               for v,s in zip(g,h)) < 0.004
    print(f"kernel-first axes p={p},q={q},m={m}: m/p={m/p:.4f}, "
          f"J*B_m={modulus*central:.4f}, compact-shift min ratio={worst:.7f}")
    print(f"d={ell}/{modulus}; angular unit mass={good_sum:.7f}, "
          f"nonunit actual={bad_sum:.7f}, kernel upper={weighted_bound:.7f}; "
          f"true shared overlap={2/600-delta:.8f}")
    print(f"log-free grid: Bhalf/B={finite_half/finite_B:.7f}; "
          f"p-axis folded/continuous atom={aliases[0]/central:.7f}; "
          f"distinct primitive fixed-H/amplitude whole-box winners={len(winners)}")


def true_compact_stock_past_self():
    # Centering the real cubic roots leaves genuinely short physical phases
    # while retaining enough room for two nonprincipal complementary marks.
    C = tuple(range(-10, 0)) + tuple(range(1, 11))
    AA = C + (11,)
    s = tuple(x**3 for x in C)
    aa_s = tuple(x**3 for x in AA)
    n = len(C)
    r = lag_hist(s)
    zero = r[0]
    T = sum(a*a for a in r.values())
    W = n**8 / T
    proper = proper_hist(s)
    assert zero**2 < T and all(a <= r[t]**2 for t,a in proper.items())
    assert len(r) <= 8*W  # fixed compact host on the actual lag ledger
    bank = [p for p in range(19, n*n)
            if p*zero < n**4 and T/p < zero**2 and
            all(p%b for b in range(2, int(p**0.5)+1)) and
            any(t % p == 0 for t in proper)]
    candidates = []
    for p,q in combinations(bank,2):
        J = p*q
        if 2*max(abs(t) for t in r) >= J:
            continue
        a,b = filt(proper,p,q),filt(proper,q,p)
        if a and b and realft(a,1,J) > 0 and realft(b,1,J) > 0:
            candidates.append((p*q,p,q,a,b))
    assert candidates, (T, zero, bank, len(proper))
    J,p,q,a,b = max(candidates,key=lambda z:z[0])
    assert gcd(1,J)==1 and p != q
    traces = []
    for v,other,stock in ((p,q,a),(q,p,b)):
        # U has no exact zero in its mass, K has no exact zero in its labels.
        hit = {t:b for t,b in r.items() if t and t % v == 0}
        U,K,S = sum(hit.values()),len(hit),sum(b*b for b in hit.values())
        assert U >= n**4/v-zero > 0
        assert S*K >= U**2
        assert K <= 8*W/v and S >= 0.30*T/v
        assert T/v < zero**2
        signed = realft(stock,1,J)
        assert_close(signed,realft({t//v:b for t,b in stock.items()},1,other))
        assert signed > 0.60*sum(stock.values())
        assert all(t % other != 0 and (t//v) % other != 0 for t in stock)
        traces.append((v,U,K,S,sum(stock.values()),round(signed,5)))
    eps = 1/(8*max(aa_s))
    assert 2*eps-1/J > 0
    assert fsq(aa_s,1,J)**0.5/len(AA) > 0.90
    assert fsq(s,1,J)**0.5/n > 0.90
    # The above real interval and its translate witness physical overlap on
    # actual A, not on a separate synthetic frequency stock. The score box
    # contains every true C label and is small on this same displacement.
    assert (max(s)-min(s))/J < 0.20
    print(f"past-self compact C: roots={n}, A={len(AA)}, exact r(0)^2={zero**2}, "
          f"T={T}, W={W:.4f}, unit d=1/{J}, marks={p},{q}; "
          f"T/p={T/p:.4f}, T/q={T/q:.4f}")
    print(f"true compact C native (v,U,K,S,proper,signed)={traces}; "
          f"actual original overlap={2*eps-1/J:.8f}")
    original = proper_hist(aa_s)
    flat_signed_original_mask(C, AA, r, a, p, q, eps, original)
    asymmetric_two_original_marks(C, AA, r, proper, original)


def asymmetric_two_original_marks(C, AA, r, cproper, original):
    A3 = tuple(x**3 for x in AA)
    ra = lag_hist(A3)
    T = sum(v*v for v in ra.values())
    selfterm = ra[0]**2
    nn = len(C)**2
    primes = [p for p in range(2,nn)
              if all(p%k for k in range(2,int(p**0.5)+1))]
    eps = 1/(6*max(A3))
    pool = []
    for p in primes:
        if T/p <= selfterm:
            continue
        for q in primes:
            J = p*q
            if T/q >= selfterm or 2*eps <= 1/J:
                continue
            low = filt(original,p,q)
            high = filt(original,q,p)
            high_c = filt(cproper,q,p)
            if high_c and low and realft(low,1,J)>0 and realft(high,1,J)>0:
                pool.append((J,p,q))
    assert pool, (T,selfterm)
    J,p,q = max(pool)
    # The flat detector is built for q only; the cheap p ledger is checked
    # at the selected q-winner, with the original autocorrelation lift.
    w = flat_signed_original_mask(C,AA,r,filt(cproper,q,p),q,p,eps,original,
                                  cheap_enforce=True)
    full = {t:b*b for t,b in ra.items()}
    native = {t:a for t,a in full.items() if t % p == 0}
    actual_lift = sum(realft(full,w + j*q,J) for j in range(p))/p
    assert_close(actual_lift,realft(native,w,J))
    hfloor = (len(AA)/2)**8*(2*eps-min(w,J-w)/J)
    assert hfloor > 0
    assert realft(native,w,J) >= realft(full,w,J)/p >= hfloor/p > 0
    low,high = filt(original,p,q),filt(original,q,p)
    assert low.keys().isdisjoint(high.keys())
    s1,s2 = realft(low,w,J),realft(high,w,J)
    assert_close(s1,realft({t//p:b for t,b in low.items()},w,q))
    assert_close(s2,realft({t//q:b for t,b in high.items()},w,p))
    assert min(s1,s2) > 0
    print(f"asymmetric full A: cheap p={p}, upper q={q}, unit={w}/{J}; "
          f"T/p={T/p:.5f} > self={selfterm} > T/q={T/q:.5f}; "
          f"positive full lift={actual_lift:.8f}, "
          f"actual crossed exclusive proper=({s1:.8f},{s2:.8f})")


def flat_signed_original_mask(C, AA, r, c_mask, p, q, eps, original,
                              cheap_enforce=False):
    # A single predetermined exact pattern: mark p, exclude q, nonzero
    # and original proper octets. Count it on ALL original A, not just C.
    J = p*q
    S = set(r)
    R = max(S)
    assert min(S) == -R and 0 in S
    all_mask = filt(original, p, q)
    assert all(a <= all_mask[t] for t,a in c_mask.items())
    total, compact_part = sum(all_mask.values()), sum(c_mask.values())

    def indices(bits):
        while bits:
            low = bits & -bits
            yield low.bit_length()-1
            bits ^= low

    coeff_shifts = [s+R for s in S]
    sd = 1
    for i in range(5):
        expanded = 0
        for z in coeff_shifts:
            expanded |= sd << z
        sd = expanded
        if i == 3:
            four = sd
    D = [a-5*R for a in indices(sd)]
    assert len(D) == sd.bit_count()
    # Physical unwrapped Fourier floor, not just modulo J.
    min_count = min((sd & (sd << abs(z-4*R))).bit_count() for z in indices(four))
    assert min_count >= len(S)
    runs = []
    a = b = D[0]
    for t in D[1:]:
        if t != b+1:
            runs.append((a,b))
            a=t
        b=t
    runs.append((a,b))

    def kg(j, mod):
        if not j % mod:
            return 1.0
        root = exp(1j*tau*(j % mod)/mod)
        total_d = sum(exp(1j*tau*((a*j) % mod)/mod)
                      *(1-exp(1j*tau*(((b+1-a)*j) % mod)/mod))/(1-root)
                      for a,b in runs)
        return abs(total_d)**2/len(D)**2

    def k_alias(mod):
        hist = Counter(t % mod for t in D)
        return sum(a*a for a in hist.values())/len(D)**2

    for v in (p,q):
        assert_close(sum(kg(j,v) for j in range(v))/v, k_alias(v))
    # Pair the physical midpoint sample of the actual shared band before folding.
    strands = 32 if cheap_enforce else 8
    N = strands*J
    live = [[] for _ in range(strands)]
    c_scores = tuple(x**3 for x in C)
    a_scores = tuple(x**3 for x in AA)
    for i in range(N):
        mid = min(2*i+1, 2*N-(2*i+1))/(2*N)
        if mid <= eps:
            live[i%strands].append((i,fsq(c_scores,2*i+1,2*N)**2))
    H = Counter()
    for strand in live:
        for i,u in strand:
            for j,v in strand:
                H[((j-i)//strands) % J] += u*v/N
    T = sum(a*a for a in lag_hist(a_scores).values())
    weighted = {j: kg(j,J)*(h/T)*(fsq(a_scores,j,J)**4/len(AA)**8)
                    *realft(all_mask,j,J)/total for j,h in H.items()}
    lower = (sum(H.values())/J/T)*(len(C)/len(AA))**8*(
             compact_part/total)*len(S)/len(D)**2
    assert sum(weighted.values())/J >= lower*(1-1e-8) > 0
    surviving = {j:y for j,y in weighted.items() if gcd(j,J)==1}
    assert sum(surviving.values()) > 0 and max(surviving.values()) > 0
    check = dict(surviving)
    if cheap_enforce:
        independent_cheap = filt(original,q,p)
        check = {j:b for j,b in surviving.items() if realft(independent_cheap,j,J)>0}
    winner = max(check,key=check.__getitem__)
    assert check[winner] > 0
    assert eps*2 - min(winner,J-winner)/J > 0
    print(f"flat K full-A signed mask: |S|={len(S)}, |5S|={len(D)}, "
          f"min unwrapped overlap={min_count}; full/compact proper={total}/{compact_part}, "
          f"full product mean={sum(weighted.values())/J:.9g}, "
          f"certified compact term={lower:.9g}, unit winner={winner}/{J}, "
          f"same full-A signed ledger={realft(all_mask,winner,J):.8f}")
    return winner


def main():
    ra, rb = lag_hist(A3), lag_hist(B3)
    assert sum(ra.values()) == len(A)**4 and sum(rb.values()) == len(B)**4
    full = {t: v*v for t, v in ra.items()}
    proper = proper_hist(A3)
    assert all(v <= full[t] for t, v in proper.items())
    primes = [z for z in range(3, 120) if
              all(z % a for a in range(2, int(z**0.5) + 1))]
    fixtures = []
    diagnostics = Counter()
    for p, q in combinations(primes, 2):
        left, right = filt(proper, p, q), filt(proper, q, p)
        common = {t: v for t, v in proper.items() if t % (p*q) == 0}
        if not (left and right and common):
            continue
        diagnostics["three disjoint/nonempty supports"] += 1
        best = []
        for ell in range(1, p*q):
            if gcd(ell, p*q) != 1 or fsq(A3, ell, p*q) < ca**2:
                continue
            diagnostics["unit with physical A amplitude"] += 1
            s1, s2 = realft(left, ell, p*q), realft(right, ell, p*q)
            if min(s1, s2) <= 0:
                continue
            diagnostics["positive two exclusive proper stocks"] += 1
            # Deliberately wrong quotients (putting the marking prime in
            # the denominator) must differ from BOTH correct readings.
            wrong1 = realft({t//p: v for t, v in left.items()}, ell, p)
            wrong2 = realft({t//q: v for t, v in right.items()}, ell, q)
            if min(abs(wrong1-s1), abs(wrong2-s2)) < 1e-6:
                continue
            discriminating = (int(wrong1 < 0) + int(wrong2 < 0), min(s1, s2))
            best.append((discriminating, ell, s1, s2, wrong1, wrong2))
        if best:
            fixtures.append((max(best), p, q, left, right, common))
    print(f"searched squarefree cases: {dict(diagnostics)}")
    assert fixtures, "Need two proper mutually exclusive marks plus real overlap"

    chosen = None
    for row, p, q, left, right, common in sorted(
            fixtures, key=lambda a: a[0], reverse=True):
        _, ell, s1, s2, wrong1, wrong2 = row
        sample = physical_grid(p, q, ell)
        if sample[4] > 1 and sample[5] > 0:
            chosen = (p, q, ell, left, right, common, s1, s2, wrong1, wrong2,
                      sample)
            break
    assert chosen, "No synchronized physical witness"
    p, q, ell, left, right, common, s1, s2, wrong1, wrong2, sample = chosen
    y = p * q
    N, corr, g, U, hits, cert_overlap = sample

    # Fourier coefficients of U=|F_B|^8/cb^4 before modular folding.
    cu = Counter()
    for t, a in rb.items():
        for u, b in rb.items():
            cu[t + u] += a * b
    assert N > 2 * max(map(abs, cu))
    full_u = sum(a*a for a in cu.values()) / cb**8
    mean_u = cu[0] / cb**4
    assert_close(corr(U, 0), full_u)
    assert_close(sum(U) / N, mean_u)
    assert full_u <= sum(v*v for v in rb.values()) * len(B)**8 / cb**8 + 1e-7

    axis = {}
    # Include translated congruence fibres, not merely the two unit axes.
    for marked, v in ((p, q), (q, p)):
        alias = v * sum(a*a for t, a in cu.items() if t % v == 0) / cb**8
        for shift in (0, 1, ell % marked):
            names = [shift + j * marked for j in range(v)]
            ug = sum(corr(U, x) for x in names)
            gg = sum(corr(g, x) for x in names)
            exact = v * sum(a*a * cos(tau * ((t * shift) % y) / y)
                            for t, a in cu.items() if t % v == 0) / cb**8
            assert_close(ug, exact)
            assert gg <= ug + 1e-7 and ug <= alias + 1e-7
            if shift == 0:
                assert_close(ug, alias)
                axis[v] = gg
    nonunits = {j for j in range(y) if gcd(j, y) != 1}
    all_axes = sum(corr(g, j) for j in nonunits)
    assert_close(all_axes, axis[p] + axis[q] - corr(g, 0))
    assert_close((sum(corr(g, j) for j in nonunits) / y), all_axes / y)

    for marked, active, stock, actual in ((p, q, left, s1), (q, p, right, s2)):
        exact = {t//marked: a for t, a in stock.items()}
        assert_close(actual, realft(exact, ell, active))
        assert all((t * ell) % y for t in stock)
        assert all((t * marked) % y for t in stock)
        assert_close(realft(stock, active, y), sum(stock.values()))
        # Crossed equality also holds for all counted octets and all grid points.
        native = {t: a for t, a in full.items() if t % marked == 0}
        collapsed = {t//marked: a for t, a in native.items()}
        for j in range(y):
            assert_close(realft(native, j, y), realft(collapsed, j, active))
        assert realft(native, ell, y) > 0
        assert_close(realft(filt(proper, marked), ell, y),
                     actual + sum(common.values()))

    assert all((ell*t) % y == 0 for t in common)
    assert common and hits > 1 and cert_overlap > 0
    print(f"A={A}; B={B}; full T={sum(full.values())}; proper={sum(proper.values())}")
    print(f"p={p},q={q},y={y},ell={ell},unit=1; N={N}; common proper={sum(common.values())}")
    print(f"same-shift exclusive p,q proper={s1:.8f},{s2:.8f}; wrong={wrong1:.8f},{wrong2:.8f}")
    print(f"|F_A(d)|={fsq(A3,ell,y)**0.5:.8f}; |F_B(d)|={fsq(B3,ell,y)**0.5:.8f}")
    print(f"Hprime={corr(g,ell):.8f}; sampled hits={hits}; certified overlap={cert_overlap:.8g}")
    print(f"axis p,q charge={axis[p]:.8f},{axis[q]:.8f}; union={all_axes:.8f}")
    whole_generator(p, q, ell)
    kernel_axis_rebase()
    kernel_axis_small_primary()
    true_compact_stock_past_self()


if __name__ == "__main__":
    main()
