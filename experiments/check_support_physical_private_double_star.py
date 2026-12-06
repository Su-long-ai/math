# Run: python -B experiments/check_support_physical_private_double_star.py
from collections import defaultdict
from itertools import product, combinations

def score(a,b,kap):
    return a**3+kap*a-b**3-kap*b

def recovers(c,left,right,kap):
    # Each tuple in the two arrays: (designated root, leaf root, lower chord).
    x0=left[0][0]
    y0=right[0][0]
    s=score(x0,y0,kap)-score(*c,kap)
    assert s
    rows=[(x0,y0,*c)]
    for anchor,leaf,d in left:
        assert anchor==x0 and score(*d,kap)-score(*c,kap)==score(leaf,anchor,kap)
        rows.append((leaf,y0,*d))
    for anchor,leaf,d in right:
        assert anchor==y0 and score(*d,kap)-score(*c,kap)==score(anchor,leaf,kap)
        rows.append((x0,leaf,*d))
    assert all(score(x,y,kap)-score(u,v,kap)==s for x,y,u,v in rows)
    return s,rows

def fixture(A,kap,t):
    pairs=defaultdict(list)
    for x,y in product(A,repeat=2):
        if x!=y:pairs[score(x,y,kap)].append((x,y))
    for s in range(1,2000):
        graph={}
        L,R=defaultdict(list),defaultdict(list)
        for x,y in product(A,repeat=2):
            if x==y:continue
            cand=[c for c in pairs.get(score(x,y,kap)-s,()) if not set(c)&{x,y}]
            if cand:
                graph[x,y]=cand
                L[y].append(x);R[x].append(y)
        for (x0,y0),central in graph.items():
            if len(L[y0])<=t or len(R[x0])<=t:continue
            def grow(v,left,partial,used):
                if len(partial)==t:
                    yield partial,used
                    return
                for u in (L[v] if left else R[v]):
                    if u in used:continue
                    for d in graph[(u,v) if left else (v,u)]:
                        if set(d)&(used|{u}):continue
                        yield from grow(v,left,partial+[(x0 if left else y0,u,d)],
                                        used|{u,*d})
            for c in central:
                for le,U in grow(y0,True,[],{x0,y0,*c}):
                    for ri,V in grow(x0,False,[],U):
                        rr,rows=recovers(c,le,ri,kap)
                        assert rr==s and len(V)==6*t+4
                        return s,rows
    raise AssertionError((len(A),kap,t))

out=[]
for kap in (0,2,-3):
    s,B=fixture(range(2,85),kap,2)
    x0,y0,u0,v0=B[0]
    c=(u0,v0)
    le=[(x0,x,(u,v)) for x,y,u,v in B[1:3]]
    ri=[(y0,y,(u,v)) for x,y,u,v in B[3:]]
    ss,B0=recovers(c,le,ri,kap)
    assert ss==s and B==B0
    assert len(set([x0,y0,*c]+[z for a,b,c in le+ri for z in (b,*c)]))==16
    all_raw=sorted(set([x0,y0,*c]+[z for a,b,c in le+ri for z in (b,*c)]))
    # Check C_+/C_- are genuine physical scores with all six roots different.
    C=[defaultdict(int),defaultdict(int)]
    for x,y,u,v in product(all_raw,repeat=4):
        labels={x,y,u,v,*c}
        if len(labels)!=6:continue
        if score(u,v,kap)-score(*c,kap)==score(x,y,kap):
            C[0][y]+=1;C[1][x]+=1
    assert C[0][x0]>=2 and C[1][y0]>=2
    out.append(dict(kappa=kap, exact_level=s, physical_rows=B,
                    central_triangle_counts=[C[0][x0],C[1][y0]]))
print(out)
