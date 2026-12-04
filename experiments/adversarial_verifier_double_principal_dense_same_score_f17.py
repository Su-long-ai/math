# Exhaustive dense same-score double-principal source-degree stress over F_17.
p=17

def inv(a):
    return pow(a % p,-1,p)

def P(x):
    return x**3 % p

def Q(x,y):
    return (x*x+x*y+y*y) % p

def score(c):
    return (P(c[1])-P(c[0])) % p

def mu(c,d):
    x,y=c; z,w=d
    num=((z-x)*Q(w,y)-(w-y)*Q(z,x))%p
    den=((z-x)*Q(z,x))%p
    if num==0 or den==0:
        return None
    return num*inv(den)%p

def theta(c,d):
    x,y=c; z,w=d
    j=(x-y)%p; k=(z-w)%p
    qc=Q(x,y); qd=Q(z,w)
    if 0 in (j,k,qc,qd):
        return None
    num=(j*qd-k*qc)%p
    den=(j*qc)%p
    muv=mu(c,d)
    if num==0 or den==0 or muv in (None,0):
        return None
    return num*inv(den)%p*inv(muv)%p

def hol(a,b,ap,bp):
    vals=[theta(a,b),theta(bp,ap),theta(a,ap),theta(bp,b)]
    if any(v in (None,0) for v in vals):
        return None
    return vals[0]*vals[1]%p*inv(vals[2]*vals[3])%p

def lam(c):
    x,y=c
    j=(x-y)%p
    q=Q(x,y)
    if j==0 or q==0:
        return None
    return q*inv(j)%p

def mu_cr(a,b,ap,bp):
    vals=[mu(a,b),mu(ap,bp),mu(a,ap),mu(b,bp)]
    if any(v in (None,0) for v in vals):
        return None
    return vals[0]*vals[1]%p*inv(vals[2]*vals[3])%p

def generic_principal_cell(a,b,ap,bp):
    q=(a,b,ap,bp)
    if hol(*q)!=1:
        return False
    ls=[lam(c) for c in q]
    if any(x is None for x in ls) or len(set(ls))<4:
        return False
    m=mu_cr(*q)
    return m is not None and m!=1

chords=[(x,y) for x in range(p) for y in range(p) if x!=y]
by_score={}
for c in chords:
    by_score.setdefault(score(c),[]).append(c)

a0,a1=6,11
c01=(a0,a1)
valid=[]
example={}

for a2,a3 in chords:
    if len({a0,a1,a2,a3})<4:
        continue
    c23=(a2,a3)
    c02=(a0,a2); c13=(a1,a3)
    c03=(a0,a3); c12=(a1,a2)
    source={a0,a1,a2,a3}
    rows=[by_score[score(c)] for c in (c02,c13,c03,c12)]

    first=[]
    for e02 in rows[0]:
        if set(e02)&source:
            continue
        for e13 in rows[1]:
            if set(e13)&source or set(e02)&set(e13):
                continue
            if generic_principal_cell(c02,e02,c13,e13):
                first.append((e02,e13))
    if not first:
        continue

    found=None
    for e03 in rows[2]:
        if set(e03)&source:
            continue
        for e12 in rows[3]:
            if set(e12)&source or set(e03)&set(e12):
                continue
            if not generic_principal_cell(c03,e03,c12,e12):
                continue
            for e02,e13 in first:
                roots=[a0,a1,a2,a3,*e02,*e13,*e03,*e12]
                if len(set(roots))==12:
                    found=(e02,e13,e03,e12)
                    break
            if found:
                break
        if found:
            break

    if found:
        valid.append(c23)
        example[c23]=found

assert len(valid)==68
assert valid[0]==(0,2)
assert example[(0,2)]==((4,1),(13,14),(7,16),(10,15))

print({
    "p":17,
    "fixed_source_connector":c01,
    "candidate_opposite_connectors":210,
    "generic_double_principal_opposite_connectors":len(valid),
    "first_opposite_connector":valid[0],
    "first_target_completion":example[valid[0]],
})
