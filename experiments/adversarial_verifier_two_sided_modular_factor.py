from collections import Counter

q = 41
a = 24
K = 16

assert (a * a - 2) % q == 0
assert a >= q / 2

pts = []
ks = []
for x in range(1, K + 1):
    y = (a * x) % q
    pts.append((x, y))
    assert (y * y - 2 * x * x) % q == 0
    assert y * y - 2 * x * x != 0
    k = (a * x - y) // q
    assert y - a * x == -k * q
    ks.append(k)

# Every exact lift y-a*x=-k*q contains at most two chosen points.
bucket = Counter(ks)
assert max(bucket.values()) <= 2

# Fixed polynomial F(l;r)=N(r)+N(l).
def N(pt):
    x, y = pt
    return y * y - 2 * x * x

def F(l, r):
    return N(r) + N(l)

# Each left point lies on the modular left factor; therefore every right
# point on the modular right factor gives F=0 mod q.
for l in pts:
    assert N(l) % q == 0
    for r in pts:
        assert F(l, r) % q == 0

print({
    "q": q,
    "sqrt2": a,
    "points": len(pts),
    "max_exact_same_slope_lift_bucket": max(bucket.values()),
    "all_integer_norms_nonzero": all(N(p) != 0 for p in pts),
    "all_KxK_modular_incidents": True,
})
