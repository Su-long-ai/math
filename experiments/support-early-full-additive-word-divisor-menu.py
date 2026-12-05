"""Exact physical regression for the early additive word divisor receiver."""
from fractions import Fraction
from math import gcd

CASES = (
    (0, (27,91,44,123), (83,70,26,94), 1041795, Fraction(-74263500,11), 5855952025, 49, "+"),
    (1, (104,93,78,15), (87,96,25,45), -150722, Fraction(14024394,83), 688917600, 25, "-"),
    (-5, (98,33,24,7), (103,56,66,64), 891534, Fraction(-670967,15), -3655476, 4, "-"),
    (1, (72,40,18,29), (92,115,38,104), 327848, Fraction(-650012), -11566390, 5, "+"),
    (0, (59,43,7,16), (80,15,75,35), 129625, Fraction(437432), 3444777, 7, "+"),
    (1, (50,68,48,30), (42,58,60,40), -273060, None, None, None, "fixed-score"),
    (1, (76,70,54,49), (72,77,85,91), 56162, Fraction(0), None, None, "zero-word"),
)

def exterior(z, C):
    z = abs(z)
    assert z and C
    while (d := gcd(z, C)) > 1:
        z //= d
    return z

def prime_factors(z):
    z = abs(z)
    p = 2
    while p*p <= z:
        if z % p == 0:
            yield p
            while z % p == 0:
                z //= p
        p += 1
    if z > 1:
        yield z

def val(z, p):
    assert z
    a = 0
    while z % p == 0:
        a += 1
        z //= p
    return a

def validate(c3, kappa, E, F, t0, want_H, want_P, want_ext, route):
    x,y,u,v = E
    a,b,c,d = F
    assert len(set(E+F)) == 8 and min(E+F) > 0
    f = lambda w: c3*w**3 + kappa*w
    j,k,r,s = x-y,u-v,a-b,c-d
    G = f(x)-f(y)
    D = G-f(a)+f(b)
    t = G-f(u)+f(v)
    assert t == t0 == f(a)-f(b)-f(c)+f(d) != 0
    assert all((j,k,r,s,j-r,k-s,G,G-D,G-t,G-D-t))
    H = D*(Fraction(r,j-r)+Fraction(k,k-s))
    assert H == Fraction(D*(j*k-r*s),(j-r)*(k-s))
    assert want_H is None or H == want_H
    Dj = G-f(b+j)+f(b)
    assert Dj == -3*c3*j*(b-y)*(b+x)
    assert (D-Dj) % (j-r) == 0
    if route == "zero-word":
        assert H == 0 and D != 0 and r*s == j*k
        return (0, 0, 0)
    assert H and D
    A,B = H.numerator,H.denominator
    P = A*(j-r)-B*D*r
    assert P and s*P == k*(A*(j-r)-B*D*j)
    assert (B*k*D*(j-r)) % P == 0 and (A*j-P) % r == 0
    if route == "fixed-score":
        assert P == A*j and D == -H
    C = 3*c3*A*B*j*k*(x+y)
    ext = exterior(P,C)
    assert want_P is None or P == want_P
    assert want_ext is None or ext == want_ext
    g_plus,g_minus = gcd(a-x,b-y),gcd(a+y,b+x)
    assert (g_plus*g_minus)**2 % ext == 0
    if route in ("+","-") and want_ext is not None:
        assert ext > 1
        picked = g_plus if route == "+" else g_minus
        assert picked**2 % ext == 0
    n_eq = n_uneq = 0
    for p in prime_factors(ext):
        assert (r-j)%p == D%p == 0 and r%p != 0
        m,l = val(D,p),val(j-r,p)
        assert min(m,l) == min(val(Dj,p),l)
        if m == l:
            n_eq += 1
            assert val(P,p) <= 2*m
        else:
            n_uneq += 1
            assert val(P,p) == min(m,l)
        assert bool(g_plus%p == 0) != bool(g_minus%p == 0)
    # Test the functional denominator on the same integer fixture. No supply asserted.
    B_of = lambda w: B + w-r
    if B_of(j):
        C2 = C*B_of(j)
        assert B_of(r) == B
        assert (g_plus*g_minus)**2 % exterior(P,C2) == 0
    # The two marked pairings make the actual signed scores multiples of the raw modulus.
    assert (f(a)-f(x))%g_plus == (f(b)-f(y))%g_plus == 0
    assert (f(a)+f(y))%g_minus == (f(b)+f(x))%g_minus == 0
    return (n_eq, n_uneq, int(ext>1))

if __name__ == "__main__":
    eq = uneq = nz = 0
    for kappa,E,F,t,H,P,ext,route in CASES:
        for c3, linear in [(1,kappa),(7,7*kappa)]:
            z = validate(c3,linear,E,F,c3*t,None if H is None else c3*H,
                         P if c3==1 else None,ext if c3==1 else None,route)
            eq += z[0]; uneq += z[1]; nz += z[2]
    assert eq and uneq and nz >= 4
    print(f"{2*len(CASES)} true same-t physical pairs; {eq} equal / {uneq} unequal exterior valuations; both exceptional lanes pass.")
