"""CI-only finite checks.  No prime-density claim is inferred from samples."""
from collections import Counter
from itertools import product
from math import gcd, lcm, isqrt


def ev(a, x):
    return sum(t*x**i for i, t in enumerate(a))


def multiply_linear(a, q, w):
    return [q*u + w*v for u, v in zip(a+[0], [0]+a)]


def divide_linear(a, q, w):
    b = []
    for x in a[:-1]:
        u, v = divmod(x - (w*b[-1] if b else 0), q)
        assert not v
        b.append(u)
    assert a[-1] == w*b[-1]
    return b


def injection(q, w, h):
    D = 4
    stencil = (-3, -2, -1, 1, 2, 3, 4, 5, 6, 7)
    g = gcd(q, w)
    a, b = q//g, w//g
    ds = [q + w*s for s in stencil]
    ms = [d//g for d in ds]
    assert min(ds) > 0 and gcd(a, b) == 1
    assert all((x-y) % gcd(u, v) == 0 for x, u in zip(stencil, ms)
               for y, v in zip(stencil, ms) if x != y)
    W = [(i - 3)*a**h + i*i for i in range(6)]
    assert len({x % a**h for x in W}) == len(W)
    # A coefficient difference never reaches the lcm after rational evaluation.
    bound = (max(W)-min(W))*sum(abs(b)**(D-1-i)*a**i for i in range(D))
    assert lcm(*ms) > bound
    outputs = set()
    carries = 0
    for U in product(W, repeat=D):
        values = [ev(U, s) for s in stencil]
        key = tuple(v % d**h for v, d in zip(values, ds))
        assert key not in outputs
        outputs.add(key)
        carries += sum(v != k for v, k in zip(values, key))
    assert carries
    # Exact h successive primitive factors; lowest nonzero coefficient carries a**h.
    V = [0, 2, -7, 3]
    for _ in range(h):
        V = multiply_linear(V, a, b)
    assert next(x for x in V if x) == 2*a**h
    for j in range(h, 0, -1):
        assert all(ev(V, s) % m**j == 0 for s, m in zip(stencil, ms))
        assert not sum(x*(-a)**i*b**(len(V)-1-i) for i, x in enumerate(V))
        V = divide_linear(V, a, b)
    assert V == [0, 2, -7, 3]
    print("injection check", "q,w,h,g", (q,w,h,g), "words", len(outputs), "carries", carries)


def primes(lo, hi):
    return [p for p in range(lo, hi+1) if p > 1 and all(p % j for j in range(2, isqrt(p)+1))]


def obstruction():
    # D=1 and only one evaluation: the representatives are distinct at q,
    # but their images agree at q+w.  This is not a sufficient stencil.
    q, w, h = 97, 6, 3
    W = [0, (q+w)**h]
    assert len({x % q**h for x in W}) == 2
    assert len({x % (q+w)**h for x in W}) == 1
    # An actual small-doubling set with an isolated prime-power collapse.
    p0 = 101
    Y = [i*p0**h for i in range(601)]
    assert len({u+v for u in Y for v in Y}) == 2*len(Y)-1
    bad = [p for p in primes(80, 160) if len({x % p**h for x in Y}) < len(Y)]
    assert bad == [p0]
    print("obstruction check", "short stencil collision", W, "bad prime", bad)


def actual():
    n = 32
    for c in (0, 2):
        S = [x**3+c*x for x in range(1,n+1)]
        Y = Counter(x+y for x in S for y in S)
        Z = Counter()
        for x, u in Y.items():
            for y, v in Y.items():
                Z[x+y] += u*v
        T = sum(z*z for z in Z.values())
        assert T * 5 >= n**5 and T * len(Z) >= n**8
        for h, lo in ((2,32),(3,10)):
            data = []
            for p in primes(lo,2*lo):
                q = p**h
                reps = {x % q: x for x in Y}
                ker = {x-y for x in Y for y in Y if (x-y) % q == 0}
                assert len({x+t for x in reps.values() for t in ker}) == len(reps)*len(ker)
                data.append((p, len(reps), len(ker)))
            print("fifth check", "linear", c, "T8", T, "power", h, "(p,image,kernel)", data)


if __name__ == "__main__":
    for info in [(10009, 1031, 2), (3*10009, -3*811, 3), (7*10009, 7*997, 4)]:
        injection(*info)
    obstruction()
    actual()
