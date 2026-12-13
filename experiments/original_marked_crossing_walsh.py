"""Finite identities on actual original integer stock, not asymptotic evidence."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import gcd, prod, tau, sqrt
from cmath import exp


def pairs_check():
    # Labels not determined polynomially by the plotted coordinate pair.
    A=range(1,35)
    pts=list(product(A,repeat=2))
    s=lambda P: 39*P[1]+P[0] + 2000*((P[0]*P[1]+P[0]**3)%17)
    assert len(set(map(s,pts)))==len(pts)
    table=defaultdict(list)
    primes=(5,7,11,13,17,19,23,29,31)
    for p in primes:
        for Y in pts:
            table[p,s(Y)%p].append(Y)
    assigned=defaultdict(list)
    matched=defaultdict(list)
    for (p,t),inside in table.items():
        axis=t%2
        ranks=Counter(Y[axis] for Y in inside)
        # Use recurring physical lines, not a new line through each pair.
        h=1 if ranks[1]>=2 else ranks.most_common(1)[0][0]
        marked=[Y for Y in inside if Y[axis]==h]
        if len(marked)<2:
            continue
        assigned[axis,h].append(len(marked))
        for X,Y in combinations(marked,2):
            matched[X,Y].append(p)
    mult=max(map(len,matched.values()))
    for (X,Y),divs in matched.items():
        assert s(X)!=s(Y) and len(set(divs))==len(divs)
        assert (s(X)-s(Y))%prod(divs)==0
    for sizes in assigned.values():
        assert sum(k*k for k in sizes)<=2*mult*len(A)**2
    repeat=max(map(len,assigned.values()))
    assert repeat>1
    print("marked label copies on one physical curve",repeat,
          "distinct co-labelled pairs",len(matched),"pair multiplicity",mult)

    # An exact, not modular, sample vanisher; inspect every covered prime.
    sample=pts[1::159]
    vanish=lambda Y:prod(Y[0]-x+2*(Y[1]-y) for x,y in sample)
    assert all(vanish(Y)==0 for Y in sample)
    detected=0
    for Y in pts:
        visible=[p for p in primes if any((Y[0]-x)%p==0 and (Y[1]-y)%p==0
                                        for x,y in sample)]
        if vanish(Y):
            assert vanish(Y)%prod(visible)==0
            detected+=len(visible)
    assert detected
    print("sample points",len(sample),"dividing prime hits away from vanisher",detected)


def e(u):
    return exp(1j*tau*u)


def tensor(q):
    chars=[e(i/q) for i in range(q)]
    for a,b in product(range(q),repeat=2):
        if not (a or b):
            continue
        for x,y in product(range(q),repeat=2):
            gram=sum(chars[(a*(x*x-y*y)*s+b*(x-y)*s*s)%q] for s in range(q))
            if x==y or (not b and (x*x-y*y)%q==0):
                assert abs(gram-q)<1e-7
            else:
                assert abs(abs(gram)-(sqrt(q) if b else 0))<1e-7
    print("Gram",q,q**2-1,"pairs of nonzero frequency vectors")


def true(A,a,b,c,p,q):
    norm=lambda x:3*a*x+b
    kap=9*a*c-3*b*b
    f=lambda t:a*t**3+b*t*t+c*t
    g=lambda t:t**3+kap*t
    p0=lambda P:f(P[0])+f(P[1])
    full=lambda P:sum(map(f,P))
    v=lambda X:f(X[0])-f(X[1])+f(X[2])-f(X[3])
    phase=lambda P:f(P[0])+f(P[2])
    ep=[e(t/q) for t in range(q)]
    old=defaultdict(list)
    mixed=defaultdict(list)
    levels=defaultdict(list)
    for P in product(A,repeat=4):
        levels[full(P)].append(P)
        old[full(P),p0(P)%p].append(P)
        mixed[v(P),(f(P[0])-f(P[1]))%p].append(P)
    T=sum(len(L)**2 for L in levels.values())
    W=sum(len(L)**2 for L in old.values())
    assert W==sum(len(L)**2 for L in mixed.values())
    if len(A)==14:
        assert T==1000514
    d=2/127
    target=sum(abs(sum(e(d*phase(P)) for P in L))**2 for L in levels.values())
    vals={(z,t):abs(sum(e(d*phase(P)) for P in L))**2 for (z,t),L in old.items()}
    kept=0
    for z,L in levels.items():
        lam=[len(L)/(len(L)+p*len(old.get((z,t),[]))) for t in range(p)]
        assert abs(sum(1/u for u in lam)-2*p)<1e-7
        kept+=sum(lam[t]*vals.get((z,t),0) for t in range(p))
    assert kept+1e-6>=target/(2*p)
    assert sum(vals.values())+1e-6>=target/p

    def readers(P,Q):
        xx,yy=tuple(map(norm,P)),tuple(map(norm,Q))
        u,w=sum(x**3 for x in xx),sum(x**3 for x in yy)
        g0=sum(map(g,xx))
        assert g0==sum(map(g,yy))
        def diagonal(Y):
            l=sum(x*x*y for x,y in zip(xx,Y))
            r=sum(x*y*y for x,y in zip(xx,Y))
            R,S=3*l-2*u-w,3*r-u-2*w
            for h in (-1,2):
                assert sum(g((1-h)*x+h*y) for x,y in zip(xx,Y))-g0==h*(1-h)*((1-h)*R+h*S)
            return R,S
        return diagonal(yy)+diagonal((yy[1],yy[0],yy[2],yy[3]))

    # Nonempty real words, both transposed and untransposed, including all repeats.
    direct=[0j,0j]
    vectors=((2,1,0,0),(1,1,3,2))
    for L in old.values():
        for P,Q in product(L,repeat=2):
            R=readers(P,Q)
            for idx,w in enumerate(vectors):
                j=sum(u*w0 for u,w0 in zip(R,w))%q
                direct[idx]+=e(d*(phase(P)-phase(Q)))*ep[j]
    heavy=0
    lifted=[0j,0j]
    for L in mixed.values():
        h=Counter((X[0]%q,X[1]%q) for X in L)
        heavy+=len(L)*sum(count for count in h.values() if count>len(L)*q**(-1.75))
        for idx,coeff in enumerate(vectors):
            flip=not (coeff[2] or coeff[3])
            a0,b0,c0,d0=coeff[2:]+coeff[:2] if flip else coeff
            def local(x,y,last_x,last_y):
                x,y,l,m=map(norm,(x,y,last_x,last_y))
                k=(-(2*a0+b0+2*c0+d0)*(x**3+l**3)
                   -(a0+2*b0+c0+2*d0)*(y**3+m**3)
                   +3*(a0*x*x*y+b0*x*y*y+(a0+c0)*l*l*m+(b0+d0)*l*m*m))
                return ep[k%q]
            U,Wt=defaultdict(complex),defaultdict(complex)
            for X in L:
                x,y,l,m=X
                U[norm(x)%q,norm(y)%q]+=local(x,y,l,m)*e(d*(f(x)+f(l)-f(m)-(0 if flip else f(y))))
                x,y,l,m=y,x,m,l
                Wt[norm(y)%q,norm(x)%q]+=local(x,y,l,m)*e(-d*(f(y) if flip else 0))
            lifted[idx]+=sum(v1*v2*ep[(3*c0*(x*x*r+s*s*y)+3*d0*(x*r*r+s*y*y))%q]
                             for (x,y),v1 in U.items() for (r,s),v2 in Wt.items())
    for x,y in zip(direct,lifted):
        assert abs(x-y)<1e-4,(x,y)
    print("true",len(A),"p",p,"q",q,"T",T,"marked",W,"lambda",round(kept,3),
          "heavy pairs",heavy,"direct and tensor",[(round(abs(x),3),round(abs(y),3))
                                                    for x,y in zip(direct,lifted)])


pairs_check()
tensor(5)
tensor(7)
true((1,2,3,5,7,8,10,13,14),2,-5,4,11,7)
true(tuple(range(1,15)),1,0,0,11,5)



def hypersurface_audit():
    # The completion and mark are not generic planar incidences.
    X=range(1,15)
    cube=lambda x:x**3
    primes=(5,7,11,13,17)
    dif=Counter(cube(x)-cube(y) for x,y in product(X,repeat=2) if x!=y)
    for signs in ((1,1,1,1),(1,-1,1,-1)):
        H=defaultdict(list)
        codes=Counter()
        for x,y,z,w in product(X,repeat=4):
            lev=sum(a*cube(t) for a,t in zip(signs,(x,y,z,w)))
            H[lev].append((x,y,z,w))
        assert sum(len(l)**2 for l in H.values())==1000514
        total=0
        mark_examples=0
        for lev,roots in H.items():
            # Physical projections inject; color into injective integer marks.
            assert len({P[:3] for P in roots})==len(roots)
            grouped=defaultdict(list)
            colors=defaultdict(dict)
            for x,y,z,w in roots:
                if len({x,y,z,w})<4:
                    continue
                mark=signs[0]*cube(x)+signs[1]*cube(y)
                grouped[mark].append((x,y,z))
                colors[len(grouped[mark])][x,y,z]=mark
            for l in colors.values():
                assert len(set(l.values()))==len(l)
                for P,Q in combinations(l,2):
                    divs=[p for p in primes if (l[P]-l[Q])%p==0]
                    assert l[P]!=l[Q] and (l[P]-l[Q])%prod(divs)==0
                    mark_examples+=len(divs)
            # Per (H,x) mark all true completions, stronger than restricting to a curve.
            byx=defaultdict(list)
            for x,y,z,w in roots:
                if len({x,y,z,w})==4:
                    byx[x].append((y,z,w))
            for x,L in byx.items():
                for (y,z,w),(r,s,t) in combinations(L,2):
                    gap=signs[1]*(cube(y)-cube(r))+signs[2]*(cube(z)-cube(s))
                    assert gap==signs[3]*(cube(t)-cube(w))
                    if gap:
                        codes[x,y,z,r,s,gap]+=1
                        total+=1
        assert all(k<=dif[gap] for (*_,gap),k in codes.items())
        print('PASS three-coordinate label proof audits',signs,total,
              len(codes),max(codes.values()),mark_examples)


def jacobian_audit():
    from itertools import permutations
    perms=list(permutations(range(4)))
    def det(rows):
        return sum((-1)**sum(p[i]>p[j] for i,j in combinations(range(4),2))
                   *prod(rows[j][p[j]] for j in range(4)) for p in perms)
    cube=lambda x:x**3
    def calculate(X,Y,kap3=0):
        # Kappa = 3 * kap3; exact derivative and the line restrictions.
        s=lambda P:sum(map(cube,P))+3*kap3*sum(P)
        H=s(X)
        assert H==s(Y)
        pairs=[]
        rows=[]
        for x in (X,(X[1],X[0],X[2],X[3]),(X[0],X[1],X[3],X[2])):
            a=sum((u*u+kap3)*v+2*kap3*u for u,v in zip(x,Y))-H
            c=sum((v*v+kap3)*u+2*kap3*v for u,v in zip(x,Y))-H
            rows.append(tuple(a*(2*u*v+2*kap3)-c*(u*u+kap3) for u,v in zip(x,Y)))
            pairs.append((a,c))
        rows.append(tuple(v*v+kap3 for v in Y))
        return pairs,rows
    X=(1,2,3,4)
    Y=(2,3,4,1)
    pairs,rows=calculate(X,Y)
    assert pairs==[(-34,-26),(-37,-31),(-13,-11)]
    assert rows==[(-110,-304,-582,144),(-172,-191,-609,200),
                  (-41,-112,-240,21),(4,9,16,1)]
    assert det(rows)%5==1
    print('PASS Jacobian det',det(rows))
    for kap3 in (-2,0,3,7):
        a,j=calculate(X,Y,kap3)
        for h in (-1,2,7):
            Z=lambda V:sum(t**3+3*kap3*t for t in V)
            for x,(u,v) in zip((X,(2,1,3,4),(1,2,4,3)),a):
                assert Z(tuple((1-h)*s+h*t for s,t in zip(x,Y)))-Z(X)==3*h*(1-h)*((1-h)*u+h*v)
    # Same true H, same old mark, actual residue lifts (no distinct-lift assumption).
    p,q=11,7
    levels=defaultdict(list)
    for P in product(range(1,15),repeat=4):
        levels[sum(map(cube,P)),(cube(P[0])+cube(P[1]))%p].append(P)
    tested=good=dup=0
    maxfiber=0
    for L in levels.values():
        for X in L:
            seen=defaultdict(set)
            for Y in L:
                tested+=1
                pairs,rows=calculate(X,Y)
                if any((a*c*(a-c))%q==0 for a,c in pairs) or det(rows)%q==0:
                    continue
                sig=tuple(a*pow(a-c,-1,q)%q for a,c in pairs)
                res=tuple(y%q for y in Y)
                assert sum(map(cube,X))==sum(map(cube,Y))
                dup+=int(res in seen[sig])
                seen[sig].add(res)
                maxfiber=max(maxfiber,len(seen[sig]))
                good+=1
    assert good>0 and 0<maxfiber<=24
    print('PASS literal fifth-scale third readings n,p,q,old,regular,repeat,maxfiber',
          14,p,q,tested,good,dup,maxfiber)


hypersurface_audit()
jacobian_audit()


def two_crossings_audit():
    # Audit the true labels before any algebraic pruning; no assumption
    # about membership of a projected incidence in the full ternary list.
    X=range(1,15)
    c=lambda x:x**3
    caps=Counter(c(u)-c(v) for u,v in product(X,repeat=2) if u!=v)
    for a,b,e,d in ((1,1,1,1),(-1,1,-1,1),(1,-1,-1,-1)):
        Y=defaultdict(list)
        H=defaultdict(set)
        raw=Counter()
        for x,y,z,w in product(X,repeat=4):
            raw[a*c(x)+b*c(y)+e*c(z)+d*c(w)]+=1
        assert sum(v*v for v in raw.values())==1000514
        for y,z,w in product(X,repeat=3):
            if len({y,z,w})!=3:
                continue
            k=b*c(y)+e*c(z)+d*c(w)
            Y[k].append((y,z,w))
        pairs=Counter()
        pairs2=Counter()
        for k,words in Y.items():
            assert len(words)==len({(y,z) for y,z,w in words})
            for u,v in combinations(words,2):
                y,z,w=u
                j,l,m=v
                diff=b*(c(y)-c(j))+e*(c(z)-c(l))
                assert diff==d*(c(m)-c(w))
                if diff:
                    pairs[y,z,j,l,diff]+=1
            for x in X:
                H[k+a*c(x)].add(k)
        assert all(v<=caps[gap] for (*_,gap),v in pairs.items())
        for h,labels in H.items():
            assert sum(len(Y[k]) for k in labels)<=raw[h]
            for j,k in combinations(sorted(labels),2):
                pairs2[j,k]+=1
        assert all(v<=caps[k-j] for (j,k),v in pairs2.items())
        print('PASS paired-root codes',(a,b,e,d),len(Y),len(H),
              len(pairs),max(pairs.values()),len(pairs2),max(pairs2.values()))

    # Ordered complex pair encoding at a generic finite t.
    # Gaussian-integer roots include conjugate pairs and unrelated marks.
    roots=[(x,y) for x,y in product(range(-5,6),range(-4,5))]
    t=23
    def U2(u,v):
        x,y=u
        z,w=v
        return (x+z+t*(y-w),y+w+t*(z-x))
    assert len({U2(u,v) for u,v in product(roots,repeat=2)})==len(roots)**2
    for x,y in roots:
        assert U2((x,y),(x,-y))==(2*(x+t*y),0)
    # In logs: B1=Nr^3/n^4, B2=Ns^3/Q^2. At dyadic scale Nrs=T/R,
    # Q=T/R^2, ignoring losses, obtain 5R+3s-T-4 = 2R+2T-13 + 3d_s.
    checked=0
    for delta in range(1,101):
        T=500+delta
        for R in range(100+delta,201):
            for r in range(delta,101,5):
                for s in range(T-R-300,101,7):
                    N=T-R-r-s
                    Q=T-2*R
                    B1=N+3*r-400
                    B2=N+3*s-2*Q
                    assert B1+2*B2==5*R+3*s-T-400
                    assert B1+2*B2>=2*R+2*T-1300>=4*delta-100
                    if delta>25:
                        assert max(B1,B2)>0
                    checked+=1
    print('PASS complex root-pair and log audit',len(roots)**2,checked)


two_crossings_audit()
