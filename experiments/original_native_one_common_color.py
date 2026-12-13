"""Exact fifth-scale and displaced signed checks. No finite PASS proves an exponent."""
from collections import Counter, defaultdict
from itertools import product


def bench(p, offset=0):
    assert p % 3 == 2
    roots = list(range(offset + 1, offset + p + 1))
    z = {x: x**3 for x in roots}
    assert len({v % p for v in z.values()}) == p
    books = defaultdict(list)
    dif = Counter()
    for x, y in product(roots, repeat=2):
        g = z[x]-z[y]
        dif[g] += 1
        books[g % p].append((x, y, g))
    assert all(len(b) == p for b in books.values())
    # Four integral score differences; C_4 and the congruence projection.
    c = Counter()
    raw = {k: Counter() for k in range(3)}
    for x, a in dif.items():
        for y, b in dif.items():
            v = x+y
            c[v] += a*b
            if v % p == 0:
                for k in raw:
                    raw[k][(v, k*y % 4)] += a*b
    t = sum(x*x for x in c.values())
    assert t * (4*(offset+p)**3+1) >= p**8
    cos4 = (1, 0, -1, 0)
    full, proper, bad = {}, {}, {}
    for s, book in books.items():
        if not s:
            continue
        bookpair = defaultdict(list)
        for (x,y,g), (a,b,h) in product(book, repeat=2):
            v = g-h
            assert not v % p
            bookpair[v].append((x,y,a,b))
        full[s] = Counter({v: len(points)**2 for v, points in bookpair.items()})
        proper[s] = Counter()
        for v, points in bookpair.items():
            if v and len(points) > 1:
                for lhs, rhs in product(points, repeat=2):
                    if len(set(lhs+rhs)) == 8:
                        proper[s][v] += 1
                        x,y,a,b = lhs
                        u,w,j,k = rhs
                        src = (x,b,w,j)
                        dst = (y,a,u,k)
                        assert sum(z[x] for x in src) == sum(z[x] for x in dst)
                        assert all((z[r]-z[l]-sgn*s)%p == 0
                                   for l,r,sgn in zip(src,dst,(-1,1,1,-1)))
        bad[s] = sum(full[s].values())-sum(proper[s].values())
        assert bad[s] <= 25*p*p*max(c0 for g,c0 in dif.items() if g)**2
    for k in raw:
        # H and J in (3) via exact Gaussian integers at d = k/4.
        h = sum(m*m*cos4[(k*v)%4] for v,m in c.items())
        j = raw[k][(0,0)]-raw[k][(0,2)]
        j2 = sum((raw[k][v,0]-raw[k][v,2])**2 +
                 (raw[k][v,1]-raw[k][v,3])**2
                 for v in c if v % p == 0)
        assert p*j2 >= h >= 0 and j >= 0
        signed = lambda book: sum(m*cos4[(k*v)%4] for v,m in book.items())
        for u, r in product((1,2,5), (2, 3, p//2, p)):
            e = {(u*x) % p for x in range(r)}
            w = Counter((x-y)%p for x in e for y in e)
            weight = sum(w.values())
            lhs = sum(w[s]*signed(full[s]) for s in full)
            clean = sum(w[s]*(signed(proper[s])+bad[s]) for s in full)
            assert clean >= lhs
            assert p*p*lhs >= weight*j2 - 2*p**3*j*w[0]
        # Additional endpoint grouping and arbitrary lag projection.
        for s,book in books.items():
            if not s:
                continue
            for ell in (1,2,3):
                u = [Counter(), Counter()]
                for (x,y,g),(a,b,l) in product(book, repeat=2):
                    if x%2 == a%2:
                        u[0][g-l] += 1
                    if y%3 == b%3:
                        u[1][g-l] += 1
                restricted = sum(m*u[1][v]*cos4[(k*v)%4]
                                 for v,m in u[0].items() if not v%ell)
                assert 6*ell*restricted >= signed(full[s])
    # Nonzero genuinely winning shift d=1/(100*(p+offset)^3): |d*v|<=.02.
    assert all(50*abs(v) <= 100*(p+offset)**3 for v in c)
    num = sum(sum(b.values()) for b in proper.values())
    print('checked p offset T proper colours',p,offset,t,num,
          sum(bool(b) for b in proper.values()))
    return num


if __name__ == '__main__':
    assert sum(bench(p) for p in (11,17,23,29,41,53)) > 0
    bench(17,17)
    print('PASS exact native same-colour lag recovery, Fejer masks and partitions')
