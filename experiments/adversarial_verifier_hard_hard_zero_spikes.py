# Minimal regression for the untrimmed hard-hard rectangle diagonal spikes.
# Abstract near-Sidon score multiplicity: r(0)=n, r(±D)=1.

def regression(n=1000):
    # Only values needed for the lower bound.
    r = {0: n, 1: 1, -1: 1}
    D = 1
    def rv(x):
        return r.get(x, 0)
    def w(q):
        return rv(q) * rv(q + D)
    # R_D
    qs = range(-3, 4)
    R_D = sum(w(q) for q in qs)
    # R(D,D)
    t = D
    rect = sum(w(q) * w(q + t) for q in qs)
    assert R_D >= 2 * n
    assert rect >= n * n
    assert rect / R_D >= n / 3
    return {"n": n, "R_D": R_D, "R(D,D)": rect, "ratio": rect / R_D}

print(regression())
