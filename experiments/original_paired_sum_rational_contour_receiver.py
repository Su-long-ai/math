"""Exact finite checks for paired-sum contours and the rational-pencil payment."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import gcd, isqrt


def proper_divs(x):
    x = abs(x)
    assert x
    return {t for d in range(1, isqrt(x)+1) if x % d == 0
            for t in (d, x//d)}


def totient(n):
    return sum(gcd(j,n) == 1 for j in range(1,n+1))


def direction(v):
    x,y = v
    g = gcd(x,y)
    assert g
    x,y = x//g,y//g
    if x < 0 or (x == 0 and y < 0):
        x,y = -x,-y
    return x,y


def pencil(H, O):
    from math import lcm
    D = lcm(O[0].denominator, O[1].denominator)
    a,b = int(D*O[0]),int(D*O[1])
    m = max(abs(x) for x in H)
    r = Counter(x+y for x,y in product(H,repeat=2))
    shell = defaultdict(Counter)
    ascores = defaultdict(Counter)
    for x,y,z,w in product(H,repeat=4):
        uv = (D*(x+y)-a,D*(z+w)-b)
        if not all(uv):
            continue
        d = direction(uv)
        ascores[d][x**3+y**3+z**3+w**3] += 1
    for u,v in product(r, repeat=2):
        U,V = D*u-a,D*v-b
        if U*V:
            R = 2**(max(abs(U),abs(V)).bit_length()-1)
            shell[R][(U,V)] += r[u]*r[v]
    c = 0
    for R, points in shell.items():
        direct = sum(gcd(U,V)*w for (U,V),w in points.items())
        exact_floor = Counter()
        uu,vv = Counter(),Counter()
        for u in r:
            U = D*u-a
            if U and abs(U)<2*R:
                for d in proper_divs(U):
                    uu[d] += r[u]
        for v in r:
            V = D*v-b
            if V and abs(V)<2*R:
                for d in proper_divs(V):
                    vv[d] += r[v]
        for (u,v), mass in points.items():
            assert gcd(u,v) == sum(totient(d) for d in proper_divs(gcd(u,v)))
            q=max(abs(i) for i in direction((u,v)))
            assert R <= gcd(u,v)*q < 2*R
            for d in proper_divs(gcd(u,v)):
                exact_floor[d] += mass
            c += 1
        assert direct == sum(totient(d)*w for d,w in exact_floor.items())
        assert direct <= sum(d*w*vv[d] for d,w in uu.items())
        for d,w in uu.items():
            assert w <= len(H)*(1+4*Fraction(R*gcd(d,D),D*d))
        for d, ns in ascores.items():
            q = max(abs(i) for i in d)
            count_uv = sum(direction((D*u-a,D*v-b)) == d
                           for u,v in product(r,repeat=2)
                           if (D*u-a)*(D*v-b))
            assert count_uv <= 1+Fraction(4*m,q)
    return c


def contrasts(H):
    a,b,c,e = 2,-3,5,4
    f = lambda t: a*t**3+b*t*t+c*t+e
    count = 0
    for x,y,p,q in product(H, repeat=4):
        if x+y == p+q:
            u=x+y
            h=f(x)+f(y)-f(p)-f(q)
            assert 4*h == (3*a*u+2*b)*((x-y)**2-(p-q)**2)
            count+=1
    return count


def level_lines():
    levels = defaultdict(list)
    for u,v in product(range(-12,13),repeat=2):
        levels[Fraction(2*u-1,3*v-2)].append((u,v))
    checks = 0
    for c, pts in levels.items():
        if len(pts) < 2:
            continue
        u,v = pts[0]
        x,y = pts[1]
        # Integer determinant with the rational centre (1/2,2/3).
        assert (2*u-1)*3*(y-v) == (3*v-2)*2*(x-u)
        for t in (-3,-1,0,1,5):
            U,V = u+t*(x-u),v+t*(y-v)
            assert Fraction(2*U-1,3*V-2) == c
            checks += 1
    lines = defaultdict(set)
    for L in range(-80,81):
        if L != -7:
            lines[Fraction(L*L,L+7)].add(L)
    assert max(map(len,lines.values())) <= 2
    return checks + len(lines)


def adaptive_lines(H):
    from fractions import Fraction
    a,b,c,e = 2,-3,5,4
    f = lambda t: a*t**3+b*t*t+c*t+e
    vc = Fraction(-2*b,3*a)
    zc = 4*f(vc/2)
    checked = 0
    for A,B,C in ((1,1,1),(1,-1,0),(2,3,21),(3,-2,5),(5,7,-19)):
        u_at = lambda v: Fraction(C-B*v,A)
        exceptional = defaultdict(set)
        for x,y,p,q in product(H, repeat=4):
            u,v=x+y,p+q
            if A*u+B*v!=C or v==vc:
                continue
            z=f(x)+f(y)+f(p)+f(q)
            wx = lambda t: 4*A**3*(z-f(x)-f(u_at(t)-x)-2*f(t/2))
            g = wx(Fraction(v)); k=(3*a)**3*wx(vc)
            assert g.denominator == k.denominator == 1
            assert g == A**3*(3*a*v+2*b)*(p-q)**2
            assert int(k) % (3*a*v+2*b) == 0
            if not k and z != zc:
                exceptional[z].add(x)
            checked += 1
        assert all(len(xs)<=2 for xs in exceptional.values())
    return checked


def resultant(P,Q):
    while P and not P[-1]:
        P = P[:-1]
    while Q and not Q[-1]:
        Q = Q[:-1]
    if not P or not Q:
        return 0
    k,l = len(P)-1,len(Q)-1
    if not k or not l:
        return (P[0]**l if not k else Q[0]**k)
    R=[]
    for i in range(l):
        R.append([0]*i+P[::-1]+[0]*(l-1-i))
    for i in range(k):
        R.append([0]*i+Q[::-1]+[0]*(k-1-i))
    R=[[Fraction(x) for x in row] for row in R]
    det=Fraction(1)
    for j in range(k+l):
        z=next((i for i in range(j,k+l) if R[i][j]),None)
        if z is None:
            return 0
        if z!=j:
            R[z],R[j]=R[j],R[z]
            det=-det
        d=R[j][j]
        det*=d
        for i in range(j+1,k+l):
            m=R[i][j]/d
            if m:
                R[i]=[a-m*b for a,b in zip(R[i],R[j])]
    assert det.denominator==1
    return int(det)


def horner(coeffs, x):
    v=0
    for c in reversed(coeffs):
        v=v*x+c
    return v


def adaptive_curves(H):
    a,b,c,e=2,-3,5,4
    f=lambda t:a*t**3+b*t*t+c*t+e
    vc=Fraction(-2*b,3*a)
    zc=4*f(vc/2)
    checked=exceptions=0
    # C(u,v)=q(u)+scale*v+mixed*u*v.
    for q,scale,mixed in (((-12,1,1),-1,0), ((-5,0,1),-3,1),
                          ((-24,-2,0,1),2,0), ((-2,1),1,0),
                          ((1,0,2),-5,2)):
        dd=max(len(q)-1,2)
        low=list(q)
        low[0]+=scale*vc
        low[1]+=mixed*vc
        low=[int((3*a)**dd*u) for u in low]
        cache={}
        for x,y,p,r in product(H,repeat=4):
            u,v=x+y,p+r
            if horner(q,u)+scale*v+mixed*u*v or v==vc:
                continue
            z=f(x)+f(y)+f(p)+f(r)
            if z==zc:
                continue
            key=(z,x)
            if key not in cache:
                raw=[int(z-f(x)-f(-x)-2*f(vc/2)),
                     -(3*a*x*x-2*b*x+c),3*a*x-b,-a]
                g=[4*(3*a)**3*j for j in raw]
                cache[key]=(g,resultant(low,g))
            g,r0=cache[key]
            d=3*a*v+2*b
            assert horner(low,u)%d==0
            assert horner(g,u)%d==0
            assert r0%d==0
            checked+=1
            exceptions+=not r0
        zs={z for z,_ in cache}
        assert all(sum(not R for (T,_),(g,R) in cache.items() if T==z)
                   <=2*(len(low)-1) for z in zs)
    return checked,exceptions


def p_add(P, Q):
    return [ (P[i] if i<len(P) else 0) + (Q[i] if i<len(Q) else 0)
             for i in range(max(len(P),len(Q))) ]


def p_mul(P,Q):
    ans=[0]*(len(P)+len(Q)-1)
    for i,x in enumerate(P):
        for j,y in enumerate(Q):
            ans[i+j]+=x*y
    return ans


def p_comp(P,Q):
    ans=[0]
    for a in reversed(P):
        ans=p_add([a],p_mul(ans,Q))
    return ans


def factor_charts(H):
    k=-3
    F=lambda x:x**3+k*x
    fact=lambda x,y,h: x+y if h==0 else x*x-x*y+y*y+k
    ph=lambda x,h:[x,1] if h==0 else [x*x+k,-x,1]
    trials=exceptions=mixed=0
    seed=(0,3,7,11)
    a,b,c,d=seed
    zseed=sum(F(t) for t in seed)
    H=tuple(sorted(set(H)|set(seed)))
    for h,j in product(range(2),repeat=2):
        P0,Q0=fact(a,b,h),fact(c,d,j)
        W0=F(c)+F(d)
        k0=P0*P0+P0+Q0+2*W0+P0*Q0
        C0=[-k0,1,1]
        defs=[(C0,lambda P,Q,W:horner(C0,P)+Q+2*W+P*Q)]
        if h==0:
            base=[F(a)+F(-a)-zseed,k+3*a*a,-3*a,1]
            Qstar=fact(c,d,1-j)
            u=p_add(base,[-Q0])
            defs.extend([(base, lambda P,Q,W:horner(base,P)+Q*Qstar),
                         (u, lambda P,Q,W:horner(u,P)+Q+W)])
        for g,C in defs:
            rs={}
            for x,y,p,q in product(H,repeat=4):
                P,Q=fact(x,y,h),fact(p,q,j)
                W=F(p)+F(q)
                z=F(x)+F(y)+W
                if not(z and W and z-W) or C(P,Q,W):
                    continue
                assert Q and W==Q*fact(p,q,1-j)
                assert horner(g,P)%Q==0
                if (z,x) not in rs:
                    rs[z,x]=resultant(p_comp(g,ph(x,h)),[F(x)-z,k,0,1])
                R=rs[z,x]
                assert R%Q==0
                trials+=1
                exceptions+=not R
                if C==defs[-1][1] and len(defs)==3 and z==zseed and x==a and Q==Q0:
                    assert all(C(fact(x,t,h),Q,z-F(x)-F(t))==0
                               for t in (-13,-7,0,1,14,21,179))
                    # The Y^2-coefficient is 3(X-a). Its mixed resultant
                    # is a fixed factor times F(a)+F(y)-z, a nonzero W here.
                    assert (F(a)+F(y)-z)%Q==0
                    mixed+=1
            for z in {z for z,_ in rs}:
                assert sum(not R for (S,x),R in rs.items() if S==z)<=2*(len(g)-1)
    assert trials and exceptions and mixed
    return trials,exceptions,mixed



def native_pencils(H, p, k):
    from math import lcm
    F=lambda x:x**3+k*x
    pairs=Counter(F(x)+F(y) for x,y in product(H,repeat=2))
    T4=sum(v*v for v in pairs.values())
    cells=defaultdict(Counter)
    for x,y in product(H,repeat=2):
        S=F(x)+F(y)
        for R,c in pairs.items():
            cells[S+R,S%p][x,y]+=c
    Wr=W0=bad=column2=0
    norm_cases=intersection_tests=bad_words=0
    for (z,t),m in cells.items():
        count=sum(m.values())
        Wr+=count*count
        rs=Counter()
        for (x,y),c in m.items():
            rs[x%p,y%p]+=c
        column2+=sum(c*c for c in rs.values())
        if not t:
            W0+=count*count
            continue
        x0,y0=min(m)
        la=Fraction(1+(z+t)%3,p if (z+t)%2 else 1)
        mu=-k-Fraction(3*(x0-y0)**2+4*la*(x0+y0),4)
        assert la
        b=-4*la
        c=-4*(mu+k)
        bad_labels={Fraction(1,4)}
        if c:
            bad_labels.add((1+b*b/(4*c))/4)
        allowed=set()
        for label in bad_labels:
            a=4*label-1
            coeffs=(Fraction(3),-a,-b,-c)
            L=lcm(*(v.denominator for v in coeffs))
            ints=[int(L*v) for v in coeffs]
            g=0
            for v in ints:
                g=gcd(g,v)
            A,B,C,D=[v//g for v in ints]
            assert any(v%p for v in (A,B,C,D))
            hits={(r,s) for r,s in product(range(p),repeat=2)
                  if (F(r)+F(s)-t)%p==0
                  and (A*(r-s)**2+B*(r+s)**2+C*(r+s)+D)%p==0}
            assert len(hits)<=6
            intersection_tests+=1
            allowed.update(hits)
        mark=0
        for (x,y),v in m.items():
            U,d=x+y,x-y
            B=x*x-x*y+y*y+k
            label=(B+la*U+mu)/(U*U)
            a=4*label-1
            assert 3*d*d==a*U*U+b*U+c
            if label in bad_labels:
                assert (x%p,y%p) in allowed
                mark+=v
            else:
                assert (2*a*U+b)**2-12*a*d*d==b*b-4*a*c
                assert a and b*b-4*a*c
                norm_cases+=1
        assert mark
        bad_words+=mark
        bad+=count*mark
    row_energy=sum(c*c for c in Counter(x%p for x in H).values())
    assert column2<=T4*row_energy**2
    assert W0<=T4*(3*row_energy)**2
    assert bad*bad<=12*Wr*column2
    return intersection_tests,norm_cases,bad_words


def ratio_factorization(H):
    from collections import defaultdict
    trials=0
    for r,s in ((1,1),(1,2),(2,1),(2,3),(3,2)):
        fibres=defaultdict(list)
        for x,y in product(H,repeat=2):
            B,U=x*x-x*y+y*y,x+y
            fibres[Fraction(B**r,U**s)].append((B,U))
        for xs in fibres.values():
            for (B,U),(C,V) in product(xs,repeat=2):
                v=B*U-C*V
                if not v:
                    continue
                g,h=gcd(B,C),gcd(U,V)
                k,l=1,1
                while k**r<U//h:
                    k+=1
                while l**r<V//h:
                    l+=1
                assert (U,V,B,C)==(h*k**r,h*l**r,g*k**s,g*l**s)
                assert v==g*h*(k**(r+s)-l**(r+s))
                assert v%(g*h*(k-l))==0
                trials+=1
    assert trials
    return trials


if __name__ == "__main__":
    H = (-12,-7,-2,0,3,7,11,16)
    vertices = sum(pencil(H,O) for O in
                   ((Fraction(0),Fraction(0)),
                    (Fraction(1,2),Fraction(2,3)),
                    (Fraction(-83,31),Fraction(671,37))))
    assert resultant([-2,1],[-4,0,1])==0
    assert abs(resultant([-2,1],[-5,0,1]))==1
    cu, ex = adaptive_curves(H)
    assert cu>0
    fct, exc, mix = factor_charts(H)
    H2 = (3,5,6,10,12,15,17,20,21,30)
    nc,norm,bad = map(sum,zip(*(native_pencils(H2,p,2) for p in (7,11,13))))
    ratios=ratio_factorization(H2)
    print(f"{nc} old-cell primitive conic intersections, {norm} ordinary exact norms, {bad} exceptional true owners, "
          f"{ratios} actual projective factor collisions; "
          f"{fct} true dual-factor/score chart hits, {exc} exceptional-resultant, {mix} identically-zero mixed branches; "
          f"{cu} actual resultant-divisibility checks, {ex} exceptional actual words; "
          f"{adaptive_lines(H)} actual line divisibility checks; "
          f"{level_lines()} exact rational level-line checks; "
          f"{vertices} weighted physical pair-sum cells, "
          f"{contrasts(H)} exact signed same-axis contrasts")
