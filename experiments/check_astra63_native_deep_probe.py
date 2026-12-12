"""Exact genuine integer tests of the depth-three physical probe.

The usual proper transverse native stock exercises unmatched and shallow-
matched poles. A rational Fermat-curve group operation yields a second
actual integer target, congruent to the first one at depth two but not
three; the common denominator is a unit at the native prime. No modular
completion is counted as a root or as a target.
"""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations
from math import lcm
import json

from check_astra63_native_central_isolation import ep, source_stock, transverse


def log_unit(x, p):
    q = p**3
    assert x % p
    a = pow(x % q, p-1, q)-1
    assert a % p == 0
    return (a-a*a*pow(2, -1, q)) % q


def val(x, p):
    if x % p:
        return 0
    if x % (p*p):
        return 1
    if x % (p**3):
        return 2
    return 3


def inspect(p, g, h, hp, coefs=(1, 2, 1, 2), i=0):
    q = p**3
    assert sum(g) == sum(h) == sum(hp)
    assert len({x % p for x in g+h}) == len({x % p for x in g+hp}) == 8
    assert sum(g[:2]) != sum(h[:2]) and sum(g[:2]) != sum(hp[:2])
    assert (sum(g[:2])-sum(h[:2])) % p == (sum(g[:2])-sum(hp[:2])) % p == 0
    c = 3
    d = h[i]-hp[i]
    ref = {v % p: (v, c0) for v, c0 in zip(h, coefs)}
    alt = {v % p: (v, c0) for v, c0 in zip(hp, coefs)}
    terms = {}
    for r in ref.keys() | alt.keys():
        x, a = ref.get(r, (alt.get(r, (0, 0))[0], 0))
        y, b = alt.get(r, (x, 0))
        terms[r] = a-b, a*(x-y)
    s = min([val(c*d, p), *(val(t, p) for row in terms.values() for t in row)])
    holes = {x % p for x in g+h+hp}

    def phi(z):
        return (sum(t*(log_unit(x-z, p)-log_unit(y-z, p))
                    for x, y, t in zip(h, hp, coefs)) + c*d*z) % q

    rows = nonzero = 0
    for alpha in range(p):
        if alpha in holes:
            continue
        rows += 1
        if s < 2:
            m = 2-s
            step = p**m
            slope = (c*d//p**s+(p-1)*sum(
                -((u//p**s)*pow((r-alpha) % p, -1, p))+
                (v//p**s)*pow((r-alpha) % p, -2, p)
                for r, (u, v) in terms.items()
            )) % p
            for bottom in ([alpha] if m == 1 else [alpha, alpha+p, alpha+2*p]):
                v = phi(bottom)
                assert all(phi(bottom+step*b) == (v+p*p*slope*b) % q for b in range(p))
            nonzero += int(slope != 0)
        elif s == 2:
            assert all(u == 0 for u, v in terms.values())
            exp = (c*d//(p*p)*alpha+(p-1)*sum((v//(p*p))*pow((r-alpha) % p, -1, p)
                                              for r, (u, v) in terms.items())) % p
            assert all(phi(alpha+p*b+p*p*u) == p*p*exp for b, u in ((0, 0), (1, 2), (p-1, p-1)))
            nonzero += int(exp != 0)
        else:
            assert phi(alpha) == phi(alpha+p+p*p) == 0
    return s, rows, nonzero


def ec_add(x, y):
    # Infinity O=[1:-1:0] is identity; reflection is swapping axes.
    if x is None:
        return y
    if y is None:
        return x
    if x != y:
        dx, dy = (y[i]-x[i] for i in range(2))
        off = 1
    else:
        dx, dy = x[1]**2, -x[0]**2
        off = 0
    scale = dx**3+dy**3
    if not scale:
        return None
    lam = -3*(x[0]*dx**2+x[1]*dy**2)/scale-off
    return x[1]+lam*dy, x[0]+lam*dx


def ec_mul(x, k):
    y = None
    while k:
        if k % 2:
            y = ec_add(y, x)
        k //= 2
        if k:
            x = ec_add(x, x)
    return y


def mod_rational(x, q):
    return x.numerator * pow(x.denominator, -1, q) % q


def exact_late_fixture():
    # Inert cube map gives uniquely p affine points for each total, plus O.
    p = 11
    f, stock = source_stock(32, p)
    seen = set()
    for x, y in stock:
        k = tuple(y[:2])
        if k in seen or any(z % p == 0 for z in k) or sum(f[z] for z in k) % p == 0:
            continue
        seen.add(k)
        pp = tuple(map(Fraction, k))
        new = ec_mul(pp, 1+p*(p+1))
        if new is None or any(not a.denominator % p for a in new):
            continue
        if tuple(mod_rational(a, p*p) for a in new) != tuple(a % (p*p) for a in k):
            continue
        if tuple(mod_rational(a, p**3) for a in new) == tuple(a % (p**3) for a in k):
            continue
        d = lcm(*(a.denominator for a in new))
        xx = tuple(d*z for z in x)
        yy = tuple(d*z for z in y)
        yp = tuple(int(d*a) for a in new)+yy[2:]
        assert len(set(xx+yy)) == len(set(xx+yp)) == 8
        assert transverse(xx, yy, p) and transverse(xx, yp, p)
        g = (xx[0]**3, xx[1]**3, -yy[2]**3, -yy[3]**3)
        h = (yy[0]**3, yy[1]**3, -xx[2]**3, -xx[3]**3)
        hp = (yp[0]**3, yp[1]**3, -xx[2]**3, -xx[3]**3)
        assert h != hp and sum(h) == sum(hp)
        if len({z % p for z in g+h}) != 8:
            continue
        s, rows, nz = inspect(p, g, h, hp)
        assert s == 2 and rows and nz
        return dict(p=p, old_raw_roots=list(x+y), lift_denominator_bits=d.bit_length(),
                    exact_and_transverse=True, first_differing_depth=s, rows=rows, nonzero=nz)
    raise AssertionError("no chosen true local pair became a depth-two exact lift")


def check_stock(p):
    f, stock = source_stock(38, p)
    assert stock
    owners = defaultdict(set)
    for x, y in stock:
        g = (f[x[0]], f[x[1]], -f[y[2]], -f[y[3]])
        h = (f[y[0]], f[y[1]], -f[x[2]], -f[x[3]])
        if len({z % p for z in g+h}) == 8:
            owners[g].add(h)
    pairs, rows, nz = Counter(), Counter(), Counter()
    bins = Counter()
    for g, hs in owners.items():
        for h, hp in combinations(sorted(hs), 2):
            kind = (tuple(a % p for a in h) == tuple(a % p for a in hp),
                    {a % p for a in h} == {a % p for a in hp})
            if bins[kind] >= 8:
                continue
            bins[kind] += 1
            s, r, v = inspect(p, g, h, hp)
            pairs[s] += 1
            rows[s] += r
            nz[s] += v
    return dict(p=p, original_stock=len(stock), pairs=pairs, rows=rows, nonzero=nz)



def permuted_coefficient_fixture():
    p = 17
    f, stock = source_stock(38, p)
    for x, y in stock:
        yp = (y[1], y[0], *y[2:])
        if not transverse(x, yp, p):
            continue
        g = (f[x[0]], f[x[1]], -f[y[2]], -f[y[3]])
        h = (f[y[0]], f[y[1]], -f[x[2]], -f[x[3]])
        hp = (h[1], h[0], h[2], h[3])
        if len({z % p for z in g+h}) != 8:
            continue
        s, rows, nz = inspect(p, g, h, hp, (1, p+1, 1, 2), i=3)
        if rows and nz:
            assert s == 1
            return dict(p=p, roots=list(x+y), first_differing_depth=s, rows=rows, nonzero=nz)
    raise AssertionError("no native permuted-coefficient fixture")


def interval_spectrum(a, b, n):
    return [(b-a)/n]+[
        ep(-j*a, n)*(1-ep(-j*(b-a), n))/(1-ep(-j, n))/n for j in range(1, n)
    ]


def physical_box_fourier():
    p = 17
    n = p*p
    q = p**3
    f, stock = source_stock(38, p)
    # Actual directed differences chosen from the same raw alphabet.
    z = f[1]-f[2]+p*(f[3]-f[4])+p*p*(f[5]-f[6])
    assert z % p
    boxes = [(j*n//4, (j+1)*n//4) for j in range(4)]
    fs = [interval_spectrum(a, b, n) for a, b in boxes]
    assert max(sum(abs(v) for v in arr) for arr in fs) <= 2+2*n.bit_length()
    values = []
    for x, y in stock:
        if len(values) >= 96:
            break
        fscores = tuple((f[u], f[v]) for u, v in zip(x, y))
        if any((a-z) % p == 0 or (b-z) % p == 0 for a, b in fscores):
            continue
        word = tuple(((log_unit(a-z, p)-log_unit(b-z, p))//p) % n for a, b in fscores)
        lag = fscores[0][0]-fscores[0][1]
        values.append((word, lag))
    assert len(values) == 96
    recon = {}
    for word, lag in values:
        for u in word:
            if u in recon:
                continue
            recon[u] = [sum(t*ep(u*j, n) for j, t in enumerate(arr)) for arr in fs]
    seq = list(range(4))
    matches = checked = 0
    worst = 0.0
    for box in ((i,j,k,l) for i in seq for j in seq for k in seq for l in seq):
        for angle in (1, 1+z):
            direct = fourier = 0j
            for word, lag in values:
                central = ep(angle*lag, q)
                take = all(boxes[b][0] <= x < boxes[b][1] for x, b in zip(word, box))
                direct += central*int(take)
                phases = [recon[x][b] for x, b in zip(word, box)]
                fourier += central*phases[0]*phases[1]*phases[2]*phases[3]
                matches += int(take)
            worst = max(worst, abs(direct-fourier))
            checked += 1
    assert matches == 2*len(values)
    assert worst < 1e-8
    return dict(p=p, original_records=len(values), exact_memberships=matches,
                box_sums=checked, max_numeric_error=worst)

if __name__ == "__main__":
    out = [check_stock(p) for p in (17, 31)]
    assert sum(z["rows"][0] for z in out) > 0
    assert sum(z["rows"][1] for z in out) > 0
    print(json.dumps(dict(actual_stocks=out, permuted_coefficients=permuted_coefficient_fixture(),
                          deepest_actual_fixture=exact_late_fixture(),
                          physical_box_fourier=physical_box_fourier()), indent=2))
