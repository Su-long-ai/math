"""Exact sparse cubic secants, with only genuine score equalities."""
from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import isqrt

ID = (0, 1, 2, 3)
SWAP12 = (1, 0, 2, 3)
SWAP13 = (2, 1, 0, 3)
PERMS = ID, SWAP12, SWAP13


def move(p, s):
    return tuple(p[i] for i in s)


def f(x, b):
    return x**3 + b*x


def score(p, b):
    return sum(f(x, b) for x in p)


def beta(p, b):
    return f(p[0], b) + f(p[1], b)


def gate(p):
    u, v = sum(p[:3]), p[3]
    return (p[0]-p[1])*(p[0]-p[2])*v*(u**3+v**3)*(u**3+9*v**3)


def source_cell_gate(x):
    a,b,c,d = x
    return ((a**3+b**3)*(c**3+d**3)
            *((a*d)**3-(b*c)**3)*((a*c)**3-(b*d)**3))


def pole(p, q):
    return sum((y-x)**3 for x,y in zip(p,q))


def pole_fixed_level(p,q,b):
    return (-3*sum(x*y*y for x,y in zip(p,q))
            + sum((3*x*x-b)*y for x,y in zip(p,q)) + b*sum(p))


def actual_parameter(p, q):
    a = pole(p,q)
    if not a:
        return None
    b = 3*sum(x*(y-x)**2 for x,y in zip(p,q))
    value = Fraction(-a-b,a)
    return None if value in (0,1) else value


def mod_parameter(p, q, ell):
    a = pole(p,q) % ell
    if not a:
        return None
    b = 3*sum(x*(y-x)**2 for x,y in zip(p,q)) % ell
    value = (-a-b)*pow(a,-1,ell) % ell
    return None if value in (0,1) else value


def verified_cubic_intersection(p, q, b, c, r):
    assert score(p,b) == score(q,b) == c
    assert score(tuple(x+r*(y-x) for x,y in zip(p,q)),b) == c
    assert pole(p,q) == pole_fixed_level(p,q,b)
    h = 1/r-1
    check = (sum(x*y*y + (h*x*x+Fraction(b,3)*(h+2))*y
                 for x,y in zip(p,q))
             + Fraction(b,3)*(2*h+1)*sum(p) - (1+h)*c)
    assert check == 0


def spread_primes(a):
    n = abs(a)
    out = []
    for d in range(2,isqrt(n)+1):
        if d*d > n:
            break
        if n%d == 0:
            out.append(d)
            while n%d == 0:
                n //= d
    if n > 1:
        out.append(n)
    return out


def bin_good(c,t,b,ell):
    s = c-t
    return (c*t*s*(t-s)*(t+s)*
            (27*t*t+16*b**3)*(27*s*s+16*b**3))%ell != 0


def fixture(b):
    bin = {}
    for x in combinations(range(1,46),4):
        c0 = score(x,b)
        for y in bin.get(c0,()):
            if len(set(x+y)) != 8:
                continue
            for i,j in combinations(range(4),2):
                top = (x[i],x[j])
                bottom = tuple(-x[k] for k in range(4) if k not in (i,j))
                for k,l in combinations(range(4),2):
                    p = top + (-y[k],-y[l])
                    q = tuple(y[m] for m in range(4) if m not in (k,l)) + bottom
                    c = score(p,b)
                    assert c == score(q,b)
                    if not c or not gate(p):
                        continue
                    sources = [move(p,s) for s in PERMS]
                    ratios = [actual_parameter(s,q) for s in sources]
                    if any(r is None for r in ratios):
                        continue
                    lag = beta(p,b)-beta(q,b)
                    if not lag:
                        continue
                    for ell in spread_primes(lag):
                        if not 11 <= ell <= 197 or not gate(p)%ell:
                            continue
                        if not bin_good(c,beta(p,b),b,ell):
                            continue
                        if any(source_cell_gate(s)%ell==0 for s in sources):
                            continue
                        if beta(sources[-1],b)%ell == beta(p,b)%ell:
                            continue
                        if all(mod_parameter(s,q,ell) is not None for s in sources):
                            return p,q,c,ell,ratios
        bin.setdefault(c0,[]).append(x)
    raise AssertionError(f"no physical fixture for {b=}")


def codomain(p, b, ell):
    # Enumerate the entire scalar level, emphatically not the two-score cell.
    p = tuple(x%ell for x in p)
    c = score(p,b)%ell
    preimage = [[] for _ in range(ell)]
    for y in range(ell):
        preimage[f(y,b)%ell].append(y)
    sources = [move(p,s) for s in PERMS]
    h = Counter()
    t0 = 0
    for x1,x2,x3 in product(range(ell),repeat=3):
        for x4 in preimage[(c-f(x1,b)-f(x2,b)-f(x3,b))%ell]:
            q = x1,x2,x3,x4
            reads = []
            for a in sources:
                assert (pole(a,q)-pole_fixed_level(a,q,b))%ell == 0
                reads.append(mod_parameter(a,q,ell))
            if all(v is not None for v in reads):
                t0 += 1
                h[tuple(reads)] += 1
    assert max(h.values(),default=0)<=24
    return h,t0


def count_proportional_preimages(p, b, ell):
    # Crossed source model: apply (13) before measuring, and pull back
    # the two-block-proportional moved sources through the same swap.
    s = move(p,SWAP13)
    t, u = beta(p,b)%ell, (score(p,b)-beta(p,b))%ell
    assert source_cell_gate(s)%ell != 0
    # The actual two leading row vectors after pulling back (13):
    # row one: (s_2^3, s_3^3), row two: (s_1^3, s_4^3).
    d = (s[1]*s[3])**3-(s[0]*s[2])**3
    assert d%ell
    h = 0
    for a,k in product(range(ell),repeat=2):
        z = move((a*s[0],a*s[1],k*s[2],k*s[3]),SWAP13)
        if (beta(z,b)%ell,(score(z,b)-beta(z,b))%ell)==(t,u):
            h += 1
    assert 1 <= h <= 9
    return h


for b in (0,2):
    p,q,c,ell,real = fixture(b)
    assert len(set(map(abs,p+q)))==8
    assert (beta(p,b)-beta(q,b))%ell==0
    assert beta(move(p,SWAP13),b)%ell!=beta(q,b)%ell
    for s,r in zip(PERMS,real):
        a = move(p,s)
        verified_cubic_intersection(a,q,b,c,r)
        k = mod_parameter(a,q,ell)
        assert k == (r.numerator*pow(r.denominator,-1,ell))%ell
    h = count_proportional_preimages(p,b,ell)
    fresh = next(k for k in (7,11,13,17,19,23,29,31,37,41,43,47)
                 if k != ell and gate(p)%k
                 and (beta(p,b)-beta(q,b))%k
                 and all(mod_parameter(move(p,s),q,k) is not None for s in PERMS))
    words,mass = codomain(p,b,fresh)
    true_word = tuple(mod_parameter(move(p,s),q,fresh) for s in PERMS)
    assert 1 <= words[true_word] <= 24
    print({"b":b,"source":p,"target":q,"true_level":c,
           "old_witness_prime":ell,"independent_nonmatching_prime":fresh,
           "ratios":[str(r) for r in real],
           "actual_triple_residue_fibre":words[true_word],
           "proportional_moved_sources":h, "scalar_level_words":mass})

total,largest,owners = 0,0,0
for ell,b in product((7,11,13,17,19,23),(-5,0,2)):
    for i in range(1,9):
        p = (i,2*i+1,3*i+3,4*i+2)
        if not gate(p)%ell:
            continue
        owners += 1
        words,mass = codomain(p,b,ell)
        total += mass
        largest = max(largest,max(words.values(),default=0))
assert owners >= 50 and total >= 10000
print({"accepted_sources":owners,"true_scalar_level_words":total,
       "largest_three_reading_fibre":largest})
