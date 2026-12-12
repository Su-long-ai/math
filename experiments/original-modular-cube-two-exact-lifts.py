"""Integer Boolean jet receipts; no asymptotic or arbitrary chart claimed."""
from math import factorial, prod


def mobius(values, k, modulus):
    c = [z % modulus for z in values]
    for j in range(k):
        bit = 1 << j
        for mask in range(1 << k):
            if mask & bit:
                c[mask] = (c[mask]-c[mask^bit]) % modulus
    return c


p, s = 65537, 7
a, b, r = 3, 4, 5
A = 3*a*r+b
lead, center = 61, 17
zeta = -a*s*pow(2*A,-1,p) % p
jet4 = -5*a*a*s*s*pow(4*A,-1,p) % p
assert zeta and jet4
for g in (1,2,3):
    k = 5*g
    directions = (2, 2, *range(3,k+1))
    assert len(directions) == k
    us = []
    hs = []
    bs = []
    for mask in range(1 << k):
        i = center + sum(directions[j] for j in range(k) if mask >> j & 1)
        u = lead*i**g + (11 if g == 1 else 11*i)
        w = zeta*u*u + 8*u + 23
        h = u + p*w
        us.append(u)
        hs.append(h)
        bs.append(A*h*h + a*p*s*h**3)

    hu = mobius(us,k,p**3)
    hh = mobius(hs,k,p**3)
    cb = mobius(bs,k,p**3)
    assert all(c == 0 for i,c in enumerate(hu) if i.bit_count() > g)
    assert all(c == 0 for i,c in enumerate(hh) if i.bit_count() > 2*g)
    assert all(c % p**2 == 0 for i,c in enumerate(cb) if i.bit_count() == 3*g)
    for mask,c in enumerate(cb):
        if mask.bit_count() != 4*g:
            continue
        assert c % p**2 == 0
        # g=1 has only a constant lower term, preserving the displayed lead.
        lead_product = prod(directions[j] for j in range(k) if mask >> j & 1)
        expected = jet4*factorial(4*g) * lead**4 * lead_product % p
        assert c//p**2 == expected and expected != 0
    print(f"PASS: g={g}, {1<<k} Boolean records; first jet cancelled, forced second jet nonzero")
