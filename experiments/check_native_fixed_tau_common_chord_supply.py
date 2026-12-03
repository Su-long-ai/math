"""Native common-chord supply checks, on physical four-root target roles."""
from collections import defaultdict
import sympy as s

def targets(q):
    rows=defaultdict(list)
    for u in range(1,q):
        for v in range(u+1,q):
            if u+v!=q:
                rows[(u**3+v**3)%q].append((u,v))
    for bank in rows.values():
        for a in bank:
            for v in bank:
                roots=a+v
                if len(set(roots+tuple((-x)%q for x in roots)))==8:
                    yield a,v

def fields(a,v,q):
    out=[]
    for x in a:
        for y in v:
            j=(x-y)%q
            G=(x**3-y**3)%q
            out.append((j,G,G*pow(j*j,-1,q)%q))
    return out

def exercise(q):
    count=0
    for a,v in targets(q):
        labels=fields(a,v,q)
        assert len({u[1] for u in labels})==4
        masks=[]
        for i in range(3):
            for k in {u[i] for u in labels}:
                masks.append(sum(1<<j for j,u in enumerate(labels) if u[i]==k))
        assert all(m1|m2!=15 for m1 in masks for m2 in masks), (q,a,v,labels)
        count+=1
    assert count>0
    return count

q=23; count=exercise(q)
# The requirement is substantive: after changing the prime class, a true
# signed-root-private equal graph-score quartet can have three A repeats.
a,v=(12,16),(14,7); q2=17
assert (sum(x**3 for x in a)-sum(x**3 for x in v))%q2==0
assert len(set(a+v+tuple((-x)%q2 for x in a+v)))==8
assert max(sum(u[2]==A for u in fields(a,v,q2)) for A in range(q2))==3
P,M,B,Y,k=s.symbols("P M B Y k")
# Both row repeats imply M=-2P and Y=k-2B. Equal pair scores then give B=k/3-P**2.
delta=(P**3-3*P*B+k*P)-(M**3-3*M*Y+k*M)
assert s.expand(delta.subs({M:-2*P,Y:k-2*B})-3*P*(3*P**2+3*B-k))==0
assert s.expand(((M**2-4*Y).subs({M:-2*P,Y:k-2*B})).subs(B,k/3-P**2)-(-4*P**2-4*k/3))==0
print(f"canonical common-slot supply: {count} live physical target quartets mod {q}; pure complement and different-prime negative control pass")
