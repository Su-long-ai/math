"""Raw companion budget and actual proper row fibres. No extrapolation."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd, lcm


def powers(a,b,c,x):
    return ((a*x+b)*x+c)*x


def budgets(K, rows):
    # Use disjoint assignments, including holes caused by overlap.
    used=set()
    D=defaultdict(list)
    for r,d in rows:
        pts={r+d*j for j in range(K)}-used
        used.update(pts)
        if len(pts)>=2:
            D[d].append(pts)
    m=Counter(x-y for x,y in product(used, repeat=2))
    E=sum(v*v for v in m.values())
    assert len(used)**4 <= (1+2*(max(used)-min(used)))*E
    s=1
    groups=[]
    while s<=max(map(len,D.values())):
        pitches={d:ns for d,ns in D.items() if s<=len(ns)<2*s}
        s*=2
        if not pitches:
            continue
        reuse=s//2
        R=sum(len(ns) for ns in pitches.values())
        sets=[p for ns in pitches.values() for p in ns]
        size=sum(map(len,sets))
        H=Counter(j*d for d,ns in pitches.items() for _ in ns
                  for j in range(-16*K,16*K+1) if j)
        assert len(H)*reuse<=32*K*R
        ap=sum(m[h]*w for h,w in H.items())
        assert size*size-R*size<=R*sum(len(p)*(len(p)-1) for p in sets)
        assert sum(len(p)*(len(p)-1) for p in sets)<=sum(m[h] for h in H)
        assert sum(m[h] for h in H)**2<=len(H)*E
        tau=max(sum(h%d==0 for d in pitches) for h in H)
        assert max(H.values())<=2*reuse*tau
        if size>2*R:
            assert size*size*ap<=128*tau*E*K*R*R
        for d,ps in pitches.items():
            for p in ps:
                for mod in (1,2,3,5,6,7):
                    inherited=lcm(d,mod)
                    for a in {x%mod for x in p}:
                        z={x for x in p if x%mod==a}
                        if len(z)<2:
                            continue
                        span=max(z)-min(z)
                        assert span%inherited==0 and span< K*d
                        assert span+inherited<=2*K*d
        groups.append((reuse,R,size,ap))
    print("companion reuse",K,len(used),E,groups)
    return {x[0] for x in groups}


def fibres(F,N,m,D0,K):
    # Test genuine 2+2 row words against 2+2 complementary words.
    f=lambda x:powers(*F,x)
    a,b,c=F
    L=lambda x:3*a*x*x+2*b*x+c
    B=lambda x:3*a*x+b
    r=next(x for x in range(N,N+4*D0) if gcd(L(x)*B(x),D0)==1)
    D=D0//gcd(D0,m)
    A=[r+j*D0 for j in range(K) if j!=2 and j*D0%m==0]
    P=sorted({y for x in A for y in (x,x+m,x+2*m)
              if gcd(D,L(y)*B(y))==1})
    assert set(A)<=set(P) and max(P)<2*N
    assert max(A)-min(A)+m*D<=2*K*D0
    w=defaultdict(Counter)
    for u,v,s,t in product(A,repeat=4):
        if {u,v}&{s,t}:
            continue
        h,rem=divmod(u+v-s-t,m*D)
        assert rem==0
        w[f(u)+f(v)-f(s)-f(t)][h]+=1
    cert=defaultdict(set)
    eligible=[]
    def key(Q,j):
        return j,Q[:j]+Q[j+1:],((Q[j]-r)//m)%D
    for q in product(P,repeat=4):
        z=f(q[0])+f(q[1])-f(q[2])-f(q[3])
        for h in w.get(-z,()):
            eligible.append((q,h))
            for j in range(4):
                cert[key(q,j)].add((q[j],h))
    raw=Counter(y for y,z in product(P, repeat=2)
                if 0<abs(y-z)<=16*K*D0 and (y-z)%D0==0)
    linear={}
    for key0,pairs in cert.items():
        ys={y for y,h in pairs}
        assert (max(ys)-min(ys))<=16*K*D0
        assert all((y-min(ys))%(m*D)==0 for y in ys)
        if len(ys)<2:
            linear[key0]=False
            continue
        (y0,h0)=min(pairs)
        (y1,h1)=max(pairs)
        linear[key0]=all((y-y0)*(h1-h0)==(h-h0)*(y1-y0) for y,h in pairs)
        if linear[key0]:
            assert len(ys)==len(pairs)
            assert all(raw[y]>=len(ys)-1 for y in ys)
    paid=Counter()
    for q,h in eligible:
        keys=[key(q,j) for j in range(4)]
        j=min(range(4),key=lambda j:len(cert[keys[j]]))
        U=len(cert[keys[j]])
        if U>1 and all(linear[k] for k in keys):
            assert all(raw[y]>=U-1 for y in q)
            rich=sum(raw[y]>=U-1 for y in P)
            assert rich*U<=2*sum(raw.values())
            assert U*rich**3<=2*sum(raw.values())*len(P)**2
            paid[U]+=1
    print("actual companion fibres",F,m,D0,len(A),len(P),len(eligible),
          sum(linear.values()),dict(paid))
    assert sum(linear.values())>0 and eligible
    return sum(paid.values())


if __name__=="__main__":
    assert {1,2,4}<=budgets(12,[(20000,5),(20500,5),(20711,5),(21100,7),
          (21900,35),(22000,35),(22001,35),(22800,35),(23400,77),(22511,77)])
    budgets(16,[(20000+11*i,5+2*i) for i in range(16)])
    z=sum(fibres(*args) for args in (
        ((1,0,0),10000,1,35,9),
        ((1,0,0),11000,5,35,10),
        ((1,1,1),13600,2,7,12),
        ((-2,3,7),32000,3,35,15)))
    assert z>0
    # A true fifth-scale control: dense interval, no restriction on octets.
    N=24
    rep=Counter(sum(x**3 for x in q) for q in product(range(1,N+1),repeat=4))
    T=sum(t*t for t in rep.values())
    assert T*4>=N**5
    print("companion all-slot certificates",z,"dense eighth",N,T)
