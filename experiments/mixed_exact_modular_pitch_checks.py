"""Verify finite Taylor/adjugate/CRT identities used by the deep mixed cut."""

from itertools import product
from math import comb, prod
from random import Random


def taylor(cs, r, j):
    return sum(c * comb(i, j) * r ** (i-j) for i, c in enumerate(cs) if i >= j)


def vp(a, p):
    assert a
    n = 0
    while a % p == 0:
        a //= p
        n += 1
    return n


def check_adjugate(p, b, w, r, y):
    # P=X^3, Q=X^2+(p^w-r)X. Their Wronskian has valuation w at a unit r.
    P = (0, 0, 0, 1)
    Q = (0, p**w-r, 1)
    c = w + 2
    assert 0 <= w <= b // 10 and 2 * c + w < b
    a, f, d, e = (taylor(T, r, j) for T, j in ((P, 1), (P, 2), (Q, 1), (Q, 2)))
    determ = a * e - d * f
    assert vp(determ, p) == w
    for j, reduced in enumerate(((e, -f), (-d, a)), 1):
        contributions = [sum(v*taylor(T, r, k)*p**(c*k) for v, T in zip(reduced, (P,Q)))
                         for k in range(1, 4)]
        assert contributions[0 if j == 2 else 1] == 0
        assert contributions[j-1] == determ * p**(j*c)
        assert all(x % p**(w+j*c) == 0 for x in contributions)
        vals = [x // p**(w+j*c) for x in contributions]
        q = p**(b-w-2*c)
        inverse_unit = pow(determ // p**w, -1, q)
        assert (sum(v*y**k for k, v in enumerate(vals, 1)) * inverse_unit - y**j) % p**min(c-w,b-w-2*c) == 0


def crt(residues):
    modulus = prod(m for _, m in residues)
    x = 0
    for a, m in residues:
        row = modulus//m
        x += a*row*pow(row,-1,m)
    return x % modulus


def check_terminal(powers, r, rng):
    P = (0, 0, 0, 1)
    linear = crt([(p**w-r, p**(w+1)) for p,b,w in powers])
    Q = (0, linear, 1)
    # For this example P' is a unit, but actual W may be a nonunit.
    depths = [(b-w+1)//2 for p,b,w in powers]
    D = prod(p**h for (p,b,w),h in zip(powers,depths))
    exact_pitch = prod(p**(b-w-h) for (p,b,w),h in zip(powers,depths))
    broad_pitch = prod(p**max(0,b-2*w-h) for (p,b,w),h in zip(powers,depths))
    assert exact_pitch % broad_pitch == 0
    for p,b,w in powers:
        p1, p2 = taylor(P,r,1), taylor(P,r,2)
        q1,q2 = taylor(Q,r,1), taylor(Q,r,2)
        assert vp(p1*q2-p2*q1,p) == w
    for multiple in (True, False):
        defect = rng.randint(-50, 50) * exact_pitch + (0 if multiple else 1)
        y = [rng.randint(-50,50) for _ in range(5)]
        y.append(sum(y[:3])-sum(y[3:])-defect)
        assert sum(y[:3])-sum(y[3:]) == defect
        all_pass = True
        for p,b,w in powers:
            mod = p**(b-w)
            for coeffs in (P,Q):
                def modval(y):
                    return sum(c*pow(r+D*y,i,mod) for i,c in enumerate(coeffs)) % mod
                vals = [modval(t) for t in y]
                delta = (sum(vals[:3])-sum(vals[3:])) % mod
                assert delta == (D * taylor(coeffs,r,1) * defect) % mod
                all_pass = all_pass and (delta == 0)
        assert all_pass == multiple
        if all_pass:
            assert defect % broad_pitch == 0


def main():
    rng = Random(4777)
    checked = 0
    for p, b in product((5, 7, 11, 13), (15, 20, 26, 31)):
        for w in range(b//10 + 1):
            for _ in range(5):
                r = rng.randrange(1,p)
                check_adjugate(p,b,w,r,rng.randrange(-40,41))
                checked += 1
    crt_trials = 0
    for _ in range(50):
        powers = []
        for p in (5,7,11):
            b = rng.randint(14,27)
            powers.append((p,b,rng.randrange(b//10+1)))
        check_terminal(powers,rng.choice((1,2,3,4,6,8,9,13)),rng)
        crt_trials += 1
    print(f"unit/nonunit adjugate checks: {checked}; terminal CRT checks: {crt_trials}")


if __name__ == "__main__":
    main()
