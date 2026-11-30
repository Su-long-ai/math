"""Finite checks of the opposite auxiliary phases and true reflected length labels."""
from cmath import exp, pi
from itertools import product
from random import Random


def run():
    rng = Random(6801)
    for _ in range(32):
        p, q = rng.choice([(7,3),(5,3),(7,5)])
        A = rng.sample(range(1,28), 9)
        a, b, c = rng.randrange(1,5), rng.randrange(-4,6), rng.randrange(-9,4)
        score = {x:a*x**3+b*x*x+c*x for x in A}
        alpha = rng.randrange(1,101)/103
        ei = lambda z: exp(2j*pi*z)
        S = sum(ei(alpha*score[x]) for x in A)
        def mod_sq(k):
            return sum(abs(sum(ei(alpha*score[x] + k*x/p) for x in A if x%q==j))**2
                       for j in range(q))
        actual = sum(mod_sq(k)*mod_sq(-k) for k in range(p))/p
        assert actual + 1e-9 >= abs(S)**4/(p*q*q)
        marked = sum(ei(alpha*(score[x]-score[y]+score[z]-score[w]))
                     for x,y,z,w in product(A,repeat=4)
                     if (x-y)%q == (z-w)%q == 0 and (x-y-z+w)%p==0)
        assert abs(actual-marked) < 1e-8
        B = list({x%(p*q):x for x in A}.values())
        A = B
        assert abs(sum(mod_sq(k) for k in range(p))/p-len(B)) < 1e-9
        d, y, w = [rng.randrange(1,30) for i in range(3)]
        P = lambda x:a*x**3+b*x*x+c*x
        ell = P(y+d)-P(y)+P(w+d)-P(w)
        s,t=2*y+d,2*w+d
        assert 4*ell == d*(2*a*d*d+3*a*(s*s+t*t)+4*b*(s+t)+8*c)
    print("32 exact reflected sums and product-cell gauge checks; same-length norm identity")


if __name__ == '__main__':
    run()
