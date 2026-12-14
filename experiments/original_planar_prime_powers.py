"""Finite identities for the planar power proof. No numerical asymptotics."""
from collections import Counter, defaultdict
from itertools import combinations_with_replacement, product
from math import comb, gcd
from random import Random


def ev(poly, z):
    return sum(c*z**i for i, c in enumerate(poly))


def mul(A, B):
    ans = [0]*(len(A)+len(B)-1)
    for i, a in enumerate(A):
        for j, b in enumerate(B):
            ans[i+j] += a*b
    return ans


def linear(p, w, h):
    return [comb(h, j)*p**(h-j)*w**j for j in range(h+1)]


def factor(A, p, w):
    B = []
    for a in A[:-1]:
        n = a-w*(B[-1] if B else 0)
        assert n % p == 0
        B.append(n//p)
    assert mul([p, w], B) == A
    return B


def determinant_stencil():
    rng = Random(174)
    # Quotients vary with w. At all nodes they lie on the common
    # moving line Y=Z X modulo (p+wZ)^r after the initial shear.
    count = 0
    for h, r, p in product(range(1, 4), range(1, 4), (11, 17)):
        m = p**r
        for w in range(1, p):
            Q, V = [], []
            for _ in range(6):
                X = [rng.randrange(1, p), rng.randrange(-70, 71), 2]
                B = [rng.randrange(-12, 13), 1, 0, 1]
                Y = mul(linear(p, w, r), B)
                for i, a in enumerate(X):
                    Y[i+1] += a
                Q.append((X, Y))
                V.append([mul(linear(p, w, h), F) for F in (X, Y)])
                for s in range(1, 40):
                    ps = p+w*s
                    assert (ev(Y, s)-s*ev(X, s)) % ps**r == 0
                    assert all(ev(F, s) % ps**h == 0 for F in V[-1])
                for i, F in enumerate(V[-1]):
                    for _ in range(h):
                        F = factor(F, p, w)
                    assert F == Q[-1][i]
            for i, (X, Y) in enumerate(Q):
                x, d, b = X[0], Y[0]//m, V[i][1][1]//p**h
                assert V[i][0][1]//p**(h-1) % p == h*w*x % p
                for j, (U, Z) in enumerate(Q):
                    y, e, c = U[0], Z[0]//m, V[j][1][1]//p**h
                    det = [a-a1 for a, a1 in zip(mul(X, Z), mul(U, Y))]
                    for _ in range(r):
                        det = factor(det, p, w)
                    assert (x*c-y*b-(r+h)*w*p**(r-1)*(x*e-y*d)) % m == 0
                    u = y*pow(x, -1, m) % m
                    v = (r+h)*(e-u*d)*pow(h*x, -1, p) % p
                    assert action((u, v), (h*w*x % p, b % m), p, r) == (
                        h*w*y % p, c % m)
                    count += 1
    return count


def action(B, z, p, r):
    u, v = B
    a, b = z
    return u*a % p, (u*b+p**(r-1)*v*a) % p**r


def stabilizers():
    rng = Random(175)
    tested = 0
    for p, r in product((5, 7, 11), range(1, 4)):
        m = p**r
        for _ in range(350):
            a, b = rng.randrange(p), rng.randrange(m)
            u, v = rng.randrange(m), rng.randrange(p)
            s, t = rng.randrange(m), rng.randrange(p)
            A = (u, v)
            B = (s, t)
            z = (a, b)
            assert action(A, action(B, z, p, r), p, r) == action(
                (u*s, u*t+s*v), z, p, r)
            if u % p:
                ui = pow(u, -1, m)
                assert action((ui, -ui*ui*v), action(A, z, p, r), p, r) == z
            if r >= 2:
                c, d = 1 + rng.randrange(p-1), rng.randrange(p)
                y = action((p*c, v), z, p, r)[1]
                yp = action((p*d, t), z, p, r)[1]
                assert (d*y-c*yp-p**(r-1)*(d*v-c*t)*a) % m == 0
                if v and (d*v-c*t) % p == 0:
                    assert (p*d-p*c*pow(v, -1, p)*t) % (p*p) == 0
            tested += 1
        assert all(p*(1+k*p) % (p*p) for k in range(p))
    for p in (17, 31, 59, 127):
        S = {1, 3}
        for _ in range(10):
            D = {(x-y) % p for x, y in product(S, repeat=2)}
            R = {u*pow(v, -1, p) % p for u, v in product(D, repeat=2) if v}
            if len(R) == p:
                break
            z = min((r+1) % p for r in R if (r+1) % p not in R)
            W = {(x+z*y) % p for x, y in product(S, repeat=2)}
            assert len(W) == len(S)**2
            S = W
        assert len(R) == p
    return tested


def rational_digits():
    rng = Random(176)
    for h in (1, 2, 3):
        p, x = 11, 7
        sets = []
        for j in range(1, h+1):
            reps = {}
            for w in range(1, p):
                F = mul(linear(p, w, h), [x]+[rng.randrange(-7, 8) for _ in range(h)])
                y = F[j]//p**(h-j)
                assert F[j] == y*p**(h-j)
                assert y % p == comb(h, j)*w**j*x % p
                reps[y % p] = F[j]
            assert len(reps)*gcd(j, p-1) == p-1
            sets.append(list(reps.values()))
        sets.append([p**h*t for t in range(-5, 6)])
        words = list(product(*sets))
        assert len({sum(w) for w in words}) == len(words)


def raw_zero(X, f, s, T, M):
    bins = defaultdict(set)
    for w in combinations_with_replacement(X, s):
        bins[sum(w)].add((sum(x*x for x in w), sum(map(f, w))))
    return {(x-y, z-t) for B in bins.values()
            for (x, z), (y, t) in product(B, repeat=2)
            if T*abs(x-y) <= s*M*M and T*abs(z-t) <= s*M**3}


def genuine():
    X = [-22, -21, -9, -8, -5, -3, 0, 1, 4, 8, 9, 10, 18, 20, 21, 22]
    A, B = -2, 3
    f = lambda x: A*x**3+B*x*x-7*x+1
    by_sum = defaultdict(list)
    for x, y in combinations_with_replacement(X, 2):
        by_sum[x+y].append((x, y))
    for l, pairs in by_sum.items():
        for (x, y), (u, v) in product(pairs, repeat=2):
            z = x*x+y*y-u*u-v*v
            assert 2*z == (x-y)**2-(u-v)**2
            assert 2*(f(x)+f(y)-f(u)-f(v)) == (3*A*l+2*B)*z
    out = []
    for T in (1, 5):
        H = raw_zero(X, f, 3, T, 22)
        for p, h in [(5, 2), (7, 2), (3, 3)]:
            q = p**h
            K = {(x % q, y % q) for x, y in H}
            for a, b in [(1, 0), (p, 1), (1, 2), (3, 5)]:
                if gcd(a, b, p) != 1:
                    continue
                bins = defaultdict(list)
                for x, y in H:
                    bins[(a*x+b*y) % q].append((x, y))
                slot = max(bins.values(), key=lambda L: len({(x % q, y % q) for x, y in L}))
                u, v = slot[0]
                cross = {(x-u) % q if b % p else (y-v) % q for x, y in slot}
                assert len(cross)*q >= len(K)
                assert all((a*(x-u)+b*(y-v)) % q == 0 for x, y in slot)
            out.append((T, q, len(H), len(K)))
    return out


def carry_and_fifth(n):
    B = n**2
    for p in (5, 7, 11):
        q = p*p
        assert gcd(q, B) == 1
        K = {((i+B*j) % q, i % q) for i, j in product(range(B), repeat=2)}
        assert len(K) == min(q, B)**2
    # The mixed radix example is a graph, NOT a true moment input.
    def moment(r):
        S = [(r*i)**3 for i in range(1, n+1)]
        C = Counter(sum(w) for w in product(S, repeat=4))
        return sum(v*v for v in C.values())
    T = moment(1)
    assert T == moment(n) and 4*T >= n**5
    return n, T


if __name__ == "__main__":
    print("PASS polynomial lifts and derivative", determinant_stencil())
    print("PASS twisted stabilizers, ratio pivot", stabilizers())
    rational_digits()
    print("PASS rational line and true raw-zero residues", genuine())
    print("PASS carry fence and genuine fifth", carry_and_fifth(13))
