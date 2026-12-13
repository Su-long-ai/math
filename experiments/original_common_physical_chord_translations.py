"""Finite integer checks of the simultaneous chord alphabet identities."""
from collections import Counter, defaultdict
from functools import reduce
from itertools import product
from math import gcd
from operator import mul
from random import Random


def prod(xs):
    return reduce(mul, xs, 1)


def diff_hist(B):
    return Counter(a - b for a in B for b in B)


def cells(B, D):
    ans = defaultdict(set)
    for b in B:
        ans[b % D].add(b)
    return list(ans.values())


def formula(X, coeffs, primes, anchored):
    f = lambda x: sum(a * x**j for j, a in enumerate(coeffs))
    S = {f(x) for x in X}
    D = prod(primes)
    alphabets = [
        {f(a) - f(b) for a in X for b in X if a % p == b % p} - {0}
        for p in primes
    ]
    if anchored:
        alphabets.insert(0, {s - min(S) for s in S})
    local = [cells(B, D) for B in alphabets]
    hist = [diff_hist(B) for B in alphabets]
    folded = [Counter() for _ in alphabets]
    for H, groups in zip(folded, local):
        for B in groups:
            H.update(diff_hist(B))
    for H, full in zip(folded, hist):
        assert H == Counter({h: u for h, u in full.items() if h % D == 0})
    inter = set.intersection(*(set(H) for H in folded))
    observed = sum(prod(H[h] for H in folded) for h in inter)
    assert prod(H[0] for H in folded) == prod(map(len, alphabets))
    base = {a - b for a in S for b in S}
    Z = {a - b for a in base for b in base}
    max_cell = max(Counter(z % D for z in Z).values())
    levels = [sum(len(B) ** 2 for B in groups) for groups in local]
    assert observed * max_cell ** (len(alphabets) - 1) >= prod(levels)
    if anchored and coeffs == (0, 0, 0, 1) and all(p % 3 == 2 for p in primes):
        for h in inter - {0}:
            assert any(f(a) - f(b) == h and (a - b) % D == 0 for a in X for b in X)
    return len(inter - {0}), observed


def local_fixture(groups):
    H = [diff_hist(B) for B in groups]
    shifts = sum(prod(h[t] for h in H) for t in set.intersection(*(set(h) for h in H)))
    images = Counter(tuple(b[0] - u for u in b[1:]) for b in product(*groups))
    assert sum(c * c for c in images.values()) == shifts
    assert shifts * len(images) >= prod(len(B) ** 2 for B in groups)


def weighted_cube_fixture(X, D, anchored):
    S = {x**3 for x in X}
    order2 = Counter(a+b for a in S for b in S)
    Y = set(order2)
    C4 = Counter()
    for a, b in product(Y, repeat=2):
        C4[a-b] += order2[a]*order2[b]
    heavy = {h for h, wt in C4.items() if wt >= 3}
    lists = [Y, heavy]
    if anchored:
        lists.append({s-min(S) for s in S})
    Hs = [Counter({h: u for h, u in diff_hist(A).items() if not h % D}) for A in lists]
    W = {h: prod(H[h] for H in Hs) for h in set.intersection(*(set(H) for H in Hs))}
    m = sum(W.values())
    U = max(cells({a-b for a in S for b in S if a != b}, D), key=len)
    grouped = [cells(A, D) for A in lists]
    v = [U, *[B for bs in grouped for B in bs]]
    cap = max(len({a-b for a in A for b in B}) for A in v for B in v)
    coeff_num = prod(sum(H.values()) for H in Hs)
    coeff_den = cap**len(lists)
    lhs1 = sum(W[h] * sum(1 for u in U if u+h in U) for h in W)
    assert lhs1*coeff_den >= len(U)**2*coeff_num
    lhs2 = 0
    for h in W:
        V = {u for u in U if u+h in U}
        local = sum(W[k] * sum(1 for u in V if u+k in V) for k in W)
        lhs2 += W[h]*local
        assert local*coeff_den >= len(V)**2*coeff_num
    assert lhs2*m*coeff_den >= lhs1**2*coeff_num
    return sum(h != 0 for h in W)


def deep_actual_cube():
    tested = 0
    for coeffs in ((0, 0, 0, 1), (2, 3, -2, 1)):
        f = lambda x: sum(a*x**j for j, a in enumerate(coeffs))
        df = lambda x: sum(j*a*x**(j-1) for j, a in enumerate(coeffs) if j)
        for p, q in ((2, 5), (5, 7), (7, 11)):
            D = (p*q)**3
            x = next(r for r in range(40) if df(r) % p and df(r) % q)
            u, y = x+D, x+p*q
            v = y+2*D
            hs = (f(u)-f(x),f(y)-f(v))
            c = f(x)-f(y)
            assert all(h % D == 0 for h in hs)
            vals = {c+i*hs[0]+j*hs[1] for i,j in product(range(2), repeat=2)}
            assert len(vals) == 4
            Xs = (x,u)
            Ys = (y,v)
            for pp in (p,q):
                r = x % pp
                a = coeffs[3]
                br = 3*a*r+coeffs[2]
                unit = df(r)
                t0 = (x-r)//pp
                u0 = (y-r)//pp
                d0 = (t0-u0)%pp
                rhs = (c//pp-unit*d0)//pp % pp
                assert unit % pp and d0
                for ab, cd in product(Xs, Ys):
                    t, s = (ab-r)//pp, (cd-r)//pp
                    j = (t-s-d0)//pp
                    value = f(ab)-f(cd)
                    assert value in vals and (value-c) % D == 0
                    assert (t-s-d0) % pp == 0
                    assert (unit*j+br*d0*(2*t-d0)) % pp == rhs
                    assert (value//pp-unit*d0)//pp % pp == rhs
                    tested += 1
    return tested


def product_fibre_fixture():
    Y = {x**3+y**3 for x in range(-8, 10) for y in range(-9, 12)}
    checks = 0
    for p,q in ((2,3),(2,5),(3,5),(5,7)):
        for h,a in product((1,2,3), repeat=2):
            R, Q = p**h, q**a
            roots = cells(Y,R)
            quotient_spread = sum(len({((z-min(B))//R)%Q for z in B}) for B in roots)
            assert quotient_spread == len({z%(R*Q) for z in Y})
            checks += 1
    return checks


def raw_two_face_fixture():
    curves = faces = 0
    for p in (5, 7, 11, 13):
        for a, b, c in ((1,0,0),(1,2,3),(-2,1,5)):
            for r in range(p):
                L = 3*a*r*r+2*b*r+c
                B = 3*a*r+b
                if not L % p or not (3*a*L-4*B*B) % p:
                    continue
                inv = pow(L, -1, p)
                def F(t):
                    return L*t+p*B*t*t+p*p*a*t**3
                for d0 in (1, p-1):
                    t_actual = 3*p+2
                    u_actual = 2*p+2-d0
                    chord = F(t_actual)-F(u_actual)
                    coeff = d0*(3*a*L-4*B*B)*inv*inv % p
                    def read(t):
                        zz = (t-d0)%p
                        for q in (p,p*p):
                            diff = F(t)-F(zz)-chord
                            assert diff%q == 0
                            zz += q*(diff//q*inv % p)
                        assert (F(t)-F(zz)-chord)%p**3 == 0
                        return zz
                    s0, s1 = read(0), read(1)
                    for t in (-p, -1, 0, 1, p, p*p+3):
                        assert (read(t)-s0-(s1-s0)*t-p*p*coeff*(t*t-t))%p**3 == 0
                    curves += 1
                    for d1,d2 in ((1,1),(1,2),(-1,p-1),(p+2,2*p+1)):
                        t = t_actual
                        assert (read(t+d1+d2)-read(t+d1)-read(t+d2)+read(t))%p**3 == (2*p*p*coeff*d1*d2)%p**3
                        b1,b2 = (z+p*(2*B*d0*inv*z % p) for z in (d1,d2))
                        fvals = {(i,j):p*(F(t+i*d1+j*d2)-F(u_actual+i*b1+j*b2))
                                 for i,j in product(range(2),repeat=2)}
                        assert (fvals[1,1]-fvals[1,0]-fvals[0,1]+fvals[0,0])%p**4 == (2*p**3*L*coeff*d1*d2)%p**4
                        faces += 1
    return curves, faces


def genuine_fifth_face_family():
    p = 7
    a1, b1, a2, b2 = 15391, 12940, 11399, 1262
    g1, g2 = a1-b1, a2-b2
    t0, t1 = a1+b1, a2+b2
    assert a1**3-b1**3 == a2**3-b2**3
    AA = g2*t1-g1*t0
    assert AA > 0 and AA % p and g1 % p and (g1-g2) % p == 0
    assert (g1-g2) % p**2 and (t0+t1)%p == 0 and (t0-t1)%p
    l0 = 2*g1
    bbase = (g2-g1)//gcd(g2-g1,p*AA*l0)
    Lbase = -p*bbase*AA*l0//(g2-g1)
    assert bbase* p*AA*l0 == -(g2-g1)*Lbase
    scale = next(j for j in range(1,p) if (3*j*Lbase-4*(j*bbase)**2)%p)
    b, L = bbase*scale, Lbase*scale
    assert L%p and b%p
    f = lambda x: x**3+b*x*x+L*x
    shapes = 0
    for m in range(1,65):
        l = l0+4*g1*p**4*m
        u = p*p
        d = AA*(l-l0)//(2*g1)
        s = u+d
        assert s*(l*t0+s)%u == 0
        v = s*(l*t0+s)//u
        mids = (v+u,l*t0+2*s,v-u)
        assert (l*t0)**2+mids[0]**2 == mids[1]**2+mids[2]**2
        assert all((t-l*t0)%p**2 == 0 and (t-l*g1)%2 == 0 for t in mids)
        pairs = [(p*l*a2,p*l*b2)]+[(p*((t+l*g1)//2),p*((t-l*g1)//2)) for t in mids]
        assert len(set(sum((list(z) for z in pairs),[]))) == 8
        hrs = [f(x)-f(y) for x,y in pairs]
        assert len({h%p**4 for h in hrs})==1 and hrs[0]+hrs[1]==hrs[2]+hrs[3]
        ts = [x//p for x,y in pairs]
        us = [y//p for x,y in pairs]
        assert len({(t-u)%p for t,u in zip(ts,us)})==1 and (ts[0]-us[0])%p
        assert (ts[2]-ts[0])%p and (ts[3]-ts[0])%p
        assert (ts[0]+ts[1]-ts[2]-ts[3])%p
        assert (us[0]+us[1]-us[2]-us[3])%p
        shapes += 1
    return p,b,L,shapes


def is_prime(n):
    return n>=2 and all(n%d for d in range(2,1+int(n**0.5)))


def nearest(a,b):
    if b<0:
        a,b=-a,-b
    return (2*a+b)//(2*b)


def taxi_lattice_point(k,p):
    U,V=(p,0),(k,1)
    norm=lambda x: x[0]*x[0]+x[1]*x[1]
    while True:
        if norm(U)>norm(V):
            U,V=V,U
        q=nearest(U[0]*V[0]+U[1]*V[1],norm(U))
        if not q:
            break
        V=(V[0]-q*U[0],V[1]-q*U[1])
    radius=max(map(abs,U+V))
    X,Y=100*radius,10*radius
    det=U[0]*V[1]-U[1]*V[0]
    a0=nearest(X*V[1]-Y*V[0],det)
    b0=nearest(U[0]*Y-U[1]*X,det)
    for i,j in product(range(-3,4),repeat=2):
        A=(a0+i)*U[0]+(b0+j)*V[0]
        B=(a0+i)*U[1]+(b0+j)*V[1]
        w=13*A*A-19*B*B
        if B>0 and 9*B<A<11*B and B%p and w%p**2:
            assert (A-k*B)%p==0 and w%p==0
            return A,B
    raise AssertionError("local lattice fixture")


def pure_growing_face_family():
    checked = []
    for p in range(200000003,200004003,4):
        if not is_prime(p):
            continue
        residue=19*pow(13,-1,p)%p
        k=pow(residue,(p+1)//4,p)
        if k*k%p!=residue or not (38-286*k)%p:
            continue
        a,b=taxi_lattice_point(k,p)
        w=13*a*a-19*b*b
        t=38*b-286*a
        y,v=11*w+a*t,w+b*t
        assert 13*y*y-19*v*v==1554*w*w
        pair1=(13*w-y,19*w-v)
        pair2=(19*w+v,13*w+y)
        assert pair1[0]**3-pair1[1]**3==pair2[0]**3-pair2[1]**3
        g1,g2=pair1[0]-pair1[1],pair2[0]-pair2[1]
        T0,T1=sum(pair1),sum(pair2)
        AA=g2*T1-g1*T0
        assert g1%p and AA%p and (T0-T1)%p and g1>3*w
        assert (g2-g1)%p==0 and (g2-g1)%p**2
        W=(g2-g1)//p
        base=2*W
        l=T0*base*base
        A0=T0*base
        C=64*base  # fixed enlargement to reach strict common-shell signs at finite p
        for depth in (4,5,6):
            lam=p**(depth-2)
            d=-lam**2*C*C
            u=lam*C*(A0+lam*C)
            s=u+d
            v=A0*A0
            r=(2*g1*d-AA*l)//W
            assert s==lam*C*A0 and s*(l*T0+s)==u*v
            assert r*W==2*g1*d-AA*l and r%p and l%p
            mids=(v+u,l*T0+2*s,v-u)
            assert (l*T0)**2+mids[0]**2==mids[1]**2+mids[2]**2
            assert all((T-l*T0)%lam==0 and (T-l*g1)%2==0 for T in mids)
            pairs=[(r+p*l*pair2[0],r+p*l*pair2[1])]
            pairs += [(r+p*((T+l*g1)//2),r+p*((T-l*g1)//2)) for T in mids]
            flat=set(sum((list(pair) for pair in pairs),[]))
            assert len(flat)==8 and max(flat)<0, (p,depth,r,sorted(flat))
            hs=[-x**3+y**3 for x,y in pairs]
            assert hs[0]+hs[1]==hs[2]+hs[3] and len({h%p**depth for h in hs})==1
            ts=[-(x-r)//p for x,y in pairs]
            us=[-(y-r)//p for x,y in pairs]
            assert len({(t-u)%p for t,u in zip(ts,us)})==1 and (ts[0]-us[0])%p
            assert (ts[2]-ts[0])%p and (ts[3]-ts[0])%p
            assert (ts[0]+ts[1]-ts[2]-ts[3])%p and (us[0]+us[1]-us[2]-us[3])%p
            checked.append(p)
    assert checked
    return len(checked),min(checked),max(checked)


if __name__ == "__main__":
    rng = Random(0x64D8)
    for _ in range(60):
        k = rng.choice((2, 3, 4))
        groups = [{rng.randrange(-100, 100) for _ in range(5)} for _ in range(k)]
        local_fixture(groups)
    count_checks = count_nz = count_words = 0
    for coeffs in ((0, 0, 0, 1), (5, 3, -2, 1), (-1, 3, 2, -2)):
        for primes in ((2, 3), (2, 5), (3, 5), (2, 3, 5)):
            for X in (list(range(1, 16)), sorted(rng.sample(range(-18, 28), 14))):
                for anchored in (False, True):
                    shifts, pairs = formula(X, coeffs, primes, anchored)
                    count_checks += 1
                    count_nz += shifts
                    count_words += pairs
    assert count_nz > 0 and count_words > count_nz
    print(f"60 local Cauchy identities; {count_checks} actual joint bank/anchor checks; "
          f"{count_nz} nonzero shifts; {count_words} correlated score tuples")
    cube_count = sum(weighted_cube_fixture(tuple(range(-m,m+1)), D, anchor)
                     for m in (4,5,6) for D in (6,10) for anchor in (False,True))
    carries = deep_actual_cube()
    projected = product_fibre_fixture()
    assert cube_count > 0 and carries > 0
    print(f"12 weighted Jensen cube checks ({cube_count} nonzero weighted shifts); "
          f"{carries} true deep Taylor cube carries; {projected} mixed-power fibre checks")
    raw_curves, raw_faces = raw_two_face_fixture()
    print(f"{raw_curves} normalized true chord charts; {raw_faces} forbidden-unit face controls")
    p, b, L, shapes = genuine_fifth_face_family()
    print(f"{shapes} genuine infinite-family calibrations at p={p}, fixed cubic a=1,b={b},L={L}")
    number, least, greatest = pure_growing_face_family()
    print(f"{number} genuine pure-cube calibrations (depths 4–6) with growing primes {least}..{greatest}")
