"""Finite arithmetic checks for the tilted moment-strip argument."""
from collections import Counter, defaultdict
from itertools import product, combinations
from math import gcd


def power_word(word):
    u,v,w,z = word
    return tuple(u**a + v**a - w**a - z**a for a in (1,2,3))


def word_checks(H):
    profiles = Counter()
    cases = Counter()
    for word in product(range(H), repeat=4):
        u,v,w,z = word
        h,q,c = power_word(word)
        S = u+v
        R3 = h*(4*c-h**3)-3*q*q
        assert R3 == 3*(h*h*(w-z)**2 - (h*S-q)**2)
        assert R3 == 3*(h*h*(u-v)**2 - (h*(S-h)-q)**2)
        shared = bool({u,v} & {w,z})
        if h and not R3:
            assert q % h == 0 and (h + q//h) % 2 == 0
            assert S - (h+q//h)//2 in ({u,v} & {w,z})
            cases["crossed"] += 1
        if not h:
            assert (u-v)**2-(w-z)**2 == 2*q and 2*c == 3*S*q
            if not q:
                assert shared
        if shared:
            continue
        profiles[h,q,c] += 1
        cases["proper"] += 1
        cases["proper_zero_first"] += int(h == 0)
    assert all(cases[k] > 0 for k in ("crossed","proper","proper_zero_first"))
    print("three moments",H,len(profiles),max(profiles.values()),dict(cases))


def f(C,x):
    a,b,c = C
    return ((a*x+b)*x+c)*x


def L(C,x):
    a,b,c = C
    return (3*a*x+2*b)*x+c


def B(C,x):
    a,b,c = C
    return 3*a*x+b


def strip(C,m,D,N,r,H,all_y,constants):
    a = C[0]
    P = m*D
    assert all(N<=x<2*N for x in (r,r+P*(H-1),*all_y))
    assert gcd(D,L(C,r)*B(C,r)) == 1
    stats = Counter()
    # Use a slightly enlarged strip so the code also exercises planar rank.
    width = 100*(abs(a)+1)*N*m*D*H*H
    for c in constants:
        points = defaultdict(set)
        for y,h in product(all_y, range(-2*H,2*H+1)):
            if gcd(D,L(C,y)*B(C,y)) != 1:
                continue
            residual = f(C,y)-c-P*L(C,r)*h
            if residual % (P*P) == 0 and abs(residual) <= width * P // 4:
                points[y%P].add((y,h))
        for ps in points.values():
            if len(ps)<2:
                continue
            y0,h0 = min(ps)
            coords = [((y-y0)//P,h-h0) for y,h in ps]
            for (t,v),(y,h) in zip(coords,ps):
                assert y == y0 + P*t
                assert (L(C,y0)*t-L(C,r)*v) % D == 0
            dets = [t*V-v*T for (t,v),(T,V) in combinations(coords,2)]
            assert all(d % D == 0 for d in dets)
            if any(dets):
                stats["rank_two"] += 1
                continue
            stats["line"] += 1
            if len(ps)>=4:
                stats["long_line"] += 1
            seq = sorted(coords)
            u,v = min(((T-t,V-v) for (t,v),(T,V) in zip(seq,seq[1:])),key=lambda x: x[0]**2+x[1]**2)
            count = len(ps)-1
            assert (u,v)!=(0,0)
            assert abs(u)*count <= max(t for t,v in seq)-min(t for t,v in seq)
            assert abs(v)*count <= max(v for t,v in seq)-min(v for t,v in seq)
            vals = [L(C,y0)*t-L(C,r)*v for t,v in seq]
            assert abs(L(C,y0)*u-L(C,r)*v)*count <= max(vals)-min(vals)
            for y,h in ps:
                assert (u*L(C,y)-v*L(C,r)) % D == 0
                if u:
                    reduced = D//gcd(D,u)
                    assert (L(C,y)-L(C,y0)) % reduced == 0
                else:
                    assert v%D == 0
    return stats


def paired(C,m,D,N,r,H):
    a = C[0]
    P = m*D
    roots = [r+P*u for u in range(H)]
    assigned = roots[0:2]+roots[3:]
    base = r % m
    rows = [(D,assigned)]
    used = set(assigned)
    for d in (3,4,7):
        start = N+(base-N)%m
        while gcd(d,L(C,start)*B(C,start))!=1:
            start+=m
            if start>N+10*m:
                break
        if gcd(d,L(C,start)*B(C,start))!=1:
            continue
        row = [start+m*d*j for j in range(H) if start+m*d*j not in used]
        rows.append((d,row))
        used.update(row)
    Y = [y for y in sorted(used) if gcd(D,L(C,y)*B(C,y))==1]
    assert set(assigned)<=set(Y)
    recs = defaultdict(Counter)
    proper = Counter()
    allscores = Counter()
    for x1,x2,x3,x4 in product(assigned,repeat=4):
        s = f(C,x1)+f(C,x2)-f(C,x3)-f(C,x4)
        h,q,c = power_word(tuple((x-r)//P for x in (x1,x2,x3,x4)))
        assert s == P*L(C,r)*h + P**2*B(C,r)*q + P**3*a*c
        allscores[s]+=1
        if not {x1,x2}&{x3,x4}:
            recs[s,h][q,c]+=1
            proper[s]+=1
    for (s,h), vals in recs.items():
        if len(vals)>1:
            step = abs(B(C,r))//gcd(B(C,r),a*P)
            c0 = min(c for q,c in vals)
            assert all((c-c0)%step==0 for q,c in vals)
    G = Counter(f(C,x)-f(C,y) for x,y in product(Y,repeat=2))
    V = Counter()
    for t,b in G.items():
        for u,d in G.items():
            V[t+u]+=b*d
    Z = sum(cnt*V[-t] for t,cnt in allscores.items())
    W = sum(cnt*V[-t] for t,cnt in proper.items())
    C2 = Counter(f(C,x)-f(C,y) for x,y in product(assigned,repeat=2))
    L2 = sum(cnt*V[-t] for t,cnt in C2.items())
    assert 0<W<Z and Z-W<=4*H*L2 and L2**2<=V[0]*Z
    print("proper contraction",C,m,D,"raw",len(used),"tested",len(Y),
          "proper",W,"full",Z,"row slopes",len(recs))
    constants = [f(C,r),f(C,r+m),f(C,r+P),f(C,r+2*P)]
    return strip(C,m,D,N,r,H,Y,constants)


if __name__=="__main__":
    word_checks(16)
    tests = [((1,0,0),1,5,600,611,9), ((1,2,-3),3,7,4400,4422,9),
             ((-2,-1,7),2,11,3400,3417,9)]
    merged = Counter()
    for C,m,D,N,r0,H in tests:
        r = next(t for t in range(r0,r0+3*D) if gcd(D,L(C,t)*B(C,t))==1)
        merged.update(paired(C,m,D,N,r,H))
    # A long line at large real scale, and a deliberately crowded small-scale case.
    C = (1,0,0)
    for D,N,H in ((19,10**8,12),(5,200,8)):
        r = N if N%D else N+1
        merged.update(strip(C,1,D,N,r,H,[r+D*j for j in range(H)],[f(C,r)]))
    assert merged["rank_two"] and merged["long_line"]
    print("tilted lattice categories",dict(merged))
