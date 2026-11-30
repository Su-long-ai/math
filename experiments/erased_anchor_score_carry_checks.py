"""Pure cubic eight-output identity with a genuine nonzero erased-anchor carry."""
from fractions import Fraction as Q
from itertools import combinations
from math import comb, isqrt, lcm


def add(a, b):
    return a[0] + b[0], a[1] + b[1]


def mul(a, k):
    return k * a[0], k * a[1]


def sub(a, b):
    return add(a, mul(b, -1))


def coeff(a, k):
    return tuple(comb(k, i) * a[0] ** (k-i) * a[1] ** i for i in range(k+1))


def signature(xs, k):
    return tuple(sum(vals) for vals in zip(*(coeff(x, k) for x in xs)))


def evaluate(a, t, z):
    return a[0] * t + a[1] * z


def modular(x, p):
    return x.numerator * pow(x.denominator, -1, p) % p


def prime(p):
    return p > 1 and all(p % i for i in range(2, isqrt(p)+1))


def model():
    S = (243, 1600, 484, 1587)
    W = ((Q(54993, 433), 1), (Q(-49360, 433)*Q(11, 20), 0),
         (Q(-49360, 433), 0), (Q(-54993, 433)*Q(9, 23), Q(-9, 23)))
    G = tuple((add((s, 0), w), sub((s, 0), w)) for s, w in zip(S, W))
    cq, vq, yq, dq = G[0][0], G[0][1], G[3][0], G[2][1]
    cs, vs, ys, ds = G[2][0], G[3][1], G[1][0], G[1][1]
    lq, ls = sub(vq, dq), sub(vs, ds)
    x = add(yq, mul(lq, Q(-117, 2468)))
    u = add(cq, mul(lq, Q(299, 2468)))
    assert x == add(ys, mul(ls, Q(-2169, 2468)))
    assert u == add(cs, mul(ls, Q(5543, 2468)))
    return (x, u, cq, vq, yq, dq, cs, vs, ys, ds), (lq, ls)


def symbolic_checks(R, L):
    x, u, cq, vq, yq, dq, cs, vs, ys, ds = R
    lq, ls = L
    left, right = (cq, vq, ys, ds), (cs, vs, yq, dq)
    assert signature(left, 3) == signature(right, 3)
    assert sub(cq, cs) == (0, 1) and sub(yq, ys) == (0, Q(-9, 23))
    assert lq == (-482, -1) and ls == (-26, Q(9, 23))
    assert sub(signature(left, 1), signature(right, 1)) == (-456, 0)
    assert len({a[0] for a in R}) == 8 and min(a[0] for a in R) > 0
    assert all(a[0] != x[0] and a[0] != u[0] for a in R[2:])
    Wq = yq[0]**3 + dq[0]**3 - cq[0]**3 - vq[0]**3
    assert Wq == Q(308066757672590072, 81182737)
    assert Wq - x[0]**3 + u[0]**3 == Q(2792779711997832180, 101705253929)
    for k in (1, 2):
        left_pairs = {signature(pair,k) for pair in combinations(left,2)}
        right_pairs = {signature(pair,k) for pair in combinations(right,2)}
        assert left_pairs.isdisjoint(right_pairs)
    for direction, v in ((lq, vq), (ls, vs)):
        B = (direction[1], -direction[0])
        assert all(evaluate(a, *B) != 0 for a in R)
        vals = tuple(evaluate(a, *B) for a in (x, u, v))
        assert len(set(abs(val) for val in vals)) == 3
    p = 13
    cubes = {i**3 % p for i in range(p)}
    left13, right13 = (
        tuple(modular(evaluate(a, 1, 2), p) for a in side)
        for side in (left, right)
    )
    assert left13 == (2, 3, 0, 2) and right13 == (0, 9, 6, 6)
    assert all(sum(i**3 for i in C) % p not in cubes
               for A in (left13, right13) for C in combinations(A, 3))


def int_fixture(R):
    p, q, s = 101, 1_000_000_007, 1_000_000_009
    assert all(prime(a) for a in (p, q, s))
    scale = lcm(*(Q(i).denominator for r in R for i in r))
    assert scale == 24578812 and scale % 13
    i, j = 3004, 162
    T = p * (9*q*q*i + 23*s*s*j)
    z = 23*p * (26*q*q*i - 482*s*s*j)
    assert T % 13 == 1 and z % 13 == 2 and 0 < 40*z < T
    roots = tuple(int(scale * evaluate(a,T,z)) for a in R)
    assert all(scale * evaluate(a,T,z) == v for a,v in zip(R,roots))
    x,u,cq,vq,yq,dq,cs,vs,ys,ds = roots
    assert max(roots) < q*q*s*s and len(set(roots)) == 10
    own = (x-u, yq-vq, ys-vs, cq-dq, cs-ds)
    assert all(h % p == 0 and h % (p*p) for h in own)
    for r,c,v,y,d in ((q,cq,vq,yq,dq), (s,cs,vs,ys,ds)):
        assert all(h % (r*r) == 0 and h % (r*r*r)
                   for h in (x-y, c-u, v-d))
        derivative = {3*a*a % r for a in (x,u,v)}
        assert len(derivative) == 3 and 0 not in derivative
    Wq = yq**3 + dq**3 - cq**3 - vq**3
    Ws = ys**3 + ds**3 - cs**3 - vs**3
    C = Wq-x**3+u**3
    assert Wq == Ws != 0
    assert C != 0 and C % (q*q*s*s) == 0
    assert min(roots) > 0 and abs(C) > max(roots)**3 // 1000
    # Recover the actual erased roots, not just their phase.
    for ri, rj, value in ((yq,ys,x),(cq,cs,u)):
        lifted = (ri+(q*q)*((rj-ri)*pow(q*q,-1,s*s)%(s*s)))%(q*q*s*s)
        assert lifted == value
    left, right = (cq,vq,ys,ds), (cs,vs,yq,dq)
    for k in (1,2):
        assert {a**k+b**k for a,b in combinations(left,2)}.isdisjoint(
            a**k+b**k for a,b in combinations(right,2))
    return p, q, s, i, j, C



if __name__ == "__main__":
    roots, long_gaps = model()
    symbolic_checks(roots, long_gaps)
    p,q,s,i,j,C = int_fixture(roots)
    print("Erased anchor was recovered by CRT, but failed its true scalar score.")
    print(f"Native fixture p={p}, q={q}, s={s}, indices {(i,j)}, carry={C//(q*q*s*s)}")
