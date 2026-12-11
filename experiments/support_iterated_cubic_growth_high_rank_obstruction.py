"""Finite checks for iterated-sum structures. The finite-field graph is not cubes."""
from collections import Counter
from itertools import combinations, product
from math import gcd
from random import Random


def positions(bits):
    while bits:
        low=bits & -bits
        yield low.bit_length()-1
        bits ^= low


def growth_original(kappa):
    raw=(1,2,3,4,5,7,8,11,13,14,16,17)
    scores={x**3+kappa*x for x in raw}
    lo=min(scores)
    B={x-lo for x in scores}
    cur=1
    rows={}
    for j in range(1,65):
        new=0
        for b in B:
            new |= cur << b
        cur=new
        if j & (j-1) == 0:
            rows[j]=cur
    # P mimics the translation-averaging input, here using the *actual*
    # elementary progression in C-C made from one literal score gap.
    # This is not a computational assertion of the asymptotic theorem.
    m=min((j for j in rows if 4<=j<64),
          key=lambda j: rows[2*j].bit_count()/rows[j].bit_count())
    gap=sorted(B-{0})[0]
    P=set(range(-m*gap,(m+1)*gap,gap))
    C=set(positions(rows[m]))
    assert all((j in C) or (-j in C) for j in P)
    ints=Counter(b-p for b in B for p in P)
    best=max(ints,key=ints.get)
    true_hits={x for x in raw if x**3+kappa*x-lo-best in P}
    assert len(true_hits)==ints[best]
    assert ints[best]*len(ints)>=len(B)*len(P)
    assert B<=C
    assert all(((rows[m] << b) & ~rows[2*m]) == 0 for b in B)
    print(f"actual cubic kappa={kappa}, raw n={len(raw)}, "
          f"dyadic counts={[(j,x.bit_count()) for j,x in rows.items()]}, "
          f"m={m}, same translate physical roots={len(true_hits)}")


def finite_square_graph():
    q,r=3,3
    # X^3-X+1 is irreducible over F_3, since x^3-x is zero on F_3.
    assert all((x**3-x+1)%q for x in range(q))

    def square(x):
        c=[0]*(2*r-1)
        for i,a in enumerate(x):
            for j,b in enumerate(x):
                c[i+j]+=a*b
        for d in reversed(range(r,len(c))):
            c[d-r+1]+=c[d]
            c[d-r]-=c[d]
        return tuple(j%q for j in c[:r])

    vecs=[x+square(x) for x in product(range(q),repeat=r)]
    n=len(vecs)
    pair_vecs=set()
    for i,x in enumerate(vecs):
        for y in vecs[i:]:
            s=tuple(a+b for a,b in zip(x,y))
            assert s not in pair_vecs
            pair_vecs.add(s)
    diffs={tuple(a-b for a,b in zip(x,y)) for x in vecs for y in vecs if x!=y}
    assert len(diffs)==n*(n-1)
    rng=Random(20261211)
    strides=[rng.randrange(10**9,10**12) for _ in range(2*r)]
    lin=lambda x:sum(a*b for a,b in zip(x,strides))
    S={lin(x) for x in vecs}
    V={(0,)*(2*r)}
    stats=[]
    for k in range(1,5):
        V={tuple(a+b for a,b in zip(x,y)) for x in V for y in vecs}
        real={lin(x) for x in V}
        assert len(real)==len(V)<=(k*(q-1)+1)**(2*r)
        stats.append(len(real))
    assert stats[1]==n*(n+1)//2
    full_pairs={x+y for x in S for y in S}
    assert full_pairs=={lin(v) for v in pair_vecs}

    # This is a test of the modular black-box obstruction, not cubes.
    prime_bank=(2,3,5,7,11)
    dilation=2310
    mock={dilation*s for s in S}|{1}
    assert gcd(*mock)==1
    for p in prime_bank:
        assert {u%p for u in mock}<={x**3%p for x in range(p)}
    s2=sorted(full_pairs)
    sampled=[]
    for x,y in zip(s2[1:38],reversed(s2[-38:-1])):
        d=abs(x-y)
        if d:
            b=min(x,y)
            samples=[(w-b)//d for w in s2 if 0<=w-b<40*d and (w-b)%d==0]
            assert 0 in samples and 1 in samples
            sampled.append(len(samples))

    r2=Counter(x+y for x in S for y in S)
    r4=Counter()
    for x,a in r2.items():
        for y,b in r2.items():
            r4[x+y]+=a*b
    assert set(r4)=={lin(v) for v in V}
    assert sum(r4.values())==n**4
    T=sum(a*a for a in r4.values())
    assert T*len(r4)>=n**8
    print(f"abstract field model [NOT CUBES], n={n}, "
          f"growth={stats}, T={T}, maximum root-score quartet count={max(r4.values())}, "
          f"sampled arbitrary-period intersection max={max(sampled)}, "
          f"padding gcd={gcd(*mock)}, tests={prime_bank}")



def signed_planar_menu():
    from fractions import Fraction as Q

    def check(m, s, kappa, beta):
        assert kappa<s and m/2<s and 2*m>1-kappa
        assert 2*beta<2*s+kappa-1
        assert beta<2*s-m-(1-kappa)/2
        assert 16*beta*beta*(1/kappa+2)>1
        assert 6*s+kappa-1>4*m+beta
    for m in (Q(499,1000), Q(1,2), Q(501,1000)):
        check(m,Q(9,20),Q(449,1000),Q(122,1000))

    for coefficients,left,right in (
        ((1,0,0,0),(1,12,2,24),(9,10,18,20)),
        ((1,-9,26,-24),(9,8,-4,5),(10,1,-3,-2)),
    ):
        a,b,c,d=coefficients
        f=lambda x: ((a*x+b)*x+c)*x+d
        y=lambda x: 3*a*x+b
        K=9*a*c-3*b*b
        roots=sorted(set(left+right+(-9,0,4,16)))
        assert len(set(left+right))==8
        assert sum(map(f,left))==sum(map(f,right))
        dh=sum(left)-sum(right)
        assert dh!=0
        original=Counter()
        planar=Counter()
        for X in product(roots,repeat=4):
            h=sum(X)
            v=sum(map(f,X))
            yy=sum(map(y,X))
            yy3=sum(y(x)**3 for x in X)
            assert yy==3*a*h+4*b
            assert yy3==27*a*a*v-K*yy-4*(2*b*b*b-9*a*b*c+27*a*a*d)
            original[h,v]+=1
            planar[yy,yy3]+=1

        def coefficient(R, z, t):
            return sum(v*R[h-z,s-t] for (h,s),v in R.items())
        cap=coefficient(planar,0,0)
        tested=0
        for h in sorted(set(range(-25,26))|{dh}):
            cnt=coefficient(original,h,0)
            assert cnt==coefficient(planar,3*a*h,-K*3*a*h)<=cap
            tested+=1
        assert coefficient(original,dh,0)>0
        print(f"true planar cut coefficients={coefficients}, roots={len(roots)}, "
              f"nonzero inhomogeneous raw defect={dh}, count={coefficient(original,dh,0)}, "
              f"homogeneous majorant={cap}, verified labels={tested}")



def cubic_box_bank(raw, H, offset, pitch, f, leading):
    caps=Counter()
    zero_shifts=0
    roots={offset+pitch*x for x in raw}
    for u,v,w in product(range(-H+1,H),repeat=3):
        shift=(u,v,w)
        corners=[(sum(shift[j] for j in range(3) if mask>>j&1),
                  (-1)**(3-mask.bit_count())) for mask in range(8)]
        for x in raw:
            if not all(x+t in raw for t,s in corners):
                continue
            freq=sum(s*f(offset+pitch*(x+t)) for t,s in corners)
            assert freq==6*leading*pitch**3*u*v*w
            assert all(offset+pitch*(x+t) in roots for t,s in corners)
            caps[freq]+=1
            zero_shifts+=int(u*v*w==0)
    assert caps[0]==zero_shifts
    return caps,roots


def convolution(R,S):
    out=Counter()
    for a,r in R.items():
        for b,s in S.items():
            out[a+b]+=r*s
    return out


def third_difference_independent_pitches():
    from cmath import exp
    from math import pi

    H=8
    S=4*H+1
    normal=S**4
    rows=((157,5,{0,1,2,3,4,6,7}),
          (673,11,{0,1,2,3,4,5,7}),
          (-591,7,{0,1,2,3,5,6,7}),
          (2673,5,{0,1,2,3,4,5,6,7}))
    for leading,f in ((1,lambda x:x**3),(2,lambda x:2*x**3+5*x*x-7*x+11)):
        bank=[]
        ABC=set()
        for offset,pitch,raw in rows:
            R,A=cubic_box_bank(raw,H,offset,pitch,f,leading)
            assert sum(R.values())>R[0]>0 and ABC.isdisjoint(A)
            ABC|=A
            bank.append((pitch,R,A))
        q=89
        e=lambda t:exp(2j*pi*(t%q)/q)
        raw4=Counter(sum(f(x) for x in X)%q for X in product(ABC,repeat=4))
        mod_t=convolution(raw4,Counter({-s:v for s,v in raw4.items()}))
        lag=[sum(mod_t.get(j,0) for j in range(-q+1,q) if j%q==t) for t in range(q)]
        assert sum(lag)==len(ABC)**8
        samples={j:{s:e(j*s) for s in range(q)} for j in range(q)}
        checks=0
        counts=[]
        for i,j in ((0,1),(0,2),(0,3),(1,3),(3,3)):
            p1,W1,A1=bank[i]
            p2,W2,A2=bank[j]
            nz1={u:r for u,r in W1.items() if u}
            nz2={v:r for v,r in W2.items() if v}
            W=convolution(nz1,nz2)
            step=abs(6*leading*gcd(p1,p2)**3)
            assert all(t%step==0 for t in W)
            assert all(abs(t)//step <= 2*H**3*(max(p1,p2)//gcd(p1,p2))**3 for t in W)
            for z in W:
                lifts=[(u,z-u) for u in nz1 if z-u in nz2]
                assert W[z]==sum(nz1[u]*nz2[v] for u,v in lifts)
                if p1!=p2:
                    assert len(lifts)<=1+2*H**3//max(p1,p2)**3
            exact=sum(w*lag[(-t)%q] for t,w in W.items())/(normal**2*len(ABC)**8)
            integral=0j
            for a in range(q):
                E=samples[a]
                F=sum(E[f(x)%q] for x in ABC)
                Qs=[]
                for P,A in ((W1,A1),(W2,A2)):
                    Q=sum(w*E[t%q] for t,w in P.items())/normal
                    Fi=sum(E[f(x)%q] for x in A)
                    assert abs(Q.imag)<1e-12
                    assert Q.real+1e-12>=abs(Fi/S)**8
                    Qs.append(Q-P[0]/normal)
                integral+=(abs(F)/len(ABC))**8*Qs[0]*Qs[1]/q
                checks+=1
            assert abs(integral-exact)<1e-11
            counts.append((p1,p2,len(W),W.get(0,0)))
        print(f"true third-difference rows f-leading={leading}, roots={len(ABC)}, "
              f"exact pitch convolution (p,p',support,zero)={counts}, cyclic true-angle checks={checks}")


def complete_rank_two_frequency_ap():
    U,V,d,e=7,8,3,385
    offset=31
    f=lambda x:2*x**3-5*x*x+11*x-2
    coords={(i,j) for i in range(U) for j in range(V)}-{(0,0)}
    A={offset+d*i+e*j for i,j in coords}
    assert len(A)==len(coords)
    assert gcd(d,e)==1
    long_raw=0
    for x,y in combinations(sorted(A),2):
        step=y-x
        q=2
        while x+q*step in A:
            q+=1
        long_raw=max(long_raw,q)
    assert long_raw<=max(U,V)

    def literal_product(shifts):
        c=[(sum(shifts[k][0] for k in range(3) if mask>>k&1),
            sum(shifts[k][1] for k in range(3) if mask>>k&1),
            (-1)**(3-mask.bit_count())) for mask in range(8)]
        for i,j in coords:
            if all((i+x,j+y) in coords for x,y,s in c):
                return sum(s*f(offset+d*(i+x)+e*(j+y)) for x,y,s in c)
        raise AssertionError("literal cube missing")

    h=t=2
    A0=h*h*t-1
    B0=h*t*t-1
    X=[]
    Y=[]
    for z in range(A0+1):
        z0,z1,z2=z%h,(z//h)%h,z//h**2
        parts=(((z0,0),(1,0),(0,1)),
               ((h,0),(z1,0),(0,1)),
               ((h,0),(h,0),(0,z2)))
        X.append(sum(literal_product(shifts) for shifts in parts))
        Y.append(sum(literal_product(tuple((y,x) for x,y in shifts)) for shifts in parts))
    assert X==[12*d*d*e*z for z in range(A0+1)]
    assert Y==[12*d*e*e*z for z in range(B0+1)]
    R=2+2*e//A0
    start=d*(e-1)
    assert e*R*B0-start>=len(A)**2

    def block_value(c, vals, top):
        q,r=divmod(c,top)
        assert q+bool(r)<=R
        return q*vals[top]+vals[r]

    for z in range(start,start+len(A)**2):
        x=(pow(d,-1,e)*z)%e
        y=(z-d*x)//e
        assert 0<=x<=R*A0 and 0<=y<=R*B0
        assert block_value(x,X,A0)+block_value(y,Y,B0)==12*d*e*z
    print(f"true rank-two roots={len(A)}, max whole raw AP={long_raw}, "
          f"complete genuine signed-score AP validated labels={len(A)**2}, score step={12*d*e}")



def third_difference_proper_mixed_rank():
    f=lambda x:-x**3+2*x*x+17*x-11
    rows=((7,313,(1,3,9),(3,2,2),{(2,1,1)}),
          (11,-217,(1,5,27),(2,2,2),set()),
          (7,1403,(1,3,11),(2,2,2),set()),
          (6,3729,(1,2,6),(2,2,2),set()),
          (10,-971,(1,6,21),(2,2,2),set()),
          (15,5403,(1,2,5),(2,2,2),set()))
    all_rows=[]
    num_cubes=0
    n_wraptest=0
    for p,offset,ds,lengths,holes in rows:
        from math import prod
        rank=len(ds)
        box=set(product(*(range(h) for h in lengths)))
        keep=box-holes
        raw=lambda x:offset+p*sum(a*b for a,b in zip(x,ds))
        assert len({raw(x) for x in box})==len(box)
        shifts=list(product(*(range(1-h,h) for h in lengths)))
        delta=lambda u:sum(a*b for a,b in zip(u,ds))
        mult=Counter(delta(u) for u in shifts)
        assert mult[0]==1 and max(mult.values())<=2**rank
        n_wraptest+=len(mult)
        if ds in ((1,3,9),(1,2,6)):
            assert mult[1]>=2
        vector_patterns={}
        for u in shifts:
            for v in shifts:
                vector_patterns[u,v]=[x for x in keep if all(
                    tuple(xi+a*ui+b*vi for xi,ui,vi in zip(x,u,v)) in keep
                    for a,b in product((0,1),repeat=2))]
        counts=Counter()
        for (u,v),bases in vector_patterns.items():
            if not bases:
                continue
            for w in shifts:
                for x in bases:
                    y=tuple(xi+wi for xi,wi in zip(x,w))
                    if y not in bases:
                        continue
                    val=0
                    for aa,bb,cc in product((0,1),repeat=3):
                        z=tuple(xi+aa*ui+bb*vi+cc*wi
                                for xi,ui,vi,wi in zip(x,u,v,w))
                        assert z in keep
                        val+=(-1)**(3-aa-bb-cc)*f(raw(z))
                    assert val==-6*p**3*delta(u)*delta(v)*delta(w)
                    counts[val]+=1
                    num_cubes+=1
        assert counts[0]>0 and len(counts)>1
        cyclic_size=prod(4*h+1 for h in lengths)
        norm=cyclic_size**4
        for a in range(43):
            from cmath import exp
            from math import pi
            e=lambda b:exp(2j*pi*((a*b)%43)/43)
            Q=sum(w*e(c) for c,w in counts.items())/norm
            F=sum(e(f(raw(x))) for x in keep)/cyclic_size
            assert abs(Q.imag)<1e-12 and Q.real+1e-12>=abs(F)**8
        width=sum(d*(h-1) for d,h in zip(ds,lengths))
        assert all(t%(-6*p**3)==0 and abs(t//(-6*p**3))<=width**3
                   for t in counts)
        all_rows.append((p,{c:w for c,w in counts.items() if c}))

    audit=[]
    for (p,A),(q,B) in combinations(all_rows,2):
        C=convolution(A,B)
        assert all(t%(6*gcd(p,q)**3)==0 for t in C)
        audit.append((p,q,len(C),C.get(0,0)))
    assert all((p,q) in {(a,b) for a,b,_,_ in audit} for p,q in ((6,10),(6,15),(10,15)))
    print(f"true mixed-rank prime/composite-scaled boxes rows={len(rows)}, "
          f"physically counted cubes={num_cubes}, checked shift labels={n_wraptest}, "
          f"convolution (p,p',support,zero)={audit}")



def positive_curved_heavy_rows():
    from itertools import permutations
    from math import isqrt

    def poly_mul(P,Q):
        S=[0]*(len(P)+len(Q)-1)
        for i,p in enumerate(P):
            for j,q in enumerate(Q):
                S[i+j]+=p*q
        return S
    def prime(q):
        return q>1 and all(q%p for p in range(2,isqrt(q)+1))

    N=512
    indices=range(111*N//128,113*N//128+1)
    coefficients=((-N*N,-2*N,4),(9*N*N,6*N,-4),
                  (-N*N,2*N,4),(9*N*N,-6*N,-4))
    P=[poly_mul(poly_mul(q,q),q) for q in coefficients]
    assert [sum(label[d] for label in P) for d in range(7)]==[1456*N**6]+[0]*6
    records=[]
    for j in indices:
        vals=tuple(a+b*j+c*j*j for a,b,c in coefficients)
        assert min(vals)>0 and len(set(vals))==4
        assert sum(t**3 for t in vals)==1456*N**6
        records.append(vals)
    base=set(v for xs in records for v in xs)
    assert len(base)==4*len(indices)
    columns=[{r[i] for r in records} for i in range(4)]
    assert len(set.union(*columns))==sum(map(len,columns))

    rng=Random(682025)
    lo=4_000_000
    bank=[p for p in range(lo+1,lo+3601,2) if prime(p)]
    picked=rng.sample(bank,7)
    A=set()
    printed=[]
    for p in picked:
        assert p>max(base) and all(p%r for r in picked if r!=p)
        lifted={p*v for v in base}
        assert A.isdisjoint(lifted)
        A|=lifted
        S=1456*N**6*p**3
        named={sim for xs in records for sim in permutations(tuple(p*x for x in xs))}
        assert len(named)==24*len(indices)
        assert all(set(t)<=A and sum(x**3 for x in t)==S for t in named)
        printed.append((p,len(named)))
    assert len(A)==len(base)*len(picked)
    diffs=Counter(x-y for x in A for y in A)
    E4=sum(r*r for r in diffs.values())
    assert E4*len(diffs)>=len(A)**4 and E4<=20*len(A)**2
    ordered=sorted(A)
    checks=[]
    for W in (8,32,128,1024,4096):
        vals=[]
        for k in range(36):
            a,b=sorted(rng.sample(ordered,2))
            step=b-a
            if k%2==0:
                p=picked[k%len(picked)]
                a=p*records[k%len(records)][k%4]
                step=p*(1+rng.randrange(max(base)))
            vals.append(sum(a+step*j in A for j in range(W)))
        checks.append((W,max(vals)))
        assert max(vals)<=4*(isqrt(W)+1)
    print(f"true positive many curved rows n={len(A)}, parameter length={len(indices)}, "
          f"separate genuine positive heavy layers={printed}, raw E4={E4}, "
          f"raw difference support={len(diffs)}, sampled arbitrary-step max={checks}")


if __name__=="__main__":
    growth_original(0)
    growth_original(-5)
    finite_square_graph()
    signed_planar_menu()
    third_difference_independent_pitches()
    complete_rank_two_frequency_ap()
    third_difference_proper_mixed_rank()
    positive_curved_heavy_rows()
