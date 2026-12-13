"""Finite fixtures for the weighted true divisor ledger and CRT lift."""
from collections import Counter
from fractions import Fraction
from itertools import combinations
from math import comb, log, prod
from random import Random


def primes(n):
    return [a for a in range(2, n + 1) if all(a % p for p in range(2, int(a**0.5) + 1))]


def fold(A, k):
    out = {0}
    for _ in range(k):
        out = {a + b for a in out for b in A}
    return out


def push(A, q):
    out = Counter()
    for a, w in A.items():
        out[a % q] += w
    return out


def check_divisor(A, bank):
    diagonal = sum(w * w for w in A.values())
    upper = 0.0
    direct = 0.0
    for a, u in A.items():
        for b, v in A.items():
            if a == b:
                continue
            m = prod(q for q in bank if (a - b) % q == 0)
            assert (a - b) % m == 0 and m <= abs(a - b)
            upper += float(u * v) * log(abs(a - b))
            direct += float(u * v) * log(m)
    combined = sum(float(sum(w*w for w in push(A,q).values()) - diagonal) * log(q)
                   for q in bank)
    assert abs(combined - direct) < 1e-10 and combined <= upper + 1e-10
    return len(A) ** 2


def check_crt(A, q, q_next, k, ell):
    low = fold(A, k)
    low_rep = {x % q: x for x in low}
    assert len(low_rep) == q
    core = {x // q for x in fold(A, 2*k) if x % q == 0}
    high_rep = {x % q_next: x for x in fold(core, ell)}
    assert len(high_rep) == q_next
    combined = set()
    for c in range(q*q_next):
        v = low_rep[c % q]
        z = high_rep[((c-v)//q) % q_next]
        assert (v + q*z) % (q*q_next) == c
        combined.add(v+q*z)
    assert combined <= fold(A, k+2*k*ell)
    return len(combined)



def check_smooth_subproducts(roots, native):
    # Exact nonnegative weights from literal signed four-root totals.
    S = Counter(x**3+4*x for x in roots)
    pair = Counter()
    for a, wa in S.items():
        for b, wb in S.items():
            pair[a+b] += wa*wb
    weight = Counter()
    for a, wa in pair.items():
        for b, wb in pair.items():
            if a != b and (a-b) % native == 0:
                weight[(a-b)//native] += wa*wb
    bank = [5, 11, 17, 23, 29, 41, 47]
    count = 0
    for order in range(1, 5):
        subtotal = 0
        for ps in combinations(bank, order):
            q = prod(ps)
            subtotal += sum(w for t, w in weight.items() if t % q == 0)
            count += 1
        expected_total = sum(
            w * comb(sum(t % p == 0 for p in bank), order)
            for t, w in weight.items()
        )
        assert subtotal == expected_total
    return count


def main():
    rng = Random(31007)
    bank = primes(73)
    pairs = 0
    for i in range(20):
        roots = rng.sample(range(-45, 57), 11 + i % 8)
        for f in (lambda x: x**3, lambda x: -2*x**3 + x*x + 9*x + 4):
            # Actual two-score probability with its own nonuniform weights.
            C = Counter(f(x)+f(y) for x in roots for y in roots)
            A = {z: Fraction(c,len(roots)**2) for z,c in C.items()}
            pairs += check_divisor(A, bank)
    witnesses = 0
    for q,q_next in [(3,5), (5,7), (7,11), (11,13), (13,17)]:
        A = set(range(-q,q+1))|{-q*q_next,q*q_next}
        witnesses += check_crt(A, q, q_next, 1, (q_next+2)//3)
    # Weighted Fourier mixing: a concrete mass nonuniform at one letter.
    A = {0: Fraction(1, 2), 1: Fraction(1, 3), 4: Fraction(1, 6)}
    q = 13
    W = push(A,q)
    for _ in range(45):
        out = Counter()
        for x,u in W.items():
            for y,v in A.items():
                out[(x+y)%q] += u*v
        W = out
    assert len(W) == q and sum(W.values()) == 1
    assert max(abs(w-Fraction(1,q)) for w in W.values()) < Fraction(1,200)
    subsets = sum(check_smooth_subproducts(range(-12, 15), d) for d in (1, 7, 7**2))
    print(f"PASS: {pairs} original weighted integer pair records, {witnesses} actual CRT lifts, {subsets} smooth CRT subproduct ledgers")


if __name__ == "__main__":
    main()
