"""Integer identity/calibration for the target pair-sum divisor receiver."""
from itertools import product
from collections import defaultdict


def determinant(a):
    """Bareiss determinant over the integers."""
    a = [list(row) for row in a]
    n = len(a)
    den = sign = 1
    for j in range(n-1):
        piv = next((i for i in range(j,n) if a[i][j]),None)
        if piv is None:
            return 0
        if piv != j:
            a[piv], a[j] = a[j], a[piv]
            sign = -sign
        v = a[j][j]
        for i in range(j+1,n):
            for k in range(j+1,n):
                value = v*a[i][k] - a[i][j]*a[j][k]
                assert value % den == 0
                a[i][k] = value//den
        for i in range(j+1,n):
            a[i][j] = 0
        den = v
    return sign*a[-1][-1]


def resultant(a,b):
    """Coefficients in descending powers; fixed degrees at specialization."""
    m,n = len(a)-1,len(b)-1
    rows = []
    for i in range(n):
        rows.append([0]*i + a + [0]*(n-i-1))
    for i in range(m):
        rows.append([0]*i + b + [0]*(m-i-1))
    return determinant(rows)


def polynomial(a,t):
    ans=0
    for c in a:
        ans = ans*t+c
    return ans


def tabulate(A,g):
    scores={x:g(x) for x in A}
    C=defaultdict(list)
    for xywt in product(A,repeat=4):
        C[sum(scores[x] for x in xywt)].append(xywt)
    return C


def calibrate(A, kappa):
    g=lambda x:x**3+kappa*x
    S=tabulate(A,g)
    cells=sorted(S,key=lambda z:(-len(S[z]), z))[:72]
    z0=sum(map(g,(3,4,5,11)))
    if kappa==0:
        assert (3,4,5,11) in S[z0]
        if z0 not in cells:
            cells.append(z0)
    seen=defaultdict(int)
    for z in cells:
        for own in S[z][::max(1,len(S[z])//4)][:5]:
            a,b,c,d=own
            probes=(
                ("pair-root line", lambda U,w,t: w+U-a-b-c,
                 lambda t: [1,-a-b-c]),
                ("pair-root quadratic", lambda U,w,t: (w-a)**2-U,
                 lambda t: [1,-2*a,a*a]),
                ("vertical line", lambda U,w,t: (U-a-b)*(w-c),
                 lambda t: [-a-b,(a+b)*c]),
                ("two pair sums", lambda U,w,t: U+w+t-a-b-c-d,
                 lambda t: [1,t-a-b-c-d]),
                ("moving vertical sheet", lambda U,w,t: (U-t)*(w+t-2*U-c+d),
                 lambda t: [-t, -t*(t-c+d)]),
                ("two pairs through origin", lambda U,w,t: (c+d)*U-(a+b)*(w+t),
                 lambda t: [-a-b,-(a+b)*t]),
                ("nonseparable transverse", lambda U,w,t: (w-c)*(t-d)+(U-a-b),
                 lambda t: [t-d, -c*(t-d)-a-b]),
                ("exact exceptional score", lambda U,w,t: 7*(w-6)+U,
                 lambda t: [7,-42]),
            )
            for name,C,C0 in probes:
                def read(t):
                    return resultant(C0(t),[1,0,kappa,g(t)-z])
                vals={t:read(t) for t in A}
                assert any(read(t) for t in range(-15,16)),(name,own,z)
                for x,y,w,t in S[z]:
                    U=x+y
                    assert (g(x)+g(y))%U==0
                    if C(U,w,t):
                        continue
                    r=vals[t]
                    assert r%U==0,(name,own,(x,y,w,t),r)
                    if x not in own and y not in own and w not in own and t not in own:
                        seen["disjoint selected words"]+=1
                    seen[name]+=1
                    if r==0:
                        seen["literal exceptional resultant"]+=1
                    if name=="moving vertical sheet" and U==t:
                        seen["moving W-zero sheet"]+=1
                    if name=="vertical line" and U==a+b:
                        seen["true vertical line"]+=1
                    if name=="two pairs through origin":
                        V=w+t
                        assert ((a+b)*z)%U==0
                        assert 3*U*(x-y)**2+3*V*(w-t)**2==4*z-U**3-V**3-4*kappa*(U+V)
    assert seen["moving W-zero sheet"] and seen["true vertical line"]
    assert seen["disjoint selected words"]
    if not kappa:
        assert seen["literal exceptional resultant"]
        assert g(3)+g(4)+g(5)==g(6)
    print("kappa",kappa,"n",len(A),"true score sectors",len(cells),dict(seen))



def check_projected_stock(A,kappa,signs):
    """Exact fibres and signed test before/after the unchanged old prime mark."""
    from collections import Counter
    from cmath import exp
    from math import tau

    g=lambda x: x**3+kappa*x
    domains=[tuple(s*x for x in A) for s in signs]
    levels=defaultdict(list)
    for P in product(*domains):
        if len(set(map(abs,P)))<4:
            continue
        levels[sum(map(g,P))].append(P)
    proj=lambda P: (P[0]+P[1],P[2])
    old=lambda P: g(P[0])+g(P[3])
    ph=lambda P: exp(2j*tau*(g(P[0])+g(P[2]))/53)
    bank=[13,17,19,23]
    qs=[5,7]
    bad_by_z={}
    nonperm=literal_marked_losses=0
    zheavy=sorted(levels,key=lambda z:(-len(levels[z]),z))[:72]
    for z in zheavy:
        stock=levels[z]
        by=defaultdict(list)
        for P in stock:
            assert proj(P)[0]
            by[proj(P)].append(P)
        bad=set()
        for (U,w),L in by.items():
            for P,Q in product(L,repeat=2):
                x,y,_,t=P
                xx,yy,_,tt=Q
                assert x+y==xx+yy==U
                if t==tt:
                    assert {x,y}=={xx,yy}
                else:
                    D=g(tt)-g(t)
                    assert D and D==3*U*(x-xx)*(x+xx-U)
                    assert D%U==0 and D%(3*U*(x-xx))==0
                    bad.update((P,Q))
                    nonperm+=1
        assert max(Counter(proj(P) for P in stock if P not in bad).values(),default=0)<=2
        bad_by_z[z]=bad
    if signs==(1,1,1,1) and kappa==0:
        P,Q=(7,12,4,1),(9,10,4,7)
        assert sum(map(g,P))==sum(map(g,Q)) and old(P)%13==old(Q)%13
        assert proj(P)==proj(Q)==(19,4) and P[-1]!=Q[-1]
        z=sum(map(g,P))
        if z not in bad_by_z:
            zheavy.append(z)
            bad_by_z[z]=set(R for R in levels[z] if proj(R)==(19,4))
        assert {P,Q}<=bad_by_z[z]

    compared=0
    for p in bank:
        J=Jsame=Jdiff=0
        for z in zheavy:
            stock=levels[z]
            by=defaultdict(list)
            oldcells=defaultdict(list)
            for P in stock:
                by[tuple(v%p for v in proj(P))].append(P)
                oldcells[old(P)%p].append(P)
            for L in by.values():
                J+=len(L)**2
                T=Counter(P[-1] for P in L)
                same=sum(a*a for a in T.values())
                Jsame+=same
                Jdiff+=len(L)**2-same
                for P,Q in list(product(L,repeat=2))[:12]:
                    assert (P[0]+P[1]-Q[0]-Q[1])%p==0 and (P[2]-Q[2])%p==0
                    difference=sum(map(g,P[:3]))-sum(map(g,Q[:3]))
                    assert difference==g(Q[-1])-g(P[-1])
                    assert (P[-1]==Q[-1])==(difference==0)
            for L in oldcells.values():
                counts=Counter((proj(P)[0]%p,proj(P)[1]%p) for P in L)
                cmass=sum(m*m for m in counts.values())
                chosen=0
                for P in L:
                    u,w=proj(P)
                    menu={(u%p,w%p),((u+P[-1])%p,(w+P[0])%p)}
                    accepted=sum(counts[r] for r in menu)
                    assert accepted**2<=2*cmass
                    chosen+=accepted
                assert chosen**2<=2*len(L)**2*cmass
                if len(L)<2:
                    continue
                retained=[P for P in L if P not in bad_by_z[z]]
                loss=len(L)**2-len(retained)**2
                literal_marked_losses+=loss
                f0=sum(map(ph,L))
                f1=sum(map(ph,retained))
                assert abs(abs(f0)**2-abs(f1)**2)<=loss+1e-8
                for q in qs:
                    if p==q:
                        continue
                    rows=defaultdict(complex)
                    bins=Counter()
                    for P in retained:
                        u,w=proj(P)
                        rows[u%q,w%q]+=ph(P)
                        bins[u%q,w%q]+=1
                    assert sum(bins.values())==len(retained)
                    direct=sum(ph(P)*ph(Q).conjugate()
                               * exp(1j*tau*((proj(P)[0]*proj(Q)[0]+proj(P)[1]*proj(Q)[1])%q)/q)
                               for P,Q in product(retained,repeat=2))
                    grouped=sum(a*b.conjugate()*exp(1j*tau*((u*v+w*s)%q)/q)
                                for (u,w),a in rows.items() for (v,s),b in rows.items())
                    assert abs(direct-grouped)<1e-7, (p,q,z,direct,grouped)
                    compared+=1
        assert J==Jsame+Jdiff and Jsame>0
    assert compared

    extra=[lambda P:(P[0]+P[1]+P[2],P[3]), lambda P:(g(P[0])+g(P[1]),P[2])]
    js=Counter()
    for zz,L in levels.items():
        for P in L:
            x,y,w,t=P
            s=x+y+w
            assert 3*(x+y)*(x+w)*(y+w)==s**3+kappa*s+g(t)-zz
            assert (x+y)*(x+w)*(y+w)
            for j,proj2 in enumerate(extra):
                u,v=proj2(P)
                assert u or v
                js[j,zz,u,v]+=1
    print("two further literal projection exact collision masses",
          signs, [sum(m*m for (j,*_),m in js.items() if j==i) for i in (0,1)])
    print("pair-sum + third-root projection",signs,"kappa",kappa,
          "nonpermutation exact words",nonperm,"deleted old marked words",literal_marked_losses,
          "true signed residue tensors",compared)



def check_true_secant_difference_menu():
    """Raw-sum quadratic, true secant scale, and Schur for exact original words."""
    from collections import Counter
    kappa,p=2,17
    A=tuple(range(2,19))
    g=lambda p:p**3+kappa*p
    cells=defaultdict(list)
    for P in product(A,repeat=4):
        if len(set(P))<4 or not ((P[0]+P[1])%p and (P[0]-P[1])%p):
            continue
        cells[sum(map(g,P)),(g(P[0])+g(P[1]))%p].append(P)
    literal=checked=menusq=0
    for (z,b),L in cells.items():
        by=Counter((P[0]+P[1])%p for P in L)
        for Q in L:
            u=(Q[0]+Q[1])%p
            alpha=(Q[0]-Q[1])%p
            assert (4*b-u*(u*u+3*alpha*alpha+4*kappa))%p==0
        for P,Q in product(L,repeat=2):
            V=(P[0]+P[1])%p
            U=(Q[0]+Q[1])%p
            if ((U-V)*(U-2*V))%p==0:
                literal+=1
            X=sum(x**3 for x in P)
            Y=sum(x**3 for x in Q)
            def secant(W):
                a0=sum(x*x*y for x,y in zip(P,W))
                b0=sum(x*y*y for x,y in zip(P,W))
                return 3*a0-2*X-Y,3*b0-X-2*Y
            R,S=secant(Q)
            R1,S1=secant((Q[1],Q[0],Q[2],Q[3]))
            assert (R1-R)%p
            assert ((S1-S)*V-(R1-R)*U)%p==0
            if z%p and (P[2]-P[3])%p and (Q[2]-Q[3])%p:
                R2,S2=secant((Q[0],Q[1],Q[3],Q[2]))
                for h in range(2,p):
                    # First discard parameters not obeying the swap difference.
                    if ((1-h)*V+h*U)%p:
                        continue
                    assert any(((1-h)*a+h*b0)%p for a,b0 in [(R,S),(R1,S1),(R2,S2)])
                checked+=1
        menusq+=sum(m*m for m in by.values())
    assert literal<=2*menusq
    assert checked
    print("physical difference slopes and whole native scalar relation",checked,literal,menusq)



def check_rational_projections():
    from fractions import Fraction as Q
    g=lambda x,k:x**3+k*x
    alpha=(Q(1,7),Q(0),Q(1),Q(-2,5),Q(4,3))
    tested=special=ratio=pole=0
    for k,signs in [(0,(1,1,1)),(9,(1,-1,-1)),(-8,(-1,1,1))]:
        A=tuple(range(1,13)) if not k else tuple(range(4,15))
        for roots in product(A,repeat=3):
            if len(set(roots))<3:
                continue
            x,y,w=(s*t for s,t in zip(signs,roots))
            U=x+y
            ell=x-y
            v=sum(g(t,k) for t in (x,y,w))
            assert U
            for a0 in alpha:
                D=a0*U+w
                d=a0.denominator
                numerator=d**3*(v-g(D,k))
                assert numerator.denominator==1 and int(numerator)%U==0
                if not numerator:
                    a=4*a0**3-1
                    b=-12*a0*a0*D
                    c=12*a0*D*D+4*(a0-1)*k
                    assert 3*ell*ell==a*U*U+b*U+c
                    assert (2*a*U+b)**2-12*a*ell*ell==b*b-4*a*c
                    if a0 not in (0,1):
                        special+=1
                tested+=1
            for pol,power in [([1,0],1),([1,0,1],2),([1,-2],3)]:
                D=Q(polynomial(pol,w),U**power)
                rr=resultant(pol,[1,0,k,-v])
                assert D.denominator**3*rr%U==0
                assert (D*U**power).denominator==1
                ratio+=1
            if U!=-2:
                D=w+Q(1,U*(U+2))
                assert D.denominator**3%U==0
                pole+=1
    assert special and g(3,0)+g(4,0)+g(5,0)==g(Q(1,7)*(3+4)+5,0)
    print("true rational projections: raw shears, boundary hits, ratios, poles",
          tested,special,ratio,pole)


if __name__=="__main__":
    assert resultant([1,-4],[1,0,0,-63])==1
    assert resultant([1,0,0,-63],[1,-4])==-1
    assert resultant([3],[1,0,0,-63])==27
    assert abs(resultant([0,3],[1,0,0,-63]))==27
    calibrate(tuple(range(1,23)),0)
    calibrate(tuple(range(4,25)),9)
    calibrate(tuple(range(5,27)),-8)

    check_projected_stock(tuple(range(1,17)),0,(1,1,1,1))
    check_projected_stock(tuple(range(4,20)),9,(1,-1,1,-1))

    check_true_secant_difference_menu()

    check_rational_projections()
