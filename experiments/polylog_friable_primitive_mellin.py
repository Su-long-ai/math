"""Independent finite checks for primitive lifted Mellin and signed Heilbronn gates."""
from cmath import exp, pi


def e(n, x):
    return exp(2j * pi * (x % n) / n)


def tame_table(p):
    for g in range(2, p):
        vals = {pow(g, k, p): k for k in range(p - 1)}
        if len(vals) == p - 1:
            return vals
    raise AssertionError(p)


def teich(p, j, r):
    return pow(r % p, p**(j-1), p**j)


def wild(p, j, v):
    m = p**j
    u = ((v * pow(teich(p, j, v), -1, m) - 1) % m) // p
    return (u-p*u*u*pow(2,-1,p**(j-1))) % (p**(j-1))


def inner(p, lam, nu, ti, tj, tab, vals):
    p2, p3 = p*p, p**3
    actual = p2 * sum(e(p-1,-ti*tab[(w+1)%p]-tj*tab[w%p])
                      * e(p2,-lam*vals[(w+1)%p3]-nu*vals[w])
                      for w in range(1,p3) if w%p and (w+1)%p)
    found = [r for r in range(1,p-1)
             if (lam*pow(r+1,-1,p)+nu*pow(r,-1,p))%p==0]
    assert len(found)<=1
    if not found:
        assert abs(actual)<1e-5
        return 0
    r, = found
    assert nu%p and (lam+nu)%p
    linear = (lam*pow(r+1,-1,p2)+nu*pow(r,-1,p2))%p2
    assert not linear%p
    quadratic = (-lam*pow(2*r*(r+1)**2,-1,p))%p
    tail = sum(e(p,quadratic*a*a-(linear//p)*a) for a in range(p))
    expected = (p**3 * e(p-1,-ti*tab[r+1]-tj*tab[r])
                * e(p2,-lam*vals[r+1]-nu*vals[r])*tail)
    assert abs(actual-expected)<1e-5
    assert abs(abs(actual)-p**3.5)<1e-5
    return 1


def exterior(p, lam, nu, tau, te, tab, vals):
    p2 = p*p
    assert (lam+nu)%p
    a = 2*(lam+nu)%p2
    v = (lam+nu)*4*pow(2,-1,p)%p
    actual = sum(e(p2,a*z+p*v*z*z)*e(p-1,-te*tab[z%p])
                 * e(p,-tau*vals[z]) for z in range(1,p2) if z%p)
    if not tau:
        assert abs(actual)<1e-6
        return 0
    raw = tau*pow(a,-1,p)%p
    rawz = teich(p,2,raw)
    assert (a*rawz-teich(p,2,tau)-p*tau*vals[a%p2])%p2==0
    expected = p*e(p2,a*rawz+p*v*raw*raw)*e(p-1,-te*tab[raw])
    assert abs(actual-expected)<1e-6
    assert abs(abs(actual)-p)<1e-6
    m = (lam+nu)%p
    sigma = (nu//p+tau)%p
    assert ((nu//p)*tau*pow(m,-1,p) + tau*tau*pow(2*m,-1,p)
            -(sigma*sigma-(nu//p)**2)*pow(2*m,-1,p))%p==0
    return 1


def hs(p, x, y, k, tab):
    p2 = p*p
    a,b = wild(p,2,x),wild(p,2,y)
    def H(t,z):
        return sum(e(p-1,-t*tab[u])*e(p2,teich(p,2,u))*e(p,z*u)
                   for u in range(1,p))
    actual = sum(e(p-1,t*(tab[x%p]-tab[y%p]))*H(t,k+a)
                 * H(t,k+b).conjugate() for t in range(p-1))/(p-1)
    r = y*pow(x,-1,p)%p
    parameter = (1-teich(p,2,r)+p*((k+a)-r*(k+b)))%p2
    expected = sum(e(p2,parameter*teich(p,2,u)) for u in range(1,p))
    assert abs(actual-expected)<1e-7
    if r==1:
        assert abs(actual-(p-1 if x%p2==y%p2 else -1))<1e-7
    else:
        assert parameter%p



def higher_support_check(p, s, low, part, M=2):
    m = p**s
    fresh = [part+p**(s-1)*w0 for w0 in range(p)]
    roots = [(v*pow(M*(low+p*v),-1,m)) % m for v in fresh]
    assert len(set(roots))==p
    for v,z in zip(fresh,roots):
        assert (low*M*z*pow(1-p*M*z,-1,m)-v)%m == 0
    def exterior_phase(z):
        zsum=0
        for degree in range(1,4*s+5):
            pp, bare = 0,degree
            while bare%p==0:
                pp+=1
                bare//=p
            e0=degree-1-pp
            if e0<s:
                zsum += p**e0*pow(M*z,degree,m)*pow(bare,-1,m)
        return zsum%m
    base = exterior_phase(roots[0])
    for w0,z in enumerate(roots):
        assert (exterior_phase(z)-base-p**(s-1)*w0*pow(low,-1,p))%m==0
    logs=[wild_full(p,s+1,z) for z in roots]
    classes = {v%p**(s-1) for v in logs}
    assert len(classes)==p
    assert len({v%p**(s-2) for v in logs})==1
    if s<=3:
        # The free phase depending only on the low digit is arbitrary.
        weights=[e(p,w0*w0+2*w0) for w0 in range(p)]
        for k in range(m):
            val=sum(weights[W%p]*e(m,(k-logs[W%p])*W) for W in range(m))
            want=p**(s-1) if k%p**(s-1) in classes else 0
            assert abs(abs(val)-want)<1e-7
    return len(classes)*p


def wild_full(p, j, v):
    m=p**j
    z=(v*pow(teich(p,j,v),-1,m)-1)%m//p
    total=0
    for degree in range(1,4*j+5):
        pp,bare=0,degree
        while bare%p==0:
            pp+=1
            bare//=p
        power=degree-1-pp
        if power<j-1:
            total+=(-1)**(degree+1)*p**power*pow(z,degree,m)*pow(bare,-1,m)
    return total%(p**(j-1))



def vp(x, p, cap):
    if not x:
        return cap
    n = 0
    while n < cap and x % p == 0:
        x //= p
        n += 1
    return n


def adaptive_tangent_check(p, s):
    tests = 0
    j, depth = 3*s+1, p**s
    q = p**j
    A = 2*p
    inv = lambda n: pow(n, -1, q)
    for S in range(1, 3*p):
        if S % p == 0:
            continue
        for x in range(1, 2*p):
            if x % p == 0:
                continue
            b = S-A*x
            for U in (0, 1, p-1, p+2, depth-1):
                H = depth*U
                lhs = p*(b*(wild_full(p,j,b)-wild_full(p,j,b-H))
                         - S*(wild_full(p,j,S)-wild_full(p,j,S-H)))
                xi = (A//p)*x*inv(2*b*S)
                assert (lhs-p**(2*s+1)*xi*U*U) % q == 0
                tests += 1
            for u in (0, 1, 3, p+2):
                # The free highest key detects the literal score, not x.
                xp = x+p**(s-1)
                Sp = S+depth*u
                bp = Sp-A*xp
                bd = (wild_full(p,s+1,b)-wild_full(p,s+1,bp))//p**(s-1)
                assert (bd+(A//p)*(x-xp)//p**(s-1)*inv(b)+u*inv(b))%p == 0
                # On the true same-S shore the first compensator is one
                # digit flatter than the actual cofactor, but not two.
                xp = x+p**s
                bp = S-A*xp
                a = wild_full(p,j,b)+(A//p)*x*inv(b)
                ap = wild_full(p,j,bp)+(A//p)*xp*inv(bp)
                assert vp(a-ap,p,j-1) == s+1
                tests += 1
    return tests


def local_legendre(x, p):
    z = pow(x%p,(p-1)//2,p)
    return -1 if z == p-1 else z


def completed_tangent_gram_check(p, s):
    depth = p**s
    primitive = [l for l in range(depth) if l%p]
    tests = 0
    # Represent all relative-depth possibilities plus unequal unit phases.
    differences = {0, 1, 2, *[p**d for d in range(s)],
                  *[2*p**d for d in range(s)]}
    for dx in differences:
        x = 1
        xp = (x-dx) % depth
        if not xp%p:
            continue
        for du in differences:
            d, t = vp(dx,p,s), vp(du,p,s)
            if d==s:
                target = depth if t==s else 0
            elif t<d:
                target = 0
            elif (s-d)%2==0:
                target = p**((s+d)//2) if 2*t-d>=s else 0
            elif 2*t-d==s-1:
                target = local_legendre(x*xp,p)*p**((s+d+1)//2)/(p-1)
            else:
                target = 0
            G = sum(e(depth,l*(x*v*v-xp*(v-du)**2))
                    for l in primitive for v in range(depth))/len(primitive)
            assert abs(G-target) < 1e-7
            tests += 1
    return tests


def restricted_tangent_gram_check(p, q):
    from itertools import product
    V = {(u,v) for u in range(p) for v in range(q) if (3*u+v)%5<2}
    diff = list(product(range(p),range(q)))
    # Arbitrary non-product complex weights on the actual context array.
    a = {z: (1+z[0]*z[1]%3)*e(p*q,3*z[0]+2*z[1]) for z in diff}
    tests = 0
    for u in diff:
        complete = 0
        for v in V:
            for l, m in product(range(1,p),range(1,q)):
                w = sum(a[z]*e(p,l*z[0]*(u[0]-v[0])**2)
                        *e(q,m*z[1]*(u[1]-v[1])**2) for z in diff)
                complete += abs(w)**2/((p-1)*(q-1))
        # Projectors P_j = I-constant, Q_j = constant.
        modes = [(i,j) for i in (0,1) for j in (0,1)]
        predicted = 0
        for i,j in modes:
            support = sum((u[0]!=v[0])==i and (u[1]!=v[1])==j for v in V)
            eigen = p*q*support/((p-1)**i*(q-1)**j)
            projection = 0
            for z in diff:
                cell = sum(a[t]*((int(z[0]==t[0])-1/p) if i else 1/p)
                            *((int(z[1]==t[1])-1/q) if j else 1/q)
                            for t in diff)
                projection += abs(cell)**2
            predicted += eigen*projection
        assert abs(complete-predicted)<1e-7
        tests += 1
    return tests



def inverse_score_check(height,y,packing):
    # Genuine coprime smooth dyadic pairs, not random inverse rows.
    from collections import Counter
    from fractions import Fraction
    from itertools import product
    from math import gcd

    def smooth(n):
        for v in range(2,y+1):
            while n%v==0:
                n//=v
        return n==1

    roots=[a for a in range(height//2+1,height+1) if smooth(a)]
    rows=[]
    for a,b in product(roots,repeat=2):
        if gcd(a,b)!=1:
            continue
        S=a+b
        k=pow(a,-1,b)
        ell=(a*k-1)//b
        r=k+ell
        assert r==pow(a,-1,S)
        assert Fraction(k,b)-Fraction(ell,a)==Fraction(1,a*b)
        assert Fraction(k,b)-Fraction(r,S)==Fraction(1,b*S)
        assert Fraction(r,S)-Fraction(ell,a)==Fraction(1,a*S)
        rows.append((a,b,S,r))
    assert len({Fraction(r,S) for a,b,S,r in rows})==len(rows)
    code={}
    coverage=Counter()
    words=0
    for left,right in product(rows,repeat=2):
        a,b,S,r=left
        c,d,T,z=right
        H=S-T
        if not H:
            continue
        g=gcd(S,T)
        u,v=S//g,T//g
        A,B=Fraction(H*r,S),Fraction(H*z,T)
        assert (A.denominator,B.denominator)==(u,v)
        assert (A.numerator,B.numerator)==((u-v)*r,(u-v)*z)
        assert (a*r-1)%g==0 and a*r>1
        tag=A+packing*B
        assert tag.denominator==u*v
        assert tag.numerator%(packing)==((u-v)*v*r)%packing
        assert gcd((u-v)*v,packing)==1
        got_r=tag.numerator*pow((u-v)*v,-1,packing)%packing
        assert got_r==r
        assert tag not in code or code[tag]==(A,B)
        code[tag]=(A,B)
        coverage[(A,B)]+=1
        words+=1
    assert words>0 and max(coverage.values())>0
    return words



def direct_residual_check(height, y):
    from collections import defaultdict
    from fractions import Fraction
    from itertools import product
    from math import gcd,lcm

    def smooth(n):
        for p in range(2,y+1):
            while n%p==0:
                n//=p
        return n==1

    roots=[a for a in range(height//2+1,height+1) if smooth(a)]
    pairs=[(a,b,a+b) for a,b in product(roots,repeat=2)]
    exact=defaultdict(set)
    words=0
    for (a,b,S),(c,d,T) in product(pairs,repeat=2):
        H=S-T
        if not H:
            continue
        g=gcd(S,T)
        u,v=S//g,T//g
        A,B=Fraction(H,b*S),Fraction(H,d*T)
        L=lcm(abs(A.numerator),abs(B.numerator))
        delta=gcd(abs(u-v),b,d)
        assert L*delta==abs(u-v)
        assert Fraction(L,1)/abs(A)==(b//delta)*u
        assert Fraction(L,1)/abs(B)==(d//delta)*v
        assert abs(A)<Fraction(2,height) and abs(B)<Fraction(2,height)
        exact[(A,B)].add((u,v,b,d))
        words+=1
    for (A,B),keys in exact.items():
        L=lcm(abs(A.numerator),abs(B.numerator))
        X,Y=Fraction(L,1)/abs(A),Fraction(L,1)/abs(B)
        for u,v,b,d in keys:
            assert X.denominator==Y.denominator==1
            assert X.numerator%u==Y.numerator%v==0
            delta=abs(u-v)//L
            assert b==delta*X.numerator//u and d==delta*Y.numerator//v
    assert words
    return words



def scalar_residual_check(height,y):
    from fractions import Fraction
    from itertools import product
    from math import gcd

    def smooth(n):
        for p in range(2,y+1):
            while n%p==0:
                n//=p
        return n==1

    roots=[a for a in range(height//2+1,height+1) if smooth(a)]
    pairs=[(a,b,a+b) for a,b in product(roots,repeat=2)]
    tests=0
    for (a,b,S),(c,d,T) in product(pairs,repeat=2):
        H=S-T
        if not H:
            continue
        g=gcd(S,T)
        u,v=S//g,T//g
        t=u-v
        x,y0=b*u,d*v
        for m in (1,2,3):
            for sign in (-1,1):
                D=H*(Fraction(1,(b*S)**m)+sign*Fraction(1,(d*T)**m))
                if not D:
                    assert sign==-1 and x==y0
                    assert b%v==d%u==0 and b//v==d//u
                    continue
                B=D.denominator
                if m==1 and sign==1:
                    assert gcd(u,d)%(u//gcd(u,B))==0
                    assert gcd(v,b)%(v//gcd(v,B))==0
                elif m>=2:
                    miss_u=u//gcd(u,B)
                    miss_v=v//gcd(v,B)
                    miss_b=b//gcd(b,B)
                    assert gcd(u,d)%miss_u==gcd(v,b)%miss_v==0
                    assert miss_b%miss_v==0
                    assert (gcd(b,t)*gcd(b,d))%(miss_b//miss_v)==0
                    rat=D/t
                    assert (rat.numerator*g**(m-1)*x**m-rat.denominator)*y0**m == sign*rat.denominator*x**m
                tests+=1
    return tests


def cyclic_cell_check(Q,q0,y):
    from math import gcd
    def smooth(n):
        for p in range(2,y+1):
            while n%p==0:
                n//=p
        return n==1

    dmax=2*Q
    roots=[n for n in range(Q,2*Q+1) if smooth(n)]
    checked=0
    for H in (2,3,5,7):
        for a in (1,2,3,5,11,19,27,43,63):
            if gcd(a,q0)!=1:
                continue
            for shift in range(0,q0,7):
                rows=[(n,shift+(a*n-shift+q0//2)%q0-q0//2)
                      for n in roots if abs((a*n-shift+q0//2)%q0-q0//2)<=H]
                for d in range(8*H,dmax+1):
                    if not smooth(d):
                        continue
                    pts=[(n//d,r) for n,r in rows if n%d==0]
                    if len(pts)<2:
                        continue
                    u0,r0=pts[0]
                    u1,r1=pts[1]
                    for w,z in pts[2:]:
                        det=(u1-u0)*(z-r0)-(w-u0)*(r1-r0)
                        assert det%q0==0 and abs(det)<q0 and det==0
                    du,dr=u1-u0,r1-r0
                    m=d*du
                    db=(a*m-dr)//q0
                    assert a*m-db*q0==dr
                    g=gcd(m,db)
                    assert dr%g==0
                    if dr:
                        assert d//gcd(d,g)>0 and (m//g)%(d//gcd(d,g))==0
                    checked+=1
    return checked


def rank_two_check():
    from itertools import combinations, product
    from math import gcd,lcm
    tests=0
    bank=(5,7,11,15,21,35)
    shorts=[u for u in product(range(2,9),repeat=3) if gcd(*u)==1]
    vs=(2,3,4,5,6,7,8,9,10,11,12,14,15,16)
    for q in bank:
        for v in product(vs,repeat=3):
            if any(gcd(t,q)!=1 for t in v):
                continue
            vv=(v[0],v[1],-v[2])
            actual=[u for u in shorts if sum(a*b for a,b in zip(u,vv))%q==0]
            for (a,b,c),(d,e,f) in combinations(actual,2):
                cross=(b*f-c*e,c*d-a*f,a*e-b*d)
                g=gcd(*cross)
                assert g>0
                m=q//gcd(q,g)
                n=tuple(x//g for x in cross)
                assert all(gcd(x,m)==1 for x in n)
                assert (n[0]*vv[1]-n[1]*vv[0])%m==0
                assert (n[0]*vv[2]-n[2]*vv[0])%m==0
                tests+=1
    assert tests
    return tests



def odd_quartic_carrier_check():
    from itertools import product
    tests=0
    for a,b,c,d in product(range(9,17),repeat=4):
        def read(a,b,c,d):
            P,Q=b*c,a*d
            dx=a*a+d*d-b*b-c*c
            L=(dx*dx-4*(Q-P)**2)*(dx*dx-4*(Q+P)**2)
            J=(4*(Q*Q+P*P)-dx*dx)*P*Q
            return L,J

        L,J=read(a,b,c,d)
        s,h=a+d,a-d
        u,v=b+c,b-c
        assert L==(s*s-u*u)*(h*h-u*u)*(s*s-v*v)*(h*h-v*v)
        assert (L==0)==(s==u or abs(h)==abs(v))
        assert read(-a,b,c,d)==(L,-J) and read(a,-b,c,d)==(L,-J)
        assert read(a,b,-c,d)==(L,-J) and read(a,b,c,-d)==(L,-J)
        if L==0:
            assert J==8*(a*b*c*d)**2
            for p in (3,7,11):
                if (a*b*c*d)%p:
                    assert local_legendre(J,p)==local_legendre(8,p)
        tests+=1
    return tests


def rooted_late_realignment_check(height,y):
    from collections import Counter, defaultdict
    from itertools import product
    from math import gcd

    def smooth(n):
        for p in range(2,y+1):
            while n%p==0:
                n//=p
        return n==1

    roots={a for a in range(height//2+1,height+1) if a%2==0 and smooth(a)}
    cases=0
    for a in sorted(roots):
        u=next((p for p in (3,5,7,11,13) if a%p==0),0)
        if not u:
            continue
        M=u**7
        rows=defaultdict(dict)
        ck={}
        for b,c in product(roots,repeat=2):
            d=b+c-a
            if d not in roots or len({a,b,c,d})!=4:
                continue
            k,h=a-b,a-c
            P=(2*k-u)*(2*k-2*u)*(2*k-3*u)
            if gcd(P,M)!=1:
                continue
            ck[k]=8*k*pow(P,-1,M)%M
            rows[k][h]=(-1,1,2)[(3*k+h)%3]
        edges={(k,h):w for k,row in rows.items() for h,w in row.items()}
        Hs={h for k,h in edges}
        Ls={k+h for k,h in edges}
        zh=lambda h: (1,-1,2,-2)[(a+h)%4]
        tl=lambda l: (2,-1,1,-2)[(a+3*l)%4]
        original=Counter()
        diff=Counter()
        sums=Counter()
        total=0
        for k,row in rows.items():
            for h,hp in product(row,repeat=2):
                if h==hp:
                    continue
                t=ck[k]*(h-hp)%M
                original[t]+=row[h]*row[hp]*zh(h)*zh(hp)*tl(k+h)*tl(k+hp)
                total+=1
        wanted=0
        for delta in {h-hp for h,hp in product(Hs,repeat=2) if h!=hp}:
            for h,l in product(Hs,Ls):
                k=l-h
                hp,lp=h-delta,l-delta
                if (k,h) not in edges or (k,hp) not in edges:
                    continue
                assert lp==k+hp and a-lp in roots
                t=ck[k]*delta%M
                diff[t]+=edges[k,h]*edges[k,hp]*zh(h)*zh(hp)*tl(l)*tl(lp)
                wanted+=1
        crossings=0
        for s in {h+l for h,l in product(Hs,Ls)}:
            cell={h for h in Hs if s-h in Ls}
            for h,hp in product(cell,repeat=2):
                k=s-h-hp
                if h==hp or (k,h) not in edges or (k,hp) not in edges:
                    continue
                assert s-hp==k+h and s-h==k+hp
                c,cp,d,dp=a-h,a-hp,a-(s-hp),a-(s-h)
                assert c+dp==cp+d==2*a-s and c-d==cp-dp==k
                t=ck[k]*(h-hp)%M
                assert ck[k]*(hp-h)%M==(-t)%M
                sums[t]+=edges[k,h]*edges[k,hp]*(zh(h)*tl(s-h))*(zh(hp)*tl(s-hp))
                crossings+=1
        assert original==diff==sums and total==wanted==crossings
        cases+=total
    return cases


def main():
    itotal=etotal=hs_total=0
    for p in (5,7,11):
        assert p>=5
        tab = tame_table(p)
        p2,p3=p*p,p**3
        vals3={w:wild(p,3,w) for w in range(1,p3) if w%p}
        vals2={w:wild(p,2,w) for w in range(1,p2) if w%p}
        for lam in (1,p+1,p2-1):
            for nu in (0,*range(1,p),p,p+2,p2-lam):
                itotal+=inner(p,lam,nu,1,2,tab,vals3)
                if (lam+nu)%p:
                    for tau in range(p):
                        etotal+=exterior(p,lam,nu,tau,2,tab,vals2)
        for x in range(1,min(2*p,p2)):
            if x%p==0:
                continue
            for y in range(1,min(2*p,p2)):
                if y%p:
                    hs(p,x,y,2,tab)
                    hs_total+=1
    high=sum(higher_support_check(p,s,low,part)
             for p in (5,7) for s in (2,3) for low in (1,2)
             for part in (1,min(3,p-1)))
    print("PASS: high-depth exact Fourier support keys:",high)
    tangents = sum(adaptive_tangent_check(p,s) for p in (5,7,11) for s in (1,2,3))
    grams = sum(completed_tangent_gram_check(p,s) for p,s in ((5,1),(5,2),(5,3),(7,1),(7,2)))
    restricted = restricted_tangent_gram_check(5,7)
    print("PASS: same-shore tangent / completed Gauss / joint restricted Gram:",
          tangents, grams, restricted)
    words=sum(inverse_score_check(h,y,l) for h,y,l in ((30,7,67),(42,11,89),(60,13,127)))
    residual=sum(direct_residual_check(h,y) for h,y in ((30,7),(42,11),(60,13)))
    scalars=sum(scalar_residual_check(h,y) for h,y in ((24,7),(36,11),(50,13)))
    print("PASS: unwrapped scalar residual / four-odd carrier cases:",
          scalars, odd_quartic_carrier_check())
    cells=sum(cyclic_cell_check(Q,q0,y) for Q,q0,y in ((128,131,7),(192,193,11),(256,257,11)))
    rank=rank_two_check()
    assert cells
    print("PASS: inverse words / direct residual words / cyclic smooth lines / rank-two witnesses:",
          words, residual, cells, rank)
    late=sum(rooted_late_realignment_check(h,y) for h,y in ((100,11),(160,13),(240,17)))
    assert late>0
    print("PASS: rooted off-diagonal comparisons on both genuine late axes:",late)
    assert itotal and etotal and hs_total
    print("PASS: primitive inner / exterior / joint signed HS cases:",
          itotal, etotal, hs_total)


if __name__=="__main__":
    main()
