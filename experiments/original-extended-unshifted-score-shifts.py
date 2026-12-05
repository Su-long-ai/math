"""Exact new score offsets on a physical chart, plus repeated-tester and collapse guards."""
from itertools import combinations,product
f=lambda x:x**3+x
X=(55,56,71);Y=(13,23,24,27,29)
u=(f(X[0]),f(X[1]),-f(X[2])); S=sum(u)
assert S==sum(map(f,Y[:3]))-sum(map(f,Y[3:]))==-15880
dirs=[b for b in product((-1,0,1),repeat=3) if sum(a!=0 for a in b)>=2 and len(set(b))>1]
assert len(dirs)==18
offsets=[sum(a*v for a,v in zip(b,u)) for b in dirs]
assert len(set(offsets))==18 and all(offsets) and not set(offsets)&set(u+tuple(-v for v in u))
base=[r+sg*t for z in ((X+Y),tuple(map(f,X+Y))) for r,t in combinations(z,2) for sg in (-1,1)]
ext=[f(y)+a for y in Y for a in offsets]
assert len(base)==112 and len(ext)==90 and len(set(map(abs,ext)))==90
assert not {abs(x) for x in base}&{abs(x) for x in ext}
assert sum(sum(e!=0 for e in b)==2 for b in dirs)==12
# Pure same-level true triples: interpret all-three nonconstant signs using one raw slot.
pure=lambda t:(6*t**3+1, 6*t**3-1, 6*t*t)
def signed(t):
    a,b,c=pure(t)
    return a**3,-b**3,-c**3
assert sum(signed(5))==sum(signed(7))==2
for w in (signed(5),signed(7),u):
 for b in dirs:
    if all(b):
        major=1 if sum(b)>0 else -1
        i=b.index(-major)
        assert sum(e*v for e,v in zip(b,w))==major*(sum(w)-2*w[i])
# The missing all-equal ternary shift is constant on an actual roster, unlike the included ones.
assert sum(signed(5))==sum(signed(7))
print("112 existing + 90 new literal values; 60 triplets, 30 mixed-sign four-root forms; no new abs aliases on fixture")
