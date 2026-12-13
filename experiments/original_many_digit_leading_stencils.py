"""Finite controls for rich dilates, homogeneous score digits and cubes."""
from collections import Counter
from itertools import product
from math import factorial, isqrt, prod


def prime(n):
    return n > 1 and all(n % k for k in range(2, isqrt(n) + 1))


def ctr(a, p):
    return (a + p//2) % p - p//2


def parameters():
    p, D, a, K = 1017857, 256, 3976, 7
    assert prime(p) and p == D*a+1
    assert all(pow(1+D*s, (p-1)//2, p) == 1 for s in range(1, K+1))
    return p, D, a, K


def square_root(a, p):
    return next(i for i in range(1, p) if i*i % p == a)


def charts():
    p, D, a, K = parameters()
    b, w = 1+p*a, D-p
    ms = []
    tests = 0
    for s in range(1, K+1):
        z = 1+s*D
        assert (ctr(z, p), ctr(z*a, p)) == (1+s*D, a-s)
        t = square_root(z, p)
        L = b+w*s
        assert L == (1+s*D)+p*(a-s)
        ms.append(L)
        for dirs in [(1, 1, 1, 1, 1, 1), (-1, 1, 1, 1, 2, -1),
                     (2, 2, 1, 1, 1, 1)]:
            base = sum(-h for h in dirs if h < 0)
            dx = d2 = df = 0
            for mask in range(1 << 6):
                n = base+sum(h for i, h in enumerate(dirs) if mask >> i & 1)
                j = t*n % p
                x = (j*j % p)+p*(a*j*j % p)
                assert x == L*n*n
                sign = (-1)**(6-mask.bit_count())
                dx += sign*x
                d2 += sign*x**2
                df += sign*(3*x**3-7*x*x+9*x-10)
            assert dx == d2 == 0
            assert df == 3*factorial(6)*L**3*prod(dirs)
            assert df % abs(L)**3 == 0 and df != 0
            tests += 1
    print('PASS simultaneous true digits', (p, D, a), 'cubes', tests)

    return ms


def short_basis(ws, R):
    # Greedy maximal set without a nonzero relation of height 2R.
    k = 2*R
    basis, rels = [], {}
    for w in ws:
        hit = None
        for v in product(range(-k, k+1), repeat=len(basis)):
            delta = sum(b**3*j for b, j in zip(basis, v))
            if delta % w**3 == 0 and 1 <= delta // w**3 <= k:
                hit = (delta // w**3, v)
                break
        if hit:
            rels[w] = hit
        else:
            basis.append(w)
    for w in basis:
        rels[w] = (1, tuple(int(b == w) for b in basis))
    for w, (j, v) in rels.items():
        read = sum(b**3*u for b, u in zip(basis, v))
        assert 1 <= j <= k and read % j == 0 and read//j == w**3
    words = {sum(b**3*t for b, t in zip(basis, v))
             for v in product(range(-R, R+1), repeat=len(basis))}
    assert len(words) == (2*R+1)**len(basis)
    return len(basis), max(j for j, v in rels.values())


def leading_basis(ws):
    assert short_basis([2, 3, 1], 4)[1] > 1
    # x -> x^3 on a seven-term arithmetic progression has fourth difference 0.
    size, denom = short_basis(ws[:5], 3)
    assert size == 4
    # All seven need not be spanned by those four at the SAME height.
    # A greedy short-relation basis is not a vector-space basis.
    whole, j = short_basis(ws, 3)
    assert whole >= size
    print('PASS short basis and integral sublattice', size, denom, whole, j)


def recurrence_carry():
    # Actual sparse Veronese image, three formal coordinates on two parameters.
    p, height = 109, 14
    assert prime(p)
    for d in (1, 2, 3):
        slope = (1, p**2, p**5)
        cohorts = {}
        for u, v in product(range(p), repeat=2):
            h = (u**d % p, (u**(d-1)*v) % p, v**d % p)
            L = sum(a*b for a, b in zip(slope, h))
            for t in range(1, p):
                w = tuple(ctr(t**d*b, p) for b in h)
                if max(map(abs, w)) > height:
                    continue
                c = tuple((t**d*b-a)//p for a, b in zip(w, h))
                new = sum(a*b for a, b in zip(slope, w))
                assert new == t**d*L-p*sum(a*b for a, b in zip(slope, c))
                slot = cohorts.setdefault((t, c), {})
                assert slot.setdefault(new, L) == L
                break
        assert len(cohorts) > 1
        print('PASS real top carries', d, len(cohorts),
              'largest injective group', max(map(len, cohorts.values())))


def two_parameter():
    # A dense two-parameter image in a three-coordinate proper subspace.
    # h=(u^2+v^2,2uv,(u+v)^2), Jacobian 4(u^2-v^2).
    # p as in the one-parameter search: force a 7-step actual non-axis line
    # of values in the image, then test lifts along distinct field directions.
    p, D, a, K = parameters()
    squares = {i*i % p: i for i in range((p+1)//2)}
    # Use (u-v)^2=4 and (u+v)^2=4*beta_s.
    # Canonical reps of the three homogeneous outputs are (2z+2,2z-2,4z).
    slopes = []
    controls = 0
    for s in range(1, K+1):
        z = 1+s*D
        u, v = (squares[z]+1) % p, (squares[z]-1) % p
        assert u*v % p != 0 and (u*u-v*v) % p != 0
        h = ((u*u+v*v) % p, (2*u*v) % p, ((u+v)**2) % p)
        assert h == (2*z+2, 2*z-2, 4*z)
        # Gapped, sparse physical places, not a full interval of labels.
        L = h[0]+p**2*h[1]+p**4*h[2]
        slopes.append(L)
        for dirs in [(1, 1, 1, 1, 1, 1), (1, 1, -1, -1, 1, 1)]:
            base = sum(-h for h in dirs if h < 0)
            delta = 0
            for mask in range(64):
                n = base+sum(h for i, h in enumerate(dirs) if mask >> i & 1)
                x, y = n*u % p, n*v % p
                root = ((x*x+y*y) % p)+p**2*((2*x*y) % p)+p**4*((x+y)**2 % p)
                assert root == L*n*n
                delta += (-1)**mask.bit_count()*root**3
            assert delta == factorial(6)*L**3*prod(dirs)
            controls += 1
    assert len({b-a for a, b in zip(slopes, slopes[1:])}) == 1
    print('PASS true multi-parameter leading plane', controls, 'cubes')


def projection_controls():
    # Cancellation mod p need not mean physical collapse.
    for p in (71, 127, 257):
        # 2*[v] - [2v] has only two labels. Enlarging one coefficient by p
        # preserves the zero field slope and makes all actual labels distinct.
        small = {2*i - (2*i % p) for i in range(p)}
        large = {(2+p)*i - (2*i % p) for i in range(p)}
        assert len(small) == 2 and len(large) == p
        assert ((2+p)-2) % p == 0
    print('PASS field-cancelled large and small physical alphabets')


def fifth_scale():
    for p in (7, 13, 19, 31):
        # x=[j], j nonzero: true fifth-scale lower control, not an excess.
        y = [i**3 for i in range(1, p)]
        n = len(y)
        pairs = Counter(a+b for a in y for b in y)
        four = Counter()
        for a, ca in pairs.items():
            for b, cb in pairs.items():
                four[a+b] += ca*cb
        t8 = sum(c*c for c in four.values())
        assert 4*t8 >= n**5 and len(four) <= 4*n**3
        print('PASS true fifth control', n, t8, len(four))


if __name__ == '__main__':
    leading_basis(charts())
    recurrence_carry()
    two_parameter()
    projection_controls()
    fifth_scale()
