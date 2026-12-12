"""Verify actual integer swap labels, modular tails, and exact clipping."""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product


def row(x):
    p, pp, q, qq = x
    ell, mm, u = p-pp, q-qq, p+pp-q-qq
    lo = (p-q)**3+(pp-qq)**3
    hi = (p-qq)**3+(pp-q)**3
    assert 4*lo == u**3+3*u*(ell-mm)**2
    assert 4*hi == u**3+3*u*(ell+mm)**2
    assert hi-lo == 3*ell*mm*u
    return ell, mm, u, lo, hi


def score(x, f):
    p, pp, q, qq = x
    return f(p)+f(pp)-f(q)-f(qq)


def check_modular():
    cells = 0
    mx = 0
    for p in (5, 7, 11, 17, 23, 31):
        for P1 in range(1, p):
            table = defaultdict(set)
            for Q1, Q2 in product(range(p), repeat=2):
                ell, mm, u, hm, hp = row((P1, 0, Q1, Q2))
                D = (hp-hm) % p
                if not D:
                    continue
                assert ell % p and mm % p and u % p
                B = 2*(hp+hm) % p
                C = D*pow(3*ell, -1, p) % p
                assert (u**4+3*ell*ell*u*u-B*u+3*C*C) % p == 0
                table[(hm % p, hp % p)].add((Q1,Q2))
            for tags, targets in table.items():
                hminus, hplus = tags
                B = 2*(hplus+hminus) % p
                C = (hplus-hminus)*pow(3*P1,-1,p) % p
                inv2 = pow(2,-1,p)
                actual = set()
                for u in range(1,p):
                    if (u**4+3*P1*P1*u*u-B*u+3*C*C) % p:
                        continue
                    m = C*pow(u,-1,p) % p
                    s = P1-u
                    actual.add(((s+m)*inv2 % p, (s-m)*inv2 % p))
                assert actual == targets and len(actual) <= 4
                mx = max(mx,len(actual))
                cells += 1
    assert mx >= 3
    print(f"{cells} nonzero one-row modular cells checked, maximum {mx}")


def check_actual():
    A = (1, 2, 4, 7, 8, 11, 15, 20)
    a, b, c, e = 2, -3, 5, 1

    def f(t):
        return ((a*t+b)*t+c)*t+e

    rows = []
    r_v = Counter()
    valid_v = Counter()
    actual_cells = defaultdict(set)
    translated_fibres = defaultdict(set)
    for x in product(A,repeat=4):
        v = score(x, f)
        r_v[v] += 1
        ell, mm, u, lo, hi = row(x)
        delta = hi-lo
        if not ell or not mm:
            continue
        valid_v[v] += 1
        rows.append((v,delta,lo,hi))
        actual_cells[(v,delta)].add(x)
        translated_fibres[(v,delta,ell,mm,u)].add(x)
        if delta:
            vals = [score(tuple(z+t for z in x), f) for t in (0,1,2)]
            assert vals[2]-2*vals[1]+vals[0] == 6*a*u
            assert abs(delta) % abs(3*ell*mm*u) == 0
        else:
            assert not u
            s = x[0]+x[1]
            assert 4*v==(3*a*s+2*b)*(ell*ell-mm*mm)
    assert all(len(xs) <= 2 for (v,r,ell,mm,u),xs in translated_fibres.items() if r)
    assert len(actual_cells[(0,0)]) <= 2*len(A)**2

    powers = [5,7,11,13,17,19,23,29,31]
    b0 = sum(r_v[v] for v,r,lo,hi in rows if r == 0)
    divisor_loss = sum(r_v[v]*sum(r % p == 0 for p in powers) for v,r,lo,hi in rows if r)
    acc = 0
    T = sum(c*c for c in r_v.values())
    for p in powers:
        cells = Counter((v,lo % p,hi % p) for v,r,lo,hi in rows if r % p)
        good_v = Counter()
        for (v,lo,hi),c in cells.items():
            good_v[v] += c
        loss = sum(r_v[v]*(c-good_v[v]) for v,c in valid_v.items())
        acc += loss-b0
        assert loss == sum(r_v[v] for v,r,lo,hi in rows if r % p == 0)
        for parity in (0,1):
            sign = (lambda v: -1 if (parity*v) % 2 else 1)
            expected = sum(Fraction(sign(v)*r_v[v]*c, p*p) for v,c in good_v.items())
            uncapped = sum(sign(v)*Fraction(r_v[v],p*p*c)*c*c for (v,_,_),c in cells.items())
            assert expected == uncapped
            for K in (Fraction(1,8),Fraction(1,2),Fraction(2)):
                clipped = sum(sign(v)*min(K,Fraction(r_v[v],p*p*c))*c*c for (v,_,_),c in cells.items())
                assert abs(clipped-expected) <= Fraction(T,p*p)/K
    assert acc==divisor_loss
    print(f"{len(rows)} genuine internally-distinct integer rows, {len(actual_cells)} exact fibres")
    print("checked divisor averaging of the nonzero modular guard and signed owner clipping")


if __name__ == "__main__":
    check_actual()
    check_modular()
