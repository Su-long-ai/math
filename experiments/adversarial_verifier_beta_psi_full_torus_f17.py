from collections import Counter, defaultdict

p=17

def P(x):
    return x**3 % p

def L(u,v):
    return ((u-v)*(u+v)**2)%p

def score(c):
    x,y=c
    return (P(y)-P(x))%p

chords=[(x,y) for x in range(p) for y in range(p) if x!=y]
by_score=defaultdict(list)
for c in chords:
    by_score[score(c)].append(c)

cnt=Counter()
ntrans=0

for s,cs in by_score.items():
    if s==0:
        continue
    for a0,a1 in cs:
        for x0,x1 in cs:
            if len({a0,a1,x0,x1})<4:
                continue
            A=((x0-x1)-(a0-a1))%p
            if A==0:
                continue
            C=(L(x0,x1)-L(a0,a1))%p
            Ct=(L(a1,x1)-L(a0,x0))%p
            psi=(Ct-C)%p
            if psi==0:
                continue
            beta=(P(a0)-P(x0))%p
            assert beta!=0
            cnt[(beta,psi)]+=1
            ntrans+=1

support=set(cnt)
torus={(b,psi) for b in range(1,p) for psi in range(1,p)}

assert support==torus
assert ntrans==3584
assert min(cnt.values())==8
assert max(cnt.values())==20

print({
    "p":p,
    "clean_transitions":ntrans,
    "support_size":len(support),
    "full_nonzero_torus_size":len(torus),
    "min_cell_multiplicity":min(cnt.values()),
    "max_cell_multiplicity":max(cnt.values()),
    "full_torus":True,
})
