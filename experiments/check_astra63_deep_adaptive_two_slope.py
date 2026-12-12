"""Genuine mixed exact/modular rows and both weighted full-slope paths."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd


def run(scores, q, primes):
    n=len(scores)
    r2=Counter(a+b for a,b in product(scores, repeat=2))
    diff2=Counter(a-b for a,b in product(scores, repeat=2))
    r3=Counter(a+b+c for a,b,c in product(scores, repeat=3))
    groups=defaultdict(list)
    for ys in product(scores, repeat=4):
        groups[sum(ys)].append(ys)
    r4={z:len(ys) for z,ys in groups.items()}
    c4=Counter()
    for x,wx in r2.items():
        for y,wy in r2.items():
            c4[x-y]+=wx*wy
    T=sum(w*w for w in r4.values())
    assert T==sum(w*w for w in c4.values())
    Iq=sum(w*w for d,w in c4.items() if d%q==0)
    if q>max(abs(d) for d in c4):
        assert Iq==c4[0]**2
    cap=max(max(Counter(s%p for s in scores).values()) for p in primes)
    Ldiff=max(w for d,w in diff2.items() if d)
    # Paired starts with identical mod-p slopes but distinct deeper or CRT slopes.
    p0=primes[0]
    raw_directions=[(2+p0*i,3+p0*j) for i,j in product(range(3),repeat=2)]
    raw_directions += [(3+p0*i,2+p0*j) for i,j in product(range(2),repeat=2)]
    directions=[(a,b) for a,b in raw_directions if all(
        gcd(v,q)==1 for v in (a,b,a-1,b-1,a-b))]
    assert len(directions)>=4
    best_by_pair, pair_targets = {}, {}
    winners, weight_by_pair, T_by_pair = {}, Counter(), Counter()
    for a,b in directions:
        row_groups={z:Counter((y2+a*y3+b*y4)%q for _,y2,y3,y4 in ys)
                    for z,ys in groups.items()}
        Iab=sum(w*w for c in row_groups.values() for w in c.values())
        assert Iab <= Iq
        pair_targets[a,b]=Iab
        best_by_pair[a,b]={z:max((w,t) for t,w in c.items()) for z,c in row_groups.items()}
    for j,z in enumerate(sorted(groups)):
        a,b=directions[(j*j+j+z)%len(directions)]
        g,t=best_by_pair[a,b][z]
        winners[z]=(a,b,t)
        T_by_pair[a,b]+=r4[z]**2
        weight_by_pair[a,b]+=r4[z]*g
    for ab in weight_by_pair:
        assert weight_by_pair[ab]**2 <= pair_targets[ab]*T_by_pair[ab]
    N=sum(weight_by_pair.values())
    stats=[]
    for missing in (2,3):
        P=[0,0,0,0]
        by_slope=Counter()
        idx=1 if missing==2 else 0
        for z,w in r4.items():
            by_slope[winners[z][idx]]+=w
        for common in product(scores,repeat=3):
            passing=[]
            for w in scores:
                target=list(common)
                target.insert(missing,w)
                y1,y2,y3,y4=target
                z=sum(target)
                a,b,t=winners[z]
                if (y2+a*y3+b*y4-t)%q==0:
                    passing.append((z,(a,b)[idx],w))
            for (z,a,w),(zz,aa,ww) in product(passing,repeat=2):
                case=0 if z==zz else (1 if a==aa else (2 if a%p0==aa%p0 else 3))
                P[case]+=r4[z]*r4[zz]
                if case>=2:
                    assert w-ww==z-zz
                    # Even a full-slope difference with a zero shallow reduction
                    # yields a nonzero constraint in at least one local factor.
                    if len(primes)==1:
                        m,d=q,a-aa
                        while d%p0==0:
                            m//=p0
                            d//=p0
                        assert m%p0==0 and d%p0
                    else:
                        assert any((a-aa)%p for p in primes)
        assert sum(P)*n**3 >= N*N
        assert P[0] <= 3*sum(w**3 for w in r4.values())
        assert P[1] <= Ldiff*max(r3.values())*sum(w*w for w in by_slope.values())
        assert P[2]+P[3] <= Ldiff*cap*max(r2.values())*n**8
        stats.append(P)
    assert sum(P[2] for P in stats) > 0
    print(f"n={n} q={q} primes={primes} T={T} I_q={Iq} zero-cell={c4[0]**2} "
          f"directions={len(weight_by_pair)} capture={N} two full-slope path books={stats}")


if __name__=="__main__":
    run([x**3+2*x for x in range(1,9)], 7**4, (7,))
    run([x**3 for x in range(1,9)], 7*337, (7,337))
    run([x**3-3*x*x+5*x+2 for x in range(1,9)], 7*13, (7,13))
    print("Exact finite counts only; no modular row supply or unconditional scalar exponent implied.")
