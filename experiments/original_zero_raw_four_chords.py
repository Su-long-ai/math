"""Exact controls for complementary-divisor four-chord expansion.

No finite cardinality threshold here is used as an asymptotic result.
"""
from collections import Counter, defaultdict
from itertools import product, combinations_with_replacement
from math import isqrt, lcm


def primes(P):
    return [p for p in range(P,2*P)
            if p >= 2 and all(p % q for q in range(2,isqrt(p)+1))]


def proof_tables(A, abc, d, H, P, forbidden=frozenset(), *, full=True):
    a,b,c = abc
    f = lambda x: a*x**3+b*x*x+c*x
    n = len(A)
    G = defaultdict(list)
    for u,x in product(A,repeat=2):
        h = u-x
        if 0<h<=d*H and h%d==0 and (u,x) not in forbidden:
            G[h].append((x,f(u)-f(x)))
    assert G
    Z2 = set()
    N = sum(map(len,G.values()))
    collisions = sum(len(T)**2 for T in G.values())
    zeros = 0
    for h,T in G.items():
        for (x,s),(y,t) in product(T,repeat=2):
            v = s-t
            assert v == h*(x-y)*(3*a*(x+y+h)+2*b)
            Z2.add(v)
            zeros += not v
    assert zeros<=2*N and sum(len(T) for T in G.values() if len(T)>=3)<=collisions-zeros
    # Independent constructions: G+G and G-G at equal raw reading.
    pm = []
    for sign in (1,-1):
        out = defaultdict(set)
        U = {(h,v) for h,T in G.items() for x,v in T}
        for (h,u),(j,v) in product(U,repeat=2):
            out[h+sign*j].add(u+sign*v)
        pm.append({u-v for T in out.values() for u,v in product(T,repeat=2)})
    Z4 = pm[0]
    assert Z2<=Z4==pm[1]
    if full:
        # Every ordered 4+4 raw-cancelling tuple yields a vertical reading.
        F = defaultdict(set)
        for row in combinations_with_replacement(A,4):
            F[sum(row)].add(sum(f(x) for x in row))
        D4 = {v-w for T in F.values() for v,w in product(T,repeat=2)}
        assert Z4<=D4
    ps = primes(P)
    K = {p*r for p in ps for r in range(P,2*P)}
    assert K
    buckets = defaultdict(dict)
    for k in K:
        cells = Counter((x//(d*H), x%(d*k)) for x in A)
        pairs = sum(t*(t-1)//2 for t in cells.values())
        paid = sum(x in A and y in A and x>y and
                   x//(d*H)==y//(d*H) and (x-y)%(d*k)==0
                   for x,y in forbidden)
        assert sum(len(T) for h,T in G.items() if h%(d*k)==0)>=pairs-paid
        for h,T in G.items():
            if h%(d*k): continue
            D = h//(d*k)
            x,v = T[0]
            assert v%(d*D*k)==0
            g = v//(d*D)
            u = g//k
            L,R = 3*a*x+b,3*a*(x+h)+b
            assert L*L+L*R+R*R==9*a*(u-c)+3*b*b
            buckets[D][k] = g
    good = rich = 0
    for D,B in buckets.items():
        bad = {v for v in Z4 if v and v%(d*D)==0}
        diffs = defaultdict(set)
        for i,j in product(B,repeat=2):
            diffs[i-j].add(B[i]-B[j])
        for T in diffs.values():
            for v,w in product(T,repeat=2):
                assert v==w or (v-w)*d*D in bad
        size = sum(map(len,diffs.values()))
        if not bad:
            good += 1
            assert size==len(diffs)<=8*P*P+1
        for p in ps:
            bp = [k for k in B if k%p==0]
            assert all(B[k]%p==0 for k in bp)
            classes = Counter((k%p,v%p) for k,v in B.items())
            assert len(classes)*len(bp)<=size
            rich += sum(t*(t-1) for t in classes.values())
    print('GRID',n,abc,d,H,'chords',N,'Z2/Z4',len(Z2),len(Z4),
          'tables/good/off-diagonal',len(buckets),good,rich)
    return Z4,good,rich


def moments(A):
    raw = Counter((x,x**3) for x in A)
    for _ in range(2):
        out = Counter()
        for (x,u),m in raw.items():
            for (y,v),k in raw.items():
                out[x+y,u+v] += m*k
        raw = out
    sums = Counter()
    for (x,v),m in raw.items():
        sums[v] += m
    T = sum(m*m for m in sums.values())
    J = sum(m*m for m in raw.values())
    return T,J


def classes(A,d,H):
    # Exact class-averaged chord probability (denominator n*l),
    # dominated weighted convolutions and the one-base-per-class step.
    cells = defaultdict(list)
    for x in A:
        cells[x%(d),x//(d*H)].append(x)
    l = lcm(*(len(T) for T in cells.values()))
    W = Counter()
    pm = Counter()
    for T in cells.values():
        for x,y in product(T,repeat=2):
            g = (x-y,x**3-y**3)
            assert g[0]%d==0 and abs(g[0])<=d*H
            W[g] += l//len(T)
            pm[g] += (-1)**((x*x+y*y)%2)*(l//len(T))
    assert sum(W.values())==len(A)*l
    true = Counter()
    weighted = Counter()
    for i,j in product(W,repeat=2):
        h,v = i[0]+j[0],i[1]+j[1]
        true[h,v] += W[i]*W[j]
        weighted[h,v] += pm[i]*pm[j]
    assert all(abs(weighted[g])<=true[g] for g in true)
    assert len({h for h,v in true})<=4*H+1
    for mod in (2,3,5,7):
        host = {(h,v) for h,v in W if (h-v)%mod==0}
        DD = {(h-j,v-u) for h,v in host for j,u in host}
        count = 0
        for T in cells.values():
            S = max(([x for x in T if (x-y,x**3-y**3) in host] for y in T),key=len)
            count += len(S)
            assert all((x-y,x**3-y**3) in DD for x,y in product(S,repeat=2))
        assert count*l>=sum(W[g] for g in host)
    print('CLASS',len(cells),len(A),len(W),len(true))


n = 13
I = tuple(range(1,n+1))
X = tuple(n*x for x in I)
T,J = moments(I)
assert 4*T>=n**5 and (T,J)==moments(X)
print("FIFTH",n,T,J)
Z,_,_ = proof_tables(I,(1,0,0),1,n,2)
Q,_,r = proof_tables(X,(1,0,0),n,n,2)
assert Q=={n**3*z for z in Z}
Y = (-39,-21,-18,-11,-6,-4,-2,-1,0,1,2,4,6,11,18,21,39)
classes(I,3,8)
classes(Y,2,9)
for abc in [(1,0,-1),(-5,7,2),(3,-9,-271)]:
    proof_tables(Y,abc,2,22,2,{(6,-2),(2,0)})
# Select actual chords among five candidates. D=1 is clear because
# the retained positive k have distinct two-term sums.
K = (9,12,15,20,25)
# Keep only a verified Sidon subfamily selected before choosing f.
keep = []
for k in K:
    cand = keep+[k]
    if len({u+v for u,v in combinations_with_replacement(cand,2)})==len(cand)*(len(cand)+1)//2:
        keep = cand
A = tuple([0]+keep)
Z,g,r = proof_tables(A,(1,0,0),1,25,3,
                     {(x,y) for x,y in product(A,repeat=2) if y})
assert Z=={0} and g>=1 and r>0
B = 5*9**4
A = [sum(i**j*B**(j-1) for j in range(1,5)) for i in range(1,10)]
rows = list(combinations_with_replacement(A,4))
assert len({sum(t) for t in rows})==len(rows)
Z,_,_ = proof_tables(A,(1,0,0),1,max(A),2)
assert Z=={0}
print("PASS zero raw, true score, complementary divisors, fifth-scale and B4 controls")
