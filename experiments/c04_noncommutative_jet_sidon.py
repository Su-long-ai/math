#!/usr/bin/env python3
"""Regression for C04 checkpoint 55.

Uses the finite Heisenberg group over F_p as a genuinely noncommutative
odd-order test group.  Verifies:
- the twisted equation x a x = b has a unique solution;
- greedy directed-Sidon extraction;
- nonidentity quotient uniqueness.
"""

from itertools import product
import random


P = 11


def invmod(a):
    return pow(a % P, P - 2, P)


# Heisenberg coordinates with law
# (x,y,z)*(u,v,w)=(x+u,y+v,z+w+x*v).
def mul(a, b):
    x, y, z = a
    u, v, w = b
    return ((x+u) % P, (y+v) % P, (z+w+x*v) % P)


def inv(a):
    x, y, z = a
    return ((-x) % P, (-y) % P, (-z+x*y) % P)


def quot(a, b):
    return mul(inv(a), b)


def square(a):
    return mul(a, a)


G = list(product(range(P), repeat=3))
sqrt_of = {}
for x in G:
    y = square(x)
    assert y not in sqrt_of
    sqrt_of[y] = x
assert len(sqrt_of) == len(G)


def solve_xax(a, b):
    s = sqrt_of[a]
    rhs = mul(mul(s, b), s)
    y = sqrt_of[rhs]
    return mul(mul(inv(s), y), inv(s))


random.seed(20261203)
for _ in range(100):
    a = random.choice(G)
    x = random.choice(G)
    b = mul(mul(x, a), x)
    sol = solve_xax(a, b)
    assert sol == x


def is_directed_sidon(S):
    seen = {}
    for i, a in enumerate(S):
        for j, b in enumerate(S):
            if i == j:
                continue
            q = quot(a, b)
            if q in seen:
                return False
            seen[q] = (i, j)
    return True


def greedy_sidon(A):
    S = []
    for x in A:
        T = S + [x]
        if is_directed_sidon(T):
            S.append(x)
    return S


for _ in range(50):
    A = random.sample(G, 60)
    S = greedy_sidon(A)
    assert is_directed_sidon(S)
    # The theorem only needs a constant times N^(1/3); at N=60, >=3 is ample.
    assert len(S) >= 3

print("PASS: noncommutative odd-group Sidon and twisted-square regression")
