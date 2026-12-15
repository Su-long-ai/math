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
