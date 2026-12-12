"""Check the true cross-denominator phase exchange on signed integer lags."""
from collections import Counter, defaultdict
from cmath import exp
from math import pi
import json


def e(n,d):
    return exp(2j*pi*((n % d)/d))


def prime(n):
    return n>1 and all(n%k for k in range(2,int(n**.5)+1))



def check_owner_rows(scores, P, T, r):
    row = defaultdict(Counter)
    parts = defaultdict(Counter)
    for i,x in enumerate(scores):
        for j,y in enumerate(scores):
            b = x+y
            C = (i+2*j)%5
            for z in scores:
                for w in scores:
                    v=b+z+w
                    row[v][b]+=1
                    parts[v,C][b]+=1
    global_counts=Counter()
    class_counts=Counter()
    total_normalized=0
    low_normalized=0.0
    menu_effort=0
    Y=P**3*int(P**.25)
    for v,vals in row.items():
        for u,a in vals.items():
            for t,b in vals.items():
                global_counts[u-t]+=a*b
    for (v,C),vals in parts.items():
        m,r_v=sum(vals.values()),sum(row[v].values())
        total_normalized+=m*r_v
        menu_effort+=r_v
        for u,a in vals.items():
            for t,b in vals.items():
                class_counts[u-t]+=a*b
                if abs(u-t)<=Y:
                    low_normalized+=r_v/m*a*b
    assert all(v==r[t]**2 for t,v in global_counts.items())
    assert sum(global_counts.values()) == T
    assert all(a<=global_counts[t] for t,a in class_counts.items())
    assert total_normalized==T
    assert low_normalized<=len(scores)*menu_effort+1.e-8
    tested=[]
    for p in (P+1,P+P//2,2*P):
        oneside=0j
        norm=0.0
        for (v,C),vals in parts.items():
            denom=(C+2)*p**3
            num=C*p**3+(C+1)*(-1)**C
            A=sum(w*e(num*b,denom) for b,w in vals.items())
            B=sum(w*e(num*b,denom) for b,w in row[v].items())
            oneside+=A*B.conjugate()
            norm+=sum(row[v].values())/sum(vals.values())*abs(A)**2
        assert abs(oneside)**2 <= T*norm+1.e-9*T*norm
        tested.append([p,abs(oneside),norm])
    return {'nonempty_owner_rows':len(parts),'class_pair_mass':sum(class_counts.values()),
            'normalized_low_square_mass':low_normalized,'row_weighted_menu_cost':menu_effort,
            'tests':tested}



def check_fixed_old_mark(scores,P,r):
    p0=17
    grouped=defaultdict(Counter)
    exact=Counter()
    for x in scores:
        for y in scores:
            for z in scores:
                for w in scores:
                    total=x+y+z+w
                    grouped[total,(x+y)%p0][x+z]+=1
                    exact[total,x+y]+=1
    lc=Counter()
    for vals in grouped.values():
        for u,a in vals.items():
            for v,b in vals.items():
                lc[u-v]+=a*b
    assert all(a<=r[t]**2 for t,a in lc.items())
    assert sum(k*k for k in exact.values())==r[0]**2
    W=sum(lc.values())
    T=sum(v*v for v in r.values())
    assert p0*W>=T
    vals=[]
    for fresh in (P+1,P+P//2,2*P):
        # The old mark remains exactly p0, while the real lag changes by 2/q^3.
        d=p0**3*fresh**3
        a=fresh**3+2*p0**3
        v=sum(k*e(t*a,d) for t,k in lc.items())
        gram=sum(abs(sum(k*e(t*a,d) for t,k in row.items()))**2 
                 for row in grouped.values())
        plain=sum(v*v*e(t*a,d) for t,v in r.items()).real
        assert abs(v-gram)<1.e-7 and p0*gram>=plain-1.e-7
        vals.append([fresh,gram,plain])
    return {'fixed_native_prime':p0,'marked_stock':W,'exact_old_mark_stock':r[0]**2,
            'real_crossed_tests':vals}


def run(P,f,shift):
    a0,b0,c0,d0=f
    M=P*P
    roots=sorted({M-7*j*j-3*j-(j%3)*19 for j in range(12)})
    roots += [M-101,M-120,M-160]
    assert min(roots)>M//2 and len(set(roots))==len(roots)
    n=len(roots)
    scores=[((a0*x+b0)*x+c0)*x+d0 for x in roots]
    pair=Counter(x+y for x in scores for y in scores)
    r=defaultdict(int)
    for u,m in pair.items():
        for v,k in pair.items():
            r[u-v]+=m*k
    assert sum(r.values())==n**4 and all(r[t]==r[-t] for t in r)
    Y=P**3*int(P**.25)
    low=sum(w for t,w in r.items() if abs(t)<=Y)
    assert low<=n**3
    T=sum(w*w for w in r.values())
    Tlow=sum(w*w for t,w in r.items() if abs(t)<=Y)
    assert Tlow<=low*r[0]
    u,q,v=shift
    dms=[q*m**3 for m in range(P+1,2*P+1)]
    nms=[u*m**3+v for m in range(P+1,2*P+1)]
    denoms=list(range(P+1,2*P+1))
    phase={t:sum(e(v*t,d) for d in dms) for t in r}
    r_four=sum(w*w*e(u*t,q)*phase[t] for t,w in r.items())
    vals=[sum(w*w*e(num*t,den) for t,w in r.items()) for num,den in zip(nms,dms)]
    direct=sum(vals)
    assert all(h.real>=-1e-7 and abs(h.imag)<1e-7 for h in vals)
    assert abs(r_four-direct)<1e-11*T*P
    real_all=direct.real
    real_primes=sum(h.real for m,h in zip(denoms,vals) if prime(m))
    proxy=P*Tlow+(T-Tlow)*max(abs(phase[t]) for t in r if abs(t)>Y)
    assert -1e-7<=real_primes<=real_all+1e-7 and real_all<=proxy+1e-6
    return {'P':P,'cubic':f,'n':n,'original_t8':T,'occupied_lags':len(r),
            'true_small_quartets':low,'phase_exchange_error':abs(r_four-direct),
            'prime_samples':sum(prime(m) for m in denoms),'real_prime_H_sum':real_primes,
            'real_all_H_sum':real_all,'finite_bound':proxy,
            'owner_check':check_owner_rows(scores,P,T,r),
            'fixed_old_mark':check_fixed_old_mark(scores,P,r)}


if __name__=='__main__':
    print(json.dumps([run(79,(1,0,0,0),(0,1,1)),
                      run(109,(1,0,2,0),(2,7,-3)),
                      run(151,(2,3,-5,7),(1,11,2))],indent=2))
