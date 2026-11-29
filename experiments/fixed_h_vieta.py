"""Check the nonlinear fixed-(h, ell) counterexample; standard library only."""

from itertools import combinations_with_replacement


def endpoints(s, j):
    return (j*j - s*s + s*j, j*j - s*s - s*j,
            j*j - 4*s*s - 2*s*j, j*j - 4*s*s + 2*s*j)


def check(s):
    # The four-block identities hold for every positive s; Sidon uses odd primes.
    m = 1000*s*s
    auxiliary = {1 + 2*s*i + (i*i % s) for i in range(s)}
    pair_sums = {u + v for u, v in combinations_with_replacement(auxiliary, 2)}
    assert len(auxiliary) == s and len(pair_sums) == s*(s+1)//2
    support = set(auxiliary)
    previous_resultant = 0
    for j in range(24*s, 25*s+1):
        a, b, c, d = endpoints(s, j)
        support.update((a, b, c, d))
        assert len({a, b, c, d}) == 4 and 1 <= min(a, b, c, d)
        assert max(a, b, c, d) <= 671*s*s < m
        h, q, ell = a+b-c-d, a*a+b*b-c*c-d*d, a**3+b**3-c**3-d**3
        assert (h, q, ell) == (6*s*s, 6*s*s*(j*j-5*s*s), 126*s**6)
        assert min(abs(a-c), abs(a-d), abs(b-c), abs(b-d)) >= 21*s*s
        resultant = (a-c)*(a-d)*(b-c)*(b-d)
        assert resultant == 9*s**4*(j*j-s*s)*(j*j-9*s*s)
        assert resultant > previous_resultant
        previous_resultant = resultant
        for u, v in ((a-c, b-d), (a-d, b-c), (a+b, -c-d)):
            assert u+v == h and u**3+v**3 != 4*ell
    assert s <= len(support) <= 5*s+4
    print(f"s={s}  M={m}  |A|={len(support)}  blocks={s+1}"
          f"  |2A-2A|>={len(pair_sums)}  OK")


if __name__ == "__main__":
    assert endpoints(1, 24) == (599, 551, 524, 620)
    for prime in (3, 7, 31, 101):
        check(prime)
