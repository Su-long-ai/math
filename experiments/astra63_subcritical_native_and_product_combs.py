"""Exact-support and finite-field calibrations. No finite test proves a power bound."""
from collections import Counter, defaultdict
from cmath import exp
from itertools import product
from random import Random
from math import cos, gcd, pi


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



def mixed_q_tilt_identity():
    cases = 0
    for p, Q in ((3, 5), (5, 7), (7, 11)):
        S = [s for s in range(Q) if s != Q//2]
        A = {s: (3*s*s+2*s+5) % (p*p) for s in S}
        f = lambda x: 2*x*x*x + 3*x*x + x
        for r, h, z, k in ((1, 1, 2, 0), (2, 1, 3, 1), (0, 1, 1, 0), (3, 0, 2, 1)):
            delta = f(r+p*h)-f(r)
            eps = f(z+p*k)-f(z)
            if delta % Q == 0 or eps % Q == 0:
                continue
            def w(s, d):
                return e(A[s]*d/p**3) if s in A else 0
            lhs = 0j
            for kap, mu, nu in product(range(Q), repeat=3):
                # In the raw p-row fourth correlation, the two cross labels
                # move by kap*eps and kap*delta, respectively.
                lhs += (w((nu+kap*eps) % Q, delta)*w(nu, delta).conjugate()
                        *w((mu+kap*delta) % Q, eps).conjugate()*w(mu, eps))/Q**3
            rhs = 0.0
            for lam in range(Q):
                q1 = sum(w(s, delta)*e(-lam*delta*s/Q) for s in range(Q))/Q
                q2 = sum(w(s, eps)*e(-lam*eps*s/Q) for s in range(Q))/Q
                rhs += abs(q1*q2)**2
            assert abs(lhs-rhs) < 1e-8, (p, Q, delta, eps, lhs, rhs)
            cases += 1
    return cases



def mixed_carry_obstruction():
    rng = Random(20261213)
    total, pure = 0, 0
    for p, Q in ((11, 1), (17, 2), (23, 3), (29, 15)):
        D, W = p**4 * Q, p**3 // 100
        f = lambda x: 2*x**3 + 3*x*x + x + 7
        df = lambda x: 6*x*x + 6*x + 1
        stock = [(x, f(x) % D) for x in range(1, p**3 + 1) if gcd(df(x), p*Q) == 1]
        best = (0, 0, {})
        for _ in range(96):
            u, a = rng.randrange(1, D), rng.randrange(D)
            if gcd(u, D) != 1:
                continue
            keep = {}
            for x, s in stock:
                if (u*s-a) % D < W:
                    keep.setdefault(s % (p*p), (x, s))
            if len(keep) > len(best[2]):
                best = u, a, keep
        u, a, keep = best
        assert len(keep) >= 3, (p, Q, len(keep))
        assert len({x % (p*p) for x, _ in keep.values()}) == len(keep)
        assert gcd(u, D) == 1 and all((u*s-a) % D < W for _, s in keep.values())
        labels = set()
        for j in range(p*Q + 1):
            actual = (j*u) % D
            s0 = actual * pow(Q, -1, p**4) % p**4
            b0 = actual * pow(p**4, -1, Q) % Q if Q > 1 else 0
            assert (Q*s0 + p**4*b0) % D == actual
            if j < p*Q:
                labels.add((s0 % p, b0))
            value = sum(e((actual*s) % D / D) for _, s in keep.values())
            assert abs(value) > 0.99 * len(keep)
        assert len(labels) == p*Q
        total += len(keep)
        pure += p*Q
    return total, pure



def quadratic_mixed_label_gram():
    cases = 0
    for Q, P in ((3, 16), (5, 27), (15, 1296), (35, 16)):
        A = {s:(7*s**3+5*s*s+2*s+11) % P for s in range(Q) if s % 7 != 3}
        for x, xp, y, yp in ((4, 1, 5, 7), (9, 3, 4, 2), (6, 1, 6, 1),
                             (4, 4, 5, 7), (2, 1, 4, 3), (4, 1, 9, 4)):
            de, ep, cd = x-xp, y-yp, y+yp-x-xp
            def f(s, d):
                return e(d * (A[s]/P+s/Q)) if s in A else 0
            def cor(h, d):
                return sum(f((s+h)%Q,d)*f(s,d).conjugate() for s in range(Q))/Q
            lhs = sum(cor(ep*(kap*(y+yp)+lam),de) *
                      cor(de*(kap*(x+xp)+lam),ep).conjugate()
                      for kap,lam in product(range(Q),repeat=2))/Q**2
            pde = [abs(sum(f(s,de)*e(-j*s/Q) for s in range(Q))/Q)**2
                   for j in range(Q)]
            pep = [abs(sum(f(s,ep)*e(-j*s/Q) for s in range(Q))/Q)**2
                   for j in range(Q)]
            rhs = 0.
            for j,k in product(range(Q),repeat=2):
                if (ep*j-de*k) % Q == 0 and ep*j*cd % Q == 0:
                    rhs += pde[j]*pep[k]
            assert abs(lhs-rhs) < 1e-7, (Q, de, ep, cd, lhs, rhs)
            if gcd(de*ep*cd,Q) == 1:
                assert abs(rhs-pde[0]*pep[0]) < 1e-8
            cases += 1
    return cases



def genuine_path_peeling():
    D = 2*3*5*7
    E = {x for x in range(D) if x % 5 != 4 and (x % 3 == 0 or x % 7 < 4)}
    sizes = (6, 10, 15, 6, 7)
    banks = []
    for a in sizes:
        step = D//a
        banks.append({(x-y)%D for x,y in product(E, repeat=2) if (x-y)%step == 0})
    EE = set(E)
    while True:
        removed = False
        for a in sizes:
            c = D//a
            fibres = defaultdict(set)
            for x in EE:
                fibres[x % c].add(x)
            for q in fibres.values():
                if 4*len(sizes)*D*len(q) < len(E)*a:
                    EE -= q
                    removed = True
        if not removed:
            break
    assert len(EE) >= 3*len(E)/4
    counts = {x: 1. for x in EE}
    lower = 1.
    for a, b in zip(sizes,banks):
        lower *= len(E)*a/(4*len(sizes)*D*len(b))
        counts = {x: sum(counts.get((x+h)%D,0.) for h in b)/len(b) for x in EE}
        assert all(z >= lower - 1e-12 for z in counts.values())
    assert len({round(z,8) for z in counts.values()}) > 1
    return len(EE), min(counts.values())



def honest_digit_entropy():
    from math import log
    from collections import defaultdict
    def H(c):
        t = sum(c.values())
        return -sum((v/t)*log(v/t) for v in c.values() if v)
    def digit_laws(values, p, j, high=None):
        cs = defaultdict(Counter)
        b = p**j
        for v in values:
            tag = v % b if high is None else (v//high,v%b)
            cs[tag][v//b % p] += 1
        return cs
    def Ent_digit(values, p, j):
        C = digit_laws(values,p,j)
        return sum(sum(c.values())*H(c) for c in C.values())/len(values)
    def d(c1,c2,p):
        out = Counter()
        for x,cx in c1.items():
            for y,cy in c2.items():
                out[(x+y)%p] += cx*cy
        return H(out)-(H(c1)+H(c2))/2
    n = 0
    for p in (2,3,5,7):
        Y=[p**3+3,p**3+4,5,16,25,28,53,61,93,100,110]
        for Z in (Y,[p*y for y in Y], [2,4,31,43,71,81,112,160]):
            delta = H(Counter(x+y for x,y in product(Y,Z)))-(H(Counter(Y))+H(Counter(Z)))/2
            lower = sum(sum(sum(c.values())*sum(b.values())*d(c,b,p)
                            for c,b in product(digit_laws(Y,p,j).values(),
                                               digit_laws(Z,p,j).values()))/(len(Y)*len(Z))
                        for j in range(12))
            assert -1e-12 <= lower <= delta+1e-12,(p, delta, lower)
            n += 1
    raw = [1+9*j for j in (0,1,2,3,5,8,11,14,21,28,39)]
    f = [x**3 for x in raw]
    for j in range(2,11):
        assert abs(Ent_digit(raw,3,j)-Ent_digit(f,3,j+1)) < 1e-10
        n += 1
    return n


print("Honest fixed-base conditional entropy checks:", honest_digit_entropy())
print("Exact true finite path peeling:", genuine_path_peeling())
print("Quadratic mixed CRT real-label Gram:", quadratic_mixed_label_gram())
print("Critical mixed arc: genuine roots and complete labels:", mixed_carry_obstruction())
print("Actual mixed-Q tilted slope identities:", mixed_q_tilt_identity())
print("Genuine marked octets at real d and mixed single-slot eta:", genuine_mixed_single_slot())
print("Exact product-comb bottom cells:", direct_product_comb())
print("Finite-field row identities and conditional Cauchy:", conditional_receiver())
print("Exact p^4 Taylor carries:", genuine_carry())
