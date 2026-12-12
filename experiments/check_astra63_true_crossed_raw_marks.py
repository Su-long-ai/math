"""Verify coherent proper crossed marks on literal cubic octets."""
from collections import defaultdict
from random import Random

p,q=5,7
D=p*q
N=160
rng=Random(80771)


def f(x):
    return x**3


all_chords=[]
score_chords=defaultdict(list)
chords={p:[],q:[],D:[]}
for x in range(1,N+1):
    for y in range(1,N+1):
        if x==y:
            continue
        s=f(y)-f(x)
        edge=x,y,s
        all_chords.append(edge)
        score_chords[s].append(edge)
        for d in chords:
            if (y-x)%d==0:
                chords[d].append(edge)


def proper(*edges):
    rr=[a for edge in edges for a in edge[:2]]
    return len(set(rr))==8 and sum(e[2] for e in edges)==0


cross=[]
raised=[]
for _ in range(120000):
    e1=rng.choice(chords[D])
    e2=rng.choice(chords[p])
    e3=rng.choice(chords[q])
    for e4 in score_chords[-e1[2]-e2[2]-e3[2]]:
        if not proper(e1,e2,e3,e4):
            continue
        if e3[2]%p==0 or e4[2]%p==0 or e2[2]%q==0 or e4[2]%q==0:
            continue
        assert (e1[1]-e1[0])%D==0
        assert (e2[1]-e2[0])%p==(e3[1]-e3[0])%q==0
        cross.append((e1,e2,e3,e4))
    e2b=rng.choice(chords[D])
    d=e1[2]+e2b[2]
    if d and d%(q*q)==0:
        e3b=rng.choice(all_chords)
        for e4b in score_chords[-d-e3b[2]]:
            if not proper(e1,e2b,e3b,e4b):
                continue
            t1=(e1[1]-e1[0])//D
            t2=(e2b[1]-e2b[0])//D
            assert (3*e1[0]**2*t1+3*e2b[0]**2*t2)%q==0
            raised.append((e1,e2b,e3b,e4b))
    if len(cross)>=35 and len(raised)>=25:
        break
assert len(cross)>=20 and len(raised)>=10, (len(cross),len(raised))
print(f"{len(cross)} proper individually live two-axis octets; {len(raised)} true early q²-block derivative rows")
print("Exact crossed fixture:",cross[0])
print("Exact raised fixture:",raised[0])
