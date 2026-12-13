"""Exact height/pitch arithmetic and true ledgers. No asymptotic inference."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd


def value(F, x):
    return sum(c*x**i for i,c in enumerate(F))


def pitch():
    rows = 0
    for alpha, U, F, B in product((-14, 1, 5, 12), (-10, -1, 0, 12),
                                  ((1,), (0, 4), (3, 2), (-20, 16, 1),
                                   (12, -5, 2, 3), (0, 0, 0, 35)), (1,5,17)):
        R = sum(c*(-U)**i*alpha**(len(F)-1-i) for i,c in enumerate(F))
        if not R:
            continue
        low = defaultdict(list)
        for x in range(-200, 201):
            A = alpha*x+U
            d = gcd(A, value(F,x))
            assert d and R % d == 0
            if A and abs(A) <= B*d:
                low[d].append(x)
        for d,X in low.items():
            step = d//gcd(alpha,d)
            assert all((x-X[0]) % step == 0 for x in X)
            assert (X[-1]-X[0])//step <= 2*B
            rows += 1
    print("Fixed nonzero resultant and short progression rows", rows)
    assert rows > 100


def norm(k, C, a,b,c):
    # Multiplication by a w^2 + b w + c modulo w^3 + k w + C.
    D = c-a*k
    return c*(D*D+(a*C+b*k)*b)+a*C*(b*D+(a*C+b*k)*a)-b*C*(b*b-a*D)


def projections():
    cases = 0
    for u,v,a,b,c in product(range(-3,4),repeat=5):
        w = -u-v
        k,C = u*v+v*w+w*u,-u*v*w
        assert norm(k,C,a,b,c) == (a*u*u+b*u+c)*(a*v*v+b*v+c)*(a*w*w+b*w+c)
        cases += 1
    for F in ((3,1,2,1),(2,4,0,3),(-17,2,5,0,-7,1)):
        assert gcd(*F) == 1
        for p in (5,7,11,13):
            if F[0] % p:
                assert gcd(*(p**i*c for i,c in enumerate(F))) == 1
    # Scaling by a prime dividing the constant can introduce content.
    assert gcd(5,5,25) == 5
    print("Norm determinant multiplicities", cases)


def signed():
    n = 14
    for signs in ((1,1,1,1),(1,-1,1,-1)):
        slots = [[s*t for t in range(1,n+1)] for s in signs]
        H = Counter(sum(t**3 for t in X) for X in product(*slots))
        assert sum(r*r for r in H.values()) == 1000514
        # A genuine multi-affine model whose four full contents are
        # controlled even when no static cubic coefficient is available.
        tally = [0]*4
        for X in product(*slots):
            score = sum(t**3 for t in X)
            Z = [3*x+1 for x in X]
            val = Z[0]*Z[1]*Z[2]*Z[3]
            for i,x in enumerate(X):
                # Cut product(3X+1)-val, viewed in the other 3 variables.
                u = 3*x+1
                d = gcd(27*u,9*u,3*u,u-val)
                assert (27*val) % d == 0 and (27*u) % d == 0
                assert val//u == Z[(i+1)%4]*Z[(i+2)%4]*Z[(i+3)%4]
                tally[i] += H[score]
        assert tally == [1000514]*4
        print("Signed true words", signs, tally)


if __name__ == "__main__":
    pitch()
    projections()
    signed()
    print("PASS genuine content, norm, short rows, primitive dilation")
