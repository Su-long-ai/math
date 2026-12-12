"""Check the true cross-denominator phase exchange on signed integer lags."""
from collections import Counter, defaultdict
from cmath import exp
from math import pi
import json


def e(n,d):
    return exp(2j*pi*((n % d)/d))


def prime(n):
    return n>1 and all(n%k for k in range(2,int(n**.5)+1))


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
            'real_all_H_sum':real_all,'finite_bound':proxy}


if __name__=='__main__':
    print(json.dumps([run(79,(1,0,0,0),(0,1,1)),
                      run(109,(1,0,2,0),(2,7,-3)),
                      run(151,(2,3,-5,7),(1,11,2))],indent=2))
