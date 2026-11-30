"""Exact native fold and Eisenstein regressions, using only integer arithmetic."""

from itertools import combinations, product
from math import gcd


def mul(z, w):
    a, b = z
    c, d = w
    return a*c-b*d, a*d+b*c-b*d


def norm(z):
    a, b = z
    return a*a-a*b+b*b


def trace(z):
    a, b = z
    return 2*a-b


def pow_omega(z, m):
    out = (1, 0)
    for _ in range(m):
        out = mul(out, z)
    return out


def vp(x, p):
    assert x
    v = 0
    while x % p == 0:
        x //= p
        v += 1
    return v


def check_fold(z, k):
    a, b, c, d = z
    p, q = 5, 7
    assert len(set(z)) == 4 and min(z) > 0
    assert all(vp(v,p) == 1 for v in (b-a,d-c))
    assert all(vp(v,q) == 1 for v in (c-a,d-b))
    deriv = {(3*x*x+k) % q for x in (b,c)}
    assert len(deriv) == 2 and 0 not in deriv
    A, B, s, t = a+d, b+c, d-a, b-c
    L = A**3-B**3
    C = L + 4*k*(A-B)
    N = 3*A*s*s - 3*B*t*t
    assert (C+N) % 4 == 0
    D = (C+N)//4
    f = lambda x: x**3+k*x
    assert D == f(a)+f(d)-f(b)-f(c)
    assert A != B and all((D,L,C,N))
    g = gcd(A,B)
    I,J = A//g, B//g
    u,F = I-J, I*I+I*J+J*J
    assert 4*D % g == 0 and L == g**3*u*F
    assert 3 % gcd(abs(u),F) == 0
    assert gcd(q,g*F) == 1 and u % q == 0 and (g*u) % p == 0
    assert min(vp(L,q),vp(N,q)) == 1
    if vp(D,q) >= 2:
        assert vp(L,q) == 1
    if (3*B*B+4*k) % q:
        assert min(vp(C,q),vp(N,q)) == 1
        if vp(D,q) >= 2:
            assert vp(C,q) == vp(N,q) == 1
    return D, L, (vp(L,q),vp(C,q),vp(N,q),vp(D,q))


def main():
    for m,r,s in product(range(3,8), range(-4,5), range(-4,5)):
        if not(r or s):
            continue
        for gamma in ((1,0),(5,2),(-3,8),(-1,-1)):
            w = mul(gamma,pow_omega((r,s),m))
            I,J = w[0],-w[1]
            assert norm(w) == I*I+I*J+J*J == norm(gamma)*norm((r,s))**m
            assert trace(mul((0,-1),w)) == I-J

    assert check_fold((4,9,11,51),0)[2] == (1,1,1,1)
    assert check_fold((4,9,11,51),5)[2] == (1,1,1,2)
    # Both uncorrected cores can be deep on a singular axis, but L cannot.
    assert check_fold((4,14,11,91),2)[2] == (1,2,2,2)

    u = (1812438876,2626675771746,462355126824,3242757118494)
    v = (2665815275876,3103568983646,3074492813494,3823323838864)
    D1,L1,_ = check_fold(u,0)
    D2,L2,_ = check_fold(v,0)
    assert len(set(u+v)) == 8 and D1 == D2 and L2 == 8*L1
    assert (u[0]%5,u[3]%5) == (v[0]%5,v[3]%5) == (1,4)
    pos, neg = (u[0],u[3],v[1],v[2]), (u[1],u[2],v[0],v[3])
    assert sum(pos) != sum(neg)
    for d in (1,2):
        assert not ({a**d+b**d for a,b in combinations(pos,2)}
                    & {a**d+b**d for a,b in combinations(neg,2)})
    assert sum(x**3 for x in pos[:3]) % 7 not in {x**3 % 7 for x in range(7)}
    print("PASS: Eisenstein norms/trace, actual native words, different L with the same cubeclass")


if __name__ == "__main__":
    main()
