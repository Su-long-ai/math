#!/usr/bin/env python3
from collections import defaultdict


def main():
    N,q=420,105
    s=N//q
    B={a for a in range(N) if (((3*a)**2+1)%23)<9 or a%21==0}
    fibres=defaultdict(set)
    for b in B:
        fibres[b%s].add(b)
    plusminus={(a-b+c)%N for a in B for b in B for c in B}
    reps=[min(f) for f in fibres.values()]
    for k,f in fibres.items():
        d={(a-b)%N for a in f for b in f}
        lifted={(z+r)%N for z in d for r in reps}
        assert len(lifted)==len(d)*len(fibres) and lifted<=plusminus
    selected=max(fibres.values(),key=len)
    assert len(selected)*s>=len(B)
    offset=min(selected)%s
    G={(x-offset)//s for x in selected}
    assert {(offset+s*x)%N for x in G}==selected
    q1,q2=7,15
    B2={(x%q1,x%q2) for x in G}
    assert len(B2)==len(G)
    p1,p2=[set(edge[i] for edge in B2) for i in [0,1]]
    old=len(B2)
    D1=old/(8*len(p1))
    D2=old/(8*len(p2))
    E=B2.copy()
    while True:
        U={x for x in p1 if 0<sum(z==x for z,w in E)<D1}
        V={x for x in p2 if 0<sum(w==x for z,w in E)<D2}
        if not U and not V:
            break
        E={e for e in E if e[0] not in U and e[1] not in V}
    assert E<=B2 and 4*len(E)>=3*old
    print("true subgroup offsets and two-deck degree core PASS")


if __name__=="__main__":
    main()
