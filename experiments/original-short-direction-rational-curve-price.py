"""Finite checks for common-short-direction rational-curve pricing."""
from fractions import Fraction
from math import gcd
from random import Random


def f(x):
    return x**3-7*x


def vp(n,p):
    assert n
    n = abs(n)
    j=0
    while n % p == 0:
        n //= p
        j += 1
    return j


def vpr(x,p):
    return vp(x.numerator,p)-vp(x.denominator,p)


def polynomial(t, coeffs):
    v = 0
    for a in coeffs[::-1]:
        v = a+t*v
    return v


def compressed_balls(p,e,roots):
    """Count maximal complete p-adic balls in an exact finite solution set."""
    level = set(roots)
    balls = 0
    for j in range(e, 0, -1):
        pitch = p**(j-1)
        counts = {}
        for residue in level:
            r=residue%pitch
            counts[r]=counts.get(r,0)+1
        balls += sum(k for k in counts.values() if k != p)
        level = {r for r,k in counts.items() if k==p}
    return balls+len(level)


def residue_lanes():
    rng = Random(345677)
    total = nontrivial = 0
    for p,e in ((2,7),(3,5),(5,4),(7,3)):
        modulus=p**e
        for d in range(2,8):
            for _ in range(20):
                coeffs = [rng.randrange(-p*p,p*p) for i in range(d)] + [rng.randrange(1,p*p)]
                roots = [t for t in range(modulus) if polynomial(t,coeffs)%modulus==0]
                assert compressed_balls(p,e,roots) <= d
                total += 1
                nontrivial += bool(roots)
    assert nontrivial >=100
    print(f"modular integrality ball covers={total}; nonempty={nontrivial}")


def degree_six_lane():
    # Integer-valued but not integral-coefficient h, with genuine parity branches.
    H = lambda k: k*(k-1)//2
    Q = lambda k: k*k-1
    e = 2
    q, c, a = 17, 13, 0
    primes = ((2,6),(3,4),(5,2),(7,2))
    total = 0
    for p,v in primes:
        dm=p**v
        assert gcd(q,dm)==1
        leading=Fraction(q,2**3)
        effective = v-vpr(leading,p)
        pitch=p**max(0,(effective+3*e-1)//(3*e))
        roots=[k for k in range(2*dm) if (q*(f(H(k))-a)-c*Q(k))%dm==0]
        assert len({k%pitch for k in roots}) <= 3*e
        total += len(roots)
    print(f"degree-six literal short-row valuation hits={total}")


def pole_divisors():
    hits=0
    for den in range(1,51):
        for num in range(-50,51):
            if gcd(num,den)!=1 or abs(num)==den or num+den==0:
                continue
            numerator=num*num+den*den
            denominator=num*num-den*den
            h=Fraction(numerator,denominator)
            ell=Fraction(num,num+den)
            if h.denominator!=1 or ell.denominator!=1:
                continue
            assert (4 % denominator)==0
            hits += 1
    assert hits > 0
    print(f"genuine affine integral rational-pole fixtures={hits}")


if __name__ == "__main__":
    residue_lanes()
    degree_six_lane()
    pole_divisors()
