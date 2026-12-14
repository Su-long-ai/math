"""True cubic regression for the eight-prime supply; no synthetic excess."""
from collections import Counter,defaultdict
from fractions import Fraction
from itertools import product
from math import prod


def cos2(t):              # twice real part of e(t/3)
    return 2 if t%3==0 else -1


def check(A,P,Q,r=1,extra=0,witness=None):
    n=len(A)
    z={x:x**3+extra*x for x in A}
    assert len(z)==n and min(A)>0
    diff=Counter(z[x]-z[y] for x,y in product(A,repeat=2))
    C=Counter()
    for g,a in diff.items():
        for h,b in diff.items():
            C[g-h]+=a*b
    T=sum(a*a for a in C.values())
    assert T*81>=n**5
    single={}
    for p,q in product(P,Q):
        load=Counter(x%(p*q) for x in A)
        single[p,q]={x for x in A if load[x%(p*q)]==1}
    den=len(P)**2*len(Q)**2
    wave,proper=Counter(),Counter()
    stock=defaultdict(Counter)
    expected=set()
    if witness:
        for i in range(2):
            expected.add((witness[i],(P[i*2],P[i*2+1],Q[i*2],Q[i*2+1])))
    checked=0
    for q,s in product(Q,repeat=2):
        cells=defaultdict(list)
        c0,c1=0,0
        for p in P:
            B=single[p,q]&single[p,s]
            for x,y in product(B,repeat=2):
                if x==y or (x-y)%p:
                    continue
                g=z[x]-z[y]
                cells[x%q,y%s].append((p,x,y,g))
                c0+=p*cos2(g)
                c1+=p*((g%3==1)-(g%3==2))
        energy=0
        for E in cells.values():
            a=sum(p*cos2(g) for p,x,y,g in E)
            b=sum(p*((g%3==1)-(g%3==2)) for p,x,y,g in E)
            energy+=a*a+3*b*b
            for (p,x,y,g),(pp,xx,yy,h) in product(E,repeat=2):
                v=g-h
                weight=p*pp*q*s
                wave[v]+=weight
                if not v or len({x,y,xx,yy})<4:
                    continue
                # Recover each vertex from the two opposite-sign neighbours.
                row=(x,y,xx,yy)
                for root,first,second,hp,vp in [(x,y,xx,p,q),(y,x,yy,p,s),
                                                (xx,yy,x,pp,q),(yy,xx,y,pp,s)]:
                    assert [u for u in A if (u-first)%hp==(u-second)%vp==0]==[root]
                expected.discard((row,(p,pp,q,s)))
                proper[v]+=weight
                stock[v][row]+=weight
                checked+=1
        assert c1==0 and q*s*energy>=c0*c0
    assert not expected
    assert all(proper[v]==proper[-v] for v in proper)
    # Exact mixed and clipped signed sums, retaining the actual lag.
    mixed=clipped=price=Fraction(0)
    for v,N in proper.items():
        if v%r:
            continue
        R=Fraction(N,den)
        K=7
        b=min(1,C[v]/(K*R))
        assert 0<=R*C[v]-K*b*R**2<=Fraction(C[v]**2,4*K)
        mixed+=R*C[v]*cos2(v)
        clipped+=K*b*R**2*cos2(v)
        price+=Fraction(C[v]**2,2*K)
    assert abs(mixed-clipped)<=price
    assert sum(wave[v]*C[v]*cos2(v) for v in wave if v%r==0)>=0
    # True four-slot recut: the old lag may differ from this new one.
    repeat=0
    for prime in P+Q:
        R=Counter(z[x]-z[y] for x,y in product(A,repeat=2)
                  if x!=y and (x-y)%prime==0)
        u=Counter()
        for g,a in R.items():
            for h,b in R.items():
                u[g+h]+=a*b
        assert all(k%prime==0 for k in u)
        assert sum(a*a for a in u.values())<=sum(R.values())**2*sum(a*a for a in R.values())
        nonzero=sum(a*C[k] for k,a in u.items() if k)
        assert nonzero**2<=sum(a*a for a in u.values())*sum(C[k]**2 for k in u if k)
        repeat+=nonzero
    if witness:
        def lag(row):
            x,y,xx,yy=row
            return z[x]-z[y]-z[xx]+z[yy]
        v=lag(witness[0])
        assert v and v==lag(witness[1]) and len(set(witness[0]+witness[1]))==8
        assert len(set(P+Q))==8 and all(row in stock[v] for row in witness)
        print('true disjoint two-book witness; eight distinct primes',P+Q,'lag digits',len(str(abs(v))))
    print('n lag-test T proper-one-book labels clipped-lags recut',n,r,T,checked,
          sum(1 for v in proper if v%r==0),repeat)
    return checked


def exact_witness():
    # Two representations of a sum of two squares, then central reflection.
    P=[11,13,17,19]
    Q=[23,29,31,37]
    V,W=prod(P),prod(Q)
    for h,k in product(range(1,9),repeat=2):
        a,b=h*(W+k)+V*k,h*k-V*(W+k)
        c,d=h*(W+k)-V*k,h*k+V*(W+k)
        assert a*a+b*b==c*c+d*d
        t=10*max(map(abs,(a,b,c,d)))
        left=(t+a,t+c,t+d,t+b)
        right=(t-d,t-b,t-a,t-c)
        roots=left+right
        if (len(set(roots))==8 and
                all(len({x%(p*q) for x in roots})==8 for p,q in product(P,Q))):
            return check(roots,P,Q,witness=[left,right])
    raise AssertionError('witness not found')


if __name__=='__main__':
    assert exact_witness()>0
    assert check(range(1,34),[3,5,7,11],[13,17,19,23])>0
    assert check(range(28,56),[3,5,7,11],[13,17,19,23],2,3)>0
    print('PASS eight distinct raw primes, entire-alphabet singleton CRT, signed clipping and true recuts')
