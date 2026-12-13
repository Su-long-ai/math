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


def swap_both(P):
    a,b,c,d = P
    return (b,a,d,c)


def secant_ab(P,Y,k,p):
    z = sum(g(x,k) for x in P)
    inv3 = pow(3,-1,p)
    A = (sum((x*x+k*inv3)*y for x,y in zip(P,Y))
         +2*k*inv3*sum(P)-z) % p
    C = (sum(x*y*y+2*k*inv3*y for x,y in zip(P,Y))
         +k*inv3*sum(P)-z) % p
    return A,(C-A) % p


def ds_eliminant(P,Y,k,p,check=False):
    a,b = secant_ab(P,Y,k,p)
    ap,bp = secant_ab(swap_both(P),Y,k,p)
    D = (ap*b-a*bp) % p
    if check:
        assert D == -ds_eliminant(Y,P,k,p) % p
        assert (ap,bp) == secant_ab(P,swap_both(Y),k,p)
        u,r,v,d = (tuple((W[i]+sg*W[i+1]) % p for i in (0,2))
                   for W,sg in ((P,1),(P,-1),(Y,1),(Y,-1)))
        ts = tuple(sum(g(P[j],k) for j in (i,i+1)) % p for i in (0,2))
        inv3,inv4,inv6 = (pow(x,-1,p) for x in (3,4,6))
        Ae = (sum(((ui**2+ri**2)*inv4+k*inv3)*vi
                  for ui,ri,vi in zip(u,r,v))+2*k*inv3*sum(u)-sum(ts)) % p
        Ce = (sum(ui*vi*vi*inv6+2*k*vi*inv3+ui*ti*inv3*pow(vi,-1,p)
                  for ui,vi,ti in zip(u,v,ts))-sum(ts)) % p
        assert D == sum(ri*di*(Ae*vi-ui*Ce)
                        for ri,di,vi,ui in zip(r,d,v,u)) % p
        for Xi,Wi,Ai,Bi in ((P,Y,a,b),(swap_both(P),Y,ap,bp)):
            delta = tuple(y-x for x,y in zip(Xi,Wi))
            assert 3*Ai % p == sum((3*x*x+k)*h for x,h in zip(Xi,delta)) % p
            assert -3*Bi % p == sum(h**3 for h in delta) % p
        if b and bp:
            assert (D==0) == ((a*pow(b,-1,p)-ap*pow(bp,-1,p))%p==0)
    return D


def exceptional_ratios(p):
    rs = {x for x in range(1,p) if (x*x-1)*(x**3+1) % p == 0}
    # Finite checks of equation (4) on base-field q, not all extension q.
    params=0
    for w in (a for a in range(1,p) if (a**3-1)%p==0):
        for q in range(1,p):
            if (w*(q-2)*(w*pow(q,-1,p)-2)-1)%p:
                continue
            r=(q*q-2*q)%p
            q1=w*pow(q,-1,p)%p
            assert r*(q1*q1-2*q1)%p==1
            assert w!=1 or q==1
            rs.add(r)
            params+=1
    assert params<=6
    return rs


def unknown_equal_reading():
    stats=Counter()
    for p,k in ((13,0),(19,2),(31,6),(43,0),(59,2)):
        by_t=defaultdict(list)
        for a,b in product(range(p),repeat=2):
            t=(g(a,k)+g(b,k))%p
            if t and (a-b)%p and (a+b)%p:
                by_t[t].append((a,b))
        nonempty=list(by_t)
        for _ in range(320):
            t,s=rng.choices(nonempty,k=2)
            P=rng.choice(by_t[t])+rng.choice(by_t[s])
            Y=rng.choice(by_t[t])+rng.choice(by_t[s])
            D=ds_eliminant(P,Y,k,p,True)
            stats["arbitrary-true-residue-identities"]+=1
            stats["equal-unknown-residue-slope"]+=D==0
        stats["level-ratio-exceptions-in-base-field"]+=len(exceptional_ratios(p))
        assert max(map(len,by_t.values()))<=3*p
        units=[x for x in range(1,p) if (x*x+3)%p==0]
        for _ in range(60 if units else 0):
            b=rng.randrange(1,p)
            U=2*b*units[0]%p
            v1,v2=rng.randrange(1,p),rng.randrange(1,p)
            d1,d2=rng.randrange(p),rng.randrange(p)
            s=rng.randrange(1,p)
            inv3,inv6=pow(3,-1,p),pow(6,-1,p)
            head=((v1+U**2*v2*inv6)*(v1*d1+b*v2*d2)
                  - U**2*b*d2*(v2*v2*inv6+s*inv3*pow(v2,-1,p)))%p
            reduced=(v1*(v1-2*b*b*v2)*d1
                     +b*(v1*v2+4*b*b*s*pow(v2,-1,p))*d2)%p
            assert head==reduced
            stats["offcorner-leading-polynomial"]+=1

    # Exceptional z=0 carries a reduced product, not just a formal bad
    # ratio. Its constant raw sum ratio is 2, not a scalar equivalence.
    p,k,t,s,k0=197,0,1,196,2
    bins=defaultdict(list)
    for a,b in product(range(p),repeat=2):
        if (a-b)%p and (a+b)%p:
            bins[( (g(a,k)+g(b,k))%p, (a+b)%p )].append((a,b))
    plate=[P+Y for v in range(1,p)
           for P,Y in product(bins[t,v],bins[s,k0*v%p])]
    assert len(plate)>50 and (k0**3*t-s)%p!=0
    for P,Y in product(plate,repeat=2):
        assert ds_eliminant(P,Y,k,p,True)==0
        ab=[secant_ab(F,Y,k,p) for F in (P,swap_both(P))]
        stats["exceptional-plate-genuine-nonendpoint"]+=all(
            a and b and (a+b)%p for a,b in ab)
    assert stats["exceptional-plate-genuine-nonendpoint"]>400

    # Exact integer-level grouping retains the real repeated raw lifts.
    p,k=17,2
    A=list(range(1,20))+[22,25,29,41]
    by_i=defaultdict(list)
    ep=sum(v*v for v in Counter(a%p for a in A).values())
    R=Counter((g(a,k)+g(b,k))%p for a,b in product(A,repeat=2))
    B=Counter(g(a,k)+g(b,k) for a,b in product(A,repeat=2))
    assert max(R.values())<=3*ep
    for Q in product(A,repeat=4):
        z=sum(g(q,k) for q in Q)
        t=(g(Q[0],k)+g(Q[1],k))%p
        by_i[z,t].append(Q)
    assert all(len(qs)<=max(B.values())*R[t] for (z,t),qs in by_i.items())
    clean=exceptional_ratios(p)
    srcbad=0
    for (z,t),qs in by_i.items():
        s=(z-t)%p
        if not(t and s) or s*pow(t,-1,p)%p in clean:
            stats["physical-level-deletion-square"]+=len(qs)**2
            continue
        good=[Q for Q in qs if all((Q[j]-Q[j+1])%p for j in (0,2))]
        srcbad+=(len(qs)-len(good))*len(qs)
        for _ in range(min(2,len(good)//2)):
            Q,Y=rng.sample(good,2)
            assert sum(g(q,k) for q in Q)==sum(g(y,k) for y in Y)==z
            D=ds_eliminant(Q,Y,k,p,True)
            stats["physical-equal-integer-records"]+=1
            stats["physical-equal-unknown-slope"]+=D==0
    assert srcbad>0 and stats["physical-equal-integer-records"]>4000
    stats["physical-repeated-residue-loss"]=srcbad
    print("unknown shared slope",dict(stats),
          "actual exceptional plate size",len(plate))



def affine_reciprocal_plane():
    checks = 0
    for p in (7, 13, 19, 31, 37, 43, 61):
        roots = [i for i in range(p) if (3*i*i+1) % p == 0]
        assert len(roots) == 2
        for beta, gamma, alpha in product(roots, roots, range(1,p)):
            delta = 4*beta*gamma*pow(alpha,-1,p) % p
            ratio = -3*alpha**3*pow(8*beta,-1,p) % p
            assert ratio == alpha**2*pow(2*gamma*delta,-1,p) % p
            reverse = 27*delta**6*pow(64,-1,p) % p
            assert (reverse*ratio**2+1) % p == 0
            if reverse == ratio:
                assert (ratio**3+1) % p == 0
            for u in range(1,p):
                if (delta*u*u-6*gamma) % p:
                    continue
                for sign in (-1,1):
                    r = sign*2*pow(delta*u,-1,p) % p
                    assert (3*r*r+u*u) % p == 0
                    if (-3-sign*beta*u**3) % p:
                        continue
                    assert (u**6+27) % p == 0
                    assert (3*delta**3-8*gamma) % p == 0
                    assert (3*alpha**3-8*beta) % p == 0
                    assert ratio == p-1
                    checks += 1
        assert sum((4*(1-j**3)**2-3*(1-j*j)*(1-j**4)) % p == 0
                   for j in range(p)) <= 6
        for _ in range(100):
            a, c, ax, cx = (rng.randrange(p) for _ in range(4))
            if (a-c)*(ax-cx) % p == 0:
                continue
            h = a*pow(a-c,-1,p) % p
            hx = ax*pow(ax-cx,-1,p) % p
            for k in range(1,p):
                assert (hx==k*h%p) == (((1-k)*a*ax+k*a*cx-ax*c)%p==0)
    assert checks
    print("opposite-corner reciprocal-plane identities", checks)


def special_curvature():
    # Formal power series (at 1/D=0) up to degree two, mod p.
    # Multiply by D^-2 first and solve for the two secant readings.
    count=0
    for p in (7,13,19,31,37,43,61):
        for _ in range(500):
            U,V,S,a,w=(rng.randrange(p) for _ in range(5))
            if not U*V: continue
            vals=[]
            for s in (-1,1):
                n=[0,s*V*pow(2,-1,p),a+s*w]
                d=[-U*pow(4,-1,p), n[1], n[2]-S]
                f=[]
                for k in range(3):
                    f.append((n[k]-sum(d[j]*f[k-j] for j in range(1,k+1)))
                             *pow(d[0],-1,p)%p)
                vals.append(f)
            assert (vals[0][1]+vals[1][1])%p==0
            dx=(vals[1][1]-vals[0][1])%p
            assert (dx*U+4*V)%p==0
            dy=(vals[0][2]+vals[1][2])%p
            assert (dy*2*V**2+dx**2*(V**2+a*U))%p==0
            count+=1
    print('special-corner curvature formal jets',count)


def laurent_add(*xs):
    y=defaultdict(int)
    for x in xs:
        for k,v in x.items():
            y[k]+=v
    return y


def laurent_scale(c,x):
    return {k:c*v for k,v in x.items()}


def laurent_mul(x,y):
    z=defaultdict(int)
    for i,a in x.items():
        for j,b in y.items():
            z[i+j]+=a*b
    return z


def laurent_raw(u,r,p):
    inv2=pow(2,-1,p)
    return (laurent_scale(inv2,laurent_add(u,r)),
            laurent_scale(inv2,laurent_add(u,laurent_scale(-1,r))))


def formal_A(P,Y,z,k,p):
    inv3=pow(3,-1,p)
    acc={0:-z}
    for a,b in zip(P,Y):
        acc=laurent_add(acc,laurent_mul(
            laurent_add(laurent_mul(a,a),{0:k*inv3}),b),
            laurent_scale(2*k*inv3,a))
    return defaultdict(int,{j:a%p for j,a in acc.items()})


def whole_curve_corner_regression():
    checks=Counter()
    for p in (19,31,43,67):
        zz=next(x for x in range(1,p) if (3*x*x+1)%p==0)
        i3=pow(3,-1,p)
        for _ in range(55):
            t,s,U,V,rho=(rng.randrange(1,p) for j in range(5))
            z=(t+s)%p
            if not z:
                continue
            sign=rng.choice((1,-1))
            zs,zt=zz,sign*zz
            # Two independently ramified special+nonspecial ends with free
            # ratio rho of original pole scales. Evaluate from raw A, not
            # the already simplified rational l,l' limit.
            P=laurent_raw({2:t*i3},{-1:2},p)+laurent_raw(
                {-1:U},{-1:zs*U,2:2*s*i3*pow(zs*U*U%p,-1,p)},p)
            Y=laurent_raw({2:t*i3*pow(rho*rho%p,-1,p)},{-1:2*rho},p)+laurent_raw(
                {-1:V*rho},{-1:zt*V*rho,2:2*s*i3*pow(zt*V*V*rho*rho%p,-1,p)},p)
            P0=P if sign==1 else swap_both(P)
            P1=swap_both(P0)
            a0,c0=formal_A(P0,Y,z,0,p),formal_A(Y,P0,z,0,p)
            a1,c1=formal_A(P1,Y,z,0,p),formal_A(Y,P1,z,0,p)
            assert not a0[-3] and not c0[-3] and a1[-3] and c1[-3]
            x=(V*rho*pow(U,-1,p))%p
            q=(V*pow(U,-1,p))%p
            assert a1[-3]*x%p==c1[-3]
            assert 3*a0[0]%p==((t*q*q+s)*pow(x*x%p,-1,p)
                  +2*(t*sign*pow(q,-1,p)+s)*x-3*z)%p
            assert 3*c0[0]%p==((t*pow(q*q%p,-1,p)+s)*x*x
                  +2*(t*sign*q+s)*pow(x,-1,p)-3*z)%p
            checks["same-offcorner-pure-two-shore-blowups"]+=1

        for _ in range(60):
            k=rng.randrange(p)
            O=tuple(rng.randrange(p) for l in range(4))
            u=(O[0]+O[1])%p,(O[2]+O[3])%p
            r=(O[0]-O[1])%p,(O[2]-O[3])%p
            t,s=tuple((g(O[j],k)+g(O[j+1],k))%p for j in (0,2))
            z=(t+s)%p
            aconst=(2*k*i3*sum(u)-z)%p
            if not all((*u,*r,t,s,z,aconst)):
                continue
            tests=set()
            for rho in range(1,p):
                U=(u[0]+rho*rho*u[1])%p
                V=(r[0]*u[0]+rho*r[1]*u[1])%p
                if not (U and V):
                    continue
                P=tuple({0:x} for x in O)
                Y=laurent_raw({2:4*t*i3},{-1:1},p)+laurent_raw(
                    {2:4*s*i3*pow(rho*rho%p,-1,p)},{-1:rho},p)
                a,a1=formal_A(P,Y,z,k,p),formal_A(swap_both(P),Y,z,k,p)
                c,c1=formal_A(Y,P,z,k,p),formal_A(swap_both(Y),P,z,k,p)
                de=laurent_mul(laurent_add(a,laurent_scale(-1,c)),
                               laurent_add(a1,laurent_scale(-1,c1)))
                aa,ac1,a1c = laurent_mul(a,a1),laurent_mul(a,c1),laurent_mul(a1,c)
                sn=laurent_add(laurent_scale(2,aa),laurent_scale(-1,ac1),
                               laurent_scale(-1,a1c))
                dn=laurent_add(a1c,laurent_scale(-1,ac1))
                assert not sn[-3]%p
                curv=sn[-2]*de[-4]*pow(dn[-3]**2%p,-1,p)%p
                expected=-pow(2,-1,p)*(1+aconst*U*pow(V*V%p,-1,p))%p
                assert curv==expected
                tests.add(curv)
                checks["free-special-corner-curvatures"]+=1
            assert len(tests)>=3
    assert checks["same-offcorner-pure-two-shore-blowups"]>140
    assert checks["free-special-corner-curvatures"]>2500
    print("whole-curve regressions",dict(checks))


def swap_one(P):
    a,b,c,d=P
    return (b,a,c,d)


def nonspecial_raw(u,z,t,k,p):
    inv3=pow(3,-1,p)
    return laurent_raw({-1:u},
         {-1:z*u,1:-2*k*inv3*pow(z*u%p,-1,p),
          2:2*t*inv3*pow(z*u*u%p,-1,p)},p)


def adjacent_corner_regression():
    checks=Counter()
    for p in (19,31,43,67,73):
        zeta=next(z for z in range(1,p) if (1+3*z*z)%p==0)
        for _ in range(75):
            t,s,b,k,x=[rng.randrange(1,p) for j in range(5)]
            z=(t+s)%p
            if not z:
                continue
            kappa=rng.randrange(p)
            forced=(rng.randrange(5)==0)
            if forced:
                b=k=p-1
            e=rng.choice((1,-1))
            P=nonspecial_raw(1,zeta,t,kappa,p)+nonspecial_raw(b,zeta,s,kappa,p)
            Y=nonspecial_raw(x,e*zeta,t,kappa,p)+nonspecial_raw(k*x,zeta,s,kappa,p)
            P0=P if e==1 else swap_one(P)
            P1=swap_one(P0)
            A,C=formal_A(P0,Y,z,kappa,p),formal_A(Y,P0,z,kappa,p)
            A1,C1=formal_A(P1,Y,z,kappa,p),formal_A(Y,P1,z,kappa,p)
            assert not A[-3] and not C[-3] and A1[-3] and C1[-3]
            assert A1[-3]*x%p==C1[-3]
            assert 3*A[-1]%p==(-kappa*((1-x)**2*pow(x,-1,p)
                              +(b-k*x)**2*pow(k*x%p,-1,p)))%p
            assert 3*C[-1]%p==(-kappa*((1-x)**2
                              +(b-k*x)**2*pow(b,-1,p)))%p
            q=k*pow(b,-1,p)%p
            assert 3*A[0]%p==((t+s*pow(q*q%p,-1,p))*pow(x*x%p,-1,p)
                    +2*(t+s*q)*x-3*z)%p
            assert 3*C[0]%p==((t+s*q*q)*x*x
                    +2*(t+s*pow(q,-1,p))*pow(x,-1,p)-3*z)%p
            if forced:
                assert A[-1]==C[-1]==0
                checks["exact-kappa-cancel-on-minus-one-lines"]+=1
            checks["adjacent-NN-sign-flip-Laurent"]+=1

        for b,k in product(range(1,p),repeat=2):
            n0=(1+b*b*pow(k,-1,p))%p
            g2=(1+k*k*pow(b,-1,p))%p
            if b==k==p-1:
                continue
            if not(n0 or g2):
                assert (b*b-b+1)%p==0 and k==(1-b)%p
                # Projective matrix [[-2,k],[1,-2k]] must fail to
                # square to a scalar: evaluate its lower-left entry.
                assert (-2*(1+k))%p and 3*k%p
                checks["double-endpoint-noninvolution"]+=1
            elif not n0 and b!=1:
                x=2*pow(1-b,-1,p)%p
                G=(1-2*(1-b)*x+(1-b+b*b)*x*x)%p
                assert G==((1+b)**2*pow((1-b)**2%p,-1,p))%p!=0
                checks["single-endpoint-no-cancel"]+=1

    assert checks["adjacent-NN-sign-flip-Laurent"]>=300
    assert checks["double-endpoint-noninvolution"]>=6
    print("adjacent curve regressions",dict(checks))


def mixed_ratio_endpoint():
    checks=Counter()
    for p in (19,31,43,67,73):
        f=lambda x: pow(x%p,-1,p)
        rr=[z for z in range(p) if (3*z*z+1)%p==0]
        for b,c,d,z in product(rr,repeat=4):
            for a in range(1,p):
                D=4*b*c*f(a)%p
                S=-3*a**3*f(8*b)%p
                J=f(3*a*a*d*f(2))
                B=b*f(D)%p
                assert (B-a*f(4*c))%p==0
                raw=-2*B*J+z*J*J+3*B*B*S*z
                reduced=27*z*a**9*f(128*b)-a**3*f(3*c*d)-4*z*f(3)
                assert (raw*a**4-reduced)%p==0
                checks["mixed-corner-cubic"]+=1
    print("source ratio regression",dict(checks))


def affine_full_corners():
    checks=Counter()
    for p in (19,31,43,67,73,127):
        inv=lambda z: pow(z%p,-1,p)
        zeta=next(z for z in range(1,p) if (1+3*z*z)%p==0)
        for _ in range(140):
            V,h,j,U,W,x,t,s,k=[rng.randrange(1,p) for i in range(9)]
            beta,ga=(rng.choice((zeta,-zeta)) for i in range(2))
            a=6*beta*inv(V*V)%p
            eta=2*ga*V*V*inv(3)%p
            assert (a*eta-4*beta*ga)%p==0
            r1=(ga*h+eta*j)%p
            r2=(a*h+beta*j)%p
            t0=h*(h*h+3*r1*r1)*inv(4)%p
            s0=j*(j*j+3*r2*r2)*inv(4)%p
            assert (8*beta*s0+3*a**3*t0)%p==0
            if t0*s0*(t0+s0)%p:
                assert (ga*ga*V**6-9)%p
                e1,e2=rng.randrange(p),rng.randrange(p)
                P=laurent_raw({0:h},{0:r1},p)+laurent_raw({0:j},{0:r2},p)
                S={-1:V,0:V*e1,1:V*e2}
                D=laurent_add(laurent_scale(beta,S),{2:2*s0*inv(3*beta*V*V)})
                Y=laurent_raw({2:t0*inv(3)},{-1:2},p)+laurent_raw(S,D,p)
                A,C=formal_A(P,Y,t0+s0,0,p),formal_A(Y,P,t0+s0,0,p)
                Am,Cm=formal_A(swap_both(P),Y,t0+s0,0,p),formal_A(swap_both(Y),P,t0+s0,0,p)
                assert C[-2]==0 and (C[-1]+2*h*e1)%p==0
                assert (C[0]+h*(2*e2+e1**2)+t0+s0)%p==0
                assert Cm[-2]==(2*h+V*V*j*inv(3))%p
                assert A[-1]==h*(ga-3*inv(V**3))*(h+2*V*V*j*inv(3))%p
                assert Am[-1]==(-(ga+3*inv(V**3))*h*h-eta*h*j+V*j*j*inv(3))%p
                checks["arbitrary-line-plane"]+=1
            if x==1 or not (t+s)%p:
                continue
            eps=rng.choice((1,-1))
            q=V*inv(U)%p
            K=x*inv(q)%p
            P=laurent_raw({2:t*inv(3)},{-1:2},p)+nonspecial_raw(U,ga,s,k,p)
            Y=laurent_raw({2:t*inv(3*K*K)},{-1:2*K},p)+nonspecial_raw(x*U,eps*ga,s,k,p)
            R=P if eps==1 else swap_both(P)
            A,C=formal_A(R,Y,t+s,k,p),formal_A(Y,R,t+s,k,p)
            Ao,Co=formal_A(swap_both(R),Y,t+s,k,p),formal_A(swap_both(Y),R,t+s,k,p)
            assert not(A[-3] or C[-3] or A[-2] or C[-2])
            assert Ao[-3] and (Co[-3]-x*Ao[-3])%p==0
            assert not(Ao[-2] or Co[-2])
            assert A[-1]==-k*U*(1-x)**2*inv(3*x)%p
            assert C[-1]==x*A[-1]%p
            assert 3*A[0]%p==((t*q*q+s)*inv(x*x)+2*(t*eps*inv(q)+s)*x-3*(t+s))%p
            assert 3*C[0]%p==((t*inv(q*q)+s)*x*x+2*(t*eps*q+s)*inv(x)-3*(t+s))%p
            checks["nonpure-simultaneous"]+=1

        for eps,q in product((-1,1),range(1,p)):
            for t in range(1,p):
                s=1
                if not (t+s)%p:
                    continue
                const=2*t*eps*q+s-t*q*q
                cubic=t*inv(q*q)+s-2*(t*eps*inv(q)+s)
                match=(const-t-s)%p==0 and (cubic+t+s)%p==0
                assert match==((q-eps)%p==0)
                checks["forced-sign"]+=1
        for _ in range(150):
            t,k,u=[rng.randrange(1,p) for j in range(3)]
            rhs=(4*t*inv(u)-u*u-4*k)*inv(3)%p
            ds=[z for z in range(p) if z*z%p==rhs]
            if not ds:
                continue
            X=4*t*inv(3*u)%p
            Y=X*ds[0]%p
            assert (Y*Y-X**3+4*k*X*X*inv(3)+16*t*t*inv(27))%p==0
            Y0=4*t*zeta*inv(3)%p
            # Horizontal tangent at the nonspecial point: x(2P)=4k/3.
            W=4*k*inv(3)%p
            assert W and (Y0*Y0-W**3+4*k*W*W*inv(3)+16*t*t*inv(27))%p==0
            checks["elliptic-gate-model"]+=1
    print("full adaptive regressions",dict(checks))


def actual_owner_lines():
    X=range(1,15)
    targets=defaultdict(list)
    totals=Counter()
    p=11
    for P in product(X,repeat=4):
        z=sum(x**3 for x in P)
        t=(P[0]**3+P[1]**3)%p
        targets[z,t].append(P)
        totals[z]+=1
    T=sum(s*s for s in totals.values())
    W=sum(len(L)**2 for L in targets.values())
    assert (T,W)==(1000514,193418)
    stats=Counter()
    def line(P):
        return ((sum(P)+P[0]//p)%p, (P[0]+P[2]*P[3])%p, 1)
    for cell,group in targets.items():
        choices=defaultdict(set)
        for P in group:
            choices[tuple(x%p for x in P)].add(line(P))
        for P in group:
            row=Counter()
            for Q in group:
                a,b=secant_ab(P,Q,0,p)
                c,d=secant_ab(swap_both(P),Q,0,p)
                if not b*d%p:
                    continue
                l=-a*pow(b,-1,p)%p
                m=-c*pow(d,-1,p)%p
                row[l,m]+=1
                stats["finite-opposite"]+=1
            def count(eq):
                e,f,g=eq
                return sum(r for (l,m),r in row.items() if (e+f*l+g*m)%p==0)
            eqs=choices[tuple(x%p for x in P)]
            actual=count(line(P))
            major=max(map(count,eqs))
            assert major>=actual
            stats["adaptive"]+=actual
            stats["lift-majorant"]+=major
            stats["multiple-equations"]+=len(eqs)>1
    assert min(stats.values())>0, dict(stats)
    print("physical opposite lines n,T,W",len(X),T,W,dict(stats))


if __name__ == "__main__":
    gen_native_geometry()
    physical_scalar()
    unknown_equal_reading()
    affine_reciprocal_plane()
    special_curvature()
    whole_curve_corner_regression()
    adjacent_corner_regression()
    mixed_ratio_endpoint()
    affine_full_corners()
    actual_owner_lines()
