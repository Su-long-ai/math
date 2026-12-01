"""Exact finite verification of the true coefficient support decompositions."""
from collections import Counter,defaultdict
from itertools import product,combinations_with_replacement


def ternary(A,part):
    r=Counter(); R=Counter(); Q=0
    for row in product(part,repeat=3):
        q=Counter(x**3+y**3+z**3 for x,y,z in product(*row))
        Q+=sum(v*v for v in q.values())
        r.update(q)
        for t in q:R[t]+=1
    assert r==Counter(x**3+y**3+z**3 for x,y,z in product(A,repeat=3))
    total=sum(v*v for v in r.values())
    out=[]
    for L in (1,2,6,12):
        g={t:r[t] for t,s in R.items() if s<=L}
        mass=sum(v*v for v in g.values())
        assert mass<=L*Q
        added=Counter()
        for t,v in g.items():
            for x in A:added[t+x**3]+=v
        assert sum(v*v for v in added.values())<=len(A)**2*mass
        out.append((L,len(g),mass))
    return len(R),Q,total,out


def comb4():
    q=503
    scores=(0,1,5,25)
    reps={u**3%q:u for u in range(q)}
    assert len(reps)==q
    residues=[reps[y] for y in scores]
    tuples=list(combinations_with_replacement(scores,4))
    assert len({sum(t)%q for t in tuples})==len(tuples)
    parts=[[r+i*q for i in range(1,4)] for r in residues]
    cnt=Counter(); R=defaultdict(set)
    for I in product(range(len(parts)),repeat=4):
        for a,b,c,d in product(*(parts[i] for i in I)):
            t=a**3+b**3+c**3+d**3
            cnt[t]+=1; R[t].add(I)
            assert t%q==sum(scores[i] for i in I)%q
    assert max(map(len,R.values()))<=24
    return len(R),max(map(len,R.values())),sum(z*z for z in cnt.values())


if __name__=='__main__':
    A=[1,2,4,7,10,11,12,15,17,20,24,25,26,32,37,43]
    for H in (3,6,9):
        p=defaultdict(list)
        for x in A:p[x//H].append(x)
        print('actual ternary',H,ternary(A,list(p.values())))
    print('genuine modular ordered quadruple packing',comb4())
