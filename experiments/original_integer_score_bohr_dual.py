"""Diagnostics for integer-only carrier coordinates and the 2D strip readout."""
from fractions import Fraction
from itertools import product
from math import gcd
from random import Random


def nint(t):
    return (2*t.numerator+t.denominator)//(2*t.denominator)


def distance(t):
    return abs(t-nint(t))


def strip_tests():
    rng = Random(221011)
    certs = 0
    for _ in range(240):
        X = rng.randint(250,900)
        q0 = rng.randint(1,13)
        p0 = rng.randint(0,q0)
        eps = Fraction(1,5000)
        alpha = Fraction(p0,q0)+Fraction(rng.choice([-1,1]),30000*X)
        hit = [m for m in range(X) if distance(m*alpha) <= eps]
        a0 = hit[0]
        ds = [(m-a0,nint(m*alpha)-nint(a0*alpha)) for m in hit if m != a0]
        t,p = ds[0]
        g = gcd(t,p)
        q,p = t//g,p//g
        assert q > 0 and all(q*k == p*l for l,k in ds)
        assert q <= X/(len(hit)-1)
        assert abs(alpha*q-p) <= 2*eps/(len(hit)-1)
        certs += 1
    return certs


def exact_multi_axis_boxes():
    cnt = 0
    for cubic in ((lambda x:x**3),(lambda x:x**3+3*x**2+x+1)):
        for B in (37,139,977):
            # The integer carrier has two proper axes.  This regression tests
            # subprogression reboxing, not a claim that these axes were supplied.
            A = list(range(1,38))
            shift = cubic(A[0])
            scores = [cubic(x)-shift for x in A]
            H = 1+max(scores)//B
            old_shape = {(i+B*j):(i,j) for i in range(B) for j in range(H)}
            assert len(old_shape) == B*H and all(s in old_shape for s in scores)
            for q,r in product((2,5,7),(3,8,11)):
                vals = {}
                new_shape = {(q*i+r*B*j) for i in range((B-1)//q+1)
                                          for j in range((H-1)//r+1)}
                assert len(new_shape) == ((B-1)//q+1)*((H-1)//r+1)
                for s in scores:
                    i,j = old_shape[s]
                    a,b = i%q,j%r
                    assert s-a-B*b in new_shape
                    vals.setdefault((a,b),[]).append(s)
                assert sorted(sum(vals.values(),[])) == sorted(scores)
                cnt += 1
    return cnt


if __name__ == '__main__':
    print('primitive real strip certificates:',strip_tests())
    print('proper subbox actual cubic partition tests:',exact_multi_axis_boxes())
