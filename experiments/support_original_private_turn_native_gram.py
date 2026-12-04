#!/usr/bin/env python3
"""Exact native Gram tests for a genuine two-edge path and disjoint states."""

def pair_code(R, p):
    x, y, xp, yp = R
    f = lambda z: z ** 3
    g0, g1 = f(x)-f(y), f(xp)-f(yp)
    assert (g0-g1) % p == 0
    s0, s1 = f(x)+f(yp), f(y)+f(xp)
    assert (s0-s1) % p == 0
    U, V = [(x,yp),(y,xp)]
    pot = lambda W: sum(3*z*z for z in W) % p
    return g0-g1, s0 % p, pot(U), pot(V), g0 % p

def injective(rows, p):
    A = set(z for R in rows for z in R)
    signed = [z*w for z in A for w in (-1,1)]
    assert len(set(z % p for z in signed)) == len(signed)
    assert len(set(z**3 % p for z in signed)) == len(signed)

# From the literal p=173 rooted ladder path (12,133,10).
p = 173
A, B = (12,133,29,2), (10,133,37,30)
injective([A,B],p)
assert set(A)&set(B)=={133}
a, b = pair_code(A,p), pair_code(B,p)
assert a[0]==b[0]==-2375290
assert a[1]!=b[1]

# Conversely there are actual unanchored same-level full-frequency relations.
p2 = 107
C, D = (38,6,27,12), (33,43,17,44)
injective([C,D],p2)
assert not set(C)&set(D)
c, d = pair_code(C,p2), pair_code(D,p2)
assert c[0]==d[0]==36701 and c[1]==d[1]==104
assert (c[2]*c[3])%p2==(d[2]*d[3])%p2==13
# The target (U_1,V_1) convention swaps its two alternate pair potentials.
lam = c[2]*pow(d[2],-1,p2) % p2
assert c[2]==lam*d[2]%p2 and d[3]==lam*c[3]%p2
print("original adjacent scores",a,b,"unanchored Gram",c,d,"lambda",lam)
