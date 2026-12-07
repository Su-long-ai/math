"""Factorial list price on genuinely assigned cubic-row prime names."""
from collections import Counter,defaultdict
from fractions import Fraction
from itertools import combinations
from math import log,sqrt
from pathlib import Path
from runpy import run_path


def actual():
    comp=run_path(str(Path(__file__).with_name("check_support_pooled_two_indices_gcd.py")))
    row,edge=comp["row"],comp["edge"]
    rows=[row(t) for t in range(1,331)]
    rows += [row(t) for t in comp["planted_shared_tame_star"]()]
    arcs=[]
    for i,E in enumerate(rows):
        for j,F in enumerate(rows):
            for p in comp["PRIMES"]:
                if edge(E,F,p):
                    assert E[-1]!=F[-1] and (E[-1]-F[-1])%p==0
                    arcs.append((i,j,p))
                    break
    return rows,arcs


def agreements(rows,arcs):
    edges=defaultdict(list)
    for i,j,p in arcs:
        edges[j,p].append(i)
    agree=Counter()
    for (j,p),sources in edges.items():
        for i,k in combinations(sorted(sources),2):
            diff=rows[i][-1]-rows[k][-1]
            assert diff and diff%p==0
            agree[i,k]+=1
    return max(agree.values()),len(agree)


def verify_table(rows,edges,tags,lists,qcap):
    cap=defaultdict(set)
    allowed=defaultdict(Counter)
    for i,o in enumerate(tags):
        for t in o:
            cap[t].add(i)
    for i,j,p in edges:
        for t in tags[i]:
            if p in lists.get((t,j),()):
                allowed[t][j,p]+=1
    total=0
    for t,ss in cap.items():
        B=sum(len(L) for (tag,j),L in lists.items() if t==tag)
        vals=allowed[t].values()
        H=sum(vals)
        fact=sum(n*(n-1) for n in vals)
        if not B:
            assert H==0
            continue
        assert Fraction(H*H,B)-H<=fact<=qcap*len(ss)*(len(ss)-1)
        assert H<=B+len(ss)*sqrt(qcap*B)+1e-8
        total+=H
    return total


def trained_prediction(rows,edges,qcap,S,b,d):
    n=len(rows)
    tags=[{(i+(i//13+2)*k+k*k)%S for k in range(b)} for i in range(n)]
    cs=defaultdict(Counter)
    for i,j,p in edges:
        for t in tags[i]:
            cs[t,j][p]+=1
    lists={T:[p for p,_ in hits.most_common(1+(sum(T)%d))] for T,hits in cs.items()}
    mult=verify_table(rows,edges,tags,lists,qcap)
    # Permit the reported tag to depend on this very edge and prime; tags
    # cannot be invented on the fly outside the source's authorized stock.
    assigned=[]
    for i,j,p in edges:
        t=next((t for t in sorted(tags[i]) if p in lists.get((t,j),())),min(tags[i]))
        assigned.append((i,j,p,t))
    hit=sum(p in lists.get((t,j),()) for i,j,p,t in assigned)
    assert hit<=mult
    posterior=defaultdict(Counter)
    for i,j,p,t in assigned:
        posterior[t,j][p]+=1
    top={Y:[p for p,_ in c.most_common(d)] for Y,c in posterior.items()}
    postmult=verify_table(rows,edges,tags,top,qcap)
    hitpost=sum(p in top[t,j] for i,j,p,t in assigned)
    assert hitpost<=postmult
    ent=sum(v*log(sum(c.values())/v) for c in posterior.values() for v in c.values())/len(edges)
    assert ent+1e-12>=(1-hitpost/len(edges))*log(d+1)
    return hit,hitpost,round(ent,4)


def duplicate_actual():
    f=lambda z:z**3
    gear=lambda E:f(E[0])-f(E[1])
    level=lambda E:gear(E)-f(E[2])+f(E[3])
    E,F,T=(58,50,46,30),(8,2,9,1),(8,2,12,10)
    assert {level(R) for R in (E,F,T)}=={-224}
    assert gear(F)==gear(T)==504
    assert gear(E)-gear(F)==69608==616*113
    # Two hits but one exact-G representative; unlike the representative
    # factorial count the raw nonself term includes this same-score pair.
    hits=[(F,E,113),(T,E,113)]
    rep={gear(S):(S,T,p) for S,T,p in hits}
    assert len(hits)==2*len(rep)==2


if __name__=="__main__":
    rows,arcs=actual()
    qcap,pairs=agreements(rows,arcs)
    print("actual rows, assigned edges, pairs with agreement, max same-name agreements",
          len(rows),len(arcs),pairs,qcap)
    for S,b,d in [(5,1,1),(13,2,3),(47,3,2),(115,4,4)]:
        print(S,b,d,trained_prediction(rows,arcs,qcap,S,b,d))
    duplicate_actual()
