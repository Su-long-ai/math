"""Exact marked-lag projector and high-set orbit multiplicity identities."""
from collections import Counter, defaultdict
from itertools import product

p, b = 3, 1
q = p**3
X = range(-6,13)
def f(x):
    return x**3+2*x*x+x

raw = Counter(f(x)-f(y) for x,y in product(X,repeat=2)
              if (x-y)%p == 0 and f(x) != f(y))
assert raw and all(h % p == 0 for h in raw)
conv = Counter()
for x,u in raw.items():
    for y,v in raw.items():
        conv[x+y] += u*v
nu = Counter({t:c*c for t,c in conv.items()})

# Decomposes the exact root-of-unity group algebra. On an unselected lag,
# its j-sum is a full p-cycle and vanishes on evaluation.
fold = Counter()
kept = Counter()
vanish = Counter()
for t,mass in nu.items():
    for j in range(p):
        exponent = (t*(b+p*j))%q
        fold[exponent] += mass
        (kept if t%(p*p) == 0 else vanish)[exponent] += mass
assert all(fold[k] == kept[k]+vanish[k] for k in range(q))
assert all(vanish[k] == vanish[k+p*p] == vanish[k+2*p*p] for k in range(p*p))
independent = Counter()
for t,mass in nu.items():
    if t % (p*p) == 0:
        independent[(b*(t//(p*p)) % p)*p*p] += p*mass
assert kept == independent
assert sum(mass for t,mass in nu.items() if t%(p*p) == 0 and t) > 0

# A finite orbit union around arbitrary actual labels, with possible repetition.
grid, shift = 90, 7
E = {1,2,3,7,8,9,10,14,15,16,17,31,37,38,44,46}
overlap = {t for t in E if (t+shift)%grid in E}
assert overlap
cosets = defaultdict(list)
for t in E:
    cosets[t%(grid//p)].append(t)
cap = max(map(len,cosets.values()))
union = {(t+j*grid//p) % grid for t in overlap for j in range(p)}
assert len(union)*cap >= p*len(overlap)
print(f"PASS: {len(raw)} actual nonzero raw-marked scores, {len(nu)} true two-chord Fourier lags; {len(union)} amplified orbit labels")
