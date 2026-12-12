from collections import Counter, defaultdict
from math import isqrt


def prime_powers_of(a):
    n=abs(a)
    p=2
    while p*p<=n:
        if n%p==0:
            pp,k=1,0
            while n%p==0:
                n//=p
                pp*=p
                k+=1
                yield p,k,pp
        p+=1
    if n>1:
        yield n,1,n

arms=Counter()
checks=0
for kappa in (0,-1,-3,7):
    xs=[x for x in range(-34,35) if (x*x+x+6)%11!=2]
    r=Counter()
    agg=defaultdict(Counter)
    raw=Counter()
    for x in xs:
        for y in xs:
            lam=x**3-y**3+kappa*(x-y)
            raw[x-y]+=1
            if not lam:
                continue
            r[lam]+=1
            t0=x-y
            X=x+y
            for p,k,q in prime_powers_of(lam):
                s=lam//q
                agg[p,k][s]+=1
                if (6*s)%p==0:
                    arms["prime_bound"]+=1
                    continue
                j=0
                t=t0
                while t%p==0:
                    t//=p
                    j+=1
                assert j<=k and s%t==0
                B=4*s//t
                assert 3*X*X==B*p**(k-j)-t*t*p**(2*j)-4*kappa
                if 0<j<k:
                    assert (3*x*x+kappa)%p==(3*y*y+kappa)%p==0
                    arms["critical"]+=1
                elif j==k:
                    assert (t*q)**2+3*X*X==B-4*kappa
                    arms["norm_all"]+=1
                elif k%2==0:
                    assert 3*X*X-B*(p**(k//2))**2==-t*t-4*kappa
                    if -t*t-4*kappa==0:
                        assert X and X%p**(k//2)==0
                        arms["zero_norm"]+=1
                    arms["norm_even"]+=1
                else:
                    arms["odd_gap"]+=1
    keys=[(p,k) for p,k in agg if p<=23 and k<=6]
    for p,k in keys:
        for q,j in keys:
            s1=Counter({p**k*lag:mult for lag,mult in r.items()})
            s2=Counter({q**j*lag:mult for lag,mult in r.items()})
            live=sum(mult*s2[lam] for lam,mult in s1.items())
            if p!=q:
                target=sum(mult*agg[q,j][lam] for lam,mult in agg[p,k].items())
            else:
                target=sum(mult*r[lam*p**abs(k-j)] for lam,mult in r.items())
            assert live==target
            checks+=1
assert all(arms[z] for z in ("critical","norm_all","norm_even","odd_gap"))
assert checks>1000
print(f"exact mixed-power true grams={checks}; all marked branches={dict(arms)}")
