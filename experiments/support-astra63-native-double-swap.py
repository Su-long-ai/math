"""Finite checks of the native double-block receiver; not asymptotic evidence."""
from collections import Counter, defaultdict
from itertools import product
from random import Random

rng = Random(6549923)


def g(x, k):
    return x**3+k*x


def xfeature(a, b, p):
    u, r = (a+b) % p, (a-b) % p
    return (u*r % p, r)


def yfeature(x):
    return (x[1], -x[0])


def matvec(h, v, p):
    return tuple(sum(a*b for a,b in zip(row,v)) % p for row in h)


def diagonal(v, a, b, p):
    return (a*v[0] % p, b*v[1] % p)


def randmat(p):
    while True:
        (a,b),(c,d) = h = ((rng.randrange(p), rng.randrange(p)),
                             (rng.randrange(p), rng.randrange(p)))
        if (a*d-b*c) % p:
            return h


def dot(x, y, p):
    return sum(a*b for a,b in zip(x,y)) % p


def curve(p, k, t):
    return sorted({xf for a,b in product(range(p), repeat=2)
                   if (g(a,k)+g(b,k)) % p == t
                   if (xf:=xfeature(a,b,p))[1]})


def eq_between(t, s, p, k):
    for sign in (1,-1):
        for beta in range(1,p):
            alpha = sign*beta**2 % p
            if (s-sign*beta**3*t) % p == 0 and (not k or beta**2 % p == 1):
                yield alpha,beta


def on_origin_scaled(x, y, t, s, p, k):
    return any(diagonal(y, a, b, p) == x for a,b in eq_between(s,t,p,k))


def norm_ray(n, p):
    j = pow(next(x for x in n if x), -1, p)
    return tuple(j*x % p for x in n)


def gen_native_geometry():
    stats = Counter()
    for p,k,ts in [(13,0,(1,8,12)),(19,0,(2,3,18)),(31,0,(1,2,8,12)),(37,2,(1,2,8,15,36)),
                   (101,0,(1,8,20,27)),(59,2,(1,2,8,29,58))]:
        binary = {t:curve(p,k,t) for t in ts}
        for t,s in rng.sample(list(product(ts, repeat=2)), min(10, len(ts)**2)):
            equiv = list(eq_between(t,s,p,k))
            targets = [yfeature(y1)+yfeature(y2)
                       for y1,y2 in product(binary[t],binary[s])]
            full_sources = list(product(binary[t],binary[s]))
            if not targets:
                continue
            rays = defaultdict(set)
            deleted_rays = defaultdict(set)
            rows = []
            h1,h2 = randmat(p),randmat(p)
            for x1,x2 in full_sources:
                v,w = matvec(h1,x1,p),matvec(h2,x2,p)
                if 0 in v+w:
                    continue
                d1,d2 = pow(v[0],-1,p), pow(v[1],-1,p)
                n = diagonal(v,d1,d2,p)+diagonal(w,d1,d2,p)
                bad = on_origin_scaled(x1,x2,t,s,p,k)
                (deleted_rays if bad else rays)[norm_ray(n,p)].add(x1+x2)
                if not bad:
                    rows.append((x1+x2,n))
            assert max(map(len,rays.values()), default=0) <= 25
            stats["varying-diagonal-ray-atoms"] += len(rays)
            stats["geometric-curve-equivalences"] += len(equiv)
            if len(rows) < 2:
                continue
            for _ in range(48):
                (xx,x),(yy,y) = rng.sample(rows,2)
                if norm_ray(x,p) == norm_ray(y,p):
                    stats["proportional-source-normals"] += 1
                    continue
                # Normal annihilation of target graph Y_2=diag(beta,alpha)Y_1.
                is_bad = any(all((n[0]+b*n[2]) % p == (n[1]+a*n[3]) % p == 0
                                 for n in (x,y)) for a,b in equiv)
                if is_bad:
                    stats["exceptional-graph-normals"] += 1
                    continue
                y0 = rng.choice(targets)
                c1,c2 = dot(x,y0,p),dot(y,y0,p)
                ct = sum(dot(x,w,p)==c1 and dot(y,w,p)==c2 for w in targets)
                assert 1 <= ct <= 25, (p,k,t,s,x,y,ct)
                stats["independent-finite-plane-fibres"] += 1
                stats["maximum-finite-plane-size"] = max(stats["maximum-finite-plane-size"],ct)
    # A deliberate, genuinely large proportional ray if we forget the pure
    # variable scalar block excision. Its single-block scaling varies with t/s.
    p,k,t,s = (101,0,1,8)
    expected_second = set(curve(p,k,s))
    large = {(x,diagonal(x,4,2,p)) for x in curve(p,k,t)
             if x[0] and x[1] and diagonal(x,4,2,p) in expected_second}
    assert len(large)>40
    assert all(on_origin_scaled(x,y,t,s,p,k) for x,y in large)
    assert len({norm_ray((1,1,4,2),p) for _ in large})==1
    print("native modular fixtures", dict(stats), "deleted large scalar ray", len(large))
    assert stats["independent-finite-plane-fibres"]>400


def physical_scalar():
    p=13
    roots=[1,2,3,4,5,7,9,11,12,13,14,17,18,20,25,26,27,29,34,38,47,50]
    ds=Counter(a % p for a in roots)
    ep=sum(v*v for v in ds.values())
    cross={c:Counter() for c in range(1,p)}
    old=Counter()
    bad=Counter()
    seen_scales=set()
    for a,b in product(roots, repeat=2):
        for c,bk in cross.items():
            if (a-c*b) % p == 0:
                bk[a**3+b**3]+=1
    assert max(map(lambda b:sum(b.values()), cross.values()))<=ep
    for a,b,c,d in product(roots, repeat=4):
        z=a**3+b**3+c**3+d**3
        t=(a**3+b**3)%p
        s=(z-t)%p
        old[z,t]+=1
        if not (t and s):
            continue
        hits=[k for k in range(1,p) if (a-k*c) % p == (b-k*d) % p == 0]
        assert all((t-k**3*s) % p == 0 for k in hits)
        assert len(hits)<=3
        if hits:
            bad[z,t]+=1
            seen_scales.update(hits)
    old_bad_square=sum(v*v for v in bad.values())
    by_scales=0
    for bk in cross.values():
        b2=Counter()
        for x,y in product(bk,repeat=2):
            b2[x+y]+=bk[x]*bk[y]
        by_scales+=sum(v*v for v in b2.values())
    assert old_bad_square<=3*by_scales
    assert len(seen_scales)>8 and old_bad_square>1000
    print("true original integer cells",len(old),"variable scalars",len(seen_scales),
          "marked square",sum(v*v for v in old.values()),
          "bad scalar square",old_bad_square,"by-scales majorant",by_scales)


if __name__ == "__main__":
    gen_native_geometry()
    physical_scalar()
