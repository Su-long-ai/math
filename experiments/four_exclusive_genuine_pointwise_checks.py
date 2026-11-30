#!/usr/bin/env python3
"""Exact algebra for the four-independent-mark pointwise witness."""
from itertools import combinations, product
import sympy as sp


def main():
    a, b, c, d, u, v, w, alpha = sp.symbols("a b c d u v w alpha")
    cent = (243, 1600, 484, 1587)
    sig = (1, 1, -1, -1)
    # Scaling this vector by the fixed D0 in the note is harmless.
    W = sp.Matrix(((a*c/3+b*d)/18, (b*c-a*d)/80,
                   (b*c+a*d)/44, (b*d-a*c/3)/46))
    assert sum(e*t**3 for e, t in zip(sig, cent)) == 0
    assert sp.expand(sum(e*t*z*z for e, t, z in zip(sig, cent, W))) == 0
    M = sp.Matrix([[sp.diff(W[0]-W[3], z) for z in (c, d)],
                   [sp.diff(W[1]-W[2], z) for z in (c, d)]])
    assert sp.factor(M.det()+(496*a*a-189*b*b)/546480) == 0
    # Facts at the p-target (alpha,1,alpha,1) with alpha²=13/241.
    rho = {a: 27*alpha-69, b: 22*alpha+40}
    quad = alpha**2-sp.Rational(13, 241)

    def reduce_alpha(P):
        return sp.rem(sp.expand(P), quad, alpha)

    assert reduce_alpha((496*a*a-189*b*b).subs(rho)) != 0
    G_linear = sp.Rational(13,241)*(W[0]-W[2])+(W[1]-W[3])
    for F in (G_linear, W[0]-W[2], W[1]-W[3]):
        assert any(reduce_alpha(sp.diff(F, z).subs(rho)) != 0 for z in (c, d))

    # One rational specialization suffices to witness generic nonvanishing in A.
    A0 = {a: 1, b: 1}
    bx, by = M.subs(A0).inv() * sp.Matrix([v,w])
    ww = tuple(sp.expand(z.subs(A0).subs({c: bx, d: by})) for z in W)
    X = tuple(t*u+z for t, z in zip(cent, ww))
    Y = tuple(t*u-z for t, z in zip(cent, ww))
    R = X+Y
    positives, negatives = (0,1,4,5), (2,3,6,7)
    edges = list(product(positives, negatives))
    marked = ((0,3), (1,2), (4,7), (5,6))
    level = sp.expand(sum(e*t**3 for e,t in zip(sig,X)))
    assert level == -sp.expand(sum(e*t**3 for e,t in zip(sig,Y)))
    for i,j in marked:
        gap = R[i]-R[j]
        axis = v if sp.diff(gap,v) else w
        root = sp.solve(gap,axis)[0]
        assert sp.expand(level.subs(axis,root)) != 0
        assert all(sp.expand(t.subs(axis,root)) != 0 for t in R)
        for k,l in combinations(range(8),2):
            for sign in (1,-1):
                if (k,l,sign) == (i,j,1):
                    continue
                assert sp.expand((R[k]-sign*R[l]).subs(axis,root)) != 0
    exceptional = [(i,j) for i,j in edges if not sp.diff(R[i]-R[j],v)]
    assert exceptional == [(1,2),(5,6)]
    assert all(sp.diff(R[i],v) for i,j in exceptional)
    Fs = {(i,j): sp.Poly((R[i]**3-R[j]**3).subs({u:1,w:1}),v)
          for i,j in edges}
    for ij,kl in combinations(edges,2):
        if len(set(ij+kl)) == 4:
            assert sp.resultant(Fs[ij],Fs[kl]) != 0

    def cross_product(R):
        return sp.prod(R[i]-R[j] for i,j in product((0,1),(2,3)))

    assert sp.expand(cross_product(X)-cross_product(Y)) != 0
    assert sp.expand(sum(e*t*t*z for e,t,z in zip(sig,cent,ww))) != 0
    # Independent local obstruction to individual Q-parabolas.
    rr = 7
    fp = {a:1,b:1,c:1,d:1}
    scale = 2*3*9*40*22*23
    w7 = [int(scale*x.subs(fp)) % rr for x in W]
    assert w7 == [5,0,1,6]
    xx = [(3*t+z) % rr for t,z in zip(cent,w7)]
    yy = [(3*t-z) % rr for t,z in zip(cent,w7)]
    assert xx == [6,5,4,0] and yy == [3,5,2,2]
    assert sum(e*x**3 for e,x in zip(sig,xx)) % rr == 4
    assert (xx[0]**3+xx[1]**3+yy[0]**3) % rr == 4
    cubes = [i**3 % rr for i in range(rr)]
    directions = [((0,)*i+(1,)+v,i) for i in range(4)
                  for v in product(range(rr),repeat=3-i)
                  if (1+sum(cubes[t] for t in v))%rr == 0]
    assert len(directions) == 99
    for level7 in (3,4):
        points = [x for x in product(range(rr),repeat=4)
                  if sum(cubes[t] for t in x)%rr == level7]
        assert all((cubes[x[i]]+cubes[x[j]])%rr
                   for x in points for i,j in combinations(range(4),2))
        assert not any(x[i]==0
                       and sum(t*t*h for t,h in zip(vv,x))%rr==0
                       and sum(t*h*h for t,h in zip(vv,x))%rr==0
                       for vv,i in directions for x in points)
    print("All four independent axis restrictions, square classes, leading content and disjoint score resultants and the mod-7 parabola obstruction verified.")


if __name__ == "__main__":
    main()
