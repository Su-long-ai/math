#!/usr/bin/env python3
"""Physical late cells, annihilator rank, and exact finite Newton fingerprints."""
from collections import defaultdict
from itertools import product,combinations
from math import prod


def dot(a,b):
    return sum(x*y for x,y in zip(a,b))


def source():
    U=tuple(product(range(1,7),repeat=4))
    a,b=2**20,3**13
    v=(3*a,2*b,-2*a,-3*b)
    physical=[u for u in U if dot(u,v)==0]
    assert len(physical)==4
    b1=(3,0,-2,0); b2=(0,2,0,-3)
    assert all(dot(u,b1)==dot(u,b2)==0 for u in physical)
    assert any(u[0]*w[1]!=u[1]*w[0] for u,w in combinations(physical,2))
    for p in (101,251,509,1009):
        residue=[u for u in U if dot(u,v)%p==0]
        assert all(u in residue for u in physical)
        assert any((v[i]*b1[j]-b1[i]*v[j])%p for i,j in combinations(range(4),2))
    return len(physical),len(U)


def hetero():
    p=5
    b=(1,-1,0,0)
    checks=hzero=0
    for u in product(range(1,p),repeat=4):
        D=(u[0]*u[3]-u[1]*u[2])%p
        if not D:
            continue
        for v in product(range(1,p),repeat=4):
            H=dot(u,v)%p
            R=(D*prod(v))%p
            X=H*pow(R,-1,p)%p
            J=H*R%p
            extra=dot(b,u)*u[0]**2*v[0]**5%p
            Y=(J+extra+2*J**2+3*J**3)%p
            if (-X+3*Y)%p==0 and (-3*X+5*Y)%p==0:
                assert H==0 and extra==0
                A=(pow(R,-1,p)+R)%p
                assert any((A*z+u[0]**2*v[0]**5*w)%p for z,w in zip(v,b))
                hzero+=1
            checks+=1
    assert hzero
    return checks,hzero


def newton():
    p=101
    tags=(-23,-7,1,8,19,22)
    checks=0
    for s in (2,3,4):
        fingerprints={}
        for digits in product(tags,repeat=s):
            sig=tuple(sum(pow(j,d,p) for j in digits)%p for d in range(2,2*s+2))
            target=tuple(sorted(digits))
            assert fingerprints.get(sig,target)==target
            fingerprints[sig]=target
            checks+=1
    return checks


def high_digits():
    """Polynomial lift identity and exact safe-slope projection; mock bad sets."""
    u=(2,3,-4,-7)
    true_v=(21,18,10,8)
    assert dot(u,true_v)==0 and len(set(abs(x*y) for x,y in zip(u,true_v)))==4
    det=2*7-3*4
    cells=lifts=char_checks=0
    for p in (29,37,41):
        assert p%4==1
        q=p*p
        units=p*(p-1)
        squares={x*x%p for x in range(1,p)}
        bad={1,4}
        def exponent(v,k,l):
            H=dot(u,v)
            R=det*prod(v)%q
            J=H*R%q
            return (H*(k*pow(R,-1,q)+l*R)+2*J**2+3*J**3)%q
        for first in product(range(1,6),repeat=3):
            r3=(-dot(u[:3],first)*pow(u[3],-1,p))%p
            if not r3:
                continue
            r=first+(r3,)
            assert dot(u,r)%p==0
            rr=det*prod(r)%p
            a=next(a for a in range(1,p) if
                   all(a*b*c%p not in bad and 2*a*b*c%p not in bad for b,c in zip(u,r)))
            x=next(x for x in range(1,p) if x!=a and x*(a-x)%p not in squares)
            k=x*rr%p
            l=(a-x)*pow(rr,-1,p)%p
            assert k*l%p not in squares
            base=exponent(r,k,l)
            for i,(b,c) in enumerate(zip(u,r)):
                slope=a*b*c%p
                phase_bins=set()
                for t in range(p):
                    v=r[:i]+(c*(1+p*t),)+r[i+1:]
                    diff=(exponent(v,k,l)-base)%q
                    assert diff==p*(slope*t%p)
                    phase_bins.add(diff)
                    lifts+=1
                assert phase_bins==set(range(0,q,p))
            cells+=1

        rt=tuple(v%p for v in true_v)
        R0=det*prod(rt)%p
        a=next(a for a in range(1,p) if
               all(a*b*c%p not in bad and 2*a*b*c%p not in bad for b,c in zip(u,rt)))
        x=next(x for x in range(1,p) if x!=a and x*(a-x)%p not in squares)
        assert exponent(true_v,x*R0%p,(a-x)*pow(R0,-1,p)%p)==0

        for g in range(2,q):
            if g%p:
                logs={pow(g,d,q):d for d in range(units)}
                if len(logs)==units:
                    break
        else:
            raise AssertionError("missing primitive root")
        h=logs[1+p]
        assert h%(p-1)==0
        for r in (1,4):
            for slope in (1,7,p-1):
                j0=slope*pow(h//(p-1),-1,p)%p
                js=range(j0,units,p)
                assert len(js)==p-1 and all(j*(h//(p-1))%p==slope for j in js)
                for v,d in logs.items():
                    ratio_log=(d-logs[r])%units
                    phases=[j*ratio_log%units for j in js]
                    if v%p==r:
                        z=((v*pow(r,-1,q)%q)-1)//p
                        assert all(a==(p-1)*(slope*z%p) for a in phases)
                    else:
                        # Uniform coset of a nontrivial roots-of-unity subgroup.
                        m=len(set(phases))
                        assert m>1 and (p-1)%m==0
                        assert set(phases)=={(phases[0]+k*(units//m))%units for k in range(m)}
                    char_checks+=1
    return cells,lifts,char_checks


def rational_pair_lattices():
    """Exact valuation allocation, raw-column determinants, real proper word fixtures."""
    from fractions import Fraction as F
    from math import gcd,isqrt
    def factors(n):
        n=abs(n)
        a={}
        p=2
        while p*p<=n:
            while n%p==0:
                a[p]=a.get(p,0)+1
                n//=p
            p+=1
        if n>1:
            a[n]=a.get(n,0)+1
        return a

    def vp(n,p):
        if not n:
            return 1000
        n=F(n)
        def val(m):
            j=0
            while m%p==0:
                m//=p
                j+=1
            return j
        return val(abs(n.numerator))-val(n.denominator)

    count=sharp=nonnull=0
    examples=(((10,-7,6,-9),F(10)),((20,-21,12,-11),F(924)),
              ((81,-88,112,-105),F(729,2)),((9,-10,8,-7),F(12)))
    for x,q_witness in examples:
        assert sum(x)==0 and len(set(abs(i) for i in x))==4 and gcd(*x)==1
        assert 2*min(abs(i) for i in x)>max(abs(i) for i in x)
        S=x[0]+x[2]
        C=x[0]*x[1];Cp=x[2]*x[3]
        P=prod(x)
        B0=x[1]+x[2]
        ps=factors(P)
        divs=[1]
        for p,n in ps.items():
            divs=[m*p**j for m in divs for j in range(n+1)]
        for q in (q_witness,)+tuple(F(d)*t for d in divs[::max(1,len(divs)//250)]
                                      for t in (F(1),F(1,2),F(3,2),F(5,7))):
            tau=(q+P/q-C-Cp)/S**2
            if tau in (0,1):
                continue
            z=(q-P/q)/S
            b=tau.denominator
            assert z*z==(S*tau-B0)**2+4*C*tau and (b*z).denominator==1
            assert (b*q).denominator==(b*P/q).denominator==1
            assert (b*(q-C)/S).denominator==1
            el=[1]*4
            for p,np in ps.items():
                vs=[vp(t,p) for t in x]
                t0=min(max(vp(q,p),0),np)
                e=vp(S,p);d=vp(b,p)
                fdepth=abs(vp(q,p)-t0)
                shift=(d+1)//2
                if not fdepth and e>shift:
                    active=[i for i in range(4) if vs[i]]
                    assert active in ([0,2],[1,3])
                    reads=((C,-x[0]*x[3]),(C,-x[1]*x[2]),
                           (Cp,-x[1]*x[2]),(Cp,-x[0]*x[3]))
                    caps=[]
                    for i in range(4):
                        caps.append(min(vs[i],vp(q-reads[i][0],p)-e+shift,
                                             vp(q-reads[i][1],p)-e+shift))
                    assert min(caps)>=0 and sum(caps)>=t0
                    nonnull+=1
                else:
                    caps=vs
                for i,cap in enumerate(caps):
                    j=min(t0,cap)
                    t0-=j
                    el[i]*=p**j
                assert not t0
            m=[n//l for n,l in zip(x,el)]
            assert all(n==l*m0 for n,l,m0 in zip(x,el,m))
            f=q/prod(el)
            fn=f.numerator*f.denominator
            assert b%fn==0
            sf=prod(p for p,e in factors(b//fn).items() if e%2)
            assert gcd(S,P)%sf==0
            bm=isqrt(b//(fn*sf))
            assert bm**2*fn*sf==b and gcd(fn,sf)==1
            left=((el[0],-m[2]),(el[2],m[0]))
            right=((-m[1],-el[3]),(-m[3],el[1]))
            for a,c in left:
                for o,d in right:
                    J=f.numerator*a*d-f.denominator*c*o
                    assert J and b*J%S==0
                    assert bm*sf*J%S==0
                    sharp+=bool(J%S)
            count+=1
    # Explicit sharp smaller raw-column fixture: integer index 32,
    # unscaled determinant 16, exact rational reading 3/2.
    assert F(924+55440//924+420+132,32**2)==F(3,2)
    # A genuine proper primitive template has only trivial integral retunes.
    # Multiplying it by 66 places it in the exact even dyad at X=1254.
    x=(13,-11,17,-19); S=30; C=x[0]*x[1]; Cp=x[2]*x[3]; P=prod(x)
    ds=[1]
    for p,e in factors(P).items():
        ds=[a*p**j for a in ds for j in range(e+1)]
    ints={(q+P//q-C-Cp)//S**2 for d in ds for q in (d,-d)
          if (q-C)%S==0 and (q+P//q-C-Cp)%S**2==0}
    assert ints=={0,1}
    assert sharp and nonnull
    return count,sharp,nonnull


def amplified_prime_incidence():
    from math import comb
    B=10
    points=frozenset(range(B))
    def choose(z,k):
        return comb(z,k) if 0<=k<=z else 0
    def lift(S,j):
        return prod(int(2*i in S)-int(2*i+1 in S) for i in range(j))
    tests=0
    for k in (2,3,4):
        for s in range(1,k+1):
            lo=[frozenset(t) for t in combinations(points,k-s)]
            hi=[frozenset(t) for t in combinations(points,k)]
            for j in range(k+1):
                down_coeff=choose(B-k-j+s,s)
                up_coeff=choose(k-j,s)
                low_vals={t:sum(lift(t|frozenset(extras),j)
                                for extras in combinations(points-t,s)) for t in lo}
                assert all(z==down_coeff*lift(t,j) for t,z in low_vals.items())
                for upper in hi:
                    actual=sum(low_vals[frozenset(t)] for t in combinations(upper,k-s))
                    assert actual==down_coeff*up_coeff*lift(upper,j)
                    tests+=1
    # An original-cutoff genuine two-mark own-unit witness, with different
    # physical residue classes modulo h (and a foreign nonunit root).
    h=2**11
    m,n=7*11,13*17
    a,b,c,d=(160*2**10,6*2**10,451*2**10,9*2**10)
    assert a-b==m*h and c-d==n*h and a%h!=c%h
    assert all(a%p and b%p for p in (7,11))
    assert all(c%p and d%p for p in (13,17))
    assert c%11==0 and all(h%p for p in (7,11,13,17))
    assert a%m==b%m and c%n==d%n and n*(a-b)==m*(c-d)
    local_gates=0
    U=(8,9,10,12,14,15,16,18,20,21,24,25,27,28,30,32)
    for a,b,c in product(U,repeat=3):
        d=a+b-c
        if d not in U:
            continue
        assert a*b-c*d==(a-c)*(b-c)
        for p in (7,11,13):
            if all(x%p for x in (a,b,c,d)):
                unordered=sorted((a%p,b%p))==sorted((c%p,d%p))
                assert unordered==((a*b-c*d)%p==0)
                assert unordered==(((a-c)*(a-d))%p==0)
                local_gates+=1
    assert local_gates>100
    return tests,local_gates


def full_angle_long_label():
    """Exact short product support and cofactor phases (not an asymptotic test)."""
    from collections import Counter
    from fractions import Fraction as Fr
    from math import comb, factorial, gcd, log
    X=40_000_000
    y=int(log(X)**1.5)
    primes=tuple(p for p in range(2,y+1)
                 if all(p%d for d in range(2,int(p**.5)+1)))
    q_primes=(41,43,47,53,59)
    Q=prod(q_primes)
    assert all(p in primes for p in q_primes) and y**4<Q
    pool=tuple(p for p in primes if p not in q_primes and p>=17)
    def character(n):
        if gcd(n,Q)!=1:
            return 0
        return prod(1 if pow(n,(p-1)//2,p)==1 else -1 for p in q_primes)
    residues=0
    for j,k in ((1,4),(2,2),(3,1)):
        for excluded in ((),pool[:1],pool[-2:]):
            whole=tuple(prod(I) for I in combinations(
                tuple(p for p in pool if p not in excluded),j))
            for W in (max(whole),sorted(whole)[len(whole)//2]):
                bases=tuple(p for p in whole if p<=W)
                counts=Counter(prod(seq) for seq in product(bases,repeat=k))
                assert max(counts.values())<=factorial(j*k)//factorial(j)**k
                signs=lambda seq:prod(1 if t%7<4 else -1 for t in seq)
                exact=Counter()
                modular=Counter()
                for seq in product(bases,repeat=k):
                    t=prod(seq)
                    exact[t]+=signs(seq)
                    modular[t%Q]+=signs(seq)
                assert exact==modular and sum(w*w for w in exact.values())<=(
                    Fr(factorial(j*k)*len(pool)**(j*k),factorial(j)**(2*k)))
                residues+=len(exact)
    def smooth(U,ps):
        result=[1]
        for p in ps:
            old=list(result)
            for x in old:
                z=x*p
                while z<=U:
                    result.append(z)
                    z*=p
        return result
    phases=0
    for U in (257_000,392_503,681_171):
        root_stock=smooth(U,tuple(p for p in primes if p not in q_primes))
        for r in (1,2,3):
            threshold=max(r,2)
            def kB(z):
                return sum(z%p==0 and z%(p*p)!=0 for p in pool)
            expected=[Fr(0)]*23
            for n in root_stock:
                if kB(n)>=threshold:
                    expected[n%23]+=character(n)
            actual=[Fr(0)]*23
            words=[(I,prod(I)) for I in combinations(pool,r)]
            for v in root_stock:
                if v*min(p for _,p in words)>U or kB(v)+r<threshold:
                    continue
                weight=Fr(character(v),comb(kB(v)+r,r))
                own=tuple(p for p in pool if v%p==0)
                # Exact inclusion-exclusion, including a genuine changed
                # cutoff and additive angle on the remaining prime product.
                for i in range(min(len(own),r)+1):
                    for J in combinations(own,i):
                        fixed=prod(J)
                        for K in combinations(tuple(p for p in pool if p not in J),r-i):
                            mark=fixed*prod(K)
                            n=v*mark
                            if n<=U:
                                actual[n%23]+=(-1)**i*weight*character(mark)
                                phases+=1
            assert actual==expected
    assert residues>1000 and phases>1000
    return residues,phases


def fixed_gap_ratio_reversal():
    """Audit literal edge-factor allocation and both CRT orders, with fixed RHS."""
    from fractions import Fraction as Fr
    from math import gcd,lcm
    from itertools import permutations
    def factors(a):
        f={}
        for p in range(2,a+1):
            while a%p==0:
                f[p]=f.get(p,0)+1
                a//=p
            if a==1:
                break
        return f
    equalities=orders=0
    cases=(((4,6,10),(1,1,-1),Fr(1)),
           ((1,2,3),(1,1,-1),Fr(1)),
           ((1,2,3),(1,1,-1),Fr(5,6)),
           ((2,3,4,5),(1,1,-1,-1),Fr(1)))
    for h,signs,rhs in cases:
        stocks=[[(a,a+d) for a in range(2,25) if gcd(a,a+d)==1] for d in h]
        for pairs in product(*stocks):
            if prod(Fr(a,b)**s for (a,b),s in zip(pairs,signs))!=rhs:
                continue
            equalities+=1
            words=pairs+((rhs.denominator,rhs.numerator),)
            k=len(pairs)
            occurrence=[defaultdict(list),defaultdict(list)]
            for i,((a,b),s) in enumerate(zip(words,signs+(1,))):
                for shore,n in enumerate((a,b)):
                    oriented=shore if s==1 else 1-shore
                    for p,e in factors(n).items():
                        occurrence[oriented][p]+=[(i,shore)]*e
            assert occurrence[0].keys()==occurrence[1].keys()
            edges=defaultdict(lambda:1)
            for p,owners in occurrence[0].items():
                assert len(owners)==len(occurrence[1][p])
                for u,v in zip(owners,occurrence[1][p]):
                    assert u[0]!=v[0]
                    edges[tuple(sorted((u,v)))]*=p
            for order in permutations(range(k)):
                F=[[1,1] for _ in range(k)]
                R=[[1,1] for _ in range(k)]
                rank={v:j for j,v in enumerate((k,)+order)}
                for (u,v),g in edges.items():
                    if rank[u[0]]>rank[v[0]]:
                        u,v=v,u
                    F[v[0]][v[1]]*=g
                    if u[0]!=k:
                        R[u[0]][u[1]]*=g
                    else:
                        R[v[0]][v[1]]*=g
                for i,(a,b) in enumerate(pairs):
                    assert all(a%ff[0]==0 and b%ff[1]==0 and gcd(*ff)==1
                               for ff in (F[i],R[i]))
                    aa,bb=prod(F[i]),prod(R[i])
                    assert aa*bb>=a*b and (max(aa,bb)**2>=a*b)
                    assert all((a+h[i])%ff[1]==0 for ff in (F[i],R[i]))
                orders+=1
    rect=0
    for h,k in ((12,30),(24,30),(42,60),(60,84)):
        words=[]
        for a in range(51,250):
            v=(a,a+h,a+k,a+h+k)
            if all(gcd(x,y)==1 for x,y in combinations(v,2)):
                words.append((v[0]*v[3],v[1]*v[2]))
        for j,(P,Q) in enumerate(words):
            for i,(A,B) in enumerate(words):
                G=gcd(P,B)*gcd(Q,A)
                assert (P*A-Q*B)%(G*h*k)==0 and P*A-Q*B
                if j!=i:
                    G=gcd(P,A)*gcd(Q,B)
                    assert (P-A)%G==0 and P-A==Q-B and P-A
                rect+=1
    assert equalities>10 and orders>100 and rect>100
    return equalities,orders,rect


def synthetic_singleton_quadratic_digits():
    """Small field block exact count and same-address uniqueness."""
    from collections import Counter
    trial=0
    for p in (5,7,11):
        nonsquare=next(d for d in range(2,p) if all(x*x%p!=d for x in range(p)))
        Q=lambda a,b:(a*a-nonsquare*b*b)%p
        B=tuple((a,b,Q(a,b)) for a,b in product(range(p),repeat=2))
        def add(a,b,mod=None):
            return tuple((x+y)%mod if mod else x+y for x,y in zip(a,b))
        def shift(a,b):
            return tuple((x-y)%p for x,y in zip(a,b))
        sfield=Counter(add(a,b,p) for a,b in product(B,repeat=2))
        slift=Counter(add(a,b) for a,b in product(B,repeat=2))
        efield=sum(k*k for k in sfield.values())
        assert 8*sum(k*k for k in slift.values())>=efield
        assert efield==p**2*(p*p+(p*p-1)*p)
        anchors={}
        for a in B:
            x,y,z=a
            for H in product(range(p),repeat=2):
                if H==(0,0):
                    continue
                for t in range(1,p):
                    K=(nonsquare*H[1]*t%p,H[0]*t%p)
                    assert (H[0]*K[0]-H[1]*K[1]*nonsquare)%p==0
                    assert (H[0]*K[1]-H[1]*K[0])%p
                    b=(*add((x,y),H,p),Q(*add((x,y),H,p)))
                    c=(*add((x,y),K,p),Q(*add((x,y),K,p)))
                    key=(shift(b,a),shift(c,a))
                    assert anchors.get(key,a)==a
                    anchors[key]=a
        assert len(anchors)==p*p*(p*p-1)*(p-1)
        trial+=len(anchors)
    return trial


def conductor_factor_norm_and_native_retune():
    """Finite exact Hölder comparison, gcd peeling, and native denominator."""
    from collections import Counter
    from fractions import Fraction as Fr
    from math import gcd,log
    budgets=(((1,2,3),(1,2,3,4,5,8,9,16)),
             ((1,2,3),(1,2,3,4,5),(1,2,3,4,5,8,9,16)))
    total=0
    for stock in budgets:
        j=len(stock)
        jsum=0
        hs=[0]*j
        for q in (6,10,12,14,15,18,21,24,25,27,30,35):
            unit=[tuple(x for x in X if gcd(x,q)==1) for X in stock]
            combined=Counter(prod(row)%q for row in product(*unit))
            value=sum(m*m for m in combined.values())
            moments=[sum(m*m for m in Counter(prod(row)%q
                       for row in product(X,repeat=j)).values()) for X in unit]
            assert value**j<=prod(moments)
            jsum+=value
            hs=[a+b for a,b in zip(hs,moments)]
            values=tuple(prod(row) for row in product(*stock))
            exact=sum(x*x for x in Counter(x%q for x in values).values())
            peeled=defaultdict(Counter)
            for x in values:
                g=gcd(x,q)
                peeled[g][(x//g)%(q//g)]+=1
            assert exact==sum(x*x for C in peeled.values() for x in C.values())
            total+=1
        assert jsum**j<=prod(hs)
    a,b,c,d=6076,3645,6400,3969
    h=a-b
    assert h==c-d==11*13*17
    assert all(a%p and c%p and (a-c)%p for p in (11,13,17))
    P=a*b*c*d
    C=-a*c
    q0=-768320
    assert -P%q0==0 and P//q0==-732207600 and Fr(q0,C)==Fr(49,2480)
    assert 2480-49==h and Fr(q0+P//q0+a*c+b*d,h*h)==-115
    assert 2*min(a,b,c,d)>max(a,b,c,d) and log(4*max(a,b,c,d))**1.5>31
    retunes=0
    for u,v in product(range(-13,14),range(1,14)):
        if u in (0,v) or gcd(u,v)!=1:
            continue
        Z=Fr(C*u,v)
        tau=(Z+P/Z+a*c+b*d)/(h*h)
        assert tau.denominator%(h//gcd(h,u-v))**2==0
        retunes+=1
    return total,retunes


def strict_graph_and_centered_crt():
    """Finite exact checks for weighted split, matched-heavy forest, and CRT cubic."""
    from collections import Counter
    from fractions import Fraction as Fr
    def partitions(n,left,cap):
        if n==0:
            yield ()
            return
        if left==0:
            return
        for a in range(min(n,cap),1-1,-1):
            for rest in partitions(n-a,left-1,a):
                yield (a,)+rest
    shapes=0
    for I in partitions(50,7,25):
        subset={0}
        for a in I:
            subset|={x+a for x in subset}
        if any(19<=v<=31 for v in subset):
            continue
        high=tuple(a for a in I if a>12)
        assert len(high)==3 and all(a+b>31 for a,b in combinations(high,2))
        shapes+=1
    assert shapes
    def forest(n,edges,mask):
        root=list(range(n))
        def find(a):
            while root[a]!=a:
                a=root[a]
            return a
        for a,b in edges:
            if mask>>a&1 and mask>>b&1:
                a,b=find(a),find(b)
                if a==b:
                    return False
                root[a]=b
        return True
    k4=list(combinations(range(4),2))
    k33=[(a,b) for a in range(3) for b in range(3,6)]
    prism=list(combinations(range(3),2))+list(combinations(range(3,6),2))+[(i,i+3) for i in range(3)]
    cube=[(i,i^(1<<j)) for i in range(8) for j in range(3) if i<(i^(1<<j))]
    petersen=[(i,(i+1)%5) for i in range(5)]+[(i+5,(i+2)%5+5) for i in range(5)]+[(i,i+5) for i in range(5)]
    graph_checks=0
    for n,E in ((4,k4),(6,k33),(6,prism),(8,cube),(10,petersen),
                (8,k4+[(a+4,b+4) for a,b in k4])):
        assert all(sum(i in e for e in E)==3 for i in range(n))
        m=max(mask.bit_count() for mask in range(1<<n) if forest(n,E,mask))
        assert (m==n//2)==(n==4 or (n==8 and E!=cube))
        graph_checks+=1
    # Exact two-factor centering of physical CRT arrays, with rational means.
    crt_checks=0
    for b,c in ((3,5),(4,5),(5,7),(7,9)):
        for test in range(1,4):
            X=[]
            for i in (1,2,3):
                counts=Counter((n%b,n%c) for n in range(1,50+test*i)
                               if (n*n+i*n+test)%(i+5)<i+2)
                X.append({(r,s):Fr(counts[r,s]) for r,s in product(range(b),range(c))})
            Y=[]
            for A in X:
                row={r:sum(A[r,s] for s in range(c)) for r in range(b)}
                Y.append({(r,s):A[r,s]-row[r]/c for r,s in A})
            def cubic(W):
                p,q,t=W
                return sum(p[r,s]*q[u,v]*t[(r+u)%b,(s+v)%c] for r,u in product(range(b),repeat=2)
                           for s,v in product(range(c),repeat=2))
            row=[{r:sum(A[r,s] for s in range(c)) for r in range(b)} for A in X]
            base=sum(row[0][r]*row[1][u]*row[2][(r+u)%b] for r,u in product(range(b),repeat=2))
            assert cubic(X)==Fr(base,c)+cubic(Y)
            crt_checks+=1
    return shapes,graph_checks,crt_checks


def whole_word_and_native_character():
    """Finite slot separation and exact local Mellin/Gauss regressions."""
    from collections import Counter
    from fractions import Fraction as F
    from math import gcd,lcm
    def make(P):
        A=[1]
        for p in P:
            A+= [a*p for a in A if a*p<=500]
        return [a for a in A if a>=10]
    pools=tuple(make(P) for P in ((3,13,37,53),(5,17,41,59),
                                (7,11,43,61),(19,23,47,67)))
    lows=defaultdict(list)
    for a,b in product(*pools[:2]):
        lows[a+b].append((a,b))
    words=[(a,b,c,d) for c,d in product(*pools[2:]) for a,b in lows[c+d]]
    assert (13,17,11,19) in words and len(words)>2
    ratios=[F(a*b,c*d) for a,b,c,d in words]
    assert len(set(ratios))==len(ratios)
    pairs=0
    for u,v in combinations(words,2):
        D=tuple(gcd(a,b) for a,b in zip(u,v))
        U=tuple(a//d for a,d in zip(u,D))
        V=tuple(a//d for a,d in zip(v,D))
        I,J=next((i,j) for i,j in combinations(range(4),2)
                 if U[i]*V[j]!=U[j]*V[i])
        other=tuple(k for k in range(4) if k not in (I,J))
        signs=(1,1,-1,-1)
        e=-sum(signs[k]*U[k]*D[k] for k in other)
        f=-sum(signs[k]*V[k]*D[k] for k in other)
        det=signs[I]*signs[J]*(U[I]*V[J]-U[J]*V[I])
        assert F(signs[J]*(e*V[J]-f*U[J]),det)==D[I]
        assert F(signs[I]*(f*U[I]-e*V[I]),det)==D[J]
        pairs+=1

    def monic_div(a,b):
        a=list(a)
        deg=len(b)-1
        out=[0]*max(0,len(a)-deg)
        for j in range(len(a)-1,deg-1,-1):
            value=a[j]
            out[j-deg]=value
            for i,x in enumerate(b):
                a[j-deg+i]-=value*x
        assert not any(a)
        return out
    def cyclo(N):
        polynomials={}
        for n in range(1,N+1):
            if N%n:
                continue
            row=[-1]+[0]*(n-1)+[1]
            for d,P in polynomials.items():
                if n%d==0:
                    row=monic_div(row,P)
            polynomials[n]=row
        return polynomials[N]
    local=gauss=aliases=0
    for p,r in ((3,5),(3,7),(5,7)):
        q=p*r
        E=lcm(q,p-1,r-1)
        Phi=cyclo(E)
        dp=len(Phi)-1
        def red(A):
            z=[0]*E
            for i,k in A.items():
                z[i%E]+=k
            for i in range(E-1,dp-1,-1):
                k=z[i]
                if k:
                    for j,v in enumerate(Phi):
                        z[i-dp+j]-=k*v
            return tuple(z[:dp])
        def multiply(A,B):
            R=Counter()
            for i,a in A.items():
                for j,b in B.items():
                    R[(i+j)%E]+=a*b
            return R
        def logs(p):
            for d in range(2,p):
                L={pow(d,j,p):j for j in range(p-1)}
                if len(L)==p-1:
                    return L
        P,R=logs(p),logs(r)
        units=[x for x in range(1,q) if gcd(x,q)==1]
        Fp,Fr=E//(p-1),E//(r-1)
        Chi=lambda u,v,t:(u*Fp*P[t%p]+v*Fr*R[t%r])%E
        for x in units:
            for a in units:
                for mask in range(4):
                    left=Counter()
                    for u,v in product(range(p-1),range(r-1)):
                        if int(bool(u))+2*int(bool(v))!=mask:
                            continue
                        for t in units:
                            left[(Chi(u,v,a)-Chi(u,v,t)+(E//q)*t*x)%E]+=1
                    right=Counter({0:1})
                    for j,n in enumerate((p,r)):
                        rhs=Counter({0:-1})
                        if mask>>j&1:
                            rhs=Counter({0:1})
                            k=(E//n)*pow(q//n,-1,n)*a*x%E
                            rhs[k]+=n-1
                        right=multiply(right,rhs)
                    assert red(left)==red(right)
                    local+=1
        A=(2,3,11,17,23,41)
        C=(1,8,13,19,29,37)
        for u,v in product(range(1,p-1),range(1,r-1)):
            left=Counter()
            for t in units:
                for x,y in product(A,C):
                    left[(Chi(u,v,t)+(E//q)*t*(x-y))%E]+=1
            T=Counter((Chi(u,v,t)+(E//q)*t)%E for t in units)
            rho=Counter((-Chi(u,v,x-y))%E for x,y in product(A,C) if gcd(x-y,q)==1)
            assert red(left)==red(multiply(T,rho))
            gauss+=1
        S=tuple(t for t in (11,13,17,19,23,29,31,37,41) if gcd(t,q)==1)
        vals=[x*y for x,y in product(S,repeat=2)]
        Ds=Counter(vals)
        Mods=Counter(t%q for t in vals)
        N=len(vals)
        diagonal=sum(v*v for v in Ds.values())
        nonzero=sum(v*v for v in Mods.values())-diagonal
        actual=sum(x!=y and (x-y)%q==0 for x,y in product(vals,repeat=2))
        cauchy=max(Ds.values())**2*sum(x!=y and (x-y)%q==0 for x,y in product(Ds,repeat=2))
        assert actual==nonzero and nonzero<=cauchy and N==sum(Ds.values())
        aliases+=nonzero
    return pairs,local,gauss,aliases


def real_squareclass_and_native_aliases():
    from collections import Counter
    from fractions import Fraction as F
    from math import gcd,isqrt

    def sf(x):
        x=abs(x); assert x
        out=1; p=2
        while p*p<=x:
            v=0
            while x%p==0:
                x//=p; v^=1
            if v: out*=p
            p+=1
        return out*x

    def sq_rat(x):
        return x>=0 and isqrt(x.numerator)**2==x.numerator and isqrt(x.denominator)**2==x.denominator

    ell=norms=det=0
    for a,b,c,d in ((9,8,10,7),(13,17,11,19),(10,6,9,7),(6076,3645,6400,3321)):
        assert a+b==c+d
        S,h,k=a+b,a-c,a-d
        aa,bb=a*d,b*c
        P=aa*bb
        assert aa-bb==S*h
        qstar=aa*F(b+c,a+d)**2
        assert aa+bb-qstar-P/qstar==F(2*k*h*S,(a+d)*(b+c))**2
        G=gcd(a+d,b+c)
        uu,vv=(a+d)//G,(b+c)//G
        true_divisor=qstar.denominator==1 and P%qstar.numerator==0
        assert true_divisor==(gcd(a,d)%uu==0 and gcd(b,c)%vv==0)
        forms=(((1,1,0,0),(1,0,-1,0)),
               ((1,0,-1,0),(1,0,0,-1)),
               ((1,0,0,1),(0,1,1,0)),
               ((3,-2,4,1),(-5,2,1,2)))
        for L,M in forms:
            eps=(1,1,-1,-1)
            m,n=next((L[i]*eps[i]-L[j]*eps[j],M[i]*eps[i]-M[j]*eps[j])
                     for i,j in combinations(range(4),2)
                     if L[i]*eps[i]!=L[j]*eps[j] and M[i]*eps[i]!=M[j]*eps[j])
            U,V=dot(L,(a,b,c,d)),dot(M,(a,b,c,d))
            if not U*V: continue
            j=sf(U*V); z=isqrt(abs(U*V)//j)
            assert abs(U*V)==j*z*z
            assert (n*U+m*V)**2-4*m*n*(j if U*V>0 else -j)*z*z==(n*U-m*V)**2
            norms+=1

        def add(P1,P2):
            if P1 is None: return P2
            if P2 is None: return P1
            x,y=P1; z,t=P2
            if x==z and y==-t: return None
            m=(3*x*x+2*(aa+bb)*x+P)/(2*y) if x==z else (t-y)/(z-x)
            X=m*m-aa-bb-x-z
            return X,m*(x-X)-y

        point=(F(-a*b),F(a*b*h))
        assert point[1]**2==point[0]*(point[0]+aa)*(point[0]+bb)
        tor=[None,(F(0),F(0)),(F(-aa),F(0)),(F(-bb),F(0))]
        pos=None
        for n in range(7):
            for j,V in enumerate(tor):
                W=add(pos,V)
                if W is None or W[0]>=0: continue
                X,Y=W; Q=-X
                assert Y*Y==X*(X+aa)*(X+bb)
                key=(aa if j==2 else bb) if n%2==0 else (a*b if j==0 else c*d)
                assert j in ((2,3) if n%2==0 else (0,1))
                rr=Q/key
                assert sq_rat(rr)
                if rr!=1 and X not in (-aa,-bb):
                    if n%2==0:
                        assert sq_rat((1-rr)/(S*h if j==2 else -S*h))
                    elif j==0:
                        assert sq_rat(h*(h+b*(1-rr)))
                    else:
                        assert sq_rat(h*(h+c*(1-rr)))
                if a==13 and Q.denominator==1 and P%Q.numerator==0:
                    assert Q in (aa,bb,a*b,c*d)
                ell+=1
            pos=add(pos,point)

    for u in product(range(1,5),repeat=4):
        a,b,c,d=u
        D=a*d-b*c
        if not D: continue
        d0=sf(D); d1=isqrt(abs(D)//d0)
        for v1,v2,v3 in product(range(1,6),repeat=3):
            v4,rem=divmod(a*v1+b*v2-c*v3,d)
            if rem or not 1<=v4<=12: continue
            K=c*v1+d*v2
            w=v1*v4-v2*v3
            if not w: continue
            J=sf(D*w)
            g=gcd(d0,J); r=d0//g; s=J//g
            zz=isqrt(abs(w)//(r*s))
            assert abs(w)==r*s*zz*zz
            m=K//gcd(K,r)
            sign=1 if D*w>0 else -1
            assert (s*(d*zz)**2-sign*g*(d1*v1)**2)%m==0
            assert d*d*w%K==D*v1*v1%K
            det+=1

    # Exact character arithmetic in F_2521; 35,4,6 divide 2520.
    p=2521; q=35
    assert all(p%d for d in range(2,isqrt(p)+1))
    eta=next(x for x in range(2,p) if pow(x,12,p)==1 and
             pow(x,6,p)!=1 and pow(x,4,p)!=1)
    zeta=next(x for x in range(2,p) if pow(x,q,p)==1 and
              pow(x,5,p)!=1 and pow(x,7,p)!=1)
    log5={pow(2,i,5):i for i in range(4)}
    log7={pow(3,i,7):i for i in range(6)}
    def ch(i,j,x):
        if gcd(x,q)>1: return 0
        return pow(eta,(3*i*log5[x%5]+2*j*log7[x%7])%12,p)

    U=(1,2,3,4,6,8,9,12,16,18,24,27,32,36,48)
    Z=(1,2,3,4,6,8,9)
    W=(1,2,3,4,6,9)
    summ=Counter(a+b for a,b in product(U,repeat=2))
    gap=Counter(a-b for a,b in product(U,repeat=2) if gcd(a-b,q)==1)
    ref=sum(v for h,v in summ.items() for z,w in product(Z,W) if (h-5*z-7*w)%q==0)
    assert ref>=sum(summ[5*z+7*w] for z,w in product(Z,W))
    msum=0
    for i,j in product(range(4),range(6)):
        Cz=sum(pow(eta,(-2*j*log7[5*z%7])%12,p) for z in Z)
        Cw=sum(pow(eta,(-3*i*log5[7*w%5])%12,p) for w in W)
        R=sum(v*ch(i,j,h) for h,v in summ.items())
        msum+=Cz*Cw*R
    assert msum%p==24*ref%p

    coeff={1:1,2:3,3:2,4:2,6:1,9:1,12:2}
    D=Counter()
    for u,w in coeff.items():
        for h,v in gap.items(): D[u*h]+=w*v
    diagonal=sum(v*v for v in D.values())
    assert diagonal==sum(w*w2*r*r2 for (u,w),(u2,w2) in product(coeff.items(),repeat=2)
                         for (h,r),(h2,r2) in product(gap.items(),repeat=2) if u*h==u2*h2)
    primitive=0
    for i,j in product(range(1,4),range(1,6)):
        A=sum(w*ch(i,j,n) for n,w in D.items())
        Abar=sum(w*ch(-i,-j,n) for n,w in D.items())
        primitive+=A*Abar
    signed=sum(v*w*(4*((x-y)%5==0)-1)*(6*((x-y)%7==0)-1)
               for (x,v),(y,w) in product(D.items(),repeat=2))
    assert signed%p==primitive%p
    zero=15*diagonal
    assert signed-zero==sum(v*w*(4*((x-y)%5==0)-1)*(6*((x-y)%7==0)-1)
                            for (x,v),(y,w) in product(D.items(),repeat=2) if x!=y)

    def gauss(i,j):
        return sum(ch(i,j,x)*pow(zeta,x,p) for x in range(q))%p
    jac=modulation=0
    for i,j in product(range(1,4),range(1,6)):
        if ch(i,j,-1)==1:
            for a in (0,1,2,9,17):
                def cos(t):
                    return (pow(zeta,t%q,p)+pow(zeta,-t%q,p))*pow(2,-1,p)%p
                read=0
                for t in range(q):
                    read+=sum((1+cos(a*x+t))*(1+cos(a*y+t))*ch(-i,-j,x-y)
                              for x,y in product(U,repeat=2))
                R=sum(w*ch(-i,-j,h) for h,w in gap.items())
                A=sum(w*ch(-i,-j,h)*pow(zeta,(a*h)%q,p) for h,w in gap.items())
                assert read*pow(q,-1,p)%p==(R+A*pow(2,-1,p))%p
                modulation+=1
        for e,f in product(range(4),range(6)):
            J=sum(ch(-e,-f,x)*ch(-i,-j,1-x) for x in range(q))
            candidate=gauss(-e,-f)*gauss(-i,-j)*gauss(e+i,f+j)*ch(-e-i,-f-j,-1)
            assert q*J%p==candidate%p
            jac+=1
    return norms,ell,det,ref,diagonal,len(D),jac,modulation


if __name__=="__main__":
    m,N=source()
    n,h=hetero()
    print(f"true late source: {m} exact short solutions in {N} literal candidates; {n} finite heterogeneous cells, {h} Euler-candidate cells excluded transversally; {newton()} Newton fingerprints")

    c,l,z=high_digits()
    print(f"safe late slopes: {c} base cells, {l} exact top-digit lifts, {z} exact unit character projections; genuine (42,54;40,56) retained")

    a,b,c=rational_pair_lattices()
    print(f"rational pair lattices: {a} genuine divisor readings, {b} necessary denominator factors, {c} prime valuation allocations")

    a,b=amplified_prime_incidence()
    print(f"amplified prime incidence: {a} exact Johnson eigen comparisons, {b} two-edge local gates, original-cutoff different-class witness")

    a,b=full_angle_long_label()
    print(f"full-angle long labels: {a} exact short-product supports, {b} exact cofactor phase contributions")

    a,b,c=fixed_gap_ratio_reversal()
    print(f"fixed-gap ratio reversal: {a} literal product identities, {b} forward/reverse orders, {c} native rectangle overlap checks")
    print(f"synthetic quadratic block: {synthetic_singleton_quadratic_digits()} unique generic full-shift cells")
    a,b=conductor_factor_norm_and_native_retune()
    print(f"factorized second moment and native retunes: {a} exact modulus norms, {b} exact denominator checks")

    a,b,c=strict_graph_and_centered_crt()
    print(f"strict ratio graph and CRT receiver: {a} exact bad-mass shapes, {b} cubic graph fixtures, {c} literal centered CRT identities")

    a,b,c,d=whole_word_and_native_character()
    print(f"whole-word and native characters: {a} literal two-row completions, {b} exact Mellin projections, {c} exact signed gap reads, {d} genuine wrapped products")

    a,b,c,d,e,f,g,h=real_squareclass_and_native_aliases()
    print(f"true squareclasses and signed aliases: {a} Pell norms, {b} elliptic points, {c} exact determinant congruences, {d} two-mark hits, {e} literal scaled-gap collisions on {f} addresses, {g} Jacobi identities, {h} positive modulation identities")
