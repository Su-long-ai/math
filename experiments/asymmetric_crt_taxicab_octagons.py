"""Exact integer regression for one A with asymmetric CRT taxicab octagons.

The dense filler is represented as [1,U] minus its reserved exclusions, not
materialized. The finite defaults check identities and graph caps, not the
asymptotic exponent relations or a high eighth moment.
"""
import argparse
from collections import Counter
from dataclasses import dataclass
from itertools import combinations
from math import isqrt
import random

W = (88, 94, 106, 8)
SIGNS = (12, 1, -9, -10)
Q_PERM = (3, 2, 0, 1)


def prime(n):
    return n >= 2 and all(n % k for k in range(2, isqrt(n) + 1))


def dot(x, y):
    return sum(s * u * v for s, u, v in zip(SIGNS, x, y))


def centered_crt(r, s, p, q):
    m = p * q
    z = (r + p * ((s - r) * pow(p, -1, q) % q)) % m
    return z - m if 2 * z > m else z


def offsets(p, q, lp, lq, rp):
    target_p = (rp, 1, rp, 1)
    target_q = (2, 1, 1, -2)
    v = tuple(
        centered_crt(lp * x, lq * y, p, q)
        for x, y in zip(target_p, target_q)
    )
    z = tuple(dot(v, v) * w - 2 * dot(W, v) * u for w, u in zip(W, v))
    assert dot(z, z) == 0
    assert all((u + 2 * lp**2 * dot(W, target_p) * x) % p == 0
               for u, x in zip(z, target_p))
    assert all((u + 2 * lq**2 * dot(W, target_q) * x) % q == 0
               for u, x in zip(z, target_q))
    return z


@dataclass(frozen=True)
class Octagon:
    p: int
    q: int
    L: int
    plus: tuple
    minus: tuple

    @property
    def roots(self):
        return self.plus + self.minus


def build_one(p, q, M, old, rng):
    r = next(k for k in range(1, p) if k * k % p == 3 and (102*k+14) % p)
    assert dot(W, W) == 0 and 12**3 + 1 == 9**3 + 10**3
    pool = Counter(x % p for witness in old for x in witness.roots)
    count_old = 8 * len(old)
    old_root_classes = {x % (p*p) for witness in old for x in witness.roots}
    reservations = {}
    for witness in old:
        reservations.setdefault(witness.p, set()).update(
            x % witness.p**2 for x in witness.roots
        )

    while True:
        lp = rng.randrange(1, p)
        mp = -2 * lp**2 * (102*r+14) % p
        rows = {mp, -mp % p, mp*r % p, -mp*r % p}
        if sum(pool[t] for t in rows) <= 32 * (1 + count_old // p):
            break
    lq = rng.randrange(1, q)
    a, b, c, d = offsets(p, q, lp, lq, r)
    R = p * q
    lo = (M + 50*R - 1) // (50*R)
    hi = M // (30*R)
    for _ in range(10_000):
        s = rng.randint(lo, hi)
        if s % p == 0 or s % q == 0:
            continue
        L = R*s
        plus = (12*L+a, 12*L-a, L+b, L-b)
        minus = (9*L+c, 9*L-c, 10*L+d, 10*L-d)
        pp = tuple(x-y for x, y in zip(plus, minus))
        qq = tuple(plus[i]-minus[j] for i,j in enumerate(Q_PERM))
        assert all(k % p == 0 for k in pp) and all(k % q == 0 for k in qq)
        if any(k % (p*p) == 0 for k in pp) or any(k % (q*q) == 0 for k in qq):
            continue
        if any(x % (p*p) in old_root_classes for x in plus+minus):
            continue
        if any(x % pp0**2 in old_cells
               for pp0, old_cells in reservations.items() for x in plus+minus):
            continue
        scores_p = [x**3-y**3 for x,y in zip(plus,minus)]
        if any(x+y == 0 for x,y in combinations(scores_p,2)):
            continue
        return Octagon(p, q, L, plus, minus)
    raise AssertionError("No integer parameter found within the finite trial cap.")


def check_witness(witness, M):
    p, q = witness.p, witness.q
    plus, minus = witness.plus, witness.minus
    assert len(set(witness.roots)) == 8 and 1 <= min(witness.roots) <= max(witness.roots) <= M
    assert sum(x**3 for x in plus) == sum(x**3 for x in minus)
    h = sum(plus) - sum(minus)
    assert h == -12*witness.L and -h > M//5
    assert h % (p*q) == 0 and h % (p*p) != 0 and h % (q*q) != 0
    assert len({x % p for x in plus}) == len({x % q for x in plus}) == 4
    assert len({x % p**2 for x in witness.roots}) == 8
    for m, image in ((p, range(4)), (q, Q_PERM)):
        for i, j in enumerate(image):
            gap = plus[i] - minus[j]
            assert gap % m == 0 and gap % (m*m) != 0 and abs(gap) > M//50
    i = 0
    orbit = set()
    while i not in orbit:
        orbit.add(i)
        i = Q_PERM[i]
    assert i == 0 and len(orbit) == 4


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--seed", type=int, default=62611)
    parser.add_argument("--copies", type=int, default=4)
    args = parser.parse_args()
    assert args.copies > 0
    rng = random.Random(args.seed)
    ps = [p for p in range(40_000, 40_500) if p % 12 == 11 and prime(p)][:3]
    qs = [11, 17, 23]
    assert len(ps) == 3 and all(q % 3 == 2 and prime(q) for q in qs)
    M = 400_000*(max(ps)*max(qs))**2
    N = isqrt(M)
    assert 2*N < min(ps)**2
    witnesses = []
    for p in ps:
        for q in qs:
            for _ in range(args.copies):
                witnesses.append(build_one(p, q, M, witnesses, rng))
                check_witness(witnesses[-1], M)
    actual_roots = {x for item in witnesses for x in item.roots}
    assert len(actual_roots) == 8*len(witnesses)
    assert min(actual_roots) > 2*N

    forbidden = set()
    for item in witnesses:
        m = item.p**2
        residues = Counter(x % m for x in actual_roots)
        for x in item.roots:
            z = x % m
            assert residues[z] == 1
            if 1 <= z <= 2*N:
                forbidden.add(z)
    # Symbolic padding: all integers through U other than the reserved cells.
    U = N
    while N + sum(z <= U for z in forbidden) > U:
        U = N + sum(z <= U for z in forbidden)
    assert U <= 2*N and U - sum(z <= U for z in forbidden) == N
    assert all(x % item.p**2 == 0 or x % item.p**2 > U or x % item.p**2 in forbidden
               for item in witnesses for x in item.roots)
    moduli = set(ps + qs + [p*q for p in ps for q in qs])
    for m in moduli:
        # The interval contributes at most ceil(U/m), independently of holes.
        full_cap = (U+m-1)//m + max(Counter(x % m for x in actual_roots).values())
        assert full_cap <= 4*(1 + N//m)
    min_gap = min(abs(w.plus[i]-w.minus[j]) for w in witnesses
                  for perm in (range(4), Q_PERM) for i,j in enumerate(perm))
    print(f"seed={args.seed}; p={ps}; q={qs}; M={M}; n={N+len(actual_roots)}")
    print(f"pairs={len(ps)*len(qs)}; disjoint witnesses={len(witnesses)}; "
          f"per pair={args.copies}; reserved roots={len(actual_roots)}")
    print(f"padding=[1,{U}] excluding {sum(z<=U for z in forbidden)} residues; "
          f"minimum adjacent gap/M={min_gap/M:.6f}")
    print("Exact cube score, nonzero H with both valuations one, all reserved p² cells, "
          "four rows/columns, and all degree/cell caps verified.")


if __name__ == "__main__":
    main()
