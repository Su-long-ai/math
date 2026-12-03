#!/usr/bin/env python3
"""Representative exact-score Sidon regression for literal integer-h CRT books.

The broader C08 in-session exhaustive scan of the p=251,N=433 candidate
corpus found 3245 canonical books (distinct q-columns); every one had
nonzero exact upper-score difference multiplicity exactly 1.

This durable regression hard-codes the largest independent representatives
K=8,7,6,6,6 already used by the two-port batch test and verifies the same
integer phenomenon.  It is evidence only, not an asymptotic theorem.
"""

from collections import Counter

BOOKS = [
    [
        (91,350,276,331),(7,89,96,238),(106,227,124,291),(18,108,34,246),
        (2,225,142,281),(164,228,214,272),(174,198,79,297),(224,234,49,335),
    ],
    [
        (136,420,252,426),(21,155,179,245),(213,307,3,381),(12,280,90,336),
        (162,190,9,303),(40,134,92,264),(215,265,146,348),
    ],
    [
        (223,302,184,332),(79,350,242,322),(282,343,36,406),
        (23,60,78,158),(7,56,104,148),(106,146,72,201),
    ],
    [
        (54,232,225,237),(88,201,135,264),(87,246,173,282),
        (170,420,287,407),(153,361,212,376),(73,196,42,271),
    ],
    [
        (66,412,52,408),(13,152,38,109),(69,132,45,72),
        (46,143,4,95),(62,148,50,106),(174,186,22,212),
    ],
]


def exact_scores(book):
    return [x**3+w**3 for x,w,y,z in book]


def energy(scores):
    r = Counter(b-a for a in scores for b in scores)
    return sum(v*v for v in r.values()), r


def main():
    expected = {8:120, 7:91, 6:66}
    for book in BOOKS:
        S = exact_scores(book)
        K = len(S)
        E,r = energy(S)

        nonzero_max = max(v for d,v in r.items() if d)
        assert nonzero_max == 1
        assert E == expected[K]
        assert E == K*K + K*(K-1)

        print("K",K,"energy",E,"nonzero_diff_max",nonzero_max)

    print("literal_integer_h_exact_score_sidon_representatives=PASS")


if __name__ == "__main__":
    main()
