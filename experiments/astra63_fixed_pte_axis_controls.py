"""Finite controls for the true-mask/prime-grid note, not PTE certification."""
from collections import Counter
from itertools import combinations_with_replacement, product
from math import cos, pi, sin
from cmath import exp
from random import Random


def e(x):
    return exp(2j * pi * x)


def score(points, k):
    return Counter(tuple(map(sum, zip(*word))) for word in combinations_with_replacement(points, k))


def signed(sums):
    return {
        (u1 - u2, b1 - b2, z1 - z2)
        for (u1, b1, z1), (u2, b2, z2) in product(sums, repeat=2)
    }


def coarsen(sums, p):
    residues = Counter()
    for point, count in sums.items():
        residues[tuple(x % p for x in point)] += count
    return residues


def energy(sums):
    return sum(x * x for x in sums.values())


def synthetic_controls():
    rng = Random(632025)
    n, L, Q = 9, 81, 3241
    first = rng.sample(range(1, L + 1), n)
    third = rng.sample(range(1, L + 1), n)
    digits = [rng.randint(1, L) for _ in range(n)]
    points = [(u, r + Q * z, z) for u, r, z in zip(first, digits, third)]
    folds = score(points, 4)
    diffs = signed(folds)
    assert not any(u == b == 0 and z != 0 for u, b, z in diffs)
    b_axis = {b for u, b, z in diffs if u == z == 0}
    z_values = {z for u, b, z in diffs}
    # p exceeds all unwrapped u,z,r differences, but not the encoded b span.
    p = 503
    residues = coarsen(folds, p)
    assert energy(residues) == energy(folds)
    assert not any(x and x % p == 0 for x in b_axis | z_values)
    assert max(abs(b) for _, b, _ in diffs) > p
    domains = [i / 257 for i in range(258)]
    chart_vals = [
        abs(sum(e(-gamma * b / Q + gamma * z) for _, b, z in points))
        for gamma in domains
    ]
    assert min(chart_vals) >= n * cos(2 * pi * L / Q) - 1e-9
    print(f"synthetic finite: {len(diffs)} signed words, axis {len(b_axis)},")
    print(f"  exact/mod-{p} moment {energy(folds)}/{energy(residues)},")
    print(f"  {len(domains)} ridge samples, min modulus {min(chart_vals):.7f}/{n}")


def true_cube_controls():
    # Genuine 3-cube: opposite parities have equal first/second, cubic changes.
    base, steps = 3, (5, 13, 29)
    vertices = {
        bits: base + sum(i * j for i, j in zip(bits, steps))
        for bits in product((0, 1), repeat=3)
    }
    a, b, c, d = 3, -2, 5, 7
    f = lambda x: a * x**3 + b * x**2 + c * x + d
    even = [x for bits, x in vertices.items() if sum(bits) % 2 == 0]
    odd = [x for bits, x in vertices.items() if sum(bits) % 2 == 1]
    assert sum(even) == sum(odd)
    assert sum(x*x for x in even) == sum(x*x for x in odd)
    delta = sum(map(f, odd)) - sum(map(f, even))
    assert delta == 6 * a * steps[0] * steps[1] * steps[2]
    # Group by the periodic texture base. Compare exact geometric orthogonality
    # to direct numerical integration on a small equally spaced grid.
    roots = tuple(vertices.values())
    for q in (17, 41, 83):
        r = 59
        def offsets(t):
            return ((t*t + 3*t + 1) / (r*r), ((t*t*t) % (r+7)) / (r+7))
        direct = 0
        reduced = 0j
        for t in range(r):
            alpha, beta = offsets(t)
            for j in range(q):
                gamma = (j + t/r) / q
                direct += abs(sum(e(alpha*x + beta*x*x + gamma*f(x)) for x in roots))**2
            for x,y in product(roots, repeat=2):
                dz = f(x) - f(y)
                if dz % q == 0:
                    reduced += e(alpha*(x-y) + beta*(x*x-y*y) + t*dz/(r*q))
        periodic_cap = sum((f(x)-f(y)) % q == 0 for x,y in product(roots, repeat=2))
        direct /= q*r
        reduced /= r
        assert abs(direct - reduced) < 1e-6
        assert direct <= periodic_cap + 1e-6
        print(f"true cubic texture q={q}: mean square {direct:.7f}, alias cap {periodic_cap}")
    # Affine rather than periodic: exact pair integrals over the full real period.
    # Sample offsets (possibly large) are fixed, and no square prefactor is changed.
    best = 0.0
    for alpha, beta in ((0,0), (137.25,-81.5),(-39.75,13.125),(0,-1/3241)):
        joined = sum(
            (1 if (v := f(x)-f(y)+alpha*(x-y)+beta*(x*x-y*y)) == 0
             else e(v/2)*sin(pi*v)/(pi*v))
            for x,y in product(roots, repeat=2)
        )
        assert abs(joined.imag) < 1e-7
        best = max(best, joined.real)
    # A numerical calibration on these profiles; not a theorem about all ridges.
    assert best < len(roots)**2/2
    print(f"genuine fourth-order delta {delta}; 4 true affine ridge means, max {best:.7f}")



def coarse_vertical_controls():
    """Theorem 10: audit exact widths and source-wise weighted caps only."""
    roots = (-29, -18, -4, 1, 5, 9, 19, 31)
    multiplicity = (3, 2, 1, 4, 2, 3, 2, 1)

    def f(x):
        return 3*x**3 - 7*x*x + 5*x - 31

    def word_fibres(values, t):
        # Preserve full ordered positive probability weights.
        tab = Counter({(0, 0, 0): 1})
        for _ in range(t):
            new_tab = Counter()
            for (h, q, v), weight in tab.items():
                for x, a, c in zip(roots, multiplicity, values):
                    new_tab[h+x, q+x*x, v+c] += weight*a
            tab = new_tab
        fibres = {}
        for (h, q, v), weight in tab.items():
            fibres.setdefault((h, q), Counter())[v] = weight
        return fibres

    checks = 0
    for t, width in product((3, 4, 5), (1, 27, 140, 2100)):
        real = word_fibres(tuple(map(f, roots)), t)
        coarse = word_fibres(tuple(f(x)//width for x in roots), t)
        assert real.keys() == coarse.keys()
        real_delta = Counter()
        for label, fibre in real.items():
            assert sum(fibre.values()) == sum(coarse[label].values())
            for (v1, a), (v2, b) in product(fibre.items(), repeat=2):
                real_delta[v1-v2] += a*b
        a_t = sum(c*c for row in coarse.values() for c in row.values())
        b_t = sum(sum(row.values())**2 for row in coarse.values())
        # Coarse collisions imply equal lower and |real difference| <= t W.
        assert a_t <= sum(c for v, c in real_delta.items() if abs(v) <= t*width)
        budget = 2*t+3
        adaptive = 0
        for label, fibre in real.items():
            cr = coarse[label]
            c_row = sum(c*c for c in cr.values())
            total = sum(fibre.values())
            diff = Counter()
            for (v1, a), (v2, b) in product(fibre.items(), repeat=2):
                diff[v1-v2] += a*b
            # One W-sized interval per true fixed lower fibre, arbitrary shift.
            fixed = max(sum(v for s,v in diff.items() if d <= s <= d+width) for d in diff)
            assert fixed <= budget*c_row
            # Interval may also depend on the full source word (even stronger).
            target = max(sum(v for s,v in fibre.items() if d <= s <= d+width) for d in fibre)
            adaptive += total*target
            assert target*target <= budget*c_row
            # Individual floor carries for a genuine word are in [0, t(W-1)].
            for v in fibre:
                assert any(0 <= v - width*c <= t*(width-1) for c in cr)
            checks += 1
        assert adaptive*adaptive <= budget*b_t*a_t
    print(f"coarse score width, exact lower fibres and weighted interval bounds: {checks} checks")


def modular_coarse_controls():
    """Check signed full vectors and torsion-lower projections remain distinct."""
    roots = (-29, -18, -4, 1, 5, 9, 19, 31)

    def f(x):
        return 3*x**3 - 7*x*x + 5*x - 31

    tested = 0
    for t, d, ratio in product((3, 4), (1, 2, 3), (1, 5)):
        D = d**3
        W = ratio*D
        full = Counter()
        fibres = {}
        f_caps = set()
        for word in product(roots, repeat=t):
            u = sum(word)
            v = sum(x*x//D for x in word)
            exact_square = sum(x*x for x in word)
            score = sum(map(f, word))
            q = sum(f(x)//W for x in word)
            r = sum(f(x)%D for x in word)
            full[u,v,q,r] += 1
            row = fibres.setdefault((u,v,r%D), Counter())
            row[score] += 1
            assert score% D == r% D
            assert 0 <= exact_square-D*v <= t*(D-1)
            assert 0 <= score-W*q <= t*(W-1)
            if v == 0:
                f_caps.add(score)
        expected = sum(a*b for row in fibres.values()
                       for (v1,a), (v2,b) in product(row.items(), repeat=2)
                       if abs(v1-v2) <= W)
        a_t = sum(c*c for c in full.values())
        # O(t) coarse shifts and O(t) actual residue-sum shifts in one coset.
        assert expected <= (2*t+3)*(2*t+1)*a_t
        b_t = sum(sum(c.values())**2 for c in fibres.values())
        mod_returns = Counter()
        for (u,v,q,r), count in full.items():
            mod_returns[u,v,r%D] += count
        assert b_t == sum(c*c for c in mod_returns.values())
        tested += len(fibres)
    print(f"true modular bridge score/remainder versus lower return: {tested} fibres")



def shallow_chord_carry_controls():
    """Finite checks for exact same-row pooling and the shallow Fourier list input."""
    a_f, b_f, c_f = 3, -5, 7
    def f(x):
        return a_f*x**3+b_f*x*x+c_f*x+18

    checked = 0
    for p in (17, 23, 31):
        modulus = p*p
        rows = {}
        for r in range(p):
            rows[r] = tuple(((k*k+3*k+r) % p) + p*((r+3*k) % p)
                            for k in (0,1,2,3))
        roots = [r+p*t for r,vals in rows.items() for t in vals]
        global_pairs = Counter()
        correct = 0
        for r, ts in rows.items():
            assert len({t%p for t in ts}) == len(ts)
            pairs = Counter((s+t)%p for s,t in product(ts, repeat=2))
            correct += sum(c*c for c in pairs.values())
            pair_list = []
            for s,t in product(ts, repeat=2):
                x,y=r+p*s,r+p*t
                S1,S2,Sf=x+y,x*x+y*y,f(x)+f(y)
                global_pairs[S1%modulus] += 1
                pair_list.append((S1,S2,Sf))
            for T,S in product(pair_list, repeat=2):
                u,v,w=(ra-la for ra,la in zip(T,S))
                if not u%modulus:
                    assert not v%modulus and not w%modulus
                    j,z,score=u//modulus,v//modulus,w//modulus
                    assert (score-(3*a_f*r+b_f)*z-(c_f-3*a_f*r*r)*j)%p==0
                    checked += 1
            phase = {t:e((r+t*t)/(17*p)) for t in ts}
            fourier = [
                abs(sum(phase[t]*e(k*(t%p)/p) for t in ts))**2-len(ts)
                for k in range(p)
            ]
            signed = {}
            for t,s in product(ts, repeat=2):
                if t!=s:
                    h=(t-s)%p
                    signed[h]=signed.get(h,0j)+phase[t]*phase[s].conjugate()
            exact = p*sum(abs(v)**2 for v in signed.values())
            assert abs(sum(v*v for v in fourier)-exact)<1e-7
            assert exact<=p*sum(c*c for c in pairs.values())+1e-7
        assert correct == sum(c*c for c in global_pairs.values())
        values = [sum(e((a*x)%modulus/modulus) for x in roots) for a in range(modulus)]
        pooled = sum(abs(sum(values[(a+b*p)%modulus]*values[(a-b*p)%modulus]
                             for b in range(p)))**2 for a in range(modulus))/(p**4)
        assert abs(pooled-correct)<1e-6
    print(f"shallow chord pooling and exact same-r p² carry: {checked} checks")


def quantitative_chord_start_controls():
    """Finite readback controls for §80; not a test of asymptotic constants."""
    from fractions import Fraction

    controls = 0
    for roots in ((-7, -3, 1, 4, 9), (3, 6, 8, 11, 18, 25), (0, 2, 4, 6, 8)):
        def f(x):
            return 3*x**3-5*x*x+7*x+18

        n = len(roots)
        atoms = tuple((x, f(x)) for x in roots)
        folds = [Counter({(0, 0): 1})]
        for j in range(1, 17):
            result = Counter()
            for (u, v), freq in folds[-1].items():
                for x, y in atoms:
                    result[u+x, v+y] += freq
            assert sum(result.values()) == n**j
            folds.append(result)

        probabilities = [
            Fraction(sum(c*c for c in ftab.values()), n**(2*j))
            for j, ftab in enumerate(folds)
        ]
        for j in range(1, 16):
            assert probabilities[j+1] <= probabilities[j]
            assert probabilities[j]**2 <= probabilities[j-1]*probabilities[j+1]
            if 2*j <= 16:
                mass = Fraction(max(folds[2*j].values()), n**(2*j))
                assert mass <= probabilities[j]
            controls += 1
        for u in range(1, 5):
            # Additive energy of the *weighted* 2u positive-fold law.
            lhs = Fraction(sum(c*c for c in folds[4*u].values()), n**(8*u))
            rho = lhs / probabilities[u]
            assert 0 < rho <= 1
            assert lhs == probabilities[4*u]
            raw = Counter()
            for (x, _), count in folds[4*u].items():
                raw[x] += count
            assert sum(c*c for c in raw.values()) >= sum(c*c for c in folds[4*u].values())
            controls += 1

        G = {(x-y, f(x)-f(y)) for x,y in product(roots, repeat=2) if x>y}
        G2 = {(h+k, v+w) for (h,v),(k,w) in product(G, repeat=2)}
        Z4 = {v-w for (h,v),(k,w) in product(G2, repeat=2) if h==k}
        G3 = {(h+k, v+w) for (h,v),(k,w) in product(G2, G)}
        G3mG2 = {(h-k, v-w) for (h,v),(k,w) in product(G3, G2)}
        E5 = {(h-k, v-w) for (h,v),(k,w) in product(folds[5], repeat=2)}
        assert G3mG2 <= E5
        distinct_h = {h for h,_ in G}
        assert len(G3mG2) >= len(distinct_h)*len(Z4)
        controls += 2

        # At γ=b/4 and α=a/4 the Gaussian-integer arithmetic is exact:
        # Cauchy on *actual raw fold rows*, not the projected support
        # after discarding the vertical or the weights.
        unit = ((1,0), (0,1), (-1,0), (0,-1))
        for j, b in product((2,3), range(4)):
            rows = {}
            for word in product(range(n), repeat=j):
                h = sum(atoms[i][0] for i in word)
                v = sum(atoms[i][1] for i in word)
                r, s = unit[(b*v+sum(word)) % 4]
                ar, ai = rows.get(h,(0,0))
                rows[h] = ar+r, ai+s
            joint_energy = sum(r*r+s*s for r,s in rows.values())
            for a in range(4):
                zr, zi = 0,0
                for h,(r,s) in rows.items():
                    yr, yi = unit[a*h % 4]
                    zr += r*yr-s*yi
                    zi += r*yi+s*yr
                assert zr*zr+zi*zi <= len(rows)*joint_energy
                controls += 1

    # Check the manipulation of the abstract recurrence using exact
    # rationals; these are illustrative scale values, not fitted constants.
    for U in (32,128,512):
        E = U**4
        L = U*E
        C = 5
        theta = Fraction(C,C+1)
        d = Fraction(3*L)
        J = 0
        while theta**J*L > E:
            step = (C*E+C*d)/(C+1)
            assert step == theta*d + theta*E
            d = step
            J += 1
        assert d <= (3+C)*E
        controls += 1
    print(f"quantitative joint start: {controls} exact moment, support, and Cauchy checks")


def fixed_joint_shift_controls():
    """Exact six-word after same integer translation / rational x² tilt."""
    roots = (-6, -1, 0, 4, 11)
    N = len(roots)
    a, b, c, d = 3,-5,7,18
    k = 6

    def f(x):
        return a*x**3+b*x*x+c*x+d

    tab = Counter({(0,0,0):1})
    for _ in range(k):
        new = Counter()
        for (h,j,v), w in tab.items():
            for x in roots:
                new[h+x,j+x*x,v+f(x)] += w
        tab = new
    assert sum(tab.values()) == N**k
    lower = {}
    for (h,j,v),w in tab.items():
        lower.setdefault(h,[]).append((j,v,w))
    true_defects = Counter()
    for row in lower.values():
        for (j,v,w),(j1,v1,w1) in product(row, repeat=2):
            true_defects[j-j1,v-v1] += w*w1
    exact = true_defects[0,0]
    assert max(true_defects.values()) == exact
    applied = 0
    for t in (-85,-4,-1,0,1,6,21,238):
        pairs = Counter()
        roots1 = [x+t for x in roots]
        for word in combinations_with_replacement(roots1, k):
            # Use the actual ordered multiplicity, not an equal-weight multiset.
            from math import factorial, prod
            mult = factorial(k)//prod(factorial(m) for m in Counter(word).values())
            pairs[sum(word),sum(map(f,word))] += mult
        no_tilt = sum(w for (j,v),w in true_defects.items() if v+3*a*t*j==0)
        assert no_tilt == sum(v*v for v in pairs.values())
        applied += no_tilt-exact
    assert applied <= sum(true_defects.values())-exact
    checks = 8
    for u,v in ((1,2),(1,39),(-3,89),(39,1111),(-17,165),(999,1001)):
        tilted = Counter()
        for (h,j,w),c1 in tab.items():
            tilted[h,u*j+v*w] += c1
        actual = sum(z*z for z in tilted.values())
        eligible = {(j,w) for j,w in true_defects if u*j+v*w==0}
        assert sum(true_defects[s] for s in eligible) == actual
        assert all(j%v == 0 for j,_ in eligible)
        assert actual <= (1+2*k*max(x*x for x in roots)//v)*exact
        checks += 1
    print(f"fixed-six translation and reduced rational tilt: {checks} exact controls")


if __name__ == "__main__":
    synthetic_controls()
    true_cube_controls()
    coarse_vertical_controls()
    modular_coarse_controls()
    shallow_chord_carry_controls()
    quantitative_chord_start_controls()
    fixed_joint_shift_controls()
