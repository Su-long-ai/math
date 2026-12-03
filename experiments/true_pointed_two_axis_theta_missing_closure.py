"""Exact two-native-prime odd theta whose predicted closing score is absent."""
from itertools import combinations, combinations_with_replacement

P, Q = 251, 257  # both 2 mod 3, so the signed cubic mask is also raw-injective
anchor = (331, 476)
rows = [(160, 179), (659, 1011), (117, 813)]
cols = [(310, 770), (464, 1225), (462, 690)]
corners = {
    (0, 0): (246, 696),
    (1, 0): (284, 1179),
    (1, 1): (555, 1433),
    (2, 1): (337, 1319),
    (2, 2): (166, 935),
    (0, 2): (492, 558),
}
pairs = [anchor, *rows, *cols, *corners.values()]
actual_roots = [x for pair in pairs for x in pair]
assert len(actual_roots) == len(set(actual_roots)) == 26
signed_roots = [sign * x for sign in (-1,1) for x in actual_roots]
for prime in P,Q:
    assert len({x % prime for x in signed_roots}) == len(signed_roots)
    assert len({pow(x,3,prime) for x in signed_roots}) == len(signed_roots)
score = lambda pair: sum(x**3 for x in pair)
s0 = score(anchor)
a = [score(pair)-s0 for pair in rows]
b = [score(pair)-s0 for pair in cols]
assert all(x and x%Q==0 and x%P for x in a)
assert all(x and x%P==0 and x%Q for x in b)
assert len(set([0,*[x%P for x in a]]))==4
assert len(set([0,*[x%Q for x in b]]))==4
array = {(-1,-1): anchor}
array.update({(i,-1):pair for i,pair in enumerate(rows)})
array.update({(-1,j):pair for j,pair in enumerate(cols)})
array.update(corners)
score_rows = [*((s0+x)%P for x in a), s0%P]
score_cols = [*((s0+x)%Q for x in b), s0%Q]
for (i,j),pair in array.items():
    assert score(pair)%P==score_rows[i] and score(pair)%Q==score_cols[j]
for (i,j),pair in corners.items():
    assert score(pair)==s0+a[i]+b[j]
    rectangle = [pair,rows[i],cols[j],anchor]
    assert len({x for piece in rectangle for x in piece})==8

# The original genuine anchored link is a length-three theta with two branches.
paths = [[(0,0),(1,0),(1,1)],[(0,2),(2,2),(2,1)]]
assert set(paths[0]).isdisjoint(paths[1])
predicted = s0+a[0]+b[1]
assert predicted==1803879441
for path in paths:
    assert sum((-1)**k * score(corners[edge]) for k,edge in enumerate(path))==predicted
# Stronger than merely deleting a previously present singleton cell:
assert (0,1) not in array
assert all(x**3+y**3!=predicted for x,y in combinations_with_replacement(actual_roots,2))

# Inherited nonuniform positive weights are never redefined by pointed peeling.
weights = dict(zip(corners,(2,5,7,11,13,17)))
bins = {}
for i,j in corners:
    bins[i,j] = (("v",i,-1),("v",i,j),("h",j,-1),("h",j,i))
live = set(corners)
threshold = sum(weights.values())/(4*len({z for ls in bins.values() for z in ls}))
while True:
    membership = {z:{e for e in live if z in bins[e]} for z in {z for ls in bins.values() for z in ls}}
    bad = next((ms for ms in membership.values() if ms and sum(weights[e] for e in ms)<threshold), None)
    if bad is None:
        break
    live -= bad
assert live == set(corners)
assert sum(weights[e] for e in live)==55
print("6 genuine p,q rectangles; two private length-three branches; closing score absent:", predicted)
