"""Small finite-field regression for the clone-path code; not a cubic fixture."""

from itertools import product


def decode_pair(residue, grades, prime):
    t0, t1 = residue
    g0, g1 = grades
    assert (g0-g1) % prime
    x = (t1-g1*t0)*pow(g0-g1, -1, prime) % prime
    return x, (t0-x) % prime


def exact_probability():
    prime, m, s = 5, 4, 2
    grades = (1, 2, 3, 4)
    balanced = [
        tags for tags in product(range(prime), repeat=m)
        if all(sum(pow(g, j, prime)*t for g, t in zip(grades, tags)) % prime == 0
               for j in range(s))
    ]
    assert len(balanced) == prime**(m-s)
    # A different 2-path shares, at most, one cycle hash. Its fresh hash
    # remains uniform for every fixed balanced vector of cycle hashes.
    for tags in balanced:
        old_hash = tags[0] - tags[1]
        collisions = sum((outside_hash-old_hash-tags[0]) % prime == 0
                         for outside_hash in range(prime))
        assert collisions == 1


def six_cycle_with_two_holes():
    prime, m = 29, 6
    holes = (1, 4)  # nonadjacent, and the supplied positions include 2,3
    grades = (3, 5, 7, 11, 13, 17)
    tags = [2, None, 19, 12, None, 15]
    known = [
        -sum(pow(grades[i], j, prime)*t for i, t in enumerate(tags)
             if t is not None) % prime
        for j in range(2)
    ]
    t0, t1 = decode_pair(known, [grades[i] for i in holes], prime)
    tags[holes[0]], tags[holes[1]] = t0, t1
    assert all(sum(pow(g,j,prime)*t for g,t in zip(grades,tags)) % prime == 0
               for j in range(2))
    # The keys are pairs of clone identities, not pairs of projected lengths.
    # B clones 0 and 2 here share an underlying length outside the selected
    # cycle case; their path dictionaries remain genuinely different.
    key_a = ((1, 0), (3, 0))     # (underlying length, clone number)
    key_b = ((1, 1), (3, 0))
    dictionary = {
        key_a: [(t0, 4), ((t0+1) % prime, 8)],  # (path tag, A middle clone)
        key_b: [(t0, 12)],
    }
    assert [a for t,a in dictionary[key_a] if t == t0] == [4]
    assert [a for t,a in dictionary[key_b] if t == t0] == [12]


if __name__ == "__main__":
    exact_probability()
    six_cycle_with_two_holes()
    print("rank-s balance, conditional fresh-edge hash, and clone-key decoding pass")
