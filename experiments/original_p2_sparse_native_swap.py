"""Finite exact block/sparsity check for the native p^2 swap operator."""
from collections import Counter
from itertools import product


def s(u,r,k):
    return u*(u*u+3*r*r+4*k)


def det(a,b):
    return a[0]*b[1]-a[1]*b[0]


def embed(b):
    u,r=b
    return r,u*r


def pair_phase(b,c):
    return -3*det(embed(b),embed(c))


def exercise(p,k,t,a):
    D=p*p
    data={}
    for u,r in product(range(p),repeat=2):
        if not r or (s(u,r,k)-4*t)%p:
            continue
        A,B=3*u*u+3*r*r+4*k,6*u*r
        if not (A%p or B%p):
            continue
        h=-(s(u,r,k)-4*t)//p
        lifts=[(u+p*i,r+p*j)
               for i,j in product(range(p),repeat=2) if (A*i+B*j-h)%p==0]
        um,rm=lifts[0]
        vu,vr=B%p,(-A)%p
        dv=(vr,(u*vr+r*vu)%p)
        assert len(lifts)==p and dv!=(0,0)
        assert all((s(*R,k)-4*t)%D==0 for R in lifts)
        t_lifts=[((um+p*x*vu)%D,(rm+p*x*vr)%D) for x in range(p)]
        assert set(lifts)==set(t_lifts)
        data[(u,r)]=(t_lifts,dv)
    if not data:
        return 0,0
    rows,cols=Counter(),Counter()
    for x,y in product(data,repeat=2):
        X,dx=data[x]
        Y,dy=data[y]
        phase0=a*pair_phase(X[0],Y[0])
        alpha=-3*a*det(dx,embed(y))
        beta=-3*a*det(embed(x),dy)
        for i,j in product(range(p),repeat=2):
            assert (a*pair_phase(X[i],Y[j])-phase0-p*(alpha*i+beta*j))%D==0
        rows[x,alpha%p]+=1
        cols[y,beta%p]+=1
    assert max(rows.values())<=5
    assert max(cols.values())<=5
    for x in data:
        # A column of the exact kernel has this many unit entries.
        assert sum(len(Y) for Y,_ in data.values())==p*len(data)
    return len(data),max(max(rows.values()),max(cols.values()))


pvals=(5,7,11,13)
summary={}
for p in pvals:
    summary[p]=[exercise(p,k,t,a)
                for k,t,a in [(0,1,2),(2,-1,1+p),(-3,4,p*p-2)]]
    assert any(n>1 for n,_ in summary[p])
print("PASS: complete native p^2 lift blocks, positive and mixed kappa, with sparsity",summary)


def exact_source_adaptive_retunes():
    p, k = 5, -2
    X = (-33, -27, -18, -11, -6, -1, 2, 4, 9, 11, 17, 24)
    from collections import defaultdict
    cells=defaultdict(list)
    g=lambda x:x**3+k*x
    for P in product(X,repeat=4):
        slots=tuple(g(x) for x in P)
        marks=tuple(h%p for h in slots[:2])
        cells[sum(slots),marks].append((P,slots))
    checked=aliases=nonzero=0
    for (actual_z,marks),owners in cells.items():
        for P,source in owners:
            for Q,target in owners:
                assert sum(source)==sum(target)==actual_z
                b=(P[0]//p+1)%p
                c=(P[1]//p+3)%p
                num=b+p*c
                deep_num=num+p*p*((b*b+c)%p)
                for eps in (-1,0,1):
                    src=(source[0]-marks[0]+eps*(source[1]-marks[1]))//p
                    tgt=(target[0]-marks[0]+eps*(target[1]-marks[1]))//p
                    literal_gap=source[0]-target[0]+eps*(source[1]-target[1])
                    assert literal_gap==p*(src-tgt)
                    assert (deep_num*literal_gap-p*num*(src-tgt))%(p**3)==0
                    nonzero+=(src-tgt)%(p*p)!=0
                    aliases+=((src-tgt)%(p*p)==0 and P[:2]!=Q[:2])
                    checked+=1
    assert nonzero
    # Direct affine average on signed rows, not a positivity simulation.
    bank={(b,c) for b,c in product(range(p),repeat=2) if (b*b+c)%3!=1}
    rows=list(product(range(p-1),repeat=2))
    def signed(r,b,c):
        return complex((r[0]+b)*(r[1]-b-c), (r[0]-c)*(b-c))
    average=sum(signed(r,b,c)
                for d1,d2 in product(range(p),repeat=2) for r in rows
                for b,c in [((2*r[0]+d1)%p,(3*r[1]+d2)%p)]
                if (b,c) in bank)/(p*p)
    expected=sum(signed(r,b,c) for r in rows for b,c in bank)/(p*p)
    assert average==expected
    return checked, nonzero, aliases


print("PASS: actual z/slot-mark rank-two retunes, nonzero gaps and alias cases:",
      exact_source_adaptive_retunes())


def coherent_mixed_graph(P, Q):
    from math import cos, tau
    # Exact nearest-integer choices; no numeric search or tool-side experiment.
    assert Q > 20*P
    U=[-((2*Q*a + P)//(2*P)) for a in range(P)]
    assert len({u%Q for u in U})==P
    assert all(2*abs(Q*a+P*u)<=P for a,u in enumerate(U))
    avg=sum(cos(tau*(Q*a + P*u)*W/(P*Q))
            for a,u in enumerate(U) for W in range(P))/(P*P)
    assert avg>0.99
    return avg


print("synthetic injective mixed-label coherence (not cubic)",coherent_mixed_graph(25,1009))


def actual_short_band_chord_test():
    from collections import Counter
    from cmath import exp
    from math import tau
    p, K = 5, 25
    A = tuple(2000+x for x in (-41, -35, -26, -17, -6, -5, 1, 4, 9, 14, 25))
    g=lambda x:x**3-2*x
    W=Counter((g(x)-g(y))//p for x,y in product(A,repeat=2) if (x-y)%p==0)
    assert W[0]==len(A) and len(W)>1
    def phase(num,den):
        return exp(1j*tau*(num%den)/den)
    for Q in (101,103,107,109,113,127):
        N=p*p*Q
        for c in (1,2,13):
            raw=lambda a:sum(v*phase(a*c*w,N) for w,v in W.items()).real
            assert all(raw(a)>-1e-9 for a in range(-2*K,2*K))
            sub=range(0,K,2)
            lhs=sum(raw(a-b) for a,b in product(sub,repeat=2))
            rhs=sum(raw(a-b) for a,b in product(range(K),repeat=2))
            assert lhs <= rhs+1e-8
            for w in W:
                if not w: continue
                U=(2*c*w+p*p)//(2*p*p)
                assert abs(2*(c*w-p*p*U))<=p*p
                k=(2*c*w+N)//(2*N)
                for j in (0,1,2,3):
                    if abs(c*w-k*N)*K <= (2**j)*N:
                        assert abs(U-k*Q) <= (2**j)*Q/K+0.5+1e-9
                        assert U-(U-k*Q)==k*Q
    return len(A),sum(W.values()),len(W)


print("actual short-band divisor/Gram arithmetic",actual_short_band_chord_test())
