"""Finite exact checks of the low-digit lift, not of a many-prime estimate."""
from collections import Counter


def check(p: int) -> tuple[int, int]:
    assert p > 3 and p % 3 == 2
    assert all(p % d for d in range(2, int(p**0.5) + 1))
    roots = []
    for r in range(1, p):
        a = pow(r, 3, p)
        y = (-((r**3 - a) // p) * pow(3 * r**2, -1, p)) % p
        x = r + p * y
        assert 1 <= x < p**2 and x % p == r and pow(x, 3, p**2) == a
        roots.append(x)
    assert len({pow(x, 3, p) for x in roots}) == p - 1
    assert set(roots) == {
        x for x in range(1, p**2) if 1 <= pow(x, 3, p**2) < p
    }

    mod = p**3
    scores = [pow(x, 3, mod) for x in roots]
    pairs = Counter((a + b) % mod for a in scores for b in scores)
    sums = Counter()
    for a, va in pairs.items():
        for b, vb in pairs.items():
            sums[(a + b) % mod] += va * vb
    energy = sum(v * v for v in sums.values())
    bound = p * (4 * p - 7)
    assert len(sums) <= bound and energy * bound >= (p - 1) ** 8
    return len(sums), energy


if __name__ == "__main__":
    for p in (5, 11, 17, 23, 29, 41):
        occupied, energy = check(p)
        print(f"p={p:2d}  occupied={occupied:4d}  E8 mod p^3={energy}")
