#!/usr/bin/env python3
"""C03 checkpoint 107: exact physical common-boundary native/B09 no-go."""

p = 59

def inv(a):
    return pow(a % p, p - 2, p)

def P_int(x):
    return x**3 + x

def P(x):
    return P_int(x) % p

def phi(x):
    return (3 * x * x) % p

# record = (C, row residue, first original chord, second original chord)
q  = (21, 16, (10,55), (3,53))
qp = (21, 34, (52,56), (29,35))
r  = (21, 20, (18,8), (28,5))
u  = (21, 38, (60,36), (58,21))

records = (q, qp, r, u)

def exact_level(rec):
    _, _, (x,y), (xp,yp) = rec
    return P_int(x) - P_int(y) - P_int(xp) + P_int(yp)

assert {exact_level(rec) for rec in records} == {-16520}
assert -16520 == -280 * p

def code(rec):
    C, g, (x,y), (xp,yp) = rec
    assert (P(x) - P(y)) % p == g
    assert (P(xp) - P(yp)) % p == g
    assert (P(x) + P(yp)) % p == C
    assert (P(y) + P(xp)) % p == C
    A = (phi(x) + phi(yp)) % p
    B = (phi(y) + phi(xp)) % p
    return C, A, B

assert code(q)  == (21,54,16)
assert code(qp) == (21,46,13)
assert code(r)  == (21,44,7)
assert code(u)  == (21,28,56)

all_roots = []
for rec in records:
    all_roots += list(rec[2] + rec[3])
assert len(all_roots) == 16
assert len(set(all_roots)) == 16
assert len({x % p for x in all_roots}) == 16

def W(a,b):
    _, Aa, Ba = code(a)
    _, Ab, Bb = code(b)
    return ((Ab - Aa) * (Bb - Ba)) % p

assert W(q,r)   == 31
assert W(q,u)   == 22
assert W(qp,r)  == 12
assert W(qp,u)  == 52

native_cross_ratio = (
    W(q,r) * W(qp,u) * inv(W(q,u)) * inv(W(qp,r))
) % p
assert native_cross_ratio == 7

def theta(source, target):
    x,y = source
    z,w = target

    g = (P(x) - P(y)) % p
    h = (P(z) - P(w)) % p
    delta = (g - h) % p

    j = (x - y) % p
    k = (z - w) % p
    assert g and h and j and k

    alpha = j * inv(k) % p
    lam = (alpha * (1 - delta * inv(g)) - inv(alpha)) % p

    rho = (P(z) - P(x)) % p
    ell = (z - x) % p
    ellp = (w - y) % p
    assert rho and ell and ellp

    beta = ell * inv(ellp) % p
    mu = (beta * (1 + delta * inv(rho)) - inv(beta)) % p

    assert lam and mu
    return lam * inv(mu) % p

# Fixed role:
# port 1 center chord = (x,y); port 2 center chord = (x,y').
# selected outer chord = first original chord.
def port1(rec):
    _,_,(x,y),(xp,yp) = rec
    return (x,y)

def port2(rec):
    _,_,(x,y),(xp,yp) = rec
    return (x,yp)

def outer(rec):
    return rec[2]

t_q_r  = theta(port1(q),  outer(r))
t_qp_r = theta(port1(qp), outer(r))
t_q_u  = theta(port2(q),  outer(u))
t_qp_u = theta(port2(qp), outer(u))

assert (t_q_r, t_qp_r, t_q_u, t_qp_u) == (18,13,13,44)

R1 = t_q_r * inv(t_qp_r) % p
R2 = t_q_u * inv(t_qp_u) % p
assert (R1,R2) == (15,7)

expected = {
    (1,1):(46,4),
    (1,-1):(19,19),
    (-1,1):(28,15),
    (-1,-1):(9,27),
}

for (e1,e2),(hol,residual) in expected.items():
    a = R1 if e1 == 1 else inv(R1)
    b = R2 if e2 == 1 else inv(R2)
    got_hol = a * b % p
    got_res = native_cross_ratio * inv(got_hol) % p
    assert got_hol == hol
    assert got_res == residual
    assert got_res != 1

print("C03 common-boundary native/B09 role-switch no-go: PASS")
print("p =", p, "exact level =", -16520, "native score plane =", 21)
print("native cross-ratio =", native_cross_ratio)
print("port relative quotient phases =", (R1,R2))
print("all signed residuals are nontrivial:", [v[1] for v in expected.values()])
