"""Finite checks only: true roots, paired score cuts, and frozen angular weights."""
from collections import Counter, defaultdict
from cmath import exp
from itertools import combinations, product
from math import ceil, gcd, isclose, isqrt, pi

SCALE, POOR, RAW_CUTOFF = 6, 2, 2
cube = lambda x: x**3


def factor(q):
    factors = {}
    p = 2
    while p <= isqrt(q):
        if q % p == 0:
            h = 0
            while q % p == 0:
                h += 1
                q //= p
            factors[p] = h
        p += 1
    if q > 1:
        factors[q] = 1
    return factors


def val(x, p):
    assert x
    h = 0
    while x % p == 0:
        x //= p
        h += 1
    return h


def ap_contains(a, q, W, s):
    return (s-a) % q == 0 and 0 <= (s-a)//q < W


def frozen_pruning(A):
    m = {d: sum(x % d == 0 for x in A) for d in range(1, max(A)+1)}
    discarded = {x for x in A if any(x % d == 0 and x//d < RAW_CUTOFF
                                    for d, size in m.items() if size > POOR)}

    def good(x, y):
        common = gcd(x, y)
        return x not in discarded and y not in discarded and m[common] > POOR

    return m, discarded, good


def dilation_checks(A, m, discarded, good, native_prime):
    # A composite saturated depth and an odd nonsaturated depth, independent
    # of the actual score and with a step divisible by the marked prime as well.
    checked = reduced_native = mixed_units = poor_only = small_only = 0
    for q in (1, 6**5, 2**5*3**8*5**6, 2**7*3**2*5**5*7**3,
              native_prime*2**6*3**5*5**2):
        for x, y in product(A, repeat=2):
            d = 1
            for p, h in factor(q).items():
                d *= p**min(val(x, p), val(y, p), (h+2)//3)
            X, Y = sorted((x//d, y//d))
            q0 = q//gcd(q, d**3)
            e = {p: min(val(Y, p), (h+2)//3) for p, h in factor(q0).items()}
            g = U = 1
            for p, h in factor(q0).items():
                assert gcd(gcd(X, Y), p) == 1
                depth = min(3*e[p], h)
                g *= p**depth
                U *= p**(h-depth+e[p])
            assert g*U >= q0 and (g*U) % q0 == 0
            # An actual search interval with the pair inside; reconstruct its
            # whole intersection with d^3 Z and the exact reduced arithmetic AP.
            a = x**3+y**3-3*q
            ticks = [(a+q*j)//d**3 for j in range(9) if (a+q*j) % d**3 == 0]
            assert X**3+Y**3 in ticks
            assert all(v-u == q0 for u, v in zip(ticks, ticks[1:]))
            assert (X**3 - ticks[0]) % g == 0
            if good(x, y):
                assert m[d] > POOR and X >= RAW_CUTOFF and Y >= RAW_CUTOFF
                reduced_native += q % native_prime == 0
                mixed_units += any(X % p == 0 for p in factor(q0)) and any(
                    Y % p == 0 for p in factor(q0))
            elif m[d] <= POOR and x not in discarded and y not in discarded:
                poor_only += 1
            elif m[d] > POOR and X < RAW_CUTOFF:
                small_only += 1
            checked += 1
    assert reduced_native and mixed_units and poor_only and small_only
    return dict(checked=checked, lateNative=reduced_native, oppositeUnits=mixed_units,
                poorPairExcluded=poor_only, smallReducedRootExcluded=small_only)


def find_actual_cell():
    for n in (36, 48, 60, 72, 90):
        A = [SCALE*j for j in range(1, n+1)]
        m, cut, good = frozen_pruning(A)
        pairs = [(x**3+y**3, (x, y)) for x, y in combinations(A, 2)
                 if good(x, y)]
        bank = [p for p in range(n+1, n+50) if p % 3 == 2 and len(factor(p)) == 1
                and next(iter(factor(p).values())) == 1]
        for p in bank:
            assert len({x**3 % p for x in A}) == n
            by_residue = defaultdict(list)
            for pair in pairs:
                by_residue[pair[0] % p].append(pair)
            gaps = defaultdict(list)
            for rb in by_residue.values():
                for (a, L), (b, U) in combinations(sorted(rb), 2):
                    if b != a and not set(L) & set(U):
                        gaps[b-a].append((a, L, U, frozenset(L+U)))
            for c, cols in sorted(gaps.items(), key=lambda t: -len(t[1])):
                assert c % p == 0 and c > 0
                if len(cols) < 4:
                    break
                cells = defaultdict(list)
                for v in cols:
                    cells[v[0] % p].append(v)
                for rows in cells.values():
                    rects = []
                    for x, xx in combinations(rows, 2):
                        if x[0] == xx[0] or x[3] & xx[3]:
                            continue
                        common = [y for y in cols if not y[3] & (x[3] | xx[3])]
                        for y, yy in combinations(common, 2):
                            ss = {c+r[0]+s[0] for r,s in product((x,xx),(y,yy))}
                            if y[3] & yy[3] or len(ss) != 4:
                                continue
                            rects.extend((u,v,a,b) for (u,v),(a,b) in product(
                                ((x,xx),(xx,x)), ((y,yy),(yy,y))))
                    if len(rects) >= 8:
                        return A,m,cut,good,p,c,rows,cols,rects
    raise AssertionError("no surviving actual private rectangles found")


def main():
    A,m,cut,good,p,c,rows,cols,rects = find_actual_cell()
    local = dilation_checks(A,m,cut,good,p)
    # Check early intersection for step prime-to-p and a truly p-adaptive
    # step. Every stored row and column is a genuine pair of binary scores.
    labels = sorted({r[0] for r in rows})
    alpha = labels[0]
    W = 1 + (labels[1]-alpha)//p
    early = {}
    for q in (1, 2, p, p**2):
        number_labels = sum(ap_contains(alpha,q,W,r[0]) for r in rows)
        admitted = {r[0] for r in rows if ap_contains(alpha,q,W,r[0])}
        exact_lift = Counter(r[0] for r in rows)
        assert number_labels <= len(admitted)*max(exact_lift.values())
        assert len(admitted) <= (1+(W-1)//p if q % p else W)
        early[q] = len(admitted)
    assert early[1] == 1 < early[p]

    n = len(A)
    # A genuinely asymmetric high subset of the original true A. In particular
    # the full F below contains every vetoed root; only the graph was pruned.
    rho = 1/(110*max(A)**3)
    arcs = [(-0.73*rho, 0.44*rho), (1/SCALE**3+0.08*rho, 1/SCALE**3+0.69*rho)]
    grid = [(lo+(j+0.5)*(hi-lo)/160, (hi-lo)/160)
            for lo,hi in arcs for j in range(160)]
    pair_count = Counter(x**3+y**3 for x,y in product(A,repeat=2))
    G, H = [], []
    for theta,w in grid:
        F = sum(exp(2j*pi*x**3*theta) for x in A)
        assert abs(F) > 0.99*n
        G.append(w*F**4)
        H.append(w*abs(F)**4)
    D = sum(H)
    hats = {}
    hhat = {}

    def g_coeff(s):
        if s not in hats:
            ghat = sum(w*exp(-2j*pi*s*t) for (t,_),w in zip(grid,G))
            count = sum(v*pair_count[s-u] for u,v in pair_count.items())
            assert count and abs(ghat) > 0
            hats[s] = (ghat, count)
        return hats[s]

    # Count real before/after edges in the same c-bank before building the
    # signed rectangle. Loss at a fixed native c is a statement about the
    # same unmodified score Fourier coefficient, not about F of the survivors.
    original_pairs = defaultdict(list)
    for x,y in combinations(A,2):
        original_pairs[x**3+y**3].append((x,y))
    marks = [(L,U,frozenset(L+U),good(*L) and good(*U),u)
             for u,P in original_pairs.items() for L in P
             for U in original_pairs.get(u+c,()) if not set(L) & set(U)]
    marked_edges = marked_removed = 0
    marked_squared = lost_active = 0.0
    for x,y in product(marks,repeat=2):
        if x[2] & y[2]:
            continue
        s = c+x[4]+y[4]
        ghat,rs = g_coeff(s)
        active = abs(ghat)/rs
        marked_edges += 1
        marked_squared += active**2
        if not (x[3] and y[3]):
            marked_removed += 1
            lost_active += active
    assert 0 < marked_removed < marked_edges
    assert lost_active**2 <= marked_removed*marked_squared*(1+1e-12)
    full_mass = full_sign = 0.0
    minimum_imag = 0
    masks = Counter()
    coeffs = defaultdict(complex)
    # This explicit period is a late function of the two *actual* rows;
    # for some pairs it is divisible by the same native prime.
    for x, xx, y, yy in rects:
        ss = [c+r[0]+s[0] for r,s in product((x,xx),(y,yy))]
        assert len(set(ss)) == 4 and len(x[3]|xx[3]|y[3]|yy[3]) == 16
        for r in (x,xx,y,yy):
            assert good(*r[1]) and good(*r[2])
        for r,s in product((x,xx),(y,yy)):
            assert sum(z**3 for z in r[2]+s[1]) == sum(z**3 for z in r[1]+s[2])
        ga,gb,gc,gd = (g_coeff(s) for s in ss)
        minimum_imag = max(minimum_imag, *(abs(z[0].imag)/abs(z[0]) for z in (ga,gb,gc,gd)))
        omega = (abs(gb[0])/gb[1])**2*(abs(gd[0])/gd[1])**2
        k = x[0]-xx[0]
        assert k % p == 0 and k
        if k not in hhat:
            hhat[k] = sum(w*exp(-2j*pi*k*t) for (t,_),w in zip(grid,H))
        z = omega*ga[0].conjugate()*gc[0]/(abs(ga[0])*abs(gc[0]))
        coeffs[k] += z
        term = (z*hhat[k]).real
        full_mass += omega
        full_sign += term
        assert abs(term) <= omega*D*(1+1e-12)

        # Menus determined solely by the two actually read rows. Search enough
        # deterministic independent candidate offsets to exercise both one-
        # and two-column capture, with a real p-divisible late step.
        for step in (SCALE**3, p*SCALE**3):
            for j in range(8):
                bottom = min(v[0] for v in cols)
                a = cols[(abs(k)//p+j) % len(cols)][0]
                W = 1 + (max(v[0] for v in cols)-bottom)//step
                # Tiny pair-conditioned window and a wide double-capture control.
                for length in (1,W):
                    offset = a if length == 1 else bottom - (bottom-a) % step
                    length0 = length if length == 1 else length+1
                    hit = int(ap_contains(offset,step,length0,y[0])) + int(ap_contains(offset,step,length0,yy[0]))
                    masks[(step,j,length,hit,"mass")] += omega
                    masks[(step,j,length,hit,"signed")] += term
                    # Translate the true score of each root by the constant
                    # of the shifted pure cubic f(w)=(w+3)^3+5.
                    shifted_y = sum((z-3+3)**3+5 for z in y[1])
                    assert ap_contains(offset+10,step,length0,shifted_y) == ap_contains(offset,step,length0,y[0])
    assert minimum_imag > 1e-4 and abs(full_sign) <= D*full_mass
    direct = sum(w*sum(u*exp(-2j*pi*k*t) for k,u in coeffs.items()).real
                 for (t,_),w in zip(grid,H))
    assert isclose(full_sign,direct,rel_tol=1e-11,abs_tol=1e-14*D*full_mass)
    budgets = {(s,j,W) for s,j,W,_,_ in masks}
    saw_selective = saw_double = False
    for s,j,W in budgets:
        for hit in (0,1,2):
            mass = masks[(s,j,W,hit,"mass")]
            removed = masks[(s,j,W,hit,"signed")]
            assert abs(removed) <= D*mass*(1+1e-12)
            if s % p == 0 and W == 1 and hit == 1 and mass > 0 and mass < full_mass:
                saw_selective = True
            if W > 1 and hit == 2 and mass > 0:
                saw_double = True
        assert isclose(sum(masks[(s,j,W,h,"mass")] for h in (0,1,2)), full_mass, rel_tol=1e-11)
        assert isclose(sum(masks[(s,j,W,h,"signed")] for h in (0,1,2)), full_sign, rel_tol=1e-11)
    assert saw_selective and saw_double
    print(dict(n=n, prime=p, c=c, retainedRows=len(rows), retainedColumns=len(cols),
               actualOrderedPrivateRectangles=len(rects), earlyLabels=early,
               fixedNativeEdges=marked_edges, fixedNativeEdgesPruned=marked_removed,
               fixedNativePrunedFourierWeight=lost_active,
               nativeLateMaskVersions=len(budgets), localDilationChecks=local,
               removedRoots=len(cut), unmodifiedFourierMass=D,
               nonrealEdgeRatio=minimum_imag, signedWeight=full_sign, rectangleWeight=full_mass))


if __name__ == "__main__":
    main()
