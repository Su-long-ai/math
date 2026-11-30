"""Exact finite checks of the inert local complete sums and dual divisibility."""
from collections import Counter
from itertools import product
from math import prod


def convolve(left: Counter[int], right: Counter[int], q: int) -> Counter[int]:
    result: Counter[int] = Counter()
    for x, nx in left.items():
        for y, ny in right.items():
            result[(x + y) % q] += nx * ny
    return result


def complete_first_gap(q: int, units: bool) -> Counter[int]:
    roots = list(range(1 if units else 0, q))
    pair = Counter((x**3-y**3) % q for x in roots for y in roots)
    suffix = convolve(convolve(pair, pair, q), pair, q)
    return Counter({
        t: sum(suffix[(y**3-x**3) % q] for x in roots for y in roots
               if (x-y) % q == t)
        for t in range(q)
    })


def check_local_fourier() -> None:
    for q in (5, 11, 17, 23, 29):
        full = complete_first_gap(q, False)
        assert list(full.values()) == [q**6] * q
        unit = complete_first_gap(q, True)
        assert len({unit[b] for b in range(1, q)}) == 1
        assert sum(unit.values()) == ((q-1)**8+q-1)//q
        assert unit[0]-unit[1] == ((q-1)**6+q*(q-1)-1)//q
        pairs = Counter((x**3-y**3) % q for x in range(1,q) for y in range(1,q))
        assert all((q-1)*pairs[d] == (q-1)*(q-2) for d in range(1,q))
        unrestricted = convolve(pairs, pairs, q)
        assert all(unrestricted[d] == ((q-1)**4-1)//q for d in range(1,q))


def check_prime_powers() -> None:
    for q in (5, 11, 17):
        for exponent in (2, 3):
            m = q**exponent
            step = m//q
            for a, b in ((1,0),(2,q),(1,3*q)):
                for x in range(1, step):
                    if x % q == 0:
                        continue
                    phases = [(a*(x+step*t)**3+b*(x+step*t))%m for t in range(q)]
                    assert len(set(phases)) == q
                    assert len({r % step for r in phases}) == 1


def check_dual_product() -> None:
    for q in (5, 11, 17, 23, 29):
        roots = ((1+q)**3, (1+2*q)**3) + tuple((q*q*2**i)**3 for i in range(6))
        factors = [roots[0]+sum(sign*r for sign,r in zip(signs,roots[1:]))
                   for signs in product((-1,1), repeat=7)]
        assert all(factors)
        assert sum(f%q==0 for f in factors) == 64
        assert prod(factors) % q**64 == 0


if __name__ == "__main__":
    check_local_fourier()
    check_prime_powers()
    check_dual_product()
    print("Verified exact complete inert Fourier coefficients, prime-power cancellation, and marked dual valuations.")
