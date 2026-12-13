"""Finite exact checks for simultaneous polynomial digit stencils."""
from collections import Counter
from itertools import product
from math import factorial, gcd, isqrt, prod


def prime(n):
    return n > 1 and all(n % k for k in range(2, isqrt(n) + 1))


def ctr(a, p):
    return (a + p//2) % p - p//2


def find():
    # Make the line v+s*w of leading vectors visibly non-parallel.
    # x(j)=[j^2]+p*[a*j^2], p=D*a+1, beta_s=1+sD.
    # Then v=(1,a), w=(D,-1). Search only in Actions.
    K = 7
    for D in (256, 512, 1024):
        for a in range(2501, 30000):
            p = D*a+1
            if not prime(p):
                continue
            w = D-p
            b = 1+p*a
            q = next((q for q in (5, 7, 11, 13, 17, 19, 23, 29, 31, 37)
                      if w % q == 0 and b % q), None)
            if q is None:
                continue
            if all(pow(1+D*s, (p-1)//2, p) == 1 for s in range(1, K+1)):
                return p, D, a, K, q
    raise AssertionError("no finite stencil")


def square_root(a, p):
    return next(i for i in range(1, p) if i*i % p == a)


def charts():
    p, D, a, K, q = find()
    b, w = 1+p*a, D-p
    assert w % q == 0 and b % q
    # q enters the leading (not constant) coefficient of the primitive line.
    g = gcd(b, w)
    assert (w//g) % q == 0 and gcd(b//g, q) == 1
    ms = []
    tests = 0
    for s in range(1, K+1):
        z = 1+s*D
        assert (ctr(z, p), ctr(z*a, p)) == (1+s*D, a-s)
        t = square_root(z, p)
        L = b+w*s
        assert L == (1+s*D)+p*(a-s)
        ms.append(abs(L)**3)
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
    print('PASS simultaneous true digits', (p, D, a, q), 'cubes', tests)

    # A product injection in which reductions and genuine gcd removal matter.
    # Use the same line. Each coefficient is large but unique modulo q^3.
    reps = [((k+1)**7 + 113)*q**3*ms[k % K]+k for k in range(9)]
    seen = set()
    wraps = 0
    for x, y, z in product(reps, repeat=3):
        values = [x+s*y+s*s*z for s in range(1, K+1)]
        code = tuple(t % m for t, m in zip(values, ms))
        wraps += sum(t >= m for t, m in zip(values, ms))
        assert code not in seen
        seen.add(code)
    assert wraps > 0 and len(seen) == len(reps)**3
    print('PASS physical leading stencil', len(seen), 'words', wraps, 'wraps')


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
    charts()
    projection_controls()
    fifth_scale()
