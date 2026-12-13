"""Exact-stock finite checks for two-tooth smooth native sidebands."""
from collections import Counter
from cmath import exp
from fractions import Fraction
from itertools import product
from math import tau

def e(a):
    return exp(1j*tau*float(a))

def equal(a,b):
    assert abs(a-b) <= 2e-7*max(1,abs(a),abs(b)), (a,b)

A=(1,2,3,4,5,6,7,8,9)
scores=tuple(x**3-2*x for x in A)
r=Counter(a+b for a,b in product(scores,repeat=2))
g=Counter()
for x,nx in r.items():
    for y,ny in r.items():
        g[x-y]+=nx*ny
nu=Counter({h:v*v for h,v in g.items()})
m=g[0]
U=sum(nu.values())
R=max(nu)
C=max(1,U//(4*m*m))
assert C < Fraction(U,m*m)
q=5
P=q*(4*R//(q*C)+3)
D=P*C
assert D>4*R
theta=Fraction(7,97)
grid=[sum(c*e(h*(theta+Fraction(a,D))) for h,c in g.items()).real
      for a in range(D)]
assert min(grid)>-1e-6
checks=0
for H in (0,1,5,17,127,-201):
    xs=[sum(grid[a]*e(Fraction(H*a,D)) for a in range(b,D,P))/C
        for b in range(P)]
    for k in (-R//C, -23, -5,-1,0,1,3,7,27,R//C):
        v=sum(x*e(Fraction(-k*b,P)) for b,x in enumerate(xs))/P
        equal(abs(v)**2,nu[H-k*C])
        checks+=1
    for shift in (0,1,q,P-2):
        v=sum(xs[(b+shift)%P]*xs[b].conjugate() for b in range(P))/P
        w=sum(nu[H-k*C]*e(Fraction(k*shift,P))
              for k in range(-P//2,(P+1)//2))
        equal(v,w)
        checks+=1

bins=Counter()
for H,v in nu.items():
    bins[H%C]+=v
mass=sum(v*v for v in bins.values())-sum(v*v for v in nu.values())
assert mass==sum(nu[H]*nu[Hp] for H in nu for Hp in nu
                 if H!=Hp and (H-Hp)%C==0)
assert Fraction(mass) >= Fraction(U*U,C)-m*m*U > 0

for j in range(q):
    s={h:((3*h+7*j)%17)-8 for h in nu if (h-j)%3 == 0}
    lhs=sum(v*nu[Hp] for h,v in s.items() for Hp in nu
            if (h-Hp-j*C)%(C*q)==0)
    rhs=0
    for a in range(C*q):
        eta=Fraction(a,C*q)
        IG=sum(v*e(eta*h) for h,v in nu.items())
        Sj=sum(v*e(-eta*h) for h,v in s.items())
        rhs+=IG*Sj*e(Fraction(j*a,q))
    equal(lhs,rhs/(C*q))
    checks+=1

# All eight selector branches in a 3-bin actual modular graph. Exact
# within-orbit averaging has no variance correction; random single teeth do.
p0,c0,h0=3,2,1
means=[sum(e(Fraction(h0*(b+p0*u),p0*c0)) for u in range(c0))/c0
       for b in range(p0)]
for k in range(p0):
    det=abs(sum(v*e(Fraction(-k*b,p0)) for b,v in enumerate(means))/p0)**2
    random=0
    for digits in product(range(c0),repeat=p0):
        ys=[e(Fraction(h0*(b+p0*u),p0*c0)) for b,u in enumerate(digits)]
        random+=abs(sum(v*e(Fraction(-k*b,p0)) for b,v in enumerate(ys))/p0)**2
    random/=c0**p0
    floor=sum(1-abs(v)**2 for v in means)/p0**2
    assert floor>0
    equal(random,det+floor)

print("PASS: literal cubic smooth sideband and signed comb",checks,m,U,C,mass)


def natural_scale_displaced():
    # Exact integer G for d=1/2 (score phases are signs) and complex d otherwise.
    point = Counter(x-y for x in scores for y in scores)
    for d in (Fraction(0), Fraction(1,2), Fraction(1,3), Fraction(7,37)):
        coeff = Counter()
        for x,ax in point.items():
            for y,ay in point.items():
                coeff[x+y]+=ax*ay*e(d*y)
        m=coeff[0].real
        V={h:abs(z)**2 for h,z in coeff.items()}
        U=sum(V.values())
        Cstar=U/m**2
        C=max(1,round(Cstar))
        assert max(V.values()) <= m**2*(1+1e-10)
        assert abs(sum(V[h] for h in V if h==0)-m**2)<1e-8
        bins=Counter()
        for h,v in V.items():
            bins[h%C]+=v
        diag=sum(v*v for v in V.values())
        gap=1-diag/(m*m*U)
        off=sum(v*(bins[h%C]-v) for h,v in V.items())
        equal(off,sum(t*t for t in bins.values())-diag)
        assert off/(m*m*U) >= Cstar/C-1+gap-1e-8
        for j in (1,2,3):
            near=lambda h: V.get(j*h,0) >= .97**2*m*m
            threshold=.005*m*m
            bad=sum(v for h,v in V.items() if bins[h%C]-v<threshold)
            assert bad<=sum(v for h,v in V.items() if V[h]>=.97**2*m*m)+C*(.97**2*m*m+threshold)+1e-7
            assert sum(v for h,v in V.items() if near(h))<=U*(1+1e-10)
        # Sample the exact trigonometric identity and the pointwise larger-slot split.
        for a in range(113):
            t=Fraction(a,113)
            s0,s1=(sum(e((t+w)*x) for x in scores) for w in (Fraction(0),d))
            G=abs(s0*s1)**2
            equal(G,sum(k*e(t*h) for h,k in coeff.items()))
            c=max(abs(s0),abs(s1))
            if c:
                assert (G/c)**2<=G**1.5+1e-8*max(1,G**1.5)
        print('PASS: natural displaced two-book split',d,round(Cstar,3),C,round(gap,4))
natural_scale_displaced()



def positive_marked_pair():
    """(9)-(13): direct owners versus aggregated rows, at fifth scale."""
    from collections import defaultdict
    X=range(1,15)
    p,q=17,5
    chi=[e(Fraction(j,503)) for j in range(503)]
    eta=[e(Fraction(j,q)) for j in range(q)]
    score=[x**3 for x in X]
    cells=defaultdict(list)
    rH=Counter()
    bv=defaultdict(complex)
    for root in product(X,repeat=4):
        a,b,c,d=[t**3 for t in root]
        h=a+b+c+d
        ph=chi[(a+c)%503]
        bv[h]+=ph
        rH[h]+=1
        cells[h,(a+b)%p].append((root,ph))
    T=sum(t*t for t in rH.values())
    assert T==1000514 and T>=len(X)**5
    omega={h:abs(t)**2 for h,t in bv.items()}
    U=sum(omega.values())
    r2=Counter(x-y for x,y in product(score,repeat=2))
    m=sum(v*r2[-x]*chi[x%503] for x,v in r2.items())
    equal(m,m.real)
    m=m.real
    other=defaultdict(complex)
    for x,v in r2.items():
        for y,w in r2.items():
            other[x+y]+=v*w*chi[y%503]
    equal(U,sum(abs(t)**2 for t in other.values()))
    Cstar=U/m**2
    C=p*max(1,round(Cstar/p))
    assert max(omega.values())<=m*m+1e-6
    raw=Counter()
    marked=Counter()
    tests=defaultdict(complex)
    for (h,a),group in cells.items():
        coeff=rH[h]/(rH[h]+p*len(group))
        raw[h]+=coeff*len(group)**2
        marked[h]+=coeff*abs(sum(t for _,t in group))**2
        for P,w in group:
            rot=(P[0]*P[1]+P[3]//q)%4
            for Q,v in group:
                f2=sum(P[i]*Q[(i+rot)%4]**2 for i in range(4))
                for j in range(1,q):
                    # Genuine quotient residue j, plus a source-chosen linear correction.
                    tests[h,j]+=coeff*w*v.conjugate()*eta[(27*j*f2+P[1]*Q[3])%q]
    bins=defaultdict(list)
    for h in rH:
        bins[h%C].append(h)
        assert omega[h]/(2*p)<=marked[h]+1e-8
        assert marked[h]<=raw[h]+1e-8<=rH[h]**2/p+2e-8
    W={a:sum(rH[h]**2 for h in B) for a,B in bins.items()}
    cap=sorted(W.values())[len(W)*9//10]
    pos=old=bare=side=main=0
    direct=via=0j
    total_k=0
    for a,B in bins.items():
        if W[a]>cap:
            continue
        blocks=Counter()
        for h in B:
            blocks[(h//C)%q]+=marked[h]
        for h in B:
            for t in B:
                if t==h:
                    continue
                assert (h-t)%C==0
                k=(h-t)//C
                side+=omega[h]*omega[t]
                if k%q==0:
                    continue
                total_k+=1
                pos+=omega[h]*omega[t]
                old+=marked[h]*marked[t]
                bare+=rH[h]**2*rH[t]**2/p**2
                direct+=tests[h,k%q]*marked[t]
            for j in range(1,q):
                via+=tests[h,j]*blocks[(h//C-j)%q]
            main+=max(abs(tests[h,j]) for j in range(1,q))*cap/p
    equal(direct,via)
    assert 0<pos<=side and old+1e-6>=pos/(4*p*p)
    assert abs(via)<=main+1e-6 and old<=bare+1e-6<=cap*T/p**2+2e-6
    print('PASS: positive marked clipped originals n,T,p,q,C,quotients,weight,probe',
          len(X),T,p,q,C,total_k,round(old,3),round(abs(via),3))


positive_marked_pair()


def shared_mark_rectangles():
    """Positive true H, exact raw lift collisions, two-by-two rich tables."""
    from collections import defaultdict
    from itertools import combinations
    X=range(1,15)
    n=len(X)
    chi=[e(Fraction(t,503)) for t in range(503)]
    q=7
    for p in (5,11,17):
        by_cell=defaultdict(Counter)
        phase=defaultdict(complex)
        total=Counter()
        bv=defaultdict(complex)
        for root in product(X,repeat=4):
            a,b,c,d=(x**3 for x in root)
            H=a+b+c+d
            key=H,(a+b)%p
            ph=chi[(a+c)%503]
            by_cell[key][tuple(x%p for x in root)]+=1
            phase[key]+=ph
            bv[H]+=ph
            total[H]+=1
        T=sum(v*v for v in total.values())
        assert T==1000514 and T>n**5
        raw=Counter(x%p for x in X)
        E=sum(v*v for v in raw.values())
        dif=Counter(x**3-y**3 for x,y in product(X,repeat=2)
                    if x!=y and (x-y)%p==0)
        cap=max(dif.values(),default=0)
        lifts=sum(v*v for c in by_cell.values() for v in c.values())
        assert n**4<=lifts<=n**4+4*cap*E**3
        if p<n:
            assert lifts>n**4
        else:
            assert lifts==n**4

        rich=defaultdict(set)
        alpha=Counter()
        for key,c in by_cell.items():
            H,t=key
            r=total[H]
            m=sum(c.values())
            S=sum(v*v for v in c.values())
            v=r/(r+p*m)*abs(phase[key])**2
            alpha[key]=v
            assert v<=r*m/p+1e-7 and m**2<=len(c)*S
            # Fixed finite cuts only, no asymptotic assertion.
            if S*2<=m*m and v*1000>=m*m and r<=p*m*20 and p*m<=r*20:
                rich[H].add(t)
        assert sum(alpha.values())+1e-6>=sum(abs(v)**2 for v in bv.values())/(2*p)
        buckets=defaultdict(list)
        for H,ts in rich.items():
            if len(ts)>=2:
                buckets[H%(2*p),total[H].bit_length()].append(H)
        hits=other=0
        mass=via=0
        for B in buckets.values():
            for H,H1 in combinations(B,2):
                if (H-H1)%q==0:
                    continue
                assert (H-H1)%(2*p)==0 and (H-H1)//(2*p)%q!=0
                ts=rich[H]&rich[H1]
                for t,t1 in combinations(ts,2):
                    hits+=1
                    mass+=alpha[H,t]*alpha[H1,t]*alpha[H,t1]*alpha[H1,t1]
            pairs=defaultdict(list)
            for H in B:
                for t,t1 in combinations(sorted(rich[H]),2):
                    pairs[t,t1].append((H,alpha[H,t]*alpha[H,t1]))
            for group in pairs.values():
                counts=Counter()
                weights=Counter()
                for H,v in group:
                    counts[H%q]+=1
                    weights[H%q]+=v
                other+=(len(group)**2-sum(v*v for v in counts.values()))//2
                via+=(sum(weights.values())**2-sum(v*v for v in weights.values()))/2
        assert hits==other and hits>0 and mass>0
        equal(mass,via)
        print("PASS: shared-mark fifth-scale n,p,q,E,lifts,rectangles,weight",
              n,p,q,E,lifts,hits,round(mass,3))


shared_mark_rectangles()