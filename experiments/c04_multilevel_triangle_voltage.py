#!/usr/bin/env python3
"""Regression for C04 checkpoint 16: multi-level triangle voltage.

For general integral cubics and small physical chords, verify the exact
determinant factorization

  Phi12 + Phi23 + Phi31
    = det(X,J,1) det(J,W,1)
      / ((J1-J2)(J2-J3)(J3-J1)),

where
  Phi_ij = (Wi-Wj)(Xi-Xj)/(Ji-Jj).

Only clean triples with distinct gaps are tested.
"""

from fractions import Fraction
from itertools import combinations, product


def P(x, coeffs):
    a, b, c, d = coeffs
    return ((a*x + b)*x + c)*x + d


def chord(x, y, coeffs):
    return (x, x-y, P(x, coeffs)-P(y, coeffs))


def det3(rows):
    (a,b,c),(d,e,f),(g,h,i) = rows
    return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)


def phi(c1, c2):
    x1,j1,w1 = c1
    x2,j2,w2 = c2
    assert j1 != j2
    return Fraction((w1-w2)*(x1-x2), j1-j2)


def holonomy(c1, c2, c3):
    return phi(c1,c2) + phi(c2,c3) + phi(c3,c1)


def factorized(c1,c2,c3):
    x1,j1,w1 = c1
    x2,j2,w2 = c2
    x3,j3,w3 = c3
    A = det3(((x1,j1,1),(x2,j2,1),(x3,j3,1)))
    B = det3(((j1,w1,1),(j2,w2,1),(j3,w3,1)))
    den = (j1-j2)*(j2-j3)*(j3-j1)
    return Fraction(A*B, den), A, B


def check(coeffs, box=5):
    chords = [
        chord(x,y,coeffs)
        for x,y in product(range(1,box+1), repeat=2)
        if x != y
    ]
    tested = 0
    nonzero = 0
    for c1,c2,c3 in combinations(chords,3):
        js = {c1[1],c2[1],c3[1]}
        if len(js) < 3:
            continue
        H = holonomy(c1,c2,c3)
        R,A,B = factorized(c1,c2,c3)
        assert H == R
        assert (H == 0) == (A == 0 or B == 0)
        tested += 1
        nonzero += (H != 0)
    return tested, nonzero


if __name__ == "__main__":
    cubics = [
        (1,0,0,0),
        (1,2,-3,5),
        (2,-1,4,7),
    ]
    for coeffs in cubics:
        tested, nonzero = check(coeffs)
        print(
            f"coeffs={coeffs}: tested={tested} "
            f"nonzero_holonomy={nonzero}"
        )
    print("C04 multi-level triangle voltage regression: PASS")
