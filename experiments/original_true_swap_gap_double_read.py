"""Verify actual integer swap labels, modular tails, and exact clipping."""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product
from random import Random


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



def check_single_and_conic():
    rng = Random(20261212)
    single = 0
    line = 0
    for p in (7,11,13,17,23):
        a, b, c, e = 2, -3, (3*pow(2,-1,p)%p if p % 3 == 1 else 5), 1
        inv2, inv3a = pow(2,-1,p), pow(3*a,-1,p)

        def f(x):
            return (((a*x+b)*x+c)*x+e)%p

        for P1 in range(1,p):
            table = defaultdict(set)
            for Q1,Q2 in product(range(p),repeat=2):
                ell,m,u,hm,hp=row((P1,0,Q1,Q2))
                rr=(hp-hm)%p
                if rr:
                    v=score((P1,0,Q1,Q2),f)%p
                    table[(v,rr)].add((Q1,Q2))
            for (v,rr), targets in table.items():
                rec = set()
                for u in range(1,p):
                    C=rr*pow(3*P1,-1,p)%p
                    mm=C*pow(u,-1,p)%p
                    tt=P1-u
                    h=a*(tt**3+3*tt*mm*mm)+2*b*(tt*tt+mm*mm)+4*c*tt+8*e
                    if (h-4*(f(P1)+f(0)-v))%p == 0:
                        rec.add(((tt+mm)*inv2%p,(tt-mm)*inv2%p))
                assert len(rec)<=5 and rec==targets
                single += 1

        for sig in (-1,1):
            known=[]
            slopes = [k for k in range(1,p) if (k**3 - sig) % p == 0]
            for _ in range(240):
                P1,P2,R1,R2,qX,qY=(rng.randrange(p) for _ in range(6))
                if P1!=P2 and R1!=R2:
                    known.append((P1,P2,R1,R2,qX,qY))
            for k in slopes:
                h=b*(k-1)*inv3a%p
                P1,P2,qX=1,3,4
                R1,R2,qY=((k*x+h)%p for x in (P1,P2,qX))
                known.append((P1,P2,R1,R2,qX,qY))
            for P1,P2,R1,R2,qX,qY in known:
                lx,ly,sx,sy=P1-P2,R1-R2,P1+P2,R1+R2
                target=f(P1)+f(P2)-sig*(f(R1)+f(R2))-f(qX)+sig*f(qY)
                pairs=[]
                for s,t in product(range(p),repeat=2):
                    if (f(s)-sig*f(t)-target)%p:
                        continue
                    aX=(qX-s)*(sx-qX-s)
                    aY=(qY-t)*(sy-qY-t)
                    if (lx*aX-sig*ly*aY)%p==0:
                        pairs.append((s,t))
                if len(pairs)>6:
                    line+=1
                    options=[]
                    for k in slopes:
                        h=b*(k-1)*inv3a%p
                        psi=lambda x: (k*x+h)%p
                        if (R1,R2)==(psi(P1),psi(P2)) and qY in (psi(qX),psi(sx-qX)):
                            options.append((k,h))
                    assert options, (p,sig,(P1,P2,R1,R2,qX,qY),pairs)
    assert line>=12
    print(f"{single} exact (v mod p,r mod p) single-read cells, {line} genuine common-line exceptional fixtures")


def check_finite_field_menu():
    records = []
    for p in (101,107,113,131,137,149,167,191,227,257):
        if p % 3 != 2:
            continue
        cube = {x**3 % p:x for x in range(p)}
        squares = defaultdict(list)
        for q in range(p):
            squares[(2*q*q)%p].append(q)
        counts = Counter()
        for s in range(p):
            t = cube[(s**3-2)%p]
            for q in squares[(s*s-s+t*t+t)%p]:
                _,_,_,hmX,hpX=row((0,1,q,s))
                _,_,_,hmY,hpY=row((0,p-1,q,t))
                rx,ry=(hpX-hmX)%p,(hpY-hmY)%p
                assert rx==ry
                if rx:
                    counts[-q**3%p]+=1
        assert len(counts)>=p//10 and max(counts.values())<=6
        records.append((p,len(counts),sum(counts.values())))
    print(f"Finite-field-only early-menu obstruction: {records}")


def check_literal_early_menu():
    from math import lcm

    rows = []
    for p in (7,13,19,31,37,61,97,127,193,277):
        A = next(x for x in range(2,p) if x**3 % p == 1)
        k = Fraction(A**3+1, 2*A)+Fraction(p**7, p**20+1)
        t = -3*A*(A**3+1-2*A*k)/(-3*A*A*k*k+3*A**4*k+1-A**6)
        P,Q = (A+t, 1+k*t-A*A*t),(1+k*t, Fraction(A))
        base=P+Q
        den=lcm(*(x.denominator for x in base))
        a,b,c,d=(int(den*x) for x in base)
        assert len({a,b,c,d})==4 and min(a,b,c,d)>0 and den%p
        assert a**3+b**3 == c**3+d**3
        assert (a%p,b%p,c%p,d%p)==((den*A)%p,den%p,den%p,(den*A)%p)
        S=(a+b)%p
        ell=(a-b)%p
        assert S and ell and (c+d)%p==S and (c-d)%p==-ell%p
        rays=(a,b,c,d)
        I=list(range(p+2,2*p))
        support=set(rays) | {i*x for x in rays for i in I}
        assert len(support)>=len(I) and max(support)<=p**120
        menu_sizes=[]
        proper=0
        for i in (1,*I):
            menu=set()
            for j in I:
                ix=(i*a,i*b,j*a,j*b)
                iy=(i*c,i*d,j*c,j*d)
                if len(set(ix+iy))!=8:
                    continue
                assert score(ix,lambda x:x**3)==score(iy,lambda x:x**3)
                old=((i*a)**3-(j*a)**3)%p
                assert old==((i*c)**3-(j*c)**3)%p
                Lx,Mx,Ux,hm,hp=row(ix)
                Ly,My,Uy,tm,tp=row(iy)
                R=(hp-hm)%p
                assert R==(tp-tm)%p and R
                assert Lx**3 % p != Ly**3 % p
                menu.add(old)
                proper+=1
            menu_sizes.append(len(menu))
        assert min(menu_sizes)>=max(1,(p-17)//3)
        rows.append((p,len(support),menu_sizes[0],min(menu_sizes),proper))
    print(f"Literal proper fifth-endpoint early-menu fixtures: {rows}")


def check_same_shore_literal():
    from fractions import Fraction as F

    def elkies(r,s,t):
        return (
            -(s+r)*t*t + (s*s+2*r*r)*t - s**3 + r*s*s - 2*r*r*s - r**3,
            t**3 - (s+r)*t*t + (s*s+2*r*r)*t + r*s*s - 2*r*r*s + r**3,
            -t**3 + (s+r)*t*t - (s*s+2*r*r)*t + 2*r*s*s - r*r*s + 2*r**3,
            (s-2*r)*t*t + (r*r-s*s)*t + s**3 - r*s*s + 2*r*r*s - 2*r**3,
        )

    def choudhry(U,V,z):
        D=2*(U+V)*z*z
        return (
            D+4*V*z+V, D+4*V*z-U+2*V,
            -D+(U-3*V)*z+U, -D-(U+5*V)*z+U-2*V,
        )

    reports=[]
    for p in (13,19,31,37,61,97,127,193,277):
        zz=next(x for x in range(2,p) if x**3%p==1)
        L=p**4+1

        def close(center,residue):
            lower=int(F(center)*L)
            return F(lower+(residue-lower)%p,L)

        rr,ss,tt=close(-1,1),close(-3,2*zz),close(2,2*zz*zz)
        U,V,nC,nE=elkies(rr,ss,tt)
        C,E=-nC,-nE
        assert U**3+V**3==C**3+E**3
        S=choudhry(C,E,close(F(-1,10),0))
        assert sum(x**3 for x in S)==C**3+E**3
        scale=L**5
        SP=tuple(int(x*scale) for x in S)
        assert min(SP)>0 and len(set(SP))==4 and all(F(x,scale)==y for x,y in zip(SP,S))
        s1,s2,s3,s4=SP
        menu=set()
        count=0
        lower=int(F(-1,10)*L)
        for j in range(p):
            target=choudhry(U,V,F(lower+j,L))
            Y=tuple(int(x*scale) for x in target)
            assert all(F(x,scale)==y for x,y in zip(Y,target))
            assert min(Y)>0
            if len(set(Y+SP))!=8:
                continue
            y1,y2,y3,y4=Y
            Xrow=(s2,s1,y1,y4)
            Yrow=(s4,s3,y3,y2)
            assert score(Xrow,lambda x:x**3)+score(Yrow,lambda x:x**3)==0
            old=(s2**3-y1**3)%p
            assert (old+s4**3-y3**3)%p==0
            _,_,_,lo,hi=row(Xrow)
            _,_,_,llo,hhi=row(Yrow)
            r=(hi-lo)%p
            assert (r+hhi-llo)%p==0
            if r:
                assert not any(k**3%p==p-1 and (k*s2-s4)%p==0 and (k*s1-s3)%p==0 for k in range(p))
                menu.add(old)
                count+=1
        assert count >= p-33 and len(menu)>=max(1,(p-33)//3)
        reports.append((p,len(menu),count))
    print(f"Same-sign literal proper native-match fixtures: {reports}")

    from math import prod
    aux=(41,43,47,59)
    R=prod(aux)
    lift_reports=[]
    for p in (13,19,31,37,61,97,127,193,277):
        zz=next(x for x in range(2,p) if x**3%p==1)
        L=(p*R)**40+1

        def close_crt(center,rp,rq):
            want=rq+R*((rp-rq)*pow(R,-1,p)%p)
            lower=int(F(center)*L)
            return F(lower+(want-lower)%(p*R),L)

        rr=close_crt(-1,1,-1)
        ss=close_crt(-3,2*zz,-3)
        tt=close_crt(2,2*zz*zz,2)
        U,V,nC,nE=elkies(rr,ss,tt)
        C,E=-nC,-nE
        assert U**3+V**3==C**3+E**3
        rq=-pow(10,-1,R)%R
        center=F(-1,10)
        S=choudhry(C,E,close_crt(center,0,rq))
        scale=L**5
        SP=tuple(int(x*scale) for x in S)
        assert all(x>0 and x%p for x in SP)
        assert all(F(x,scale)==y for x,y in zip(SP,S))
        for qaux in aux:
            assert len({x%qaux for x in SP})==4
        bad3=sum((10*x)**3 for x in SP[:3])%43
        assert bad3==12 and pow(bad3,14,43)==36
        sparsity=[{x**k+y**k for x,y in combinations(SP,2)} for k in (1,2,3)]
        lower=int(center*L)
        start=lower+(rq-lower)%R
        retained=[]
        for j in range(p):
            T=choudhry(U,V,F(start+R*j,L))
            TP=tuple(int(x*scale) for x in T)
            assert all(F(x,scale)==y for x,y in zip(TP,T))
            assert min(TP)>0
            assert all((SP[i]-TP[i])%aux[i]==0 for i in range(4))
            if len(set(TP+SP))!=8 or any(t%p in (0,s%p) for t,s in zip(TP,SP)):
                continue
            assert (sum(SP)-sum(TP))%p
            if any(sparsity[k-1] & {x**k+y**k for x,y in combinations(TP,2)} for k in (1,2,3)):
                continue
            retained.append(TP)
        alphabet=set(SP)|{x for row4 in retained for x in row4}|{p*aux[0]*i for i in range(1,p+1)}
        if p <= 31:
            from itertools import combinations_with_replacement
            for j in range(4):
                cubes=[rs[j]**3 for rs in retained]
                sums=[sum(t) for t in combinations_with_replacement(cubes,4)]
                assert len(sums)==len(set(sums))
        q1=aux[0]
        phase_value=(63**3-42**3)*pow(10**3,-1,q1)%q1
        numerator=pow(phase_value,-1,q1)
        menus=set()
        by_aux=[Counter(x%(p*qaux) for x in alphabet) for qaux in aux]
        for i,x in enumerate(SP):
            assert by_aux[i][x%(p*aux[i])]==1
        for TP in retained:
            for i,x in enumerate(TP):
                assert by_aux[i][x%(p*aux[i])]==1 and (x-SP[i])%aux[i]==0
            s1,s2,s3,s4=SP
            t1,t2,t3,t4=TP
            Xrow=(s2,s1,t1,t4)
            Yrow=(s4,s3,t3,t2)
            v=score(Xrow,lambda x:x**3)
            assert v+score(Yrow,lambda x:x**3)==0
            assert numerator*v%q1==1
            old=(s2**3-t1**3)%p
            assert (old+s4**3-t3**3)%p==0
            _,_,_,lo,hi=row(Xrow)
            _,_,_,l2,h2=row(Yrow)
            assert (hi-lo+h2-l2)%p==0
            if (hi-lo)%p:
                menus.add(old)
        assert len(menus)>=max(1,(p-40)//3)
        lift_reports.append((p,len(retained),len(menus),len(alphabet)))
    print(f"Fixed true auxiliary edges + unique (p,q)-lifts: {lift_reports}")


def check_three_tags():
    rng=Random(20261213)
    maxima=Counter()
    cases=0
    for p in (5,11,17,23,29):
        half=list(range(1,(p+1)//2))
        cases_p=list(product(half,repeat=4)) if p<=11 else [tuple(rng.choice(half) for _ in range(4)) for _ in range(480)]
        for a,b,c,d in cases_p:
            L,M=(a-b)%p,(c-d)%p
            if not L or not M:
                continue
            S=(a+b+c+d)%p
            C1=(a**3+c**3)%p
            C2=(b**3+d**3)%p
            assert C1 and C2
            if (L+M)%p:
                inv=pow(L+M,-1,p)
                trials=[
                    (q,(M*S+(L-M)*q-2*M*qp)*inv%p,
                     qp,(L*S-2*L*q+(M-L)*qp)*inv%p)
                    for q,qp in product(range(p),repeat=2) if (q**3+qp**3-C1)%p==0
                ]
            else:
                h=S*pow(2,-1,p)%p
                trials=[(q,s,(h-q)%p,(h-s)%p) for q,s in product(range(p),repeat=2) if (q**3+(h-q)**3-C1)%p==0]
            solutions=set()
            for q,s,qp,sp in trials:
                if (s**3+sp**3-C2)%p:
                    continue
                X=(a,b,q,s)
                Y=(c,d,qp,sp)
                _,_,u,lo,hi=row(X)
                _,_,uy,l2,h2=row(Y)
                assert (u+uy)%p==0
                if (hi-lo)%p == 0:
                    continue
                assert (hi-lo+h2-l2)%p==0
                assert (a**3-q**3+c**3-qp**3)%p==0
                assert (score(X,lambda x:x**3)+score(Y,lambda x:x**3))%p==0
                solutions.add((q,s,qp,sp))
            key=("equal" if L==M else ("opposite" if (L+M)%p==0 else "regular"))
            assert len(solutions)<={"equal":6,"opposite":4,"regular":9}[key], (p,key,solutions)
            maxima[key]=max(maxima[key],len(solutions))
            cases+=1
    print(f"Three tags without menus: {cases} finite source patterns, maxima {dict(maxima)}")



def check_three_tag_lifts():
    from math import lcm

    def poly(U,V,z):
        a=2*(U+V)*z*z
        return (a+4*V*z+V,a+4*V*z-U+2*V,-a+(U-3*V)*z+U,-a-(U+5*V)*z+U-2*V)
    cases=0
    for p in (1427,1439,1499):
        A0,B0=63,42
        h=43*p
        k0=Fraction(A0**3+B0**3,2*A0)
        kk=k0+Fraction(h**8,h**25+1)
        t=-3*A0*B0*(A0**3+B0**3-2*A0*kk)/(-3*A0*A0*kk*kk+3*A0**4*kk+B0**6-A0**6)
        dst=(Fraction(A0),B0+kk*t)
        src=(A0+B0*B0*t,dst[1]-A0*A0*t)
        assert t and sum(z**3 for z in src)==sum(z**3 for z in dst)
        assert sum(src)!=sum(dst)
        D=h**15+1
        base=lcm(*(x.denominator for x in src+dst))*(10*D)**2
        scale=base*(10*pow(base,-1,h)%h)
        z0=Fraction(-1,10)
        SP=tuple(int(scale*x) for x in poly(*src,z0))
        assert all(Fraction(x,scale)==y for x,y in zip(SP,poly(*src,z0)))
        assert tuple(x%p for x in SP)==(273,63,672,42)
        assert all(0<x%p<(p+1)//2 for x in SP)
        assert pow(sum((10*x)**3 for x in SP[:3])%43,14,43)==36
        banned=[{u**i+v**i for u,v in combinations(SP,2)} for i in (1,2,3)]
        a,b,c,d=SP
        records=set()
        for j in range(1,130):
            zs=z0+Fraction(h*j,D)
            QP=tuple(int(scale*x) for x in poly(*dst,zs))
            assert all(Fraction(x,scale)==y for x,y in zip(QP,poly(*dst,zs)))
            s1,s2,s3,s4=QP
            if len(set(SP+QP))!=8 or any(banned[i-1] & {u**i+v**i for u,v in combinations(QP,2)} for i in (1,2,3)):
                continue
            assert min(QP)>0 and sum(SP)!=sum(QP)
            assert tuple(x%p for x in QP)==(273,63,672,42)
            X=(a,b,s3,s4)
            Y=(c,d,s1,s2)
            _,_,u,lo,hi=row(X)
            _,_,uy,l2,h2=row(Y)
            assert (u+uy)%p==0 and (hi-lo)%p and (hi-lo+h2-l2)%p==0
            assert (a**3-s3**3+c**3-s1**3)%p==0
            assert score(X,lambda x:x**3)+score(Y,lambda x:x**3)==0
            records.add(QP)
            cases+=1
        assert len(records)>=115
    print(f"Three-tag literal regular lifts: {cases} F0-F6 octets on three singleton residue tuples")



def check_shifted_three_tags():
    rng=Random(20261214)
    tested=0
    records=0
    max_fibre=0
    special=0
    for p in (11,17,19,23,29,31):
        inv2=pow(2,-1,p)
        inv3=pow(3,-1,p)
        square=defaultdict(list)
        for x in range(p):
            square[x*x % p].append(x)
        for kap in (0,1,-2,7):
            def f(x):
                return (x**3+kap*x)%p
            instances=[]
            for _ in range(400):
                pp=tuple(rng.randrange(p) for _ in range(4))
                S=rng.randrange(p)
                B1=rng.randrange(p)
                instances.append((pp,S,B1))
            instances.append(((1,2,1,2),2,1))
            if kap==0 and p%3==2:
                last=next(x for x in range(p) if x**3 % p == (-6)%p)
                instances.append(((1,2,1,last),2,2))
            for (a,b,c,d),S,B1 in instances:
                B2=(f(a)+f(b)+f(c)+f(d)-B1)%p
                L,M=(a-b)%p,(c-d)%p
                if not S or not B1 or not B2 or (3*S*S+16*kap)%p==0 or L==M==0:
                    continue
                if (4*B1-S*(S*S+4*kap))%p==0 and B1==B2:
                    special+=1
                D=(a+b-c-d)%p
                tau=(a+b+c+d-S)%p
                old=(f(a)+f(c)-B1)%p
                cnt=Counter()
                for v in range(1,p):
                    w=(S-v)%p
                    if not w:
                        continue
                    U=(4*B1*pow(v,-1,p)-v*v-4*kap)*inv3%p
                    V=(4*B2*pow(w,-1,p)-w*w-4*kap)*inv3%p
                    for x,y in product(square[U],square[V]):
                        q,qp=(v+x)*inv2%p,(v-x)*inv2%p
                        s,sp=(w+y)*inv2%p,(w-y)*inv2%p
                        X,Y=(a,b,q,s),(c,d,qp,sp)
                        _,_,ux,lo,hi=row(X)
                        _,_,uy,l2,h2=row(Y)
                        r=(hi-lo+h2-l2)%p
                        assert (score(X,f)+score(Y,f))%p==0 and (ux+uy)%p==tau
                        assert (f(a)+f(c)-f(q)-f(qp))%p==old
                        lhs=(D+tau-x-y)*((L-M)*(2*v-S)+(L+M)*(x-y))+2*tau*M*(2*v-S-x+y)
                        assert (lhs-4*r*inv3)%p==0
                        cnt[r]+=1
                        records+=1
                if cnt:
                    max_fibre=max(max_fibre,max(cnt.values()))
                    assert max(cnt.values())<=64
                tested+=1
    assert special>0
    print(f"General shifted bins: {tested} source/sum shapes, {records} pointwise targets, maximum {max_fibre}, {special} cancellation-of-poles shapes")

if __name__ == "__main__":
    check_actual()
    check_modular()
    check_single_and_conic()
    check_finite_field_menu()
    check_literal_early_menu()
    check_same_shore_literal()
    check_three_tags()
    check_three_tag_lifts()
    check_shifted_three_tags()
