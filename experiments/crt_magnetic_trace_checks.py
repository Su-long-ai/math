"""Exact finite checks for the magnetic NB trace and CRT frequency saturation."""
from collections import Counter
from itertools import product

MOD = 101


def add(a, b):
    return ((a[0] + b[0]) % MOD, (a[1] + b[1]) % MOD)


def mul(a, b):
    return ((a[0] * b[0] - a[1] * b[1]) % MOD,
            (a[0] * b[1] + a[1] * b[0]) % MOD)


def neg(a):
    return (-a[0] % MOD, -a[1] % MOD)


def determinant(matrix):
    a = [line[:] for line in matrix]
    ans = (1, 0)
    for j in range(len(a)):
        pivot = next((i for i in range(j, len(a)) if a[i][j] != (0, 0)), None)
        if pivot is None:
            return (0, 0)
        if pivot != j:
            a[pivot], a[j] = a[j], a[pivot]
            ans = neg(ans)
        x, y = a[j][j]
        norm_inv = pow((x*x + y*y) % MOD, -1, MOD)
        inv = (x * norm_inv % MOD, -y * norm_inv % MOD)
        ans = mul(ans, a[j][j])
        for i in range(j+1, len(a)):
            c = neg(mul(a[i][j], inv))
            for k in range(j, len(a)):
                a[i][k] = add(a[i][k], mul(c, a[j][k]))
    return ans


def shapes(X, p, q):
    edges = {}
    for x in X:
        r, s = x % p, p + x % q
        assert (r, s) not in edges
        edges[r, s] = x**3
        edges[s, r] = -x**3
    vertices = sorted({v for e in edges for v in e})
    directed = list(edges)
    neighbours = {v: [b for a, b in directed if a == v] for v in vertices}

    def signed_score(path):
        return sum(edges[a, b] for a, b in zip(path, path[1:]))

    def extend(path, counter):
        if len(path) == 8:
            if path[0] in neighbours[path[-1]] and path[-1] != path[1] and path[-2] != path[0]:
                cycle = path + [path[0]]
                t = signed_score(cycle)
                assert t % (p*q) == 0
                if len(set(path)) == 8:
                    typ = 'octagon'
                else:
                    i = next(i for i in range(8) if path[i] == path[(i+4) % 8])
                    v = path[i:] + path[:i] + [path[i]]
                    assert len(set(v[:4])) == 4 and len(set(v[4:8])) == 4
                    assert signed_score(v[:5]) + signed_score(v[4:]) == t
                    overlap = len(set(v[:4]) & set(v[4:8]))
                    typ = {1: 'figure-eight', 2: 'two common vertices',
                           3: 'three common vertices', 4: 'repeated square'}[overlap]
                counter[(typ, t)] += 1
            return
        for v in neighbours[path[-1]]:
            if len(path) == 1 or v != path[-2]:
                extend(path + [v], counter)

    exact = Counter()
    for r in vertices:
        extend([r], exact)
    assert all(value == exact[(typ, -t)] for (typ,t), value in exact.items())

    # Use fourth roots of unity as magnetic phases in the finite field F_101.
    # All chosen labels are +1, -1, +10 or -10 (sqrt(-1)=10 in F_101).
    phase = {e: (pow(10, k % 4, MOD), 0) for e, k in edges.items()}
    for z in (0, 2, 4, 6, 8, 11):
        nb = [[add((int(e == f), 0), mul((-z % MOD, 0), phase[f]))
               if e[1] == f[0] and (e[1], e[0]) != f
               else (int(e == f), 0) for f in directed] for e in directed]
        pencil = [[((1 + z*z*(len(neighbours[a])-1)) % MOD, 0) if a == b
                   else mul((-z % MOD, 0), phase.get((a,b), (0,0)))
                   for b in vertices] for a in vertices]
        exponent = len(X)-len(vertices)
        rhs = mul((pow((1-z*z) % MOD, exponent, MOD), 0), determinant(pencil))
        assert determinant(nb) == rhs

    # Independently evaluate tr(B^8) over the same field.
    B = [[phase[f][0] if e[1] == f[0] and (e[1],e[0]) != f
          else 0 for f in directed] for e in directed]
    def mm(a,b):
        return [[sum(x*y for x,y in zip(row,col)) % MOD
                 for col in zip(*b)] for row in a]
    B2 = mm(B,B)
    B4 = mm(B2,B2)
    B8 = mm(B4,B4)
    assert sum(B8[i][i] for i in range(len(directed))) % MOD == sum(
        multiplicity * pow(10,t % 4,MOD) for (_,t),multiplicity in exact.items()) % MOD
    return exact


def main():
    p, q = 11, 17
    # Test all NB8 intersection types in a complete 4-by-4 residue graph.
    X = [next(x for x in range(1,p*q+1) if x%p == r and x%q == s)
         for r,s in product(range(4), repeat=2)]
    counts = shapes(X, p, q)
    types = Counter()
    for (typ,_), multiplicity in counts.items():
        types[typ] += multiplicity
    assert set(types) == {'octagon', 'figure-eight', 'two common vertices',
                          'three common vertices', 'repeated square'}
    print(dict(sorted(types.items())))
    # Orthogonality identity as a formal coefficient count, without float FFT.
    chords = Counter(a**3+b**3 for a,b in product(X,repeat=2))
    aliases = Counter()
    for t,count in chords.items():
        aliases[t % (p*q)] += count
    via_differences = sum(v*w for t,v in chords.items() for s,w in chords.items()
                          if (t-s)%(p*q) == 0)
    assert via_differences == sum(v*v for v in aliases.values())
    print("magnetic determinant, trace, all NB8 types and modular fourth orthogonality PASS")


if __name__ == '__main__':
    main()
