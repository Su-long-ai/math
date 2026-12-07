from fractions import Fraction
from itertools import product


def bound(m, e, own):
    if not own:
        return 2 * m * e - 1
    return m if e == 1 else 2 * m * e - m - 1


def main():
    exponents = even_cases = odd_cases = 0
    for m in range(2, 16):
        d = 2*m + 1
        for loss in (0, 1):
            s = d-loss
            for k in range(1, s + 1):
                if s % k:
                    continue
                exponent = min(1, Fraction(2, k)) + Fraction(2*k, 3*s)
                assert (exponent > 1 + Fraction(2, 3*(d-1))) == (k == 2 and loss == 1)
                exponents += 1
        for e in product(range(1, d-2), repeat=4):
            if sum(e) > d:
                continue
            ordered = sorted(e)
            ei, ej = ordered[:2]
            assert ei+ej <= m
            assert bound(m, ei, True) >= m*ei and bound(m, ej, True) >= m*ej
            complement = d-ei-ej
            assert complement > m-1
            assert (max(e) == 1) or (ordered[-1] >= 2)
            for k in range(1, complement + 1):
                assert bound(m, k, False) >= m*k
                for p in range(m, 2*m-1):
                    assert complement > 2*m-1-p
                    assert bound(m, k, False)-p*k >= k
                assert (bound(m, k, False) > (2*m-1)*k) == (k >= 2)
            even_cases += 1
            eo = e[0]
            if min(e[1:]) < 2:
                continue
            ei, ej, ek = sorted(e[1:])
            p0 = 2*m-(m+2)//2
            assert 2*m-1-p0 == m//2
            assert bound(m, ei, True) >= p0*ei and bound(m, ej, True) >= p0*ej
            complement = d-ei-ej
            assert 3*complement >= d+2*eo
            assert complement > m//2
            for k in range(1, complement + 1):
                assert bound(m, k, False) >= p0*k
                for p in range(p0, 2*m-1):
                    assert complement > 2*m-1-p
                    assert bound(m, k, False)-p*k >= k
            assert bound(m, ek, False) > (2*m-1)*ek
            odd_cases += 1
    print(f"PASS: {exponents} exponent cases, {even_cases} even patterns, {odd_cases} one-odd patterns")


if __name__ == "__main__":
    main()
