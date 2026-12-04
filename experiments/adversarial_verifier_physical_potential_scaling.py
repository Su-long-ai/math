def inv(a,p):
    return pow(a%p,-1,p)

def score_pair(pair,p):
    x,w=pair
    return (x**3+w**3)%p

def potential(pair,p):
    x,w=pair
    return (3*(x*x+w*w))%p

def sqrt_roots(p):
    out={}
    for x in range(p):
        out.setdefault(x*x%p,[]).append(x)
    return out

def upper_pairs(p,c):
    sq=sqrt_roots(p)
    inv3=inv(3,p)
    inv2=inv(2,p)
    out=[]
    for r in range(1,p):
        prod=((r**3-c)*inv3*inv(r,p))%p
        disc=(r*r-4*prod)%p
        if disc==0 or disc not in sq:
            continue
        s=sq[disc][0]
        x=(r+s)*inv2%p
        w=(r-s)*inv2%p
        pair=tuple(sorted((x,w)))
        if pair[0]==pair[1]:
            continue
        assert score_pair(pair,p)==c%p
        out.append((r,potential(pair,p),pair))
    return out

def scaling_fixture(p=101,c=1,lam=26):
    d=pow(lam,3,p)*c%p
    alpha=lam*lam%p

    leaves=[]
    for r,A,U in upper_pairs(p,c):
        V=tuple(sorted(((lam*U[0])%p,(lam*U[1])%p)))
        if len(set(U+V))<4:
            continue
        assert score_pair(V,p)==d
        assert potential(V,p)==alpha*A%p
        leaves.append((r,A,U,V))

    # Deterministic minimum-conflict greedy root-private selection.
    roots=[set(rec[2]+rec[3]) for rec in leaves]
    remaining=list(range(len(leaves)))
    selected=[]

    while remaining:
        scored=[]
        for i in remaining:
            deg=sum(
                1 for j in remaining
                if j!=i and roots[i]&roots[j]
            )
            scored.append((deg,leaves[i][0],i))
        _,_,i=min(scored)
        selected.append(leaves[i])
        remaining=[
            j for j in remaining
            if j!=i and not (roots[i]&roots[j])
        ]

    all_roots=[u for rec in selected for u in rec[2]+rec[3]]

    assert pow(lam,3,p)==2
    assert alpha==70
    assert d==2
    assert len(selected)==21
    assert len(all_roots)==84
    assert len(set(all_roots))==84

    for _,A,U,V in selected:
        assert score_pair(U,p)==1
        assert score_pair(V,p)==2
        assert potential(V,p)==70*A%p

    print({
        "p":p,
        "lambda":lam,
        "lambda^3":pow(lam,3,p),
        "lambda^2":alpha,
        "clean_scaling_leaves_before_privacy":len(leaves),
        "root_private_selected_leaves":len(selected),
        "distinct_physical_roots":len(set(all_roots)),
    })
    for rec in selected:
        print(rec)

scaling_fixture()
