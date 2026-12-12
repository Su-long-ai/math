"""Check physical quartet collision identity and genuine binary roofs at both CRT primes."""
from collections import Counter, defaultdict
from itertools import product
from random import Random

p,q=11,17
D=p*q
N=360
rng=Random(2837311)
by_score=defaultdict(list)
pool=defaultdict(list)
for x in range(1,N+1):
    for y in range(1,N+1):
        if y==x:
            continue
        edge=x,y,y**3-x**3
        by_score[edge[2]].append(edge)
        for d in (p,q,D):
            if (y-x)%d==0:
                pool[d].append(edge)

def roof(P,Y,mod):
    a,b=P
    c,d=Y
    S=(a**3+b**3)%mod
    if S==0 or (c**3+d**3-S)%mod:
        return
    jumps=((c-a)%mod,(d-b)%mod)
    A=sum(h**3 for h in jumps)%mod
    C=3*sum(t*t*h for t,h in zip(P,jumps))%mod
    if A*C%mod==0:
        return
    mu=(A*pow(C,-1,mod)-1)%mod
    candidates=[]
    for u,v in product(range(mod),repeat=2):
        if (u**3+v**3-S)%mod:
            continue
        if (a*u*u+b*v*v+mu*(a*a*u+b*b*v)-(1+mu)*S)%mod==0:
            candidates.append((u,v))
    assert (c%mod,d%mod) in candidates
    assert len(candidates)<=6
    return candidates

chosen=None
for _ in range(50000):
    e1=rng.choice(pool[D])
    e2=rng.choice(pool[p])
    e3=rng.choice(pool[q])
    for e4 in by_score[-e1[2]-e2[2]-e3[2]]:
        E=e1,e2,e3,e4
        P=tuple(a for a,b,c in E)
        Y=tuple(b for a,b,c in E)
        if len(set(P+Y))!=8:
            continue
        if any((E[i][2]%pr)==0 for i,pr in [(2,p),(3,p),(1,q),(3,q)]):
            continue
        a=roof((P[2],P[3]),(Y[2],Y[3]),p)
        b=roof((P[1],P[3]),(Y[1],Y[3]),q)
        if a and b:
            chosen=P,Y,a,b
            break
    if chosen:
        break
assert chosen
P,Y,pr,qr=chosen
X=sorted(set(P+Y)|{1,2,3,4,5,6,1+D,1+2*D,1+3*D})

table=Counter()
for words in product(X,repeat=4):
    table[(sum(z**3 for z in words),tuple(z%D for z in words))]+=1
exact=sum(v*(v-1) for v in table.values())
V=Counter(y**3-x**3 for x,y in product(X,repeat=2) if x!=y and (x-y)%D==0)
two=Counter()
for a,b in product(V,repeat=2):
    two[a+b]+=V[a]*V[b]
T2=two[0]
T3=sum(two[-c]*v for c,v in V.items())
T4=sum(x*x for x in two.values())
m=len(X)
assert exact==6*m*m*T2+4*m*T3+T4>0
residues=[]
for (y3,y4),(y2,y4b) in product(pr,qr):
    va=P[0]%p,P[1]%p,y3,y4
    vb=P[0]%q,y2,P[2]%q,y4b
    residues.append(tuple(a+p*((b-a)*pow(p,-1,q)%q) for a,b in zip(va,vb)))
z=sum(v**3 for v in P)
assert z==sum(v**3 for v in Y) and tuple(v%D for v in Y) in residues
total=sum(table[(z,r)] for r in set(residues))
surviving=sum(table[(z,r)]==1 for r in set(residues))
assert surviving<=len(pr)*len(qr) and total>=1
print(f"{exact} true repeated quartet readings; C_D expansion exact with N={m}, D={D}")
print(f"Both shallow active binary roofs: {len(pr)} and {len(qr)} residue pairs, {surviving} regular true lifts")
print("Genuine source/target:",P,Y)
