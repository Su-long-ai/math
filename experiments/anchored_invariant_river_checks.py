"""Exact checks for an anchored invariant river. Integer example, not a bank."""
from fractions import Fraction as F
from math import prod
from sympy import factorint

k, d, h = 2, 5, 17


def J(x):
    w = F(x**3 + k*x - d, 3*x)
    return w*((w-k)**2+k*x*x)


def DL(a, b):
    ab = a*b
    return (ab**2*(a*a+b*b-a*b+3*k)-ab*(a+b)*d+d*d,
            (ab*(a+b)+d)*(a*a+a*b+b*b)+3*k*ab*(a+b))


def mod(x, p):
    return x.numerator*pow(x.denominator, -1, p) % p


bank = list(range(-25, 0))+list(range(1, 26))
anchors = [1, 4, 6, 9, 13, 18, 21, 24]
Jvals = [J(x) for x in bank]
bound = 2*max(abs(j.numerator) for j in Jvals)*max(j.denominator for j in Jvals)
edges = []
for a in anchors:
    D, L = DL(h, a)
    assert (27*h**3*a**3)*(J(h)-J(a)) == (h-a)*D*L
    for kind, v, other in [('D', D, L), ('L', L, D)]:
        eligible = []
        for p, e in factorint(abs(v)).items():
            p = int(p)
            if e % 2 == 0 or 6*h*a*other*(h-a) % p == 0:
                continue
            if any(j.denominator%p == 0 for j in [J(h)]+[J(w) for w in anchors]):
                continue
            if any(mod(J(w)-J(a), p) == 0 for w in anchors if w != a):
                continue
            assert mod(J(h)-J(a), p) == 0
            eligible.append(p)
        if eligible:
            edges.append((a, kind, max(eligible)))
primes = [p for _, _, p in edges]
assert len(set(primes)) == len(primes) and prod(primes) > bound
compatible = set(j for j in Jvals if all(j.denominator%p and
                 mod(j-J(a), p) == 0 for a, _, p in edges))
assert compatible == {J(h)}
print(f'{len(edges)} private prime tags; product > {bound}; recovered J({h})={J(h)}')
