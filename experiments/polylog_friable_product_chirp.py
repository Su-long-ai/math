#!/usr/bin/env python3
"""Exact finite checks for product-indexed chirps, not an energy proof."""

from collections import Counter, defaultdict
from functools import lru_cache
from itertools import product
from math import isqrt


def divisors(n):
    assert n > 0
    for d in range(1, isqrt(n) + 1):
        if n % d == 0:
            yield d
            if d*d < n:
                yield n // d


def decode(freq):
    assert freq
    sign = 1 if freq > 0 else -1
    for z in divisors(abs(freq)):
        for w in divisors(abs(freq) // z):
            rest = abs(freq) // (z*w)
            for total in divisors(rest):
                delta = sign * (rest // total)
                h = delta + z - w
                if (total + h) % 2 == 0 and abs(h) < total:
                    yield (total+h)//2, (total-h)//2, z, w


def check_one(stock):
    stock = tuple(stock)
    freq = defaultdict(list)
    for x, y, z, w in product(stock, repeat=4):
        n, s = z*w, z-w
        delta, total = x-y-s, x+y
        freq[n*delta*total].append((x, y, z, w))
        for a, b in ((n, 0), (1-3*n+5*n*n, 8*n-1), (0, -n)):
            phase = (a*x*x + (b-s*a)*x - a*y*y - (b+s*a)*y - s*b)
            assert phase == delta*(total*a+b)
    sums = Counter(x+w for x, w in product(stock, repeat=2))
    energy = sum(m*m for m in sums.values())
    assert len(freq.pop(0)) == energy
    for index, words in freq.items():
        recovered = {word for word in decode(index) if all(t in stock for t in word)}
        assert recovered == set(words)
    variance = sum(len(words)**2 for words in freq.values())
    largest = max(map(len, freq.values()))
    assert variance <= largest*(len(stock)**4-energy)
    return energy, len(freq), largest, variance


def check_blocks(stock, k):
    """Compare k-fold frequencies, integer packs, and exact product blocks."""
    top = max(stock)
    radix = 2 + 8*k*top**(4*k)
    atoms = Counter()
    for x, y, z, w in product(stock, repeat=4):
        delta = x-y-z+w
        if delta:
            atoms[z*w, delta*(x+y)] += 1
    vectors = {(n, c): tuple(c*n**j for j in range(2*k)) for n, c in atoms}
    ledger = {}
    counts = Counter()
    for words in product(atoms, repeat=k):
        by_n = Counter()
        multiplicity = 1
        for n, c in words:
            by_n[n] += c
            multiplicity *= atoms[n, c]
        nonzero = tuple(sorted((n, c) for n, c in by_n.items() if c))
        vector = tuple(map(sum, zip(*(vectors[word] for word in words))))
        packed = sum(c*radix**j for j, c in enumerate(vector))
        # A collision of two k-word packs must recover both lists exactly.
        assert ledger.setdefault(packed, (vector, nonzero)) == (vector, nonzero)
        counts[packed] += multiplicity
    assert sum(counts.values()) == sum(atoms.values())**k
    moment = sum(v*v for v in counts.values())
    # Upper by partitions and actual maximum last-pair multiplicity.
    factor_cap = max(Counter(z*w for z, w in product(stock, repeat=2)).values())
    last_cap = max(Counter((z, w, (x-y-z+w)*(x+y))
                           for x, y, z, w in product(stock, repeat=4)
                           if x-y-z+w).values())
    upper = (2*k)**(2*k) * factor_cap**(2*k) * last_cap**k * len(stock)**(4*k)
    assert sum(atoms.values())**k <= moment <= upper
    return k, len(atoms), len(counts), moment


@lru_cache(maxsize=None)
def q_num(height, residue, modulus):
    """modulus times Q_height(residue/modulus), exactly."""
    def cost(q):
        r = q*residue % modulus
        return q*modulus + height*min(r, modulus-r)
    # q=modulus has cost modulus**2.
    return min(cost(q) for q in range(1, modulus+1))


def height(scale, a, m):
    return q_num(scale, a % m, m)


def check_arcs():
    checked = 0
    for m in (7, 12, 17, 35, 47):
        for a, size, resolution in product(range(m), (3, 7, 16, 31), (3, 6, 17, 43)):
            points = sorted(t*a % m for t in range(-size, size+1))
            # Any densest closed arc may start at an actual point.
            hits = max(sum(((v-u) % m)*resolution <= m for v in points)
                       for u in set(points))
            r = height(size*resolution, a, m)
            assert hits*resolution*r <= 8*((size+resolution)*r+size*resolution*m)
            checked += 1
    return checked


def check_heights():
    checked = 0
    for m, size, scale in ((11, 4, 3), (12, 3, 13), (17, 5, 8)):
        for c0, c1, c2 in product(range(m), repeat=3):
            rhs = height(scale*size, c1, m)*height(scale*size**2, c2, m)
            for z in range(1, size+1):
                p = c0 + z*c1 + z*z*c2
                assert height(scale, c0, m)*m*m <= height(scale, p, m)*rhs
                assert height(size, p, m)*m <= (
                    2*height(size, p-z*c1, m)*height(size, p+z*c1, m))
                checked += 1
    return checked


def check_fejer():
    # Equality of phase histograms, hence of the two kernels at roots of unity.
    total = 0
    for modulus in (12, 19):
        for length in (2, 5, 8):
            for a, b in product(range(modulus), repeat=2):
                values = [(a*z*z+b*z-7) % modulus for z in (1, 2, 3, 4, 6, 8, 9)]
                lhs = Counter((u-v)*x % modulus
                              for x in values for u, v in product(range(length), repeat=2))
                rhs = Counter()
                for t in range(1-length, length):
                    for x in values:
                        rhs[t*x % modulus] += length-abs(t)
                assert lhs == rhs
                total += 1
    return total


if __name__ == "__main__":
    print("energy, frequencies, largest fibre, variance:",
          check_one((2, 3, 4, 5, 6, 8, 9, 10, 12)))
    print("dyadic:", check_one((14, 16, 18, 20, 22, 24)))
    for roots, order in (((1, 2, 3, 4, 6), 2), ((1, 2, 4), 3)):
        print("k, atoms, packed frequencies, centered moment:", check_blocks(roots, order))
    print("arc, height, Fejer checks:", check_arcs(), check_heights(), check_fejer())
