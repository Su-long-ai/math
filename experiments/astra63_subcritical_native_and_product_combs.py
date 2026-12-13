"""Exact-support and finite-field calibrations. No finite test proves a power bound."""
from collections import Counter, defaultdict
from cmath import exp
from itertools import product
from math import pi


def e(t):
    return exp(2j * pi * t)


def sum_counts(values, k):
    return Counter(map(sum, product(values, repeat=k)))


def direct_product_comb():
    p, q = 2, 3
    D, C = p**4 * q**4, p**3 * q**3
    S = [x**3 for x in (0, 1, 2, 6)]
    theta, d = 2 / 19, 1 / 17
    pairs = sum_counts(S, 2)
    c4 = Counter()
    for x, u in pairs.items():
        for y, v in pairs.items():
            c4[x - y] += u * v
    coeff = defaultdict(complex)
    for x, u in c4.items():
        for y, v in c4.items():
            coeff[x + y] += u * v * e(d * y)
    assert any(n and n % C == 0 and abs(c) > 1e-6 for n, c in coeff.items())
    assert all(n == 0 or n % D for n in coeff)

    def peak(z):
        return abs(sum(e(z * s) for s in S))**4

    U = {}
    for a, b in product(range(p), range(q)):
        z = theta + a / p**4 + b / q**4
        exact = sum(c * e(z * n) for n, c in coeff.items() if n % C == 0)
        direct = sum(peak(z + j / C) * peak(z + j / C + d) for j in range(C)) / C
        assert abs(exact - direct) < 5e-7, (a, b, exact, direct)
        U[a, b] = direct
    assert abs(sum(U.values()) / (p * q) - coeff[0]) < 5e-7
    support = {n // C % (p * q) for n in coeff if n % C == 0}
    assert U[0, 0] <= len(support) * (coeff[0].real + 5e-7)
    return len(U)


def conditional_receiver():
    cases = 0
    for p, T in ((7, (0, 1, 2, 3)), (11, (0, 1, 4, 7, 9)), (13, (0, 2, 3, 5, 8))):
        j = 3
        joint = defaultdict(Counter)
        for tt in product(T, repeat=j):
            u, v, w = tuple(sum(x**k for x in tt) % p for k in (1, 2, 3))
            joint[u, v][w] += 1
        mass = len(T)**j
        conditional_coll = sum(sum(c*c for c in fibre.values()) / sum(fibre.values())
                               for fibre in joint.values()) / mass
        weights = []
        for b in range(p):
            rb = sum(abs(sum(c * e(b*w/p) for w, c in fibre.items()))**2 / sum(fibre.values())
                     for fibre in joint.values()) / mass
            maximum = max(abs(sum(e((a*x+c*x*x+b*x**3)/p) for x in T)/len(T))**(2*j)
                          for a, c in product(range(p), repeat=2))
            assert maximum <= rb + 1e-9
            weights.append(rb)
        assert abs(sum(weights) - p * conditional_coll) < 1e-9

        for x, y in product(T, repeat=2):
            d, s = (x-y) % p, (x+y) % p
            w, v = (x**3-y**3) % p, (x*x-y*y) % p
            assert (4*d*w-d**4-3*v*v) % p == 0
            assert (4*w-d**3-3*s*s*d) % p == 0
            cases += 1
    return cases


def genuine_carry():
    cases = 0
    for p, r, u, v, w in product((5, 7, 11), range(4), range(4), range(4), range(4)):
        f = lambda x: 2*x**3 + 3*x*x + 5*x + 7
        a, L, B = 2, 6*r*r+6*r+5, 6*r+3
        x = r + p*(u+p*v+p*p*w)
        lower = f(r) + p*L*u + p*p*(L*v+B*u*u)
        upper = p**3*(a*u**3+2*B*u*v+L*w)
        assert (f(x) - lower - upper) % p**4 == 0
        cases += 1
    for p in (7, 11, 17):
        for u, b in product(range(p), repeat=2):
            if (4*u+1) % p:
                v = -3*u**3*pow(4*u+1, -1, p) % p
                assert b*(3*u**3+4*u*v+v) % p == 0
    return cases



def genuine_mixed_single_slot():
    S = [x**3+x for x in range(5)]
    p0 = 7
    d, eta = 3/19, 5/72
    coeff = defaultdict(complex)
    old_cells = defaultdict(list)
    tuples = list(product(S, repeat=4))
    for P in tuples:
        old_cells[sum(P), (P[0]+P[1])%p0].append(P)
    for words in old_cells.values():
        for P, Q in product(words, repeat=2):
            delta = P[3]-Q[3]
            lag = P[2]+P[3]-Q[2]-Q[3]
            coeff[delta] += e(d*lag)
    exact = sum(c*e(eta*delta) for delta,c in coeff.items())
    assert len([delta for delta,c in coeff.items() if delta and abs(c)>1e-6]) > 10
    N = 4 * max(S) + 1
    direct, unmarked = 0.0, 0.0
    for j in range(N):
        v = j/N
        head = defaultdict(complex)
        for x,y in product(S, repeat=2):
            head[(x+y)%p0] += e(v*(x+y))
        tail = (abs(sum(e((v+d)*x) for x in S))
                * abs(sum(e((v+d+eta)*x) for x in S)))**2
        direct += sum(abs(c)**2 for c in head.values())*tail/N
        unmarked += abs(sum(e(v*x) for x in S))**4 * tail/N
    assert abs(exact-direct) < 1e-6
    assert direct >= unmarked/p0 - 1e-6
    assert abs(exact.imag) < 1e-6 and exact.real>1
    return sum(len(words)**2 for words in old_cells.values())


print("Genuine marked octets at real d and mixed single-slot eta:", genuine_mixed_single_slot())
print("Exact product-comb bottom cells:", direct_product_comb())
print("Finite-field row identities and conditional Cauchy:", conditional_receiver())
print("Exact p^4 Taylor carries:", genuine_carry())
