"""Exact joint moments, CRT gauge and nonzero short-cycle scores."""
from itertools import combinations, product


def main():
    p,q=11,17
    X={}
    for bits in product((0,1),repeat=4):
        a,b,c,d=bits
        x=100+11*a+17*b+22*c+44*d
        sign=(-1)**sum(bits)
        assert (x%p,x%q) not in X
        X[x%p,x%q]=(x,sign)
    rows=sorted({r for r,c in X})
    cols=sorted({c for r,c in X})
    assert len(rows)==2 and len(cols)==8 and len(X)==16
    assert all(sum(s*x**j for x,s in X.values())==0 for j in range(4))
    positives=[c for c in cols if X[rows[0],c][1]==1]
    negatives=[c for c in cols if X[rows[0],c][1]==-1]
    r=rows[0]
    visits=[]
    for c in [x for pair in zip(positives,negatives) for x in pair]:
        rr=next(i for i in rows if i!=r)
        assert X[r,c][1]==1 and X[rr,c][1]==-1
        visits.extend([(r,c),(rr,c)])
        r=rr
    assert r==rows[0] and len(set(visits))==16
    count=0
    r,s=rows
    for c,d in combinations(cols,2):
        t=X[r,c][0]**3-X[s,c][0]**3-X[r,d][0]**3+X[s,d][0]**3
        assert t!=0
        count+=1
    for (r,c),(x,_) in X.items():
        i=pow(q,-1,p)*r%p
        j=pow(p,-1,q)*c%q
        for k in (1,2,3):
            rk=pow(q,-1,p)*pow(r,k,p)%p
            ck=pow(p,-1,q)*pow(c,k,q)%q
            assert (x**k-q*rk-p*ck)%(p*q)==0
    print(f"{len(visits)} connected active edges, exact moments 1–3, {count} nonzero 4-cycle scores, CRT gauges PASS")


if __name__=="__main__":
    main()
