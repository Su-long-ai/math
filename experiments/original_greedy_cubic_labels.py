"""Exact tests for greedy small Taylor columns, including numerous dependent columns."""
from fractions import Fraction as Q
from itertools import product
from collections import Counter
from math import floor


def det(matrix):
    a = [[Q(v) for v in row] for row in matrix]
    d = 1
    for i in range(len(a)):
        j = next((j for j in range(i, len(a)) if a[j][i]), None)
        if j is None:
            return 0
        if i != j:
            a[i], a[j] = a[j], a[i]
            d *= -1
        e = a[i][i]
        d *= e
        for j in range(i+1, len(a)):
            factor = a[j][i]/e
            a[j] = [x-factor*y for x,y in zip(a[j],a[i])]
    return d


def basis(x, labels, corrections):
    n, r = len(x), len(labels)
    def evaluate(a,b,shift):
        out = [Q(t)**a for t in x]
        for i, m in enumerate(b):
            for j, h in enumerate(x):
                v = Q(labels[i][j])
                if shift:
                    A,B,C = corrections[i]
                    v -= A*h*h+B*h+C
                out[j] *= v**m
        return out
    echelons, retained, altered = {}, [], []
    skipped, maxa, maxb = 0, 0, 0
    for weight in range(n):
        # All formal monomials in increasing weight and decreasing label count.
        for k in reversed(range(weight//3+1)):
            for b in product(range(k+1),repeat=r):
                if sum(b) != k:
                    continue
                a = weight-3*k
                col = evaluate(a,b,False)
                z = col[:]
                for pivot in sorted(echelons):
                    c = z[pivot]
                    z = [v-c*u for v,u in zip(z,echelons[pivot])]
                pivot = next((i for i,v in enumerate(z) if v),None)
                if pivot is None:
                    skipped += 1
                    continue
                assert a <= 2
                maxa, maxb = max(maxa,a), max(maxb,k)
                echelons[pivot] = [v/z[pivot] for v in z]
                retained.append(col)
                altered.append(evaluate(a,b,True))
                if len(retained)==n:
                    d0, d1 = det(retained), det(altered)
                    assert d0 == d1 != 0 and d0.denominator == 1
                    # Hadamard in the convenient crude n! form, with the actual labels.
                    from math import factorial
                    cap = Q(factorial(n))
                    for c in altered:
                        cap *= max(map(abs,c))
                    assert cap >= abs(d0)
                    return skipped, maxa, maxb, len(str(abs(d0.numerator)))
    raise AssertionError("Vandermonde span missed")


def tests():
    h = list(range(-9,10))
    f = [3*x**3+2*x**2-7*x+11 for x in h]
    k = [round(Q(233*v,377)+Q(3,17)) for v in f]
    a,b = [89*y-55*v for v,y in zip(f,k)], [144*y-89*v for v,y in zip(f,k)]
    assert all(144*x-89*y == v for v,x,y in zip(f,a,b))
    for labels in [[a,b], [a,b,a,b], [[0]*len(h),f], [f, [x*x for x in h]]]:
        corrections = [(Q(2*i+1,13),Q(3-5*i,19),Q(7+i,11))
                       for i in range(len(labels))]
        stats = basis(h,labels,corrections)
        print("r,skipped,max h-degree,max label-degree,det digits",len(labels),*stats)
        assert stats[0] > 0 and stats[1] == 2
    # Fifth-scale interval: count the original eighth moment and actual shifted lifts,
    # not an independent random-label model.
    for b0 in [0, 2, -17]:
        A = list(range(1,29))
        scores = [x**3+b0*x for x in A]
        pair = Counter(x+y for x in scores for y in scores)
        four = Counter()
        for t,r in pair.items():
            for s,w in pair.items():
                four[t+s] += r*w
        eighth = sum(r*r for r in four.values())
        assert sum(four.values()) == len(A)**4
        print("true cubic b,n,T8,T8/n5",b0,len(A),eighth,eighth/len(A)**5)
    # Exact coefficient cancellation in a carried, nontrivial real frequency interval.
    # h=x-x0.  A label and the Taylor polynomial are built on these same x.
    for b0 in [0, 2, -17]:
        alpha, beta = Q(610,987), Q(7,29)
        J, H = 37, 2
        P = [(55,89),(89,144)]
        t0 = P[0][0]*P[1][1]-P[1][0]*P[0][1]
        assert abs(t0)==1
        accepted = 0
        for x in range(-5000,5001):
            f = x**3+b0*x
            k = round(alpha*f-beta)
            if abs(alpha*f-beta-k) > Q(1,J):
                continue
            x0 = x-x%H
            h = x-x0
            ys = []
            for p,q in P:
                y = q*k-p*f
                tau = (q*alpha-p)*(f-h**3)-q*beta
                assert abs(y-tau)<=abs(q*alpha-p)*H**3+Q(q,J)
                ys.append(y)
            assert P[0][1]*ys[1]-P[1][1]*ys[0] == t0*f
            accepted += 1
        assert accepted
        print("two-reading exact recovery",b0,accepted)
    # A jump can be genuine: alpha=0 at any long J sees every root.
    assert all((0*(x**3+2*x)) % 1 == 0 for x in range(-1000,1001))
    # A small normalized error is just as literal, although qualifying spacings are rarer.
    alpha = Q(46368,75025)
    for p,q in [(144,233),(233,377)]:
        assert abs(q*alpha-p)*4**3+Q(q,4096)<Q(1,4)
    print("precision check and resonant control complete")


if __name__=="__main__":
    tests()
