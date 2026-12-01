"""Exact slope/degree calculation for the stable affine-tail budget."""
from fractions import Fraction
from itertools import product


def verify(r):
    total = 9 - 3*r
    assert total > 0 and r*total == 6
    # A path from the root to the first zero coefficient; allowing
    # increasing edges cannot improve the bound. This regression
    # checks exact rational comparisons, not existence of a model.
    for e, leading in product(range(1,5), range(1,13)):
        a0 = Fraction(e*leading,r)
        if a0.denominator != 1:
            continue
        stack = [(a0.numerator,0)]
        best = {}
        while stack:
            a, length = stack.pop()
            if length >= best.get(a,10**9):
                continue
            best[a] = length
            if not a:
                assert Fraction(length,e) >= Fraction(leading,6)
                continue
            for step in range(1,total+1):
                if 0 <= a-step:
                    stack.append((a-step,length+1))
        assert Fraction(best[0],e) >= Fraction(leading,6)


if __name__ == "__main__":
    verify(1)
    verify(2)
    print("PASS: exact marked-tail score and degree denominator")
