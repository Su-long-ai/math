"""Finite signed-integer regression for pure prime-power chord accounting."""

from collections import Counter, defaultdict
from itertools import product
from math import isqrt


def mul(left, right):
    a, b = left
    c, d = right
    return a*c-b*d, a*d+b*c-b*d


def power(element, exponent):
    out = (1, 0)
    for _ in range(exponent):
        out = mul(out, element)
    return out


def norm(element):
    a, b = element
    return a*a-a*b+b*b


def val(value, prime):
    assert value
    out = 0
    while value % prime == 0:
        value //= prime
        out += 1
    return out


def split_fixture(exponent):
    # Norm of 3 + omega is 7; use its actual e-th power, not a congruent label.
    a, minus_b = power((3, 1), exponent)
    b = -minus_b
    assert a**3-b**3 == 7**exponent * (a-b)
    assert (a-b) % 7
    return a, b


def check_cases(base, primes, exponent):
    pairs = [(x, y) for x, y in product(sorted(base), repeat=2) if x != y]
    scores = Counter(x**3-y**3 for x, y in pairs)
    bank = {p: defaultdict(list) for p in primes}
    classes = Counter()
    gamma_cache = {}
    for p in primes:
        for x, y in pairs:
            delta = x**3-y**3
            if delta % (p**exponent):
                continue
            s = delta // p**exponent
            bank[p][s].append((x,y))
            if (6*s) % p == 0:
                classes['bad_prime'] += 1
                continue
            j = min(val(t, p) for t in (x, y) if t)
            a,b = x//p**j,y//p**j
            e = exponent-3*j
            assert a**3-b**3 == p**e*s
            if e == 0:
                classes['residual_zero'] += 1
                if a == 0 or b == 0:
                    classes['residual_zero_endpoint_zero'] += 1
                continue
            t = a-b
            nrm = norm((a, -b))
            assert t*nrm == p**e*s
            if t % p == 0:
                classes['deep_raw_gap'] += 1
                assert nrm % p and t % p**e == 0 and s % (t//p**e) == 0
                assert nrm == s//(t//p**e)
                continue
            assert p % 3 == 1 and s % t == 0
            classes['split_prime_to_gap'] += 1
            # Produce and check an exact integral gamma in some prime orientation.
            rep = gamma_cache.get((p,e,a,b))
            if rep is None:
                R = 2*isqrt(p)+2
                for z,w in product(range(-R,R+1), repeat=2):
                    if norm((z,w)) != p:
                        continue
                    X,Y = power((z,w),e)
                    num_u = a*(X-Y)-b*Y
                    num_v = -a*Y-b*X
                    den = norm((X,Y))
                    if num_u % den or num_v % den:
                        continue
                    rep = ((num_u//den,num_v//den),(z,w))
                    break
            assert rep is not None
            gamma_cache[p,e,a,b] = rep
            gamma, pi = rep
            assert norm(gamma) == s//t and norm(pi) == p
            physical = mul(gamma,power(pi,e))
            assert physical == (a,-b) and sum(physical) == t
    divided = Counter()
    graph = Counter()
    for p,slices in bank.items():
        for s,word in slices.items():
            assert len(word) == scores[p**exponent*s]
            divided[s] += len(word)
            if s % p and p > 3 and exponent % 3 == 0:
                j = exponent//3
                for x,y in word:
                    if x % p**j == y % p**j == 0:
                        graph[x//p**j,y//p**j] += 1
    full_overlap = sum(v*v for v in divided.values())
    dilated = {p:Counter({p**exponent*d:m for d,m in scores.items()}) for p in primes}
    off_diag = 0
    for p in primes:
        for q in primes:
            measured = sum(mp*dilated[q][z] for z,mp in dilated[p].items())
            if p == q:
                assert measured == sum(m*m for m in scores.values())
            else:
                inventory = sum(len(word)*len(bank[q].get(s, ())) for s,word in bank[p].items())
                assert measured == inventory
                off_diag += measured
    assert off_diag <= full_overlap
    if exponent % 3 == 0:
        assert graph[2,1] >= 2 and graph[1,0] >= 2
    assert classes['split_prime_to_gap'] and classes['deep_raw_gap'] and classes['bad_prime']
    print(dict(exponent=exponent, n=len(base), classes=dict(classes),
               normalized_chords=len(divided), inventory_square=full_overlap,
               exact_dilated_off_diagonal=off_diag))


if __name__ == '__main__':
    primes = (2,3,5,7,11,13,19,31)
    for k in (2,3,5,6,8,9):
        a,b = split_fixture(k)
        signed_base = set(range(-40,41)) | {a,b,-a,-b,1,1+5**k,1+3**k}
        if k % 3 == 0:
            for p in (5,11,19):
                signed_base |= {p**(k//3),2*p**(k//3),-p**(k//3)}
        check_cases(signed_base,primes,k)
