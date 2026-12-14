"""Exact finite identities behind the full-slot polynomial sieve."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd


def octets(X, f):
    rows = defaultdict(list)
    for t in product(X, repeat=4):
        rows[sum(map(f,t))].append(t)
    return [a+b for group in rows.values() for a,b in product(group,repeat=2)]


def delta(w, q):
    return sum(map(q,w[:4]))-sum(map(q,w[4:]))


def line(u,v):
    if not (u or v):
        return (0,0)
    h = gcd(u,v)
    if u<0 or (u==0 and v<0):
        h = -h
    return (u//h,v//h)


def sieve(W, primes):
    weights=Counter((delta(w,lambda x:x),delta(w,lambda x:x*x)) for w in W)
    true=Counter()
    for (u,v),m in weights.items():
        true[line(u,v)] += m
    B=true[0,0]+max([m for h,m in true.items() if h!=(0,0)] or [0])
    T=len(W)
    assert sum(true.values())==T
    # Exact count of ordered independent pairs in the chosen modular
    # hyperplane, including all repeated octets.
    lower=upper=0
    for p in primes:
        choices=[(1,b) for b in range(p)]+[(0,1)]
        size,(a,b)=max((sum(m for (u,v),m in weights.items()
                            if (a*u+b*v)%p==0),(a,b)) for a,b in choices)
        on=Counter()
        for (u,v),m in weights.items():
            if (a*u+b*v)%p==0:
                on[line(u,v)]+=m
        independent=(size-on[0,0])**2-sum(m*m for h,m in on.items() if h!=(0,0))
        assert independent>=max(0,size-B)**2
        lower+=max(0,size-B)**2
        upper+=independent
    # All chosen prime factors are >= the left endpoint. Every
    # nonzero determinant has modulus <= twice the product of maxima.
    bound=2*max(abs(u) for u,v in weights)*max(abs(v) for u,v in weights)
    cap=0
    while bound>=min(primes):
        cap+=1
        bound//=min(primes)
    assert lower<=upper<=cap*T*T
    return len(weights),B,lower,upper


def partitions(n, maxpart=8):
    if n==0:
        yield ()
    for k in range(min(n,maxpart),0,-1):
        for tail in partitions(n-k,k):
            yield (k,)+tail


def pairing():
    count=0
    for n in range(9):
        for classes in partitions(n,4):
            a=[j for j,k in enumerate(classes) for _ in range(k)]+[None]*(8-n)
            used=0
            for i in range(4):
                x,y=a[i],a[i+4]
                if x is not None:
                    assert x!=y
                used+=int(x is not None)+int(y is not None)
            assert used==n
            count+=1
    return count


def cases(X,f,W,p):
    # The chosen real score polynomial and every modular polynomial
    # need not be the same. The signs remain fixed.
    T=len(W)
    Z=sum(k*k for k in Counter(x%p for x in X).values())
    for j in range(8):
        a=Counter(w[j] for w in W)
        b=Counter()
        for x,k in a.items():
            b[x%p]+=k
        off=sum(k*l for x,k in a.items() for y,l in a.items() if x!=y and (x-y)%p==0)
        assert max(b.values())**2<=max(a.values())*max(b.values())+off
    for Q in (lambda x:x,lambda x:x**2,lambda x:x**3+3*x*x-x,lambda x:7*f(x)+x):
        if len({Q(i)%p for i in range(p)})==1:
            continue
        counts=Counter(Q(x)%p for x in X)
        assert sum(k*k for k in counts.values())<=3*Z
        # Real Haar on score; discrete Haar on a separate tagged factor.
        r=Counter(f(x)-f(y) for x,y in product(X, repeat=2))
        s=Counter((f(x)-f(y),(Q(x)-Q(y))%p) for x,y in product(X,repeat=2))
        corr=0
        for (d,h),m in s.items():
            for (z,g),l in s.items():
                if (h+g)%p==0:
                    corr+=m*l*sum(k*r.get(-d-z-a,0) for a,k in r.items())
        assert corr<=3*Z*len(X)**2*sum(k*k for k in r.values())
    qs=[lambda x,j=j: (j+1)*x**3+(j+2)**2*x*x+j*x for j in range(8)]
    def value(w):
        return sum((1 if j<4 else -1)*qs[j](x) for j,x in enumerate(w))
    true=Counter(map(value,W))
    mod=Counter(value(w)%p for w in W)
    assert max(true.values())<=max(mod.values()) and sum(mod.values())==T
    shifted=Counter((value(w)+7*delta(w,f))%p for w in W)
    assert shifted==mod
    # Real equality plus a modular fibre is counted independently by
    # splitting on the two four-word sums.
    rows=[]
    for j0 in (0,4):
        rows.append(Counter((sum(map(f,t)),sum(qs[j0+j](x) for j,x in enumerate(t))%p)
                            for t in product(X,repeat=4)))
    out=Counter()
    for (z,r),m in rows[0].items():
        for a in range(p):
            out[a]+=m*rows[1][z,(r-a)%p]
    assert mod==out


def main():
    print("straight-parallel patterns",pairing())
    for X,f in [(tuple(range(1,10)),lambda x:x**3),
                ((-4,-2,0,1,2,5),lambda x:2*x**3-5*x*x+7*x+1)]:
        W=octets(X,f)
        print("actual",len(X),len(W),"direction ledger",sieve(W,[11,13,17,19]))
        if len(X)==9:
            assert len(W)==119369
            Y=tuple(9*x for x in X)
            dilated=octets(Y,f)
            assert len(dilated)==len(W)
            # Force a genuine collision of distinct rational directions
            # modulo a prime: the square-sum column vanishes at 3.
            witness=sieve(dilated,[3,5,7])
            assert witness[2]>0 and witness[3]>=witness[2]
            print("positive determinant debit after dilation",witness)
        for p in [5,11,13]:
            cases(X,f,W,p)
    print("PASS: genuine witnesses, moving determinants, paired slots, levels and gauges")


if __name__=="__main__":
    main()
