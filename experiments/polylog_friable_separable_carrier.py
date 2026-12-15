"""Finite exact ledgers for separated reciprocal and signed cosine readings."""
from collections import Counter
from fractions import Fraction
from itertools import combinations
from math import gcd, log


def primes_up_to(y):
    return [p for p in range(2, y + 1)
            if all(p % d for d in range(2, int(p ** 0.5) + 1))]


def smooth(x, primes):
    for p in primes:
        while x % p == 0:
            x //= p
    return x == 1


def mark_bank(palette):
    return sorted({prod(combo) for length in range(1, len(palette) + 1)
                   for combo in combinations(palette, length)})


def prod(values):
    x = 1
    for v in values:
        x *= v
    return x


def fixed_charts(marks, t):
    output = {}
    for a in marks:
        for c in (2 ** j for j in range(1, t.bit_length())):
            if t // 2 < a * c <= t:
                output.setdefault(c, []).append(a)
    return output


def on_one_scale(t):
    primes = primes_up_to(int(log(t) ** 1.5))
    b = [x for x in range(t // 2 + 1, t + 1, 2) if smooth(x + 1, primes)]
    b = [x + 1 for x in b if x + 1 <= t]
    assert len(b) >= 2 and all(x % 2 == 0 and smooth(x, primes) for x in b)
    rd = Counter(x - y for x in b for y in b)
    eb = sum(v * v for v in rd.values())
    ap = fixed_charts(mark_bank(primes[1::2]), t)
    dp = fixed_charts(mark_bank(primes[2::2]), t)
    incidence_checks = 0
    decoder_checks = 0
    right_zeros = 0
    wrong_singular = 0
    shells = 0
    for c1, aa in ap.items():
        for c4, dd in dp.items():
            if not aa or not dd:
                continue
            for m in (1, 2, 5):
                one_right = Counter()
                one_shadow = Counter()
                two_right = {}
                two_flip = {}
                cos_diff = Counter()
                sine_product = Counter()
                true_energy = 0
                for a_mark in aa:
                    for d_mark in dd:
                        assert gcd(a_mark, d_mark) == 1
                        a, d = c1 * a_mark, c4 * d_mark
                        g = a - d
                        assert g and a + d > max(rd)
                        u, v = a_mark ** m, d_mark ** m
                        f = Fraction(1, u) - Fraction(1, v)
                        assert f
                        true_energy += rd[-g]
                        for h, mult in rd.items():
                            hp = h + g
                            hs = h - (a + d)
                            fr = hp * f
                            fs = hs * f
                            for hh, freq in ((hp, fr), (hs, fs)):
                                if hh:
                                    assert freq.numerator % (v - u) == 0
                                    denom = (u * v) // gcd(hh, u * v)
                                    assert freq.denominator == denom
                                    decoder_checks += 1
                            one_right[fr] += mult
                            one_shadow[fs] += mult
                            assert fs
                            if hp:
                                tag = (Fraction(hp, u), Fraction(hp, v))
                                rec = two_right.setdefault(tag, (a_mark, d_mark, h))
                                assert rec == (a_mark, d_mark, h)
                                assert (tag[0] / tag[1]) == Fraction(v, u)
                            else:
                                right_zeros += mult
                            # cos(gf) - cos((a+d)f), multiplied by 2.
                            cos_diff[(h + g) * f] += mult
                            cos_diff[(h - g) * f] += mult
                            cos_diff[(h + a + d) * f] -= mult
                            cos_diff[(h - a - d) * f] -= mult
                            # Directly expand four products from sin(af)sin(df).
                            for sign_a in (-1, 1):
                                for sign_d in (-1, 1):
                                    raw = (h + sign_a * a + sign_d * d) * f
                                    sine_product[raw] -= sign_a * sign_d * mult
                            if m == 1:
                                s, z = Fraction(hp, u), Fraction(h - g, v)
                                assert (s - 2 * c1) * a_mark == (z - 2 * c4) * d_mark
                                assert (s - z) - 2 * (c1 - c4) == fs
                                assert (s, z) != (0, 0)
                                if not s or not z:
                                    wrong_singular += 1
                                rec = two_flip.setdefault((s, z), (a_mark, d_mark, h))
                                assert rec == (a_mark, d_mark, h)
                            incidence_checks += 1
                assert one_right[Fraction(0)] == true_energy
                assert not one_shadow[Fraction(0)]
                assert cos_diff == sine_product
                assert cos_diff[Fraction(0)] == 2 * true_energy
                assert sum(rd.values()) == len(b) ** 2
                ss = sum(v * v for v in one_right.values()) - true_energy ** 2
                assert ss >= 0 and eb > 0
                shells += 1
    assert shells and incidence_checks and right_zeros
    return shells, incidence_checks, decoder_checks, right_zeros, wrong_singular


if __name__ == "__main__":
    totals = [0] * 5
    for t in (256, 1024, 8192):
        out = on_one_scale(t)
        print("separable carrier", t, *out)
        totals = [a + b for a, b in zip(totals, out)]
    print("PASS: finite charts, exact words, reduced decoder checks, "
          "protected pair weights, singular wrong-axis checks:", *totals)
