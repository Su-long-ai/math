#!/usr/bin/env python3
"""Exact real cubic records for a miss-tolerant modular progression sieve."""
from collections import Counter
from fractions import Fraction
from itertools import product
from math import ceil, floor, sqrt, gcd, isqrt, cos, sin, pi, fsum


def true_four_ledger(B, f):
    return Counter(f(a)+f(b)-f(c)-f(d) for a,b,c,d in product(B, repeat=4))


def prime_bank_above(H, want):
    limit=H+max(1000,23*want)
    while True:
        alive=bytearray(b"\1")*(limit+1)
        alive[:2]=b"\0\0"
        for p in range(2,isqrt(limit)+1):
            if alive[p]:
                alive[p*p::p]=b"\0"*((limit-p*p)//p+1)
        out=[]
        for p in range(H+1,limit+1):
            if alive[p]:
                out.append(p)
                if len(out)==want:
                    return out
        limit*=2


def sieve_fixture():
    # Three distinct real roots give the same score; their multiplicity
    # remains in the occurrence probability, not deduplicated.
    B=(-1,0,1,2)
    f=lambda x:x**3-x
    m=len(B)
    r=true_four_ledger(B,f)
    assert r==Counter({-12:9,-6:60,0:118,6:60,12:9})
    max_lag=max(map(abs,r))
    total=m**4
    T=sum(c*c for c in r.values())
    W=Fraction(total**2,T)
    R=5
    h=ceil(1024*max(Fraction(1),R/W))
    H=2*h*max_lag

    # Include two noncoprime genuine composita and two independent
    # prime-power bases; all remaining moduli are distinct actual primes
    # bigger than the entire h-fold difference-height budget.
    small=(25,125,49,121)
    assert gcd(small[0],small[1])>1
    D=max(sum(t%q==0 for q in small) for t in range(1,H+1))
    assert D==3
    K=8*D*h*R+1
    bank=list(small)+prime_bank_above(H,K-len(small))
    assert len(set(bank))==K

    # Shift approximately 1/4096 of the genuine test APs by one tick;
    # the omitted extreme lag has little true occurrence mass but misses
    # too many moduli to survive Markov. One exceptional small composite
    # shift also misses a central (higher multiplicity) actual label.
    changed=set(bank[-K//4096:])
    changed.add(125)
    assert changed and len(changed)>1
    miss_by_label=Counter()
    weighted_total=0
    for q in bank:
        start=0 if q==125 else (-6 if q in changed else -12)
        residues={(start+6*j)%q for j in range(R)}
        assert len(residues)<=R
        for t,w in r.items():
            if t%q not in residues:
                miss_by_label[t]+=1
                weighted_total+=w
    assert 16*h*weighted_total <= K*total
    assert 0<weighted_total and miss_by_label[-12]>K/(4*h)
    assert miss_by_label[-6]==1 and miss_by_label[0]==0
    # Intentionally nonzero weighted failures and not a matched-octet ν:
    assert sum((w*w)*miss_by_label[t] for t,w in r.items())*total != weighted_total*T

    S=sorted(t for t in r if 4*h*miss_by_label[t]<=K)
    assert S==[-6,0,6,12]
    assert 4*sum(r[t] for t in S)>=3*total
    assert len(S)>=Fraction(9,16)*W
    d=gcd(*(t-S[0] for t in S))
    diameter=(S[-1]-S[0])//d
    assert (d,diameter)==(6,3)

    # Compute every ordinary h-fold integer sum, including collisions.
    X={0}
    for j in range(1,h+1):
        X={x+s for x in X for s in S}
        assert len(X)==3*j+1  # This normalized stock attains the Lev increment.
    N=len(X)
    assert max(X)-min(X)<=H
    assert N==3*h+1

    # For large q reductions are actually injective on X; moreover the
    # chosen AP contains every S member so all h-fold labels are good.
    # Aggregate those exact terms. Compute the small cyclic pair counts
    # separately, retaining multiplicities and ordered pairs.
    total_good=(K-len(small))*N
    good_pairs=(K-len(small))*N
    all_pairs=(K-len(small))*N
    canonical_exception=False
    for q in small:
        start=0 if q==125 else -12
        raw_ap={(start+6*j)%q for j in range(R)}
        h_ap={(h*start+6*j)%q for j in range(h*(R-1)+1)}
        expected={0}
        for _ in range(h):
            expected={(u+v)%q for u in expected for v in raw_ap}
        assert h_ap==expected
        all_bins=Counter(z%q for z in X)
        good_bins=Counter(z%q for z in X if z%q in h_ap)
        total_good+=sum(good_bins.values())
        good_pairs+=sum(v*v for v in good_bins.values())
        all_pairs+=sum(v*v for v in all_bins.values())
        if q==125:
            # min(X) is the actual sum of h copies of min(S), and this
            # fixed representation may fail at an individual modulus.
            canonical_exception |= (S[0]%q not in raw_ap)
    assert canonical_exception and all_pairs>K*N
    assert 4*total_good>=3*K*N
    assert 16*h*R*good_pairs>=9*K*N*N
    assert good_pairs<=all_pairs<=K*N+D*N*(N-1)
    assert N<=3*h*R

    # Choose an actual fixed three-root slice, not a residue witness.
    anchors=[]
    for a,b,c in product(B,repeat=3):
        targets=tuple(x for x in B if f(a)+f(b)-f(c)-f(x) in S)
        anchors.append((targets,(a,b,c)))
    targets,(a,b,c)=max(anchors,key=lambda x:len(x[0]))
    assert 4*len(targets)>=3*m
    scores=[f(x) for x in targets]
    assert all((v-(f(a)+f(b)-f(c)-S[-1]))%d==0 for v in scores)
    print(f"true weighted sieve: m={m}, r4={dict(sorted(r.items()))}, T={T}, "
          f"W={W}, R={R}, h={h}, K={K}, exact D={D}")
    print(f"weighted miss={Fraction(weighted_total,K*total)}, "
          f"Markov removed one rare genuine lag; low-q collisions={all_pairs-K*N}, "
          f"|hS|={N}, norm diameter={diameter}, actual fixed3 fourth roots={targets}")


def phase_controls():
    # Strictly legal unit-harmonic original characteristic function, including
    # a nonzero actual miss at its short score progression.
    B=(-1,0,1,2)
    f=lambda x:x**3-x
    r=true_four_ledger(B,f)
    Q,a,R=97,1,31
    phi=sum(complex(cos(2*pi*a*f(x)/Q),sin(2*pi*a*f(x)/Q)) for x in B)
    eta=1-abs(phi)/len(B)
    lhs=fsum(w*cos(2*pi*a*t/Q) for t,w in r.items())/len(B)**4
    assert abs(lhs-(abs(phi)/len(B))**4)<1e-12
    progression={t for t in range(Q) if 4*min(t,Q-t)<=R}
    miss=sum(w for t,w in r.items() if (a*t)%Q not in progression)/len(B)**4
    assert gcd(a,Q)==1 and len(progression)<=R and 0<miss<=8*eta*(Q/R)**2

    # Nonunit character can be identically one at genuine integer roots
    # while the unreduced modulus has more than one actual lag residue.
    p=7
    B=tuple(p*j for j in range(1,17))
    r=true_four_ledger(B,lambda x:x**3)
    Q,a=p**4,p**3
    assert all(a*x**3%Q==0 for x in B)
    buckets={t%Q for t in r}
    assert len(buckets)>1 and Q//gcd(Q,a)==p and {t%p for t in r}=={0}
    # A one-modulus degenerate bank fits every ordered lag in a cyclic
    # singleton, but no integer AP of even seven points carries 3/4 stock.
    # This is a real loss of K: D>=1, therefore the criterion fails.
    total=len(B)**4
    assert 7*max(r.values())*4<3*total
    assert any(t and t%p==0 for t in r)
    print(f"phase checks: unit-harmonic miss={miss:.6f}; nonunit amplitude full "
          f"but unreduced q={Q} has {len(buckets)} actual lag residues; reduced q={p}")
    print("one bad-capacity modulus can collapse all true lags without a short integer receiver")



def repeated_addition(table, h):
    out=Counter({0:1})
    for _ in range(h):
        nex=Counter()
        for x,w in out.items():
            for y,v in table.items():
                nex[x+y]+=w*v
        out=nex
    return out


def folded(table,Q):
    out=Counter()
    for t,w in table.items():
        out[t%Q]+=w
    return out


def center_lift(table,Q,a,tie_symmetric):
    out=Counter()
    for t,w in table.items():
        y=a*t%Q
        if 2*y==Q and tie_symmetric:
            assert w%2==0  # true nonzero pairs in this fixture
            out[y]+=w//2
            out[-y]+=w//2
        else:
            out[y-Q if 2*y>Q else y]+=w
    return out


def exact_variance(table):
    mass=sum(table.values())
    mean=Fraction(sum(t*w for t,w in table.items()),mass)
    variance=Fraction(sum(t*t*w for t,w in table.items()),mass)-mean*mean
    return mean,variance


def rms_covariance_and_layer():
    B=(-1,0,1,2)
    f=lambda x:x**3-x
    r=true_four_ledger(B,f)
    mass=len(B)**4
    h=16
    raw_h=repeated_addition(r,h)

    # On q=12 both actual lags +/-6 are the antipode. Fixing +6 is
    # biased. Symmetric randomized integer lifts (exact doubled/split
    # counts here) preserve every residue and restore zero mean.
    canonical=center_lift(r,12,1,False)
    symmetric=center_lift(r,12,1,True)
    assert exact_variance(canonical)[0]==Fraction(45,16)
    md,var=exact_variance(symmetric)
    assert not md and var==Fraction(135,8)
    sym_h=repeated_addition(symmetric,h)
    can_h=repeated_addition(canonical,h)
    assert folded(sym_h,12)==folded(raw_h,12)==folded(can_h,12)
    assert exact_variance(sym_h)==(0,h*var)
    assert exact_variance(can_h)[0]==h*Fraction(45,16)

    # A genuine unit harmonic and large ring where the sharp sqrt(h)
    # test interval is NOT just the whole residue group.
    q,a=1009,7
    sy=center_lift(r,q,a,True)
    h_sy=repeated_addition(sy,h)
    var2=exact_variance(sy)[1]
    assert exact_variance(h_sy)==(0,h*var2)
    raw_a=Counter({a*t:w for t,w in raw_h.items()})
    assert folded(h_sy,q)==folded(raw_a,q)
    radius=ceil(2*sqrt(float(h*var2)))
    assert 2*radius+1<q
    short_prob=Fraction(sum(w for t,w in h_sy.items() if abs(t)<=radius),mass**h)
    assert short_prob>=Fraction(3,4)
    arc={(pow(a,-1,q)*j)%q for j in range(-radius,radius+1)}
    assert Fraction(sum(w for t,w in folded(raw_h,q).items() if t in arc),mass**h)>=short_prob

    # Weighted modular collisions on the true iid sums. A bank includes
    # the genuine small folding at prime powers; large denominators inject.
    H=max(raw_h)-min(raw_h)
    small=(25,49,125,121)
    D=max(sum(t%q==0 for q in small) for t in range(1,H+1))
    K=4096
    bank=list(small)+prime_bank_above(H,K-len(small))
    rho_num=sum(w*w for w in raw_h.values())
    cross=(K-len(small))*rho_num+sum(sum(w*w for w in folded(raw_h,q).values()) for q in small)
    assert K*rho_num < cross <= K*rho_num + D*mass**(2*h)
    assert Fraction(cross,K*mass**(2*h)) >= Fraction(9,16*(2*radius+1))
    print(f"true centered iid h={h}: canonical antipodal drift={exact_variance(can_h)[0]}, "
          f"randomized mean=0 and exact variance={h*var}, "
          f"q={q} diffusive AP length={2*radius+1}, retained={float(short_prob):.6f}, "
          f"weighted collision D={D}")

    # Independently test the spectral layer and Minkowski/Parseval chain
    # of the RMS proof. For this even polynomial, the grid integrates
    # the unmasked phi^(2h) exactly at coefficient level.
    h2=4096
    grid=1<<17
    assert grid>2*h2*max(map(abs,r))
    phases=[2*pi*j/grid for j in range(grid)]
    losses=[max(0.,1-(10+6*cos(6*x))**2/256) for x in phases]
    rho=fsum((1-d)**(2*h2) for d in losses)/grid
    levels=[]
    for j in range(1,9):
        indices=[i for i,d in enumerate(losses) if d <= j/h2]
        levels.append((len(indices)*pow(2.718281828459045,-j),j,indices))
    _,j,ix=max(levels)
    mu=len(ix)/grid
    assert mu>0.1*rho*pow(2.718281828459045,j)
    def energy(t):
        return fsum(2*(1-cos(t*phases[i])) for i in ix)/len(ix)
    S={t for t in r if energy(t)<=8*j/h2}
    assert sum(r[t] for t in S)>=Fraction(3,4)*mass
    k=floor(sqrt(h2/(32*j)))
    assert k>=2
    kS={0}
    for _ in range(k):
        kS={a+b for a in kS for b in S}
    assert all(energy(t)<=.5+1e-8 for t in kS)
    assert len(kS)*mu<4
    print(f"true Fourier layer h={h2}, j={j}, finite Haar rho={rho:.8f}, "
          f"mu={mu:.8f}, successful k={k}, |kS|={len(kS)}, Parseval valid")

def offcenter_and_complex_controls():
    B=(-1,0,1,2)
    f=lambda x:x**3-x
    r=true_four_ledger(B,f)
    q=12
    center=Fraction(5,3)
    rel=Counter()
    for t,w in r.items():
        x=(t-center)%q
        if 2*x>q:
            x-=q
        rel[x]+=w
    EX,variance=exact_variance(rel)
    assert EX==Fraction(55,48)  # Not symmetric or zero.
    h=16
    rel_h=repeated_addition(rel,h)
    assert exact_variance(rel_h)==(h*EX,h*variance)
    image=Counter()
    for x,w in rel_h.items():
        y=x+h*center
        assert y.denominator==1
        image[int(y)%q]+=w
    assert image==folded(repeated_addition(r,h),q)
    radius=ceil(sqrt(float(4*h*variance)))
    assert Fraction(sum(w for x,w in rel_h.items() if abs(x-h*EX)<=radius),sum(rel_h.values()))>=Fraction(3,4)

    # Unequal positive weights only on two actual true lag labels. Their
    # characteristic function is genuinely complex; this is not pretending
    # an arbitrary phase profile arose from roots.
    lamb={6:1,12:100}
    assert set(lamb)<=set(r)
    total=sum(lamb.values())
    h2=4096
    N=1<<17
    assert N>2*h2*max(map(abs,lamb))
    phases=[2*pi*i/N for i in range(N)]
    def e(x):
        return complex(cos(x),sin(x))
    phi=[sum(w*e(t*x) for t,w in lamb.items())/total for x in phases]
    rho=fsum(abs(c)**(2*h2) for c in phi)/N
    layers=[]
    for j in range(1,9):
        ix=[i for i,c in enumerate(phi) if 1-abs(c)<=j/h2]
        layers.append((len(ix)*pow(2.718281828459045,-j),j,ix))
    _,j,ix=max(layers)
    mu=len(ix)/N
    assert mu>0.1*rho*pow(2.718281828459045,j)
    zeta={i:phi[i]/abs(phi[i]) for i in ix}
    def energy(t):
        return fsum(abs(e(t*phases[i])-zeta[i])**2 for i in ix)/len(ix)
    assert abs(sum(w*energy(t) for t,w in lamb.items())/total
               -2*fsum(1-abs(phi[i]) for i in ix)/len(ix))<1e-12
    S={t for t,w in lamb.items() if energy(t)<=8*j/h2}
    assert sum(lamb[t] for t in S)>=Fraction(3,4)*total and 12 in S
    k=floor(sqrt(h2/(32*j)))
    assert k>=2
    kS={0}
    for _ in range(k):
        kS={a+b for a in kS for b in S}
    correlations=[]
    for t in kS:
        weighted=[e(t*phases[i])*zeta[i].conjugate()**k for i in ix]
        cov=complex(fsum(c.real for c in weighted),fsum(c.imag for c in weighted))/len(ix)
        correlations.append(abs(cov))
        assert abs(cov)>.7
    z=12*k
    raw=[e(z*phases[i]) for i in ix]
    uncorrected=abs(complex(fsum(w.real for w in raw),fsum(w.imag for w in raw))/len(ix))
    assert uncorrected<.55  # The phase target cannot simply be fixed at 1.
    assert len(kS)*mu<4
    print(f"arbitrary recenter q={q}, mean {EX}, exact h-variance {h*variance}; "
          f"real weighted complex layer j={j}, k={k}, corrected {min(correlations):.6f} "
          f"versus uncorrected {uncorrected:.6f}")


if __name__=="__main__":
    sieve_fixture()
    phase_controls()
    rms_covariance_and_layer()
    offcenter_and_complex_controls()
    print("PASS: true weighted errors, exact summed-set collisions, prime powers, actual anchor and angular denominator control")
