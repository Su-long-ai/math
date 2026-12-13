"""Finite sanity checks only. No simulated entropy or asymptotic inferences."""
from collections import Counter
from itertools import product
from math import factorial, prod


def center(a, p):
    return (a+p//2) % p - p//2


def add(a, b, t=1):
    return tuple(x+t*y for x, y in zip(a, b))


def mul(a, t):
    return tuple(t*x for x in a)


def G(x):
    return x, x*x, 5*x**3-2*x*x+7*x-19


def rolled_pairs():
    # The degree-two joint leading digit has <=p readings on p^2 inputs.
    p, H = 29, 3
    A = list(product(range(p), repeat=2))
    D = lambda u: (u[0] % p, u[1] % p, (u[0]**2+u[1]**2) % p)
    X = lambda u: sum(x*w for x, w in zip(D(u), (1, p, p**3)))
    assert len({X(a) for a in A}) == p*p
    assert len({D(a)[2] for a in A}) <= p
    U = {a for a in A if (a[0]+3*a[1]) % 7 not in (0, 1)}
    interior = {a for a in U if min(min(x, p-x) for x in D(a)) >= 3}
    incoming = Counter()
    charged = passes = good = 0
    for a in interior:
        for b in interior:
            if b == a:
                continue
            h = tuple(center(x-y, p) for x, y in zip(b, a))
            if max(map(abs, h)) > 2:
                continue
            v = center(2*sum(x*d for x, d in zip(a, h)), p)
            w = center(sum(d*d for d in h), p)
            if abs(v) > 4 or abs(w) > 2:
                continue
            good += 1
            count = 0
            no_wrap = True
            for z in range(-H, H+1):
                at = tuple(t % p for t in add(a, h, z))
                expect = add(add(D(a), (*h, v), z), (0, 0, w), z*z)
                assert all((x-y) % p == 0 for x, y in zip(D(at), expect))
                no_wrap &= D(at) == expect
                count += at in U
            passes += no_wrap
            if count > H+2:
                continue
            charged += 1
            for t in range(H):
                at = tuple(s % p for s in add(a, h, t))
                new_v = center(2*sum(x*d for x, d in zip(at, h)), p)
                assert new_v == center(v+2*t*w, p)
                assert abs(new_v) <= 4+2*t*2
                incoming[at, h] += 1
    assert 0 < passes < good and 0 < charged <= good
    assert sum(incoming.values()) == H*charged
    assert max(incoming.values()) <= H+2
    print('PASS sparse two-index chart: pairs, no-wrap, sparse', good, passes, charged)


def sumvec(values):
    z = (0, 0, 0)
    for a in values:
        z = add(z, a)
    return z


def poly_g(x):
    def conv(a, b):
        z = [0]*(len(a)+len(b)-1)
        for i, b1 in enumerate(a):
            for j, b2 in enumerate(b):
                z[i+j] += b1*b2
        return z
    y = conv(x, x)
    t = conv(x, y)
    x += [0]*(len(t)-len(x))
    y += [0]*(len(t)-len(y))
    return [(a, b, 5*c-2*b+7*a-19*(j == 0))
            for j, (a, b, c) in enumerate(zip(x, y, t))]


def diff(z, hs, deg):
    return sum((-1)**(len(hs)-sum(e)) *
               (z+sum(i*h for i, h in zip(e, hs)))**deg
               for e in product((0, 1), repeat=len(hs)))


def true_lists():
    # Quadratic top of x reads only u^2+v^2. Both lower digits matter.
    p, H = 65537, 16
    D = lambda u, v: u % p+p*(v % p)+p**3*((u*u+v*v) % p)
    x = lambda z: D(73+2*z, 79+z)
    c = poly_g([x(0), 2+p+p**3*(4*73+2*79), p**3*5])
    assert len(c) == 7
    for z in range(-H, H+1):
        assert G(x(z)) == sumvec(mul(b, z**j) for j, b in enumerate(c))
    assert sumvec(c[1:]) == add(G(x(1)), G(x(0)), -1)
    occupied = {z for z in range(-H, H+1) if z not in (-16, 13)}
    words, shifts = {}, {}
    # Tiny exact lists retaining actual vectors (not just formal labels).
    for j in range(6, 0, -1):
        cubes = []
        for hs in product((1, 2), repeat=j):
            for z in range(-H, H+1-sum(hs)):
                verts = [(z+sum(h*k for h, k in zip(hs, e)), (-1)**(j-sum(e)))
                         for e in product((0, 1), repeat=j)]
                if not all(w in occupied for w, _ in verts):
                    continue
                actual = sumvec(mul(G(x(w)), s) for w, s in verts)
                labels = {l: diff(z, hs, l) for l in range(j, 7)}
                assert labels[j] == factorial(j)*prod(hs)
                assert actual == sumvec(mul(c[l], u) for l, u in labels.items())
                cubes.append((labels, actual))
        assert cubes
        shift = (0, 0, 0)
        nums = [len(cubes)]
        for l in range(j+1, 7):
            best = Counter(a-L[l] for L, _ in cubes for a in words[l]).most_common(1)[0][0]
            shift = add(shift, add(shifts[l], mul(c[l], best)), -1)
            cubes = [(L, add(vec, words[l][L[l]+best], -1))
                     for L, vec in cubes if L[l]+best in words[l]]
            nums.append(len(cubes))
        words[j] = {L[j]: vec for L, vec in cubes}
        shifts[j] = shift
        assert all(vec == add(shift, mul(c[j], e)) for e, vec in words[j].items())
        assert words[j]
        print('PASS descending exact lists', j, nums, len(words[j]))
    # Simultaneous independent translates, with integer offsets.
    T = set(range(1, H+1))
    offset = {}
    for j in range(1, 7):
        offset[j] = Counter(a-t for t in T for a in words[j]).most_common(1)[0][0]
        T = {t for t in T if t+offset[j] in words[j]}
    assert T
    vec = sumvec(add(shifts[j], mul(c[j], offset[j])) for j in range(1, 7))
    for t in T:
        assert sumvec(words[j][offset[j]+t] for j in range(1, 7)) == add(
            vec, mul(add(G(x(1)), G(x(0)), -1), t))
    print('PASS simultaneous shifted true secant lists', len(T))


def vertical():
    # Basis directions g(1)-g(0), ..., g(3)-g(0).
    B = [add(G(i), G(0), -1) for i in range(1, 4)]
    R = 12
    A = [{i for i in range(-R, R+1) if (i-j) % 7} for j in range(3)]
    project = lambda e: sumvec(mul(a, z) for a, z in zip(B, e))
    support = {project(e) for e in product(*A)}
    assert len(support) == prod(map(len, A))
    all_e = {e: project(e) for e in product(range(-2*R, 2*R+1), repeat=3)
             if e[0]+2*e[1]+3*e[2] == e[0]+4*e[1]+9*e[2] == 0}
    assert len(all_e) == 17 and all(g[:2] == (0, 0) for g in all_e.values())
    for j in (1, 2, 7):
        E = {e: v[2]//j for e, v in all_e.items() if v[2] % j == 0}
        assert len(E) == len(set(E.values()))
        # Find a largest simultaneous hit, not just an inclusion-maximal one.
        K, h = max((({e for e in E if all(z in a for z, a in zip(add(e, h), A))}, h)
                    for h in product(range(-3*R, 3*R+1), range(-3*R, 3*R+1), range(-3, 4))), key=lambda t: len(t[0]))
        assert len(K) >= 2
        points = {project(add(e, h)) for e in K}
        assert points <= support and len(points) == len(K)
        assert len({t[:2] for t in points}) == 1
        print('PASS actual vertical transfer: denominator, box, landed', j, len(E), len(K))


def fifth_scale():
    y = list(range(1, 31))
    pairs = Counter(u**3+v**3 for u in y for v in y)
    four = Counter()
    for u, a in pairs.items():
        for v, b in pairs.items():
            four[u+v] += a*b
    t8 = sum(k*k for k in four.values())
    assert t8 == 35720986 and t8*4 >= 30**5
    print('PASS true unmarked fifth-scale control', len(y), t8)


if __name__ == '__main__':
    rolled_pairs()
    true_lists()
    vertical()
    fifth_scale()
