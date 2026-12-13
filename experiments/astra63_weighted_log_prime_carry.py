"""Finite fixtures for the weighted true divisor ledger and CRT lift."""
from cmath import exp
from collections import Counter, deque
from fractions import Fraction
from itertools import combinations
from math import comb, log, prod
from random import Random


def primes(n):
    return [a for a in range(2, n + 1) if all(a % p for p in range(2, int(a**0.5) + 1))]


def fold(A, k):
    out = {0}
    for _ in range(k):
        out = {a + b for a in out for b in A}
    return out


def push(A, q):
    out = Counter()
    for a, w in A.items():
        out[a % q] += w
    return out


def check_divisor(A, bank):
    diagonal = sum(w * w for w in A.values())
    upper = 0.0
    direct = 0.0
    for a, u in A.items():
        for b, v in A.items():
            if a == b:
                continue
            m = prod(q for q in bank if (a - b) % q == 0)
            assert (a - b) % m == 0 and m <= abs(a - b)
            upper += float(u * v) * log(abs(a - b))
            direct += float(u * v) * log(m)
    combined = sum(float(sum(w*w for w in push(A,q).values()) - diagonal) * log(q)
                   for q in bank)
    assert abs(combined - direct) < 1e-10 and combined <= upper + 1e-10
    return len(A) ** 2


def check_crt(A, q, q_next, k, ell):
    low = fold(A, k)
    low_rep = {x % q: x for x in low}
    assert len(low_rep) == q
    core = {x // q for x in fold(A, 2*k) if x % q == 0}
    high_rep = {x % q_next: x for x in fold(core, ell)}
    assert len(high_rep) == q_next
    combined = set()
    for c in range(q*q_next):
        v = low_rep[c % q]
        z = high_rep[((c-v)//q) % q_next]
        assert (v + q*z) % (q*q_next) == c
        combined.add(v+q*z)
    assert combined <= fold(A, k+2*k*ell)
    return len(combined)



def check_smooth_subproducts(roots, native):
    # Exact nonnegative weights from literal signed four-root totals.
    S = Counter(x**3+4*x for x in roots)
    pair = Counter()
    for a, wa in S.items():
        for b, wb in S.items():
            pair[a+b] += wa*wb
    weight = Counter()
    for a, wa in pair.items():
        for b, wb in pair.items():
            if a != b and (a-b) % native == 0:
                weight[(a-b)//native] += wa*wb
    bank = [5, 11, 17, 23, 29, 41, 47]
    count = 0
    for order in range(1, 5):
        subtotal = 0
        for ps in combinations(bank, order):
            q = prod(ps)
            subtotal += sum(w for t, w in weight.items() if t % q == 0)
            count += 1
        expected_total = sum(
            w * comb(sum(t % p == 0 for p in bank), order)
            for t, w in weight.items()
        )
        assert subtotal == expected_total
    return count



def check_true_bright_cycles():
    D1, D2, d = 13, 17, Fraction(1, 43)
    roots = [1, 2, 4, 5, 8, 10, 13, 15, 18]
    def F(u):
        return sum(exp(2j*3.141592653589793*float(u)*(x**3+2*x)) for x in roots)
    cycles = 0
    for theta in [Fraction(j, D1*D2*13) for j in range(13)]:
        angles = {(a, b): (theta + Fraction(a, D1) + Fraction(b, D2)) % 1
                  for a in range(D1) for b in range(D2)}
        edges = {e for e, t in angles.items() if min(abs(F(t)), abs(F(t+d))) >= 2}
        for a,b in list(edges):
            if (a,b) not in edges:
                continue
            start, goal = (0,a), (1,b)
            queue = deque([start])
            parent = {start: None}
            while queue and goal not in parent:
                v = queue.popleft()
                for x,y in edges:
                    if (x,y) == (a,b):
                        continue
                    w = (1,y) if v == (0,x) else ((0,x) if v == (1,y) else None)
                    if w is not None and w not in parent:
                        parent[w] = v
                        queue.append(w)
            if goal not in parent:
                continue
            new = [(a,b)]
            v = goal
            while parent[v] is not None:
                w = parent[v]
                new.append((v[1],w[1]) if v[0] == 0 else (w[1],v[1]))
                v = w
            if len(new) > 10:
                continue
            assert 4 <= len(set(new)) == len(new) and len(new) % 2 == 0
            changes = []
            for one,two in zip(new, new[1:]+new[:1]):
                delta = (angles[two] - angles[one]) % 1
                assert delta.denominator in (D1,D2)
                changes.append(delta)
            assert all(x.denominator != y.denominator for x,y in zip(changes, changes[1:]+changes[:1]))
            assert sum(changes) % 1 == 0
            for q in (D1,D2):
                assert sum(t for t in changes if t.denominator == q) % 1 == 0
            edges.difference_update(new)
            cycles += 1
    assert cycles > 20
    return cycles


def main():
    rng = Random(31007)
    bank = primes(73)
    pairs = 0
    for i in range(20):
        roots = rng.sample(range(-45, 57), 11 + i % 8)
        for f in (lambda x: x**3, lambda x: -2*x**3 + x*x + 9*x + 4):
            # Actual two-score probability with its own nonuniform weights.
            C = Counter(f(x)+f(y) for x in roots for y in roots)
            A = {z: Fraction(c,len(roots)**2) for z,c in C.items()}
            pairs += check_divisor(A, bank)
    witnesses = 0
    for q,q_next in [(3,5), (5,7), (7,11), (11,13), (13,17)]:
        A = set(range(-q,q+1))|{-q*q_next,q*q_next}
        witnesses += check_crt(A, q, q_next, 1, (q_next+2)//3)
    # Weighted Fourier mixing: a concrete mass nonuniform at one letter.
    A = {0: Fraction(1, 2), 1: Fraction(1, 3), 4: Fraction(1, 6)}
    q = 13
    W = push(A,q)
    for _ in range(45):
        out = Counter()
        for x,u in W.items():
            for y,v in A.items():
                out[(x+y)%q] += u*v
        W = out
    assert len(W) == q and sum(W.values()) == 1
    assert max(abs(w-Fraction(1,q)) for w in W.values()) < Fraction(1,200)
    subsets = sum(check_smooth_subproducts(range(-12, 15), d) for d in (1, 7, 7**2))
    cycles = check_true_bright_cycles()
    print(f"PASS: {pairs} original weighted integer pair records, {witnesses} actual CRT lifts, {subsets} smooth CRT subproduct ledgers and {cycles} closed true bright cycles")


if __name__ == "__main__":
    main()
