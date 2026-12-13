"""Integer-only controls: repeated raw marks and signed mixed moduli.
Finite checks are identities and scale calibration, not an excess example.
"""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product, combinations
from math import lcm


def score(x):
    return x**3 + 2*x


def groups(A, key):
    out = defaultdict(list)
    for x in A:
        out[key(x)].append(x)
    return list(out.values())


def edges(B):
    return [(x,y,score(x)-score(y)) for G in B for x in G for y in G if x!=y]


def book(B):
    out = defaultdict(list)
    E = edges(B)
    for (a,b,s),(c,d,t) in product(E,repeat=2):
        out[s+t].append((a,b,c,d))
    return out


def times(A):
    # Exact |F|^2 on a sixth grid.
    twice_cos = (2,1,-1,-2,-1,1)
    return [Q(sum(twice_cos[(j*(score(x)-score(y)))%6] for x,y in product(A,repeat=2)),2)
            for j in range(6)]


def alias(B,g):
    A = sum(B,[])
    assert all(len({score(x)%g for x in G})==1 for G in B)
    R = max(Counter(score(G[0])%g for G in B).values())
    P = len(B)
    f2 = times(A)
    U = [sum(a) for a in zip(*map(times,B))]
    high = [v*v if v >= 2*len(A)*P else 0 for v in f2]
    for i in range(6):
        block = [(i+a*6//g)%6 for a in range(g)]
        assert len({U[j] for j in block}) == 1
        assert max(f2[j] for j in block)<=P*U[i]
        assert sum(f2[j] for j in block)<=g*R*U[i]
        assert 4*g*R*P*(U[i]-len(A))**2>=sum(high[j] for j in block)
    return [Q((v-len(A))**2) for v in U], high, P*R


def power(A):
    r = Counter(score(x)-score(y) for x,y in product(A,repeat=2))
    c = Counter()
    for (u,a),(v,b) in product(r.items(),repeat=2):
        c[u+v]+=a*b
    return sum(v*v for v in c.values())


def harmonic():
    A = list(range(1,37))
    T = power(A)
    assert T*256 >= len(A)**5
    print("PASS fifth-scale calibration",len(A),T)
    for g,h,k in product((1,2,3,6),repeat=3):
        L = groups(A,lambda x:x%g)
        R = groups(A,lambda x:(score(x)%h,x%2))
        B,H,I = alias(L,g)
        C,J,K = alias(R,h)
        m = lcm(g,h,k)
        zz = Counter((a*m//g-b*m//h-t*m//k)%m
                     for a,b,t in product(range(g),range(h),range(k)))
        assert set(zz.values())=={g*h*k//m} and len(zz)==m
        for d in range(6):
            Z = sum(B[i]*C[(i+d+t*6//k)%6] for i in range(6) for t in range(k))/(6*k)
            Y = sum(H[i]*J[(i+d)%6] for i in range(6))/6
            assert 16*I*K*m*Z >= Y
    print("PASS exact high clipping, noncoprime aliases, all 64 triples and six shifts")


def shape(t):
    # Exact equality graph. Classify all patterns of rank >=2.
    E = [tuple(sorted(t[i:i+2])) for i in range(0,8,2)]
    assert all(a!=b for a,b in E)
    if len(set(E))<4:
        return "parallel"
    blocks = []
    for a,b in E:
        comp = {a,b}
        for v in list(blocks):
            if comp&v:
                comp |= v
                blocks.remove(v)
        blocks.append(comp)
    sizes = sorted(len(x) for x in blocks)
    if len(sizes)==1:
        assert sizes[0] <= 5
        return "connected"
    assert sizes in ([2,3],[2,4],[3,3])
    return { (2,3):"triangle+1", (2,4):"tree+1", (3,3):"two paths"}[tuple(sizes)]


def partitions(i=0,t=()):
    # Restricted growth words on the eight chord endpoints.
    if i==8:
        yield t
    else:
        for v in range(max(t,default=-1)+2):
            if i%2 and t[-1]==v:
                continue
            yield from partitions(i+1,t+(v,))


def collision_patterns():
    cards = Counter(shape(t) for t in partitions() if len(set(t))<=6)
    assert set(cards)=={"parallel","connected","triangle+1","tree+1","two paths"}
    print("PASS all higher collision graphs",cards)


def signed(A,g,h,k):
    L = groups(A,lambda x:x%g)
    R = groups(A,lambda x:x%h)
    a,b = book(L),book(R)
    M = lcm(g,h,k)
    Z,diag,bad,good = 0,0,0,0
    single = Counter()
    higher = Counter()
    charges = 0
    for v,X in a.items():
        if v%k or -v not in b:
            continue
        assert not v%M
        sign = (-1)**(v%2)
        Z += len(X)*len(b[-v])*sign
        for x,y in product(X,b[-v]):
            t = x+y
            if len(set(t))==8:
                if v:
                    good+=sign
                else:
                    diag+=sign
                continue
            bad+=sign
            occ = [(i,j) for i,j in combinations(range(8),2) if t[i]==t[j]]
            assert occ
            for event in occ:
                single[event]+=sign
            if len(occ)>=2:
                higher[shape(t)] += 1
                charges+=(len(occ)-1)*sign
    assert Z-sum(single.values())+charges-diag==good
    assert Z-diag-bad==good
    assert Z>=0
    print("PASS actual marked d=1/2, g1,g2,ell,Z,proper,repeat",g,h,k,Z,good,bad)


if __name__=="__main__":
    harmonic()
    collision_patterns()
    for g,h,k in ((1,1,1),(2,2,1),(2,3,1),(3,3,2),(2,4,6)):
        signed(list(range(1,12)),g,h,k)
