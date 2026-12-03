#!/usr/bin/env python3
"""C04 checkpoint 27: row + voltage + character orthogonality regression."""

from collections import defaultdict


def inv(a, p):
    return pow(a % p, -1, p)


def P(x, kappa, p):
    return (x*x*x + kappa*x) % p


def Q(a, b, kappa, p):
    return (a*a + a*b + b*b + kappa) % p


def phases(c, d, kappa, p):
    x, y = c
    z, w = d
    j = (x-y) % p
    kd = (z-w) % p
    if j == 0 or kd == 0:
        return None

    g = (P(x,kappa,p)-P(y,kappa,p)) % p
    h = (P(z,kappa,p)-P(w,kappa,p)) % p
    if g == 0 or h == 0 or g == h:
        return None

    alpha = j * inv(kd,p) % p
    if alpha == 1:
        return None

    qlevel = (g-h) * inv(g,p) % p
    lam = ((1-qlevel)*alpha - inv(alpha,p)) % p
    if lam == 0:
        return None

    zx = (z-x) % p
    qzx = Q(z,x,kappa,p)
    if zx == 0 or qzx == 0:
        return None
    num = (zx*Q(w,y,kappa,p) - ((w-y)%p)*qzx) % p
    mu = num * inv(zx*qzx,p) % p
    if mu == 0:
        return None

    theta = lam * inv(mu,p) % p
    voltage = inv((alpha-1)%p,p)
    return h, alpha, lam, mu, theta, voltage


def check_cells(p, n, kappa):
    A = list(range(1,n+1))
    chords = [(x,y) for x in A for y in A if x != y]
    max_cell = 0
    tested_sources = 0

    for c in chords[::max(1,len(chords)//12)][:12]:
        cells = defaultdict(list)
        for d in chords:
            out = phases(c,d,kappa,p)
            if out is None:
                continue
            h, alpha, lam, mu, theta, voltage = out
            cells[(h,alpha,theta)].append((d,lam,mu,voltage))

        if not cells:
            continue
        tested_sources += 1
        for key, vals in cells.items():
            lams = {v[1] for v in vals}
            mus = {v[2] for v in vals}
            volts = {v[3] for v in vals}
            assert len(lams) == 1
            assert len(mus) == 1
            assert len(volts) == 1
            assert len(vals) <= 12
            max_cell = max(max_cell,len(vals))

    assert tested_sources
    print("p=",p,"n=",n,"sources=",tested_sources,"max cell=",max_cell)


def main():
    check_cells(23,12,1)
    check_cells(47,16,2)
    check_cells(59,18,3)
    print("C04 row-voltage-character cell regression: PASS")


if __name__ == "__main__":
    main()
