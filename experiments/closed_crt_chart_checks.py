"""Finite exact checks of the polynomial root chart and artificial score model."""
from collections import Counter
from itertools import combinations, product
from random import Random

L, p, q = 7, 11, 17
A = q*pow(q, -1, p)
B = p*pow(p, -1, q)
K = p*q

def lift(r, s):
    return A*r + B*s + K*(1 + r*s)

cells = tuple(product(range(L), repeat=2))
roots = {u: lift(*u) for u in cells}
assert len(set(roots.values())) == L**2
assert all(x % p == r and x % q == s for (r,s), x in roots.items())

def mixed(W, r, rp, s, sp):
    return W[r,s]+W[rp,sp]-W[r,sp]-W[rp,s]

chart = {u: x**3 for u,x in roots.items()}
actual = Counter()
for (r,rp),(s,sp) in product(combinations(range(L),2),repeat=2):
    d = mixed(chart,r,rp,s,sp)
    H = mixed(roots,r,rp,s,sp)
    ab = (r-rp)*(s-sp)
    assert d and d % ab == 0 and d % K == 0
    assert H == K*ab != 0
    actual[d] += 1

rng = Random(20261130)
R = [A*(r**3 % p) + K*rng.randrange(10**13,2*10**13) for r in range(L)]
S = [B*(s**3 % q) + K*rng.randrange(10**13,2*10**13) for s in range(L)]
Lambda = K*10**15
artificial = {(r,s): R[r]+S[s]+Lambda*((r*s)%L) for r,s in cells}
assert all(v%p == r**3%p and v%q == s**3%q for (r,s),v in artificial.items())
assert all(artificial[u] != chart[u] for u in cells)
diffs = [artificial[u]-artificial[v] for u,v in product(cells,repeat=2) if u!=v]
assert all(diffs) and len(set(diffs)) == len(diffs)
art = Counter()
for (r,rp),(s,sp) in product(combinations(range(L),2),repeat=2):
    d = mixed(artificial,r,rp,s,sp)
    assert d and d % Lambda == 0
    assert (d//Lambda - (r-rp)*(s-sp)) % L == 0
    art[d] += 1
assert len(art) <= 4*L and len(actual) > len(art)
print("True polynomial root chart and artificial Sidon matrix regression passed.")

# A separate real-root obstruction for the enlarged two-axis modulus.
unit_cells = tuple(product(range(1, L+1), repeat=2))
prime_square_product = K*K
phi = p*(p-1)*q*(q-1)
inv3 = pow(3, -1, phi)
W_mod = {(r,s): A*(r**3 % p) + B*(s**3 % q) + K*((r*s)%L)
         for r,s in unit_cells}
X_true = {u: pow(w, inv3, prime_square_product) for u,w in W_mod.items()}
assert len(set(X_true.values())) == L**2
assert all(x % p == r and x % q == s and x**3 % prime_square_product == W_mod[r,s] % prime_square_product
           for (r,s),x in X_true.items())
W_cube = {u:x**3 for u,x in X_true.items()}
mod_centers = Counter()
for (r,rp),(s,sp) in product(combinations(range(1,L+1),2),repeat=2):
    d = mixed(W_cube,r,rp,s,sp)
    J = mixed(W_mod,r,rp,s,sp) // K
    assert d % K == 0 and d//K % K == J % K
    mod_centers[d//K % K] += 1
assert len(mod_centers) <= 4*L
print("Real unit roots satisfy the two-axis modular concentration, without asserting exact equality.")
