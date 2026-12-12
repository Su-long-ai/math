from collections import Counter, defaultdict
from math import prod
from itertools import product


def regular_partition(S):
    r=len(next(iter(S)))
    if not r:
        return {():S}
    fibres=defaultdict(set)
    for x,*z in S:
        fibres[x].add(tuple(z))
    by_tail=defaultdict(list)
    for x,T in fibres.items():
        for k,U in regular_partition(T).items():
            by_tail[k].append((x,U))
    out={}
    for k,L in by_tail.items():
        start=0
        for j in range(len(L).bit_length()):
            if (len(L)>>j)&1:
                chunk=L[start:start+2**j]
                start+=2**j
                out[j,*k]={(x,*z) for x,U in chunk for z in U}
        assert start==len(L)
    return out


def convolute(A,B):
    out=Counter()
    for x,m in A.items():
        for y,n in B.items():
            out[tuple(u+v for u,v in zip(x,y))]+=m*n
    return out


def power(A,h,r):
    out=Counter({(0,)*r:1})
    for _ in range(h):
        out=convolute(out,A)
    return out


def main():
    S={(x,2*x+y,z+3*y) for x in range(5) for y in range(1+x%3)
                      for z in range(1+(x+2*y)%4)}
    parts=regular_partition(S)
    assert set.union(*parts.values())==S and sum(map(len,parts.values()))==len(S)
    assert len(parts)>1
    saw_dependent=False
    for ks,T in parts.items():
        r=len(ks); h=3
        assert len(T)==prod(2**k for k in ks)
        for i,k in enumerate(ks):
            prefixes=defaultdict(set)
            for t in T:
                prefixes[t[:i]].add(t[i])
            assert all(len(z)==2**k for z in prefixes.values())
            if not k and len({t[i] for t in T})>1:
                saw_dependent=True
        counts=power(Counter(T),h,r)
        sizes=[2**k for k in ks]
        interval_peaks=[max(power(Counter({(i,):1 for i in range(N)}),h,1).values())
                        for N in sizes]
        assert max(counts.values())<=prod(interval_peaks)
        by_score={sum(v*1000**i for i,v in enumerate(t)):number
                  for t,number in counts.items()}
        assert len(by_score)==len(counts)
        assert sum(z*z for z in by_score.values())==sum(z*z for z in counts.values())
    assert saw_dependent
    print("dyadic profiles, genuine fibres and no-wrap lattice moments",len(S),len(parts))


if __name__=="__main__":
    main()
