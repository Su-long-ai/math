#!/usr/bin/env python3
"""Finite regression for the A03 direct two-resultant-difference six-fibre theorem."""

from collections import Counter
from itertools import combinations, permutations


def sp(U):
    x,w = U
    return x+w, x*w


def resultant(U,V):
    x,w = U
    y,z = V
    return (x-y)*(x-z)*(w-y)*(w-z)


def good_outer_triple(U0,U1,U2):
    s0,p0 = sp(U0)
    s1,p1 = sp(U1)
    s2,p2 = sp(U2)

    a1 = p0-p1
    a2 = p0-p2
    d1 = s0-s1
    d2 = s0-s2

    Delta = a1*d2-a2*d1
    if Delta == 0:
        return False

    e1 = d1*(s0+s1)-2*a1
    e2 = d2*(s0+s2)-2*a2

    # L_i(r)=-d_i*r+e_i.
    # A common zero can only occur when both d_i are nonzero and
    # d1*e2=d2*e1.
    if d1 != 0 and d2 != 0 and d1*e2 == d2*e1:
        return False

    return True


def check(A):
    outer = list(combinations(A,2))
    inner = [(y,z) for y in A for z in A if y != z]

    checked = 0
    max_fibre = 0

    for U0,U1,U2 in permutations(outer,3):
        if not good_outer_triple(U0,U1,U2):
            continue

        cnt = Counter()
        for V in inner:
            R0 = resultant(U0,V)
            R1 = resultant(U1,V)
            R2 = resultant(U2,V)
            cnt[(R0-R1,R0-R2)] += 1

        m = max(cnt.values(), default=0)
        assert m <= 6, (U0,U1,U2,m)
        max_fibre = max(max_fibre,m)
        checked += 1

    return checked,max_fibre


def main():
    for A in [
        list(range(1,7)),
        [1,2,4,7,11,16],
    ]:
        print(A, check(A))
    print("A03 direct two-resultant six-fibre regression: PASS")


if __name__ == "__main__":
    main()
