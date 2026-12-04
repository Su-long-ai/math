"""Exact regression: one principal C4 B09 ladder, crossed ladder nonprincipal."""

from itertools import combinations

KAPPA = -1
P = lambda x: x**3 + KAPPA*x
A = tuple(range(1, 26))
S = {P(x) for x in A}
P_MOD = 79

V = (0, 3354, 8250, -2166)
EDGES = {
    (0,1):(2,15),
    (0,2):(10,21),
    (0,3):(20,18),
    (1,2):(1,17),
    (1,3):(19,11),
    (2,3):(22,6),
}
BLOCKS = {
    (0,1):-6,
    (0,2):-990,
    (0,3):-7980,
    (1,2):3354,
    (1,3):-3486,
    (2,3):-2376,
}


def Q(x, y, p=P_MOD):
    return (x*x + x*y + y*y + KAPPA) % p


def mu(c, d, p=P_MOD):
    x,y = c
    z,w = d
    num = ((z-x)*Q(w,y,p) - (w-y)*Q(z,x,p)) % p
    den = ((z-x)*Q(z,x,p)) % p
    assert den
    return num * pow(den, -1, p) % p


def phi(c, d, p=P_MOD):
    x,y = c
    z,w = d
    m = mu(c,d,p)
    assert m
    num = ((x-y)*Q(z,w,p) - (z-w)*Q(x,y,p)) % p
    return num * pow(m, -1, p) % p


def holo(a,b,ap,bp,p=P_MOD):
    vals = [phi(a,b,p), phi(ap,bp,p), phi(a,ap,p), phi(b,bp,p)]
    assert all(vals)
    return vals[0]*vals[1]*pow(vals[2]*vals[3] % p, -1, p) % p, vals


def check():
    roots = []
    for (i,j),(x,y) in EDGES.items():
        assert P(y)-P(x) == V[j]-V[i]
        assert V[i]-P(x) == BLOCKS[(i,j)] == V[j]-P(y)
        roots += [x,y]
    assert len(set(roots)) == 12

    # Full positive and negative translate hollowness for every face.
    for face in combinations(range(4), 3):
        pos = None
        neg = None
        for i in face:
            pset = {V[i]-s for s in S}
            nset = {V[i]+s for s in S}
            pos = pset if pos is None else pos & pset
            neg = nset if neg is None else neg & nset
        assert not pos and not neg

    t0 = BLOCKS[(2,3)] - BLOCKS[(0,1)]
    t1 = BLOCKS[(1,3)] - BLOCKS[(0,2)]
    t2 = BLOCKS[(1,2)] - BLOCKS[(0,3)]
    assert (t0,t1,t2) == (-2370,-2496,11334)
    assert t0 % P_MOD == 0

    aroot = {0:2,1:15,2:22,3:6}

    h1, vals1 = holo(
        (aroot[0],aroot[2]), EDGES[(0,2)],
        (aroot[1],aroot[3]), EDGES[(1,3)]
    )
    h2, vals2 = holo(
        (aroot[0],aroot[3]), EDGES[(0,3)],
        (aroot[1],aroot[2]), EDGES[(1,2)]
    )

    assert vals1 == [42,15,22,63]
    assert vals2 == [67,12,74,13]
    assert h1 == 22
    assert h2 == 1

    assert [mu((aroot[0],aroot[2]),EDGES[(0,2)]),
            mu((aroot[1],aroot[3]),EDGES[(1,3)]),
            mu((aroot[0],aroot[2]),(aroot[1],aroot[3])),
            mu(EDGES[(0,2)],EDGES[(1,3)])] == [2,43,14,10]

    print("verified native hollow C4: crossed holonomies", h1, h2)


if __name__ == "__main__":
    check()
