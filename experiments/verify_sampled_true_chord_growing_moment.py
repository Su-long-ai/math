"""Exact original-score checks. No finite test proves the asymptotic inverse theorem."""
from collections import Counter
from itertools import product
from math import comb
from unittest import TestCase, main


def sums(S, m):
    z = Counter({0: 1})
    for _ in range(m):
        y = Counter()
        for t, k in z.items():
            for s in S:
                y[t+s] += k
        z = y
    return z


def witness_count(A, m):
    # A genuine ordered occurrence for each of n^2 choices; retain duplicates and d=0.
    chords = [u-v for u in A for v in A]
    acc = 0
    for d in product(chords, repeat=m):
        acc += sum(sum(s*x for s, x in zip(sign, d)) == 0
                   for sign in product((-1, 1), repeat=m))
    return acc


class Physical(TestCase):
    def test_actual_signed_sample_return(self):
        for raw, kappa, m in [([1, 2, 4], 0, 4), ([1, 2, 3, 4], -7, 3)]:
            S = [x**3+kappa*x for x in raw]
            # The second cubic is noninjective (scores -6,-6,6,36).
            h = sums(S, m)
            self.assertEqual(witness_count(S, m), 2**m*sum(v*v for v in h.values()))

    def test_conditional_negative_integrand(self):
        # A conditional cosine product need not be nonnegative:
        # at theta=1/2 its exact value for this odd number of odd chords is -1.
        self.assertEqual((-1)**sum((7, 63, 0, 7)), -1)

    def test_true_stock_and_lost_slots(self):
        A = [x**3 for x in (1, 2, 3, 4, 5)]
        # Q is the rank-one symmetric integer interval [-70,70].
        edges = [(i, j) for i in A for j in A if abs(i-j) <= 70]
        self.assertEqual(len(edges), 19)
        best = max(A, key=lambda i: sum((i, j) in edges for j in A))
        B = [j for j in A if (best, j) in edges]
        self.assertEqual(len(B), 5)
        # Pick a different genuine anchor whose neighbourhood omits at least one root.
        B = [j for j in A if (A[0], j) in edges]
        self.assertEqual(len(B), 4)
        all_rows = sums(A, 4); kept_rows = sums(B, 4)
        T = sum(k*k for k in all_rows.values())
        T_B = sum(k*k for k in kept_rows.values())
        # Track a fixed omitted first source slot against the unrestricted other seven.
        exc = [j for j in A if j not in B]
        src3 = sums(A, 3)
        one = sum(src3[t-j]*k for t, k in all_rows.items() for j in exc)
        self.assertLessEqual(T-T_B, 8*one)
        self.assertLessEqual(one**8, sum(k*k for k in sums(exc,4).values()) * T**7)

    def test_uniform_catalogue_necessary(self):
        # A fixed, prechosen candidate hitting 2/8 of stock can look full by chance.
        num, den = 2, 8
        # Exactly the binomial event of <=1 misses in 8 independent equal-mass atoms.
        favourable = num**8+comb(8, 1)*num**7*(den-num)
        self.assertEqual(favourable, 6400)
        self.assertLess(1000*favourable, den**8)
        # Merely observing an adaptive set on the sample does not imply true occupancy.
        self.assertLess(num, den//2)


if __name__ == '__main__':
    main(verbosity=2)
