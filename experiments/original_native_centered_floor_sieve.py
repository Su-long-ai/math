"""Finite exact checks; no claim to prove the asymptotic sieve."""
from collections import Counter
from fractions import Fraction as F
from itertools import permutations, product


def energy(c):
    return sum(n*n for n in c.values())


def centered():
    h = 109
    I = [i for i in range(h) if i % 5]
    q, r = 7, 13
    m = q*r
    for f in (lambda x:x**3, lambda x:x**3+3*x*x+x+5):
        image = {p:{f(u) % p for u in range(p)} for p in (q,r)}
        w = {p:[p*(u in image[p])-len(image[p]) for u in range(p)] for p in (q,r)}
        assert all(sum(w[p]) == 0 and 4*len(image[p]) <= 3*p for p in (q,r))
        for a,b,c in [(0,0,1),(1,2,3),(0,3,2),(3,3,0)]:
            pairs = [i**3+j**3+i*j*(a*i+b*j+c) for i in I for j in range(h)]
            sums = {d: d*energy(Counter(x%d for x in pairs)) for d in (1,q,r,m)}
            nonzero = sums[m]-sums[q]-sums[r]+sums[1]
            off = sum(w[q][x%q]*w[r][x%r] for x in pairs)
            assert off*off <= nonzero*m*m
            graph = energy(Counter((i%m,i**3%m) for i in I))
            assert nonzero <= 2*4**2*m*graph*h*h
            W2 = sum((r*w[q][x%q]+q*w[r][x%r])**2 for x in pairs)
            true = sum(x%q in image[q] and x%r in image[r] for x in pairs)
            assert 16*W2 >= true*(2*m)**2
    print("PASS centered prime-pair unit projection", q,r,h)


def smoothing():
    # A finite symmetric two-point jitter verifies the survival
    # calculation, not the smooth Fourier-tail estimate.
    jit = (-F(1,5), F(1,5))
    trials = 0
    for a,b in product(range(-19,20),repeat=2):
        x,y = F(a,11), F(b,7)
        z = (x//1,y//1)
        stable = sum(((x+u)//1,(y+v)//1) == z for u,v in product(jit,repeat=2))
        assert stable >= 1
        trials += 1
    # An exact real-coefficient elimination with two dependent
    # floor interiors plus a uniformly bounded residual.
    h = 31
    errors = Counter()
    for i,j in product(range(h),repeat=2):
        J = i*i*j+2*i*j*j
        A = F(7*i*j+9*i*i*j,23)
        B = (J+F(i*j,h*h)-5*A)/3
        c = 5*(A//1)+3*(B//1)-J
        assert -8 <= c <= 1
        errors[c] += 1
        assert F(J+c-5*(A//1),3) == B//1
    print("PASS common-jitter survival and exact floor elimination", trials,len(errors))


def true_vs_reduced():
    p,h = 509,10
    roots = {x**3%p:x for x in range(p+1,2*p+1)}
    y = {(i,j):(roots[i+21*j]**3-i-21*j)//p for i,j in product(range(h),repeat=2)}
    def mixed(Y,i,k,j,l):
        return Y[i,j]-Y[k,j]+Y[k,l]-Y[i,l]
    scores = Counter()
    scaled = Counter()
    for m in (7,9,10,13,43,101):
        T = {(i,j):(i*j)%m for i,j in y}
        U = {(i,j):y[i,j]-T[i,j] for i,j in y}
        scale = F(mixed(y,0,1,0,1),mixed(T,0,1,0,1))
        assert scale != 0
        W = {(i,j):y[i,j]-scale*T[i,j] for i,j in y}
        for i,k in permutations(range(h),2):
            for j,l in permutations(range(h),2):
                good = mixed(y,i,k,j,l) == mixed(T,i,k,j,l)
                assert good == (U[k,l] == U[k,j]+U[i,l]-U[i,j])
                if good:
                    scores[m] += 1
                scaled_good = mixed(y,i,k,j,l) == scale*mixed(T,i,k,j,l)
                assert scaled_good == (W[k,l] == W[k,j]+W[i,l]-W[i,j])
                scaled[m] += int(scaled_good)
    assert all(v < (h*(h-1))**2 for v in scores.values())
    assert len(scaled)==6 and all(4 <= v < (h*(h-1))**2 for v in scaled.values())
    print("PASS true fifth-scale chart versus scaled reduced products and anchor recovery",p,dict(scaled))


if __name__ == "__main__":
    centered()
    smoothing()
    true_vs_reduced()
