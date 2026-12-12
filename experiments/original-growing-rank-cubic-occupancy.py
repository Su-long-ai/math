"""Exact finite checks for rank-growing short relations and shrinking-radius sieve.

This checks identities/small fixtures, not parameter asymptotics or the theorem.
Run only by the repository's Actions workflow.
"""
from fractions import Fraction
from itertools import product
from collections import defaultdict

def dot(u, v):
    return sum(a*b for a, b in zip(u, v))

def gram_schmidt(vectors):
    out = []
    for v in vectors:
        r = list(map(Fraction, v))
        for g in out:
            c = dot(g, r)/dot(g, g)
            r = [x-c*y for x, y in zip(r, g)]
        assert any(r)
        out.append(r)
    return out

def subtract_nearest_plane(v, basis, gs):
    w = list(v)
    for b, g in reversed(list(zip(basis, gs))):
        c = dot(g, w)/dot(g, g)
        a = (c+Fraction(1,2))//1
        w = [x-a*y for x, y in zip(w, b)]
    return w

def rank(rows):
    a = [list(map(Fraction, v)) for v in rows]
    i = 0
    for j in range(len(a[0])):
        k = next((k for k in range(i, len(a)) if a[k][j]), None)
        if k is None:
            continue
        a[i], a[k] = a[k], a[i]
        pivot = a[i][j]
        for k in range(i+1, len(a)):
            q = a[k][j]/pivot
            a[k] = [v-q*w for v, w in zip(a[k], a[i])]
        i += 1
        if i == len(a):
            break
    return i

short_inputs = 0
for stride in [1, 7, 47]:
    x = [11+stride*j for j in range(7)]
    # The initial basis cancels up through degree 3, while the added
    # third difference preserves only degrees up to 2.
    b = [[0]*j+[1,-4,6,-4,1]+[0]*(2-j) for j in range(3)]
    added = [-1,3,-3,1,0,0,0]
    g = gram_schmidt(b)
    for i in range(1,5):
        canonical = subtract_nearest_plane([i*k for k in added],b,g)
        for coeff in product(range(-3,4), repeat=3):
            v = [i*k+sum(a*r[j] for a, r in zip(coeff,b)) for j,k in enumerate(added)]
            w = subtract_nearest_plane(v,b,g)
            assert w == canonical
            norm_s = Fraction(0)
            for r in g:
                norm_s += dot(r,w)**2/dot(r,r)
            det_bound = sum(dot(r,r) for r in g)/4
            assert norm_s <= det_bound
            assert all(dot(w,[u**k for u in x]) == 0 for k in range(3))
            assert dot(w,[u**3 for u in x]) == i*6*stride**3
            short_inputs += 1

fiber_inputs = 0
for x in ([0,1,2,3,4,5],[0,1,2,4,7,12],[101,105,111,113,177,179]):
    f = defaultdict(list)
    q = 4
    for u in product(range(q),repeat=len(x)):
        f[(sum(u),dot(u,x),dot(u,[v*v for v in x]))].append(u)
    assert sum(map(len,f.values())) == q**len(x)
    for a in f.values():
        if len(a) <= 1:
            continue
        diffs = [[x-y for x,y in zip(b,a[0])] for b in a[1:]]
        assert len(a) <= q**rank(diffs)
        fiber_inputs += 1

def lattice_readings(w, legs, modulus, radius_times_two):
    ret = {}
    for z in product(*(range(-radius_times_two*u//2, radius_times_two*u//2+1) for u in legs)):
        r = dot(z,w)
        if r%modulus**3 == 0:
            ret.setdefault(r,z)
    return ret

sieve_inputs = 0
duplicate_coefficient_cases = 0
for d,p in [(1,2),(1,3),(2,3),(3,2),(3,5)]:
    # Even side lengths eliminate floor asymmetry; w=(d³,2d³)
    # creates many representations while its chosen nonzero move is a unit mod p.
    legs = [4*p**3, 4]
    w = [d**3, 2*d**3]
    step = (1,0)
    for radius in [3,4]:
        before = lattice_readings(w, legs, d, radius)
        after = lattice_readings(w, legs, d*p, radius-1)
        seen = set()
        for r,z in after.items():
            for j in range(p**3):
                rj = r+j*dot(step,w)
                shifted = (z[0]+j,z[1])
                assert rj not in seen and rj in before
                assert dot(shifted,w) == rj
                assert all(2*abs(k)<=radius*u for k,u in zip(shifted,legs))
                seen.add(rj)
        assert len(seen)== p**3*len(after)
        sieve_inputs += len(seen)
        assert before[0] != (0,0)  # explicitly nonproper reading
        duplicate_coefficient_cases += 1
print(f"true-lift checks {short_inputs}; non-singleton fibers {fiber_inputs};",
      f"distinct translated readings {sieve_inputs}; nonproper boxes {duplicate_coefficient_cases}")
