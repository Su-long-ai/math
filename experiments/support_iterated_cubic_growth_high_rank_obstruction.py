"""Finite checks for iterated-sum structures. The finite-field graph is not cubes."""
from collections import Counter
from itertools import combinations, product
from math import gcd
from random import Random


def positions(bits):
    while bits:
        low=bits & -bits
        yield low.bit_length()-1
        bits ^= low


def growth_original(kappa):
    raw=(1,2,3,4,5,7,8,11,13,14,16,17)
    scores={x**3+kappa*x for x in raw}
    lo=min(scores)
    B={x-lo for x in scores}
    cur=1
    rows={}
    for j in range(1,65):
        new=0
        for b in B:
            new |= cur << b
        cur=new
        if j & (j-1) == 0:
            rows[j]=cur
    # P mimics the translation-averaging input, here using the *actual*
    # elementary progression in C-C made from one literal score gap.
    # This is not a computational assertion of the asymptotic theorem.
    m=min((j for j in rows if 4<=j<64),
          key=lambda j: rows[2*j].bit_count()/rows[j].bit_count())
    gap=sorted(B-{0})[0]
    P=set(range(-m*gap,(m+1)*gap,gap))
    C=set(positions(rows[m]))
    assert all((j in C) or (-j in C) for j in P)
    ints=Counter(b-p for b in B for p in P)
    best=max(ints,key=ints.get)
    true_hits={x for x in raw if x**3+kappa*x-lo-best in P}
    assert len(true_hits)==ints[best]
    assert ints[best]*len(ints)>=len(B)*len(P)
    assert B<=C
    assert all(((rows[m] << b) & ~rows[2*m]) == 0 for b in B)
    print(f"actual cubic kappa={kappa}, raw n={len(raw)}, "
          f"dyadic counts={[(j,x.bit_count()) for j,x in rows.items()]}, "
          f"m={m}, same translate physical roots={len(true_hits)}")


def finite_square_graph():
    q,r=3,3
    # X^3-X+1 is irreducible over F_3, since x^3-x is zero on F_3.
    assert all((x**3-x+1)%q for x in range(q))

    def square(x):
        c=[0]*(2*r-1)
        for i,a in enumerate(x):
            for j,b in enumerate(x):
                c[i+j]+=a*b
        for d in reversed(range(r,len(c))):
            c[d-r+1]+=c[d]
            c[d-r]-=c[d]
        return tuple(j%q for j in c[:r])

    vecs=[x+square(x) for x in product(range(q),repeat=r)]
    n=len(vecs)
    pair_vecs=set()
    for i,x in enumerate(vecs):
        for y in vecs[i:]:
            s=tuple(a+b for a,b in zip(x,y))
            assert s not in pair_vecs
            pair_vecs.add(s)
    diffs={tuple(a-b for a,b in zip(x,y)) for x in vecs for y in vecs if x!=y}
    assert len(diffs)==n*(n-1)
    rng=Random(20261211)
    strides=[rng.randrange(10**9,10**12) for _ in range(2*r)]
    lin=lambda x:sum(a*b for a,b in zip(x,strides))
    S={lin(x) for x in vecs}
    V={(0,)*(2*r)}
    stats=[]
    for k in range(1,5):
        V={tuple(a+b for a,b in zip(x,y)) for x in V for y in vecs}
        real={lin(x) for x in V}
        assert len(real)==len(V)<=(k*(q-1)+1)**(2*r)
        stats.append(len(real))
    assert stats[1]==n*(n+1)//2
    full_pairs={x+y for x in S for y in S}
    assert full_pairs=={lin(v) for v in pair_vecs}

    # This is a test of the modular black-box obstruction, not cubes.
    prime_bank=(2,3,5,7,11)
    dilation=2310
    mock={dilation*s for s in S}|{1}
    assert gcd(*mock)==1
    for p in prime_bank:
        assert {u%p for u in mock}<={x**3%p for x in range(p)}
    s2=sorted(full_pairs)
    sampled=[]
    for x,y in zip(s2[1:38],reversed(s2[-38:-1])):
        d=abs(x-y)
        if d:
            b=min(x,y)
            samples=[(w-b)//d for w in s2 if 0<=w-b<40*d and (w-b)%d==0]
            assert 0 in samples and 1 in samples
            sampled.append(len(samples))

    r2=Counter(x+y for x in S for y in S)
    r4=Counter()
    for x,a in r2.items():
        for y,b in r2.items():
            r4[x+y]+=a*b
    assert set(r4)=={lin(v) for v in V}
    assert sum(r4.values())==n**4
    T=sum(a*a for a in r4.values())
    assert T*len(r4)>=n**8
    print(f"abstract field model [NOT CUBES], n={n}, "
          f"growth={stats}, T={T}, maximum root-score quartet count={max(r4.values())}, "
          f"sampled arbitrary-period intersection max={max(sampled)}, "
          f"padding gcd={gcd(*mock)}, tests={prime_bank}")


if __name__=="__main__":
    growth_original(0)
    growth_original(-5)
    finite_square_graph()
