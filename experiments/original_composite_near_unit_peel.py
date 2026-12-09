"""Exact finite regressions for the original composite near-unit peel.

No numeric experiment is used as an inverse theorem. The fixed tests check
the phase lift/weight, actual score residue, subgroup metric, and integer
lattice properization identities needed in the note.
"""
import cmath
from collections import Counter, deque
from fractions import Fraction
from math import gcd, pi
from random import Random


def nearest(t, n):
    """Represent a real rational phase by its nearest a/n."""
    x = t*n
    a = (2*x.numerator+x.denominator)//(2*x.denominator)
    return a % n, t-Fraction(a,n)


def metric2(scores, phase):
    z = sum(cmath.exp(2j*pi*float((x*phase) % 1)) for x in scores)/len(scores)
    return max(0.0, 1-abs(z)**2)


def norm4_residue(scores, modulus):
    rr = Counter((x-y) % modulus for x in scores for y in scores)
    return sum(v*v for v in rr.values()), rr


def divisor_peel_fixtures():
    tests = 0
    for case in ('pure', 'nonpure'):
        cub = ((lambda x: x**3) if case == 'pure'
               else (lambda x: x**3+6*x**2-4*x+2))
        # Actual root order and one exact lower-upper score chord.
        A = [24*t+(0 if case == 'pure' else 1) for t in range(1,91)]
        vals = [cub(x) for x in A]
        D = vals[86]-vals[3]
        central = vals[4:86]
        assert max(central)-min(central) < D
        h = 24**3 if case == 'pure' else 24
        assert D % h == 0 and len({x % h for x in central}) == 1
        modulus = D//h
        normed = [(x-central[0])//h for x in central]
        assert all((x-central[0]) % h == 0 for x in central)
        _, r0 = norm4_residue(central,D)
        _, r1 = norm4_residue(normed,modulus)
        assert r0 == Counter({h*a: v for a,v in r1.items()})
        for j in (0,1,2,5,11,23):
            for a in (0,1,2,7,9):
                # Here j changes the actual h phase lifts at fixed quotient.
                k = a+j*modulus
                f = Fraction(k,D)+Fraction((-1)**a,1000*D)
                ka, dist = nearest(f,D)
                assert ka == k % D and abs(dist) == Fraction(1,1000*D)
                assert ka % modulus == a % modulus
                assert abs(metric2(central,Fraction(k,D))-
                           metric2(normed,Fraction(a,modulus))) < 1e-12
                assert abs(metric2(central,f)-metric2(central,Fraction(k,D))) < .013
                tests += 1
    return tests


def quotient_center_mass_test():
    # Exact pushforward of disjoint phase arcs with unequal real weights.
    N, h = 35, 24
    D = N*h
    original = {a: Fraction(1+a%11,60*D) for a in range(D)
                if a%7 != 4 and a%5 != 3}
    image = Counter()
    for a,v in original.items():
        image[a%N] += v
    assert sum(original.values()) == sum(image.values())
    assert max(image.values()) <= h*max(original.values())
    assert len(image) >= len(original)/h


def subgroup_diameter_tests():
    rand = Random(42162)
    count = 0
    for N in (48,84,180,252,420):
        for step in range(1,N):
            if N % step or N//step < 3:
                continue
            J = list(range(0,N,step))
            ts = rand.sample(J,rand.randint(2,len(J)))
            T = {(x+3) % N for x in ts}
            ds = {(x-y)%N for x in T for y in T}
            k = gcd(N,*ds)
            dist = {0:0}
            Q = deque([0])
            while Q:
                x = Q.popleft()
                for d in ds:
                    z = (x+d)%N
                    if z not in dist:
                        dist[z] = 1+dist[x]
                        Q.append(z)
            assert set(dist) == set(range(0,N,k))
            assert max(dist.values()) <= 2*len(dist)/len(T)
            h0 = N//k
            good = [h0*t**3+7 for t in range(1,65)]
            bad = [good[0]+1,good[1]+1,good[2]+3]
            data = good+bad
            avg = sum(1-metric2(data,Fraction(x,N)) for x in dist)/h0
            rr = Counter(x%h0 for x in data)
            exact = Fraction(sum(v*v for v in rr.values()),len(data)**2)
            assert abs(avg-float(exact)) < 1e-12
            assert max(rr.values())/len(data) >= float(exact)-1e-12
            count += 1
    return count


def hidden_kernel_test():
    # The declared subgroup H has order 4. A short kernel with a
    # nonsaturated Z-span adds a real subgroup of order 2 in G/H.
    G, Q = 1200, 300
    phi = lambda x,y: (150*x+y) % Q
    phiG = lambda x,y: (150*x+y) % G
    scan = lambda t: [(x,y) for x in range(-2*t,2*t+1)
                      for y in range(-t,t+1) if phi(x,y) == 0]
    assert (2,0) in scan(1) and all(y == 0 for x,y in scan(20))
    hidden_image = {phi(x,0) for x in range(-2,3)}
    assert hidden_image == {0,150}
    Hstar = {a for a in range(G) if a % Q in hidden_image}
    assert len(Hstar) == 8 and Hstar == set(range(0,G,150))
    assert gcd(len(Hstar),G//len(Hstar)) > 1  # no group section
    old = {(phiG(x,y)+h) % G for x in range(-2,3)
           for y in range(-1,2) for h in range(0,G,Q)}
    assert old == {(y+h)%G for y in range(-1,2) for h in Hstar}
    projection2 = [phiG(0,y) % 150 for y in range(-2,3)]
    assert len(set(projection2)) == len(projection2)  # lattice section


if __name__ == '__main__':
    print('exact original lifts:', divisor_peel_fixtures())
    quotient_center_mass_test()
    print('subgroup metric/residue tests:', subgroup_diameter_tests())
    hidden_kernel_test()
    print('mass pushforward and nonsplit hidden subgroup: PASS')
