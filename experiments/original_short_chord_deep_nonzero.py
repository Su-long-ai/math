#!/usr/bin/env python3
"""Finite exact ledgers for short physical chords and both deep prime gates."""
from collections import Counter
from itertools import combinations, product


def ledger(xs, p, h, width, coeff):
    a,b,c,e = coeff
    f = {x: ((a*x+b)*x+c)*x+e for x in xs}
    cells = {(x//width,x%p) for x in xs}
    C = Counter(f[x]+f[y]-f[z]-f[w] for x,y,z,w in product(xs, repeat=4))
    T = sum(t*t for t in C.values())
    chops = [
        (x,y,x%p,x//width,x-y,f[x]-f[y])
        for x,y in product(xs, repeat=2)
        if x != y and x%p == y%p and x//width == y//width
    ]
    q0,q1,qall,qbyr = (Counter() for _ in range(4))
    proper = 0
    for u,v in product(chops, repeat=2):
        X,Y,r,j,H,S = u
        Z,T0,rp,jp,Hp,Sp = v
        d,D = S-Sp,H-Hp
        assert d % p == 0
        qall[d] += 1
        if r == rp:
            qbyr[d] += 1
            if D % (p*p) == 0:
                assert d % (p*p) == 0
                if d % p**h == 0:
                    q1[d] += 1
        if d % p**h == 0:
            q0[d] += 1
            proper += d != 0 and D != 0 and len({X,Y,Z,T0}) == 4
        if d and D == 0:
            assert d == H*(Y-T0)*(3*a*(Y+T0+H)+2*b)
    R = len(cells)
    m = Counter(x%p for x in xs)
    Rr = max(sum(rp==r for _,rp in cells) for r in m)
    zero = C[0]
    assert T <= 2*R**2*(len(xs)**2*zero+sum(v*C[-d] for d,v in qall.items()))
    assert T <= 2*p**3*Rr**2*(sum(x*x for x in m.values())*zero+sum(v*C[-d] for d,v in qbyr.items()))
    # The finite pointwise positive average gives the displayed weighted inequality.
    assert T <= 2*R**2*(len(xs)**2*zero+p**(h-1)*sum(v*C[-d] for d,v in q0.items()))
    assert T <= 2*p**3*Rr**2*(sum(x*x for x in m.values())*zero+p**(h-1)*sum(v*C[-d] for d,v in q1.items()))
    # Integer root-of-unity filters: first raw step in the optional ledger,
    # then the score step. The reduced score character is only valid after step one.
    q0b = Counter({d:v for d,v in qall.items() if (d//p) % p**(h-1)==0})
    q1b = Counter()
    for u,v in product(chops, repeat=2):
        if u[2] == v[2] and ((u[4]-v[4])//p)%p == 0:
            d = u[5]-v[5]
            assert d % p**2 == 0
            if (d//p**2)%p**(h-2) == 0:
                q1b[d] += 1
    assert q0 == q0b and q1 == q1b
    return len(chops),proper


def cube_and_lift():
    # A genuine equal sum of three cubes with all six roots distinct.
    seen = {}
    pair = None
    for roots in combinations(range(1,26),3):
        v = sum(x**3 for x in roots)
        if v in seen and set(roots).isdisjoint(seen[v]):
            pair = (seen[v],roots)
            break
        seen.setdefault(v,roots)
    assert pair is not None
    axes, nroots, guards, beginnings = [],set(),[],[]
    for p in (5,29):
        scale = p**3
        x,b,c = (scale*t for t in pair[0])
        y,e,f = (scale*t for t in pair[1])
        assert x**3+b**3+c**3 == y**3+e**3+f**3
        E = (f**3-c**3, b**3-e**3)
        assert E[1]-E[0] == y**3-x**3 != 0
        assert E[0]%p**3 == E[1]%p**3 == 0
        axes.append(E)
        guards.extend((f,c,b,e))
        beginnings.append(x)
        nroots.update((x,b,c,y,e,f))
    assert len(nroots)==12 and len(set(guards))==8
    S = sorted(x**3 for x in nroots)
    B = {x+y for x,y in product(S,repeat=2)}
    delta = [E[1]-E[0] for E in axes]
    shifts = {delta[0]*a+delta[1]*b for a,b in product((0,1),repeat=2)}
    A = {b for b in B if all(b+t in B for t in shifts)}
    assert len(shifts)==4 and sum(x**3 for x in beginnings) in A
    Z = {b-a-c for b in B for a,c in product(*axes)}
    boxes = 0
    for x in Z:
        for aa,bb in product(product(axes[0],repeat=2),product(axes[1],repeat=2)):
            boxes += all(x+a+b in B for a,b in product(aa,bb))
    assert boxes*len(Z)**3 >= len(B)**4 * len(axes[0])**2 * len(axes[1])**2
    for s in (2,3,4):
        ra = Counter(a+sum(v) for a in A for v in product(S,repeat=s-2))
        energy = sum(t*t for t in ra.values())
        rs = Counter(map(sum,product(S,repeat=s)))
        for d in shifts:
            assert sum(w*rs[t-d] for t,w in rs.items()) >= energy
    return boxes,len(A)


def main():
    tests, chords, props = 0,0,0
    for p in (2,3,5):
        for h in (3,4,5):
            for coeff in ((1,0,0,0),(3,-11,5,4),(-2,7,12,-8)):
                for width in (12*p,18*p):
                    xs = sorted({p*j+r for j in (0,2,5,8,12,14,18,23) for r in (0,1)})
                    l,k = ledger(xs,p,h,width,coeff)
                    chords += l
                    props += k
                    tests += 1
    # Two disjoint 1729 identities. At scale 5 the guard defect has
    # score valuation 4 but raw valuation 1, so the global ledger is
    # genuinely distinct from the optional raw return gate.
    plus,minus = (1,12,3,36),(9,10,27,30)
    assert sum(x**3 for x in plus) == sum(x**3 for x in minus)
    for scale, width, h in ((5,100,4),(25,500,6)):
        x,y,z,w = (scale*t for t in (1,9,27,36))
        d = x**3-y**3-z**3+w**3
        D = x-y-z+w
        assert len(set(plus+minus)) == 8
        assert d and D and d % 5**h == 0
        assert (D % 25 == 0) == (scale == 25)
        assert x//width == y//width != z//width == w//width
        l,k = ledger(sorted(scale*x for x in plus+minus),5,h,width,(1,0,0,0))
        chords += l
        props += k
    boxes,bases = cube_and_lift()
    print(f"short deep real cells: {tests} exact ledgers, {chords} true chord terms, {props} proper guarded deep terms, 2 actual cross-cell octet witnesses, {boxes} accepted boxes and {bases} common true bases")


if __name__ == "__main__":
    main()
