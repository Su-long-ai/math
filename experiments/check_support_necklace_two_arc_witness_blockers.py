from itertools import combinations

# Source-side actual cubic score rosters; the whole interval is the ambient A.
P = lambda x: x**3 - 3*x
A = range(2, 27)
x, y, t = (5, 13, 22), (19, 11, 20), 2592
W = {}
ordered = {}
for a in A:
    for b in A:
        if a == b:
            continue
        d = P(a) - P(b)
        W.setdefault(d, set()).update((a, b))
        ordered.setdefault(d, []).append((a, b))
scores = {P(a) for a in A}
d = lambda a,b: t-P(a)+P(b)
for a in x:
    assert P(a)-t not in scores and t-P(a) not in scores
for b in y:
    assert P(b)+t not in scores and -t-P(b) not in scores
assert all(P(a) != P(b) and P(a) != t+P(b) for a in x for b in y)
E = [(x[i],y[i]) if j==0 else (x[(i+1)%3],y[i])
     for i in range(3) for j in range(2)]
assert all(d(*e) in W for e in E)
assert all(W[d(*a)].isdisjoint(W[d(*b)]) for a,b in combinations(E,2))
chords = [(x[i],y[(i+1)%3]) for i in range(3)]
assert [d(*e) for e in chords] == [3780, 8374, -1188]
assert [d(*e) in W for e in chords] == [True, False, True]
for i, e in enumerate(chords):
    val = d(*e)
    if val not in W:
        continue
    arcs = [[E[(2*i+j)%6] for j in rs] for rs in [range(3), range(3,6)]]
    pools = [set().union(*(W[d(*f)] for f in arc)) for arc in arcs]
    assert pools[0].isdisjoint(pools[1])
    assert all(pool & W[val] for pool in pools)
    menu = set()
    for u in pools[0]:
        for v in pools[1]:
            for w in A:
                for z in A:
                    lhs = (P(u)-P(w), P(w)-P(u))
                    rhs = (P(v)-P(z), P(z)-P(v))
                    menu.update((set(lhs) & set(rhs)) - {0})
    assert val in menu
    print('two-arc block', e, val, ordered[val], [sorted(W[val]&j) for j in pools])

for u in combinations(x,2):
    for v in combinations(y,2):
        vals=[d(a,b) for a in u for b in v]
        if all(q in W for q in vals):
            assert any(W[z].intersection(W[w]) for z,w in combinations(vals,2))
print('full 3x3 has two actual chords, no hereditary-private C4, and a private C6')

# Distinct scores are not enough: opposite reflection-class blockers give a
# growing exact menu, although the signed witnesses of each mark really exist.
for r in range(2, 80):
    assert 1-r**3 == (-r)**3-(-1)**3
print('reflection-class failure witness passed')

# A genuine rank-three example; the selected two chord masks and retained
# real-edge witness sets suffice to recover three successive removed marks.
x, y, t = (12,23,26), (19,21,22), 3190
E = [(x[i],y[i]) if j==0 else (x[(i+1)%3],y[i])
     for i in range(3) for j in range(2)]
marks = list(map(lambda u:d(*u), E))
assert marks == [8300, -2106, 290, -5110, -3726, 12080]
assert all(W[a].isdisjoint(W[b]) for a,b in combinations(marks,2))
q1,q2=d(x[1],y[2]),d(x[2],y[0])
assert (q1,q2)==(1674,-7506)
T={0,3,5}
for ii,q in [(1,q1),(2,q2)]:
    one={j%6 for j in range(2*ii,2*ii+3)}
    for edge_indices in (one, set(range(6))-one):
        pool=set().union(*(W[marks[j]] for j in (T & edge_indices)))
        assert pool & W[q]
d0,d3,d5=(marks[i] for i in sorted(T))
d4=q2+d5-d0
d2=q1+d3-d4
d1=d0+d2-d3+d4-d5
assert [d1,d2,d4]==[marks[i] for i in [1,2,4]]
print('real rank-three chord reconstruction passed')
