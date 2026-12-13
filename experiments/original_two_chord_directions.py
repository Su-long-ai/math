"""Exact finite tests for true two-direction C4 stock; run on Actions."""
from collections import Counter, defaultdict
from itertools import product, combinations_with_replacement


def counts(S):
    n = len(S)
    assert len(set(S)) == n
    R = Counter(a+b for a, b in product(S, repeat=2))
    r = Counter(a-b for a, b in product(S, repeat=2))
    D = set(r)-{0}
    C = Counter()
    for a, c in R.items():
        for b, d in R.items():
            C[a-b] += c*d
    T = sum(v*v for v in C.values())
    T6 = sum(r[v]*C[v] for v in r)
    assert T6**2 <= n*n*sum(r[v]*C[v]**2 for v in r)
    # Binary values for actual ordered distinct labels, compressed to bit masks.
    pairs = defaultdict(list)
    for i, j in combinations_with_replacement(range(n), 2):
        if i != j:
            pairs[S[i]+S[j]].append((1 << i) | (1 << j))
    witness = defaultdict(list)
    for i,x in enumerate(S):
        for j,y in enumerate(S):
            if i != j:
                witness[x-y].append((x,y,(1 << i) | (1 << j)))
    twelve = 0
    two = weighted = proper = repeated_axes = 0
    for z, m in R.items():
        steps = [v-z for v in R if v-z in D]
        for h, k in product(steps, repeat=2):
            s = z+h+k
            if s not in R:
                continue
            mass = m*R[z+h]*R[z+k]*R[s]
            two += mass
            weighted += mass*r[h]*r[k]
            if abs(h) == abs(k):
                repeated_axes += mass
                continue
            if z not in pairs or z+h not in pairs or z+k not in pairs or s not in pairs:
                continue
            for a, b, c, d in product(pairs[z], pairs[z+h], pairs[z+k], pairs[s]):
                if (a | b | c | d).bit_count() == 8:
                    proper += 16
                    for (a1,a2,ma), (c1,c2,mc) in product(witness[h],witness[k]):
                        assert z+a1+c1 == s+a2+c2 == z+h+a2+c1 == z+k+a1+c2
                        if (a|b|c|d|ma|mc).bit_count() == 12:
                            twelve += 16
    assert proper <= two <= T
    assert two <= weighted
    assert two-proper <= 28*n*T6 + repeated_axes
    assert repeated_axes <= 2*C[0]**2
    print('PASS n,T6,T8,two,weighted,proper-different-axes',
          n, T6, T, two, weighted, proper, '12-distinct lifts', twelve)
    return R, r, T6, T, weighted, proper


def dyadic(t):
    return 1 << (t.bit_length()-1)


def links(S, data):
    R, r, T6, T, weighted, _ = data
    n = len(S)
    mixed = Counter()
    triples = {sign: Counter(z+sign*x for z in (a+b for a, b in product(S, repeat=2))
                             for x in S) for sign in (1, -1)}
    complete_mixed = 0
    for u, ru in R.items():
        links_by_dyads = defaultdict(lambda: defaultdict(set))
        for x, y in product(S, repeat=2):
            if not R[u+x-y]:
                continue
            d = dyadic(triples[1][u+x])
            e = dyadic(triples[-1][u-y])
            mixed[d,e] += ru*R[u+x-y]
            links_by_dyads[d,e][x].add(y)
        for graph in links_by_dyads.values():
            for x, xx in product(graph,repeat=2):
                if x == xx:
                    continue
                for y, yy in product(graph[x]&graph[xx],repeat=2):
                    if y == yy:
                        continue
                    complete_mixed += R[u+x-y]*R[u+xx-y]*R[u+x-yy]*R[u+xx-yy]
    assert sum(mixed.values()) == T6
    assert complete_mixed <= weighted
    for sign, triple in triples.items():
        assert sum(t*t for t in triple.values()) == T6
        arrival = Counter()
        for z, m in R.items():
            for s, t in product(S, repeat=2):
                arrival[z+sign*(s+t)] += m
        assert sum(v*v for v in arrival.values()) == T
        check = Counter()
        boxes = 0
        for y in arrival:
            rows = {x:{a:R[y-sign*(x+a)] for a in S if R[y-sign*(x+a)]} for x in S}
            degrees = {x:sum(q.values()) for x,q in rows.items()}
            assert all(degrees[x] == triple[y-sign*x] for x in S)
            for x, a in product(S,repeat=2):
                if rows[x].get(a,0) and dyadic(degrees[x]) == dyadic(degrees[a]):
                    check[dyadic(degrees[x])] += rows[x][a]
                if x == a:
                    continue
                v = [rows[x][s]*rows[a][s] for s in rows[x].keys() & rows[a].keys()]
                boxes += sum(v)**2-sum(t*t for t in v)
        assert boxes == weighted
        for d, edges in check.items():
            by_pair = {z:sum(d <= triple[z+sign*x]<2*d for x in S) for z in R}
            assert edges == sum(R[z]*k*k for z, k in by_pair.items())
            mass = sum(v*v for v in triple.values() if d <= v < 2*d)
            assert mass*mass <= 4*d*d*n*n*edges
    print('PASS same signs, mixed tails, fixed-anchor subset, T6 partition', n,
          len(mixed), complete_mixed)


def marks(X):
    S = [x**3 for x in X]
    R = Counter(x+y for x,y in product(S,repeat=2))
    ps = [1, 2, 3, 5]
    box = Counter()
    for y in {a+b for a,b in product(R,repeat=2)}:
        for i, x in enumerate(S):
            for j, xx in enumerate(S):
                cols = [(k,R[y-x-c]*R[y-xx-c]) for k,c in enumerate(S)
                        if R[y-x-c] and R[y-xx-c]]
                for (k,u),(l,v) in product(cols,repeat=2):
                    for p in ps:
                        if (X[i]-X[j])%p:
                            continue
                        for q in ps:
                            if (X[k]-X[l])%q == 0:
                                box[p,q] += p*q*u*v
    assert box[1,1] > 0
    for p,q in product(ps,repeat=2):
        assert box[p,q] >= max(box[p,1],box[1,q]) >= box[1,1]
    print('PASS mark inequality including diagonals', len(box), box[1,1])


if __name__ == "__main__":
    marks([1,2,3,4,6,8,9])
    for S in ([j**3 for j in range(1,12)], [2*j**3+3*j*j-7*j+5 for j in range(3,13)]):
        links(S, counts(S))
    for n in (16, 24, 40):
        S = [j**3 for j in range(1,n+1)]
        R, r, T6, T, w, proper = counts(S)
        assert 4*T >= n**5
        if n == 16:
            assert T == 1971440
        if n == 40:
            assert proper > 0
