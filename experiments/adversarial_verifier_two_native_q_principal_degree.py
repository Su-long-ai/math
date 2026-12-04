from collections import defaultdict, Counter

def inv(a,p):
    return pow(a%p,-1,p)

def P(x,p):
    return x**3 % p

def Q2(x,y,p):
    return (x*x+x*y+y*y) % p

def score(c,p):
    x,y=c
    return (P(x,p)-P(y,p)) % p

def phi(c,d,p):
    x,y=c
    z,w=d
    n1=((x-y)*Q2(z,w,p)-(z-w)*Q2(x,y,p))%p
    n2=(P(z,p)-P(x,p))%p
    den=((z-x)*Q2(w,y,p)-(w-y)*Q2(z,x,p))%p
    if den==0:
        return None
    out=n1*n2%p
    if out==0:
        return 0
    return out*inv(den,p)%p

def holonomy(E,F,p):
    a,b=E
    ap,bp=F
    vals=[phi(a,b,p),phi(ap,bp,p),phi(a,ap,p),phi(b,bp,p)]
    if any(v in (None,0) for v in vals):
        return None
    return vals[0]*vals[1]%p*inv(vals[2],p)%p*inv(vals[3],p)%p

def run(p,D=1):
    chords=[
        (x,y)
        for x in range(p)
        for y in range(p)
        if x!=y and score((x,y),p)!=0
    ]
    by_score=defaultdict(list)
    for c in chords:
        by_score[score(c,p)].append(c)

    transitions=[]
    for a in chords:
        for b in by_score[(score(a,p)+D)%p]:
            if len(set(a+b))<4:
                continue
            if phi(a,b,p) in (None,0):
                continue
            transitions.append((a,b))

    groups=defaultdict(list)
    for E in transitions:
        groups[(score(E[0],p),score(E[1],p))].append(E)

    max_degree=0
    max_target_fibre=0

    for L in groups.values():
        for E in L:
            degree=0
            by_ap=Counter()
            for F in L:
                if holonomy(E,F,p)==1:
                    degree += 1
                    by_ap[F[0]] += 1
            max_degree=max(max_degree,degree)
            if by_ap:
                max_target_fibre=max(max_target_fibre,max(by_ap.values()))

    print({
        "p":p,
        "D":D,
        "clean_transitions":len(transitions),
        "max_same_score_principal_degree":max_degree,
        "max_bprime_fibre_for_fixed_aprime":max_target_fibre,
    })

for p in (11,13,17):
    run(p)
