"""Plane section certificates for the projective Jacobian tests.

All row operations are exact in F_p. A nonzero pivot in every column
certifies absence of a common geometric zero, not just of F_p points.
"""
from itertools import permutations, combinations, product
from collections import Counter, defaultdict
from original_true_vector_curve import scan


def powers(d):
    return [(i, j, d-i-j) for i in range(d+1) for j in range(d+1-i)]


def add(P, Q):
    R = dict(P)
    for m, a in Q.items():
        R[m] = R.get(m, 0) + a
    return R


def scale(P, b):
    return {m: b*a for m, a in P.items()}


def mul(P, Q):
    R = {}
    for (i, j, k), a in P.items():
        for (r, s, t), b in Q.items():
            m = (i+r, j+s, k+t)
            R[m] = R.get(m, 0) + a*b
    return R


def section(h):
    a, b, c = [{m: 1} for m in reversed(powers(1))]
    d = add(add(scale(a, h[0]), scale(b, h[1])), scale(c, h[2]))
    return a, b, c, d


def cube_sum(Z):
    out = {}
    for z in Z:
        out = add(out, mul(z, mul(z, z)))
    return out


def jac(X, c, v, moving_l, Z):
    # det(v^2, X*v or X^2+c, Z*v, Z^2), restricted to a plane.
    out = {}
    for i,j,k,l in permutations(range(4)):
        u = [i,j,k,l]
        sign = (-1)**sum(x>y for x,y in combinations(u,2))
        b = X[j]*v[j] if moving_l else X[j]*X[j]+c
        out = add(out, scale(mul(Z[k],mul(Z[l],Z[l])),
                             sign*v[i]**2*b*v[k]))
    return out


def rank7(forms, p):
    assert all(sum(a) == 3 for F in forms for a in F)
    index = {m:i for i,m in enumerate(powers(7))}
    n = len(index)
    assert n == 36
    basis = {}
    for F in forms:
        for r,s,t in powers(4):
            row = [0]*n
            for (i,j,k),a in F.items():
                row[index[i+r,j+s,k+t]] = a % p
            for idx in range(n):
                if not row[idx]:
                    continue
                if idx not in basis:
                    inv = pow(row[idx], -1, p)
                    basis[idx] = [(x*inv) % p for x in row]
                    break
                a = row[idx]
                row = [(x-a*y) % p for x,y in zip(row, basis[idx])]
    return len(basis)


def certificate(X,c,p):
    roots = [r for r in range(p) if (r**3+1) % p == 0]
    assert len(roots)==3
    sq = [[] for _ in range(p)]
    for j in range(p):
        sq[j*j % p].append(j)
    V = scan(X,c,p,sq,roots)
    assert len(set(V)) == 6
    print("INF", X,c,p,V, flush=True)
    bank = [(2,3,5), (7,11,13), (17,19,23), (29,31,37),
            (41,43,47), (53,59,61)]
    covered = {}
    for h in bank:
        Z = section(h)
        F = cube_sum(Z)
        for moving in (True, False):
            tests = [jac(X,c,v,moving,Z) for v in V]
            for i,j in combinations(range(6),2):
                key = (moving,i,j)
                if key in covered:
                    continue
                if rank7([F,tests[i],tests[j]],p) == 36:
                    covered[key] = h
        if len(covered) == 30:
            break
    print("CERT", p, [(h,list(covered.values()).count(h)) for h in bank],
          "remaining", [(t,i,j) for t in (True,False)
            for i,j in combinations(range(6),2) if (t,i,j) not in covered], flush=True)
    return len(covered)


def physical(X, c, p):
    rows = defaultdict(list)
    for P in product(X, repeat=4):
        rows[sum(x**3 + 3*c*x for x in P)].append(P)
    T = W = Wp = 0
    for D, members in rows.items():
        T += len(members)**2
        for P in members:
            true = Counter()
            field = Counter()
            h = sum((x*x+c)*x for x in P)
            for Y in members:
                L = sum((x*x+c)*y for x,y in zip(P,Y))
                Q = sum(x*y*y-(x*x-c)*y for x,y in zip(P,Y))
                A = sum((3*x*x+3*c)*(y-x) for x,y in zip(P,Y))
                C = sum((y-x)**3 for x,y in zip(P,Y))
                assert A == 3*L-3*h and C == 3*c*sum(P)-3*Q
                val = (P[0]+1)*L**2 + L*Q + Q**2
                true[val] += 1
                field[val % p] += 1
            W += max(true.values())
            Wp += max(field.values())
    assert 0 < W <= Wp <= T
    print("PASS actual source conics",len(X),c,p,"T,n5,W,Wp",
          T,len(X)**5,W,Wp)


if __name__ == "__main__":
    assert certificate((144,300,101,291),0,307) == 30
    assert certificate((39,72,38,19),1,151) == 30
    print("PASS 60 projective rank certificates")
    physical(range(1, 13), 0, 11)
    physical(range(1, 13), 1, 13)
