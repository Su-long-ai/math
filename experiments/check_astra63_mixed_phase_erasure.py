"""Finite exact mode erasure; no inference about asymptotic key supply."""
from collections import Counter
from cmath import exp, pi
from itertools import product

p, r, q, a, n = 5, 7, 11, 2, 12
P = p**a
Pr = P*r
assert p**(a-1)*r < n*n < Pr and P < n*n
u = pow(r, -1, P)
v = pow(P, -1, r)
assert (u*r + v*P) % Pr == 1
f = lambda x: x**3 + x
X = [x for x in range(1, 1800) if min(f(x) % Pr, (-f(x)) % Pr) <= 8][:n]
assert len(X) == n and len(set(map(f, X))) == n

pair = Counter(f(x)+f(y) for x, y in product(X, repeat=2))
two = Counter()
for x, cx in pair.items():
    for y, cy in pair.items():
        two[x-y] += cx*cy
one = Counter(f(x)-f(y) for x, y in product(X, repeat=2))
r_raw = Counter(f(x)-f(y) for x, y in product(X, repeat=2)
                if x != y and (x-y) % r == 0)
assert r_raw and r_raw[0] == 0 and all(d % r == 0 for d in r_raw)

def eval_exact_modes(weights, j, mod):
    bins = Counter()
    for d, weight in weights.items():
        bins[j*d % mod] += weight
    return sum(weight*exp(2j*pi*b/mod) for b, weight in bins.items())

def bins(weights, j, mod):
    out = Counter()
    for d,w in weights.items():
        out[j*d % mod] += w
    return out

H = Counter({d:w*w for d,w in two.items()})
binmark = Counter({d:w for d,w in H.items() if d % r == 0})
assert bins(binmark, 1, Pr) == bins(binmark, u*r, Pr)
hmix = eval_exact_modes(H, 1, Pr).real
hpure = eval_exact_modes(H, u, P).real
bmark = eval_exact_modes(binmark, u, P).real
assert hmix > 1.05*hpure and bmark > hmix/r

G = Counter({d:w for d,w in two.items() if d % q == 0})
quota = Counter({h: r_raw[h]*sum(w*G[-h-d] for d,w in one.items()) for h in r_raw})
assert any(w > 0 for w in quota.values())
assert bins(quota, 1, Pr) == bins(quota, u*r, Pr)
assert quota[0]==0
print(f'Mixed {1}/{Pr} and pure {u}/{P} have different unmarked H: {hmix:.0f}, {hpure:.0f}.')
print(f'Native {r}-dyad erasure gives {bmark:.0f}; both exact mode tables are identical.')
print(f'Independent native {q} plus nonzero raw {r} chord: {sum(quota.values())} ledger entries, '
      f'{sum(w>0 for w in quota.values())} live nonzero modes; exact erasure of {v}/{r}.')

# Genuine simultaneous two-axis erasure with one native binary match.
r2, q2 = 11, 3
u2 = pow(r2, -1, P)
v2 = pow(P, -1, r2)
assert u % p != u2 % p and (u2*r2+v2*P) % (P*r2) == 1
r2_raw = Counter(f(x)-f(y) for x, y in product(X, repeat=2)
                 if x != y and (x-y) % r2 == 0)
quad = Counter()
for h1, m1 in r_raw.items():
    for h3,m3 in r2_raw.items():
        quad[h1,h3] = m1*m3*sum(w*one[-h1-h3-d] for d,w in one.items()
                                    if (h1+d) % q2 == 0)
assert any(quad.values())
def joint_bins(j1,j2):
    out=Counter()
    for (h1,h3),w in quad.items():
        if w:
            assert h1 and h3
            out[(j1*h1 % Pr, j2*h3 % (P*r2))] += w
    return out
assert joint_bins(1,1) == joint_bins(u*r,u2*r2)
print(f'Two live original slots across native q={q2}, raw marks {r},{r2}: '
      f'{sum(quad.values())} entries, {sum(w>0 for w in quad.values())} exact score vectors, '
      f'mixed and pure joint coefficient tables identical.')
