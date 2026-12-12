"""Finite exact algebra and literal true-word checks; no asymptotic inference."""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, product


def H(h, x):
    lam, nu, mu, xi = h
    return ((lam * x + nu) * x + mu) * x + xi


def dh(h, x):
    lam, nu, mu, _ = h
    return 3 * lam * x * x + 2 * nu * x + mu


def true_word(ds):
    if sum(ds) == 0:
        starts = [50]
        for d in ds[:-1]:
            starts.append(starts[-1] + d)
        ends = [x+d for x, d in zip(starts, ds)]
        assert sorted(ends) == sorted(starts)
        f = (2, -3, 5, 7)
    else:
        starts = [20, 31, 46, 63]
        ends = [x+d for x, d in zip(starts, ds)]
        d2 = sum(y*y-x*x for x, y in zip(starts, ends))
        d3 = sum(y**3-x**3 for x, y in zip(starts, ends))
        f = (sum(ds), 7*sum(ds), -d3-7*d2, 11)
    a, b, c, ee = f
    assert a != 0 and 1 <= min(starts + ends) <= max(starts + ends) <= 100
    assert sum(H(f, x) for x in starts) == sum(H(f, y) for y in ends)
    Z = [6*a*x + 3*a*d + 2*b for x, d in zip(starts, ds)]
    assert sum(d*w*w for d, w in zip(ds, Z)) == (
        -3*a*a*sum(d**3 for d in ds) - (12*a*c-4*b*b)*sum(ds)
    )
    return starts, ends


def tests(ds, h, states):
    assert H(h, sum(ds)) == sum(d**3 for d in ds)
    lam, nu, mu, xi = h
    count = sum(d != 0 for d in ds)
    prefixes = []
    for tail in combinations(range(4), 2):
        x, y = (ds[i] for i in tail)
        if x*y <= 0:
            continue
        r, t = (ds[i] for i in range(4) if i not in tail)
        s, b0, z, v = r+t, r**3+t**3, x+y, x-y
        R = H(h, s) - b0
        prefixes.append((s, R))
        assert z and z**3+3*z*v*v == 4*(H(h, s+z)-b0)
        if R:
            assert (4*R * R.denominator).denominator == 1
            # Use one common denominator for H, not just the normalized R.
            q = 1
            for coef in h:
                q *= coef.denominator
            assert (4*q*R) % z == 0
            states["actual_divisor"] += 1
            continue
        AA, BB, CC = 4*lam-1, 4*(3*lam*s+nu), 4*dh(h, s)
        assert 3*v*v == AA*z*z+BB*z+CC
        Delta = 3*lam*(1-lam)*s*s + 2*nu*(1-lam)*s + nu*nu-(4*lam-1)*mu
        assert BB*BB-4*AA*CC == 16*Delta
        if AA:
            assert (2*AA*z+BB)**2-12*AA*v*v == 16*Delta
            if Delta:
                states["actual_nonzero_norm"] += 1
            elif lam == 1 and nu*nu == 3*mu:
                hh = nu/3
                assert -s-hh in (x, y)
                assert (r+t)*(r-s-hh)*(t-s-hh) == -xi/3
                states["actual_shifted_cube_nonzero" if xi else "actual_shifted_cube_zero"] += 1
            elif (lam, nu, mu) != (0, 0, 0):
                states["actual_isolated_discriminant"] += 1
        else:
            assert 3*s*(r-t)**2 == 4*(nu*s*s + mu*s + xi)
            if xi and s:
                q = 1
                for coef in h:
                    q *= coef.denominator
                assert (4*q*xi) % s == 0
                states["actual_quarter_nonzero_intercept"] += 1
    if count == 3 and h == (1, 0, 0, 0):
        nonzeros = [d for d in ds if d]
        assert any(a+b == 0 for a, b in combinations(nonzeros, 2))
        states["actual_three_opposite"] += 1
    if count == 4 and lam == F(1, 4) and xi == 0 and all(R == 0 for s, R in prefixes):
        num_positive = sum(d > 0 for d in ds)
        if num_positive != 1 and num_positive != 3:
            assert sum(ds) == -8*nu/3
            states["actual_quarter_complement"] += 1
        else:
            minority_sign = 1 if num_positive == 1 else -1
            u, = [d for d in ds if d*minority_sign > 0]
            assert all(
                d == -u or (u-d)**2 == 4*(nu*(u+d)+mu)/3
                for d in ds if d*minority_sign < 0
            )
            states["actual_quarter_minority"] += 1


def matching_polynomials(ds):
    s, v = sum(ds), sum(d**3 for d in ds)
    for lam, nu, mu in product(map(F, (0, 1, "1/3", "1/4", -2)), map(F, (-3, 0, 3)), map(F, (-3, 0, 3))):
        yield lam, nu, mu, v-lam*s**3-nu*s**2-mu*s
    # Force each principal singularity at an actual candidate prefix.
    for tail in combinations(range(4), 2):
        x, y = (ds[i] for i in tail)
        if x*y <= 0:
            continue
        r, t = (ds[i] for i in range(4) if i not in tail)
        ss, bb, zz, vv = r+t, r**3+t**3, x+y, x-y
        # Shifted-cube singularity; the prefix and x are the fixed triple.
        hh = -ss-x
        yield F(1), F(3*hh), F(3*hh*hh), F(bb+x**3+hh**3)
        # Isolated discriminant-zero norm.
        lam, AA, z0 = F(1, 3), F(1, 3), zz-3*vv
        nu = -AA*z0/2-3*lam*ss
        mu = AA*z0*z0/4-3*lam*ss*ss-2*nu*ss
        xi = bb-lam*ss**3-nu*ss**2-mu*ss
        yield lam, nu, mu, xi
        # Quarter-leading affine tail, with first prefix residual zero.
        lam, nu = F(1, 4), F(0)
        mu = (v-bb-lam*(s**3-ss**3))/zz
        xi = bb-lam*ss**3-mu*ss
        yield lam, nu, mu, xi


def main():
    states = Counter()
    count = 0
    for ds in combinations_with_replacement(range(-5, 6), 4):
        true_word(ds)
        for h in matching_polynomials(ds):
            tests(ds, h, states)
            count += 1
    fixtures = [
        ((-3, -1, 1, 3), (F(1, 4), F(0), F(3), F(0))),
        ((-1, 1, 1, 1), (F(1, 4), F(0), F(0), F(0))),
    ]
    for ds, h in fixtures:
        true_word(ds)
        tests(ds, h, states)
    for key in (
        "actual_divisor", "actual_nonzero_norm", "actual_isolated_discriminant",
        "actual_shifted_cube_nonzero", "actual_shifted_cube_zero",
        "actual_quarter_nonzero_intercept", "actual_quarter_complement",
        "actual_quarter_minority", "actual_three_opposite",
    ):
        assert states[key] > 0, (key, states)
    print(f"{count} exact coefficient/readout cases on genuine integer-score words")
    print(f"constructive coverage: {dict(sorted(states.items()))}")


if __name__ == "__main__":
    main()
