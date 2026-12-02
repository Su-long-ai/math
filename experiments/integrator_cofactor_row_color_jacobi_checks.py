"""Regression checks for the cofactor/row-color Jacobi bridge.

Only the Python standard library is required.
"""

def cubic(x, a, b, c, d):
    return a*x**3 + b*x**2 + c*x + d

def cofactor(x, y, a, b, c):
    return a*(x*x + x*y + y*y) + b*(x+y) + c

def record(x, y, z, w, a, b, c, d):
    j, jp = x-y, z-w
    q, qp = cofactor(x, y, a, b, c), cofactor(z, w, a, b, c)
    g1 = cubic(x, a, b, c, d) - cubic(y, a, b, c, d)
    g2 = cubic(z, a, b, c, d) - cubic(w, a, b, c, d)
    t = g1-g2
    omega = j*qp-jp*q
    return j, jp, q, qp, g1, g2, t, omega

def inv(x, p):
    return pow(x % p, -1, p)

def check_case(coeffs, roots, p):
    a,b,c,d = coeffs
    x,y,z,w = roots
    j,jp,q,qp,g1,g2,t,omega = record(x,y,z,w,a,b,c,d)
    assert t % p == 0
    assert g1 % p != 0 and omega % p != 0
    assert j % p != 0 and jp % p != 0

    assert t+omega == (j-jp)*(q+qp)
    assert t-omega == (j+jp)*(q-qp)
    assert t*t-omega*omega == (j*j-jp*jp)*(q*q-qp*qp)
    assert g1*(j*j-jp*jp)-j*jp*omega == j*j*t
    assert g2*(j*j-jp*jp)-j*jp*omega == jp*jp*t

    lam = (omega*inv(g1,p)) % p
    ratio = (j*inv(jp,p)-jp*inv(j,p)) % p
    assert lam == ratio

    roots_of_ratio = [
        r for r in range(1,p)
        if (r-inv(r,p)) % p == lam
    ]
    assert len(roots_of_ratio) <= 2
    assert j*inv(jp,p) % p in roots_of_ratio

def check_a08_linear_lambda_fibre():
    p = 10007  # prime, p == 2 (mod 3)
    base = (5661696, 10893168, 54336, 2808)
    direction = (289, 78, 2809, 2808)
    G0 = 289**3 - 78**3
    Omega0 = 4992784440
    lam = (211-inv(211,p)) % p
    assert lam == (Omega0*inv(G0,p)) % p

    rows, omegas_mod, omegas_int = set(), set(), set()
    for r in range(1, int(p**0.5)+1):
        x,y,z,w = [p*base[i]+r*direction[i] for i in range(4)]
        j,jp,q,qp,g1,g2,t,omega = record(x,y,z,w,1,0,0,0)
        assert t == -1111111014653925143040*p**3
        assert j % p == 211*r % p
        assert jp % p == r % p
        assert (omega*inv(g1,p)) % p == lam
        rows.add(g1 % p)
        omegas_mod.add(omega % p)
        omegas_int.add(omega)
    assert len(rows) == len(omegas_mod) == len(omegas_int) == int(p**0.5)


def run():
    # Each prime divides the exact nonzero carry and avoids both g and Omega.
    cases = [
        ((1,0,0,0), (3,1,8,2), 239),
        ((2,1,3,5), (2,1,5,3), 11),
        ((3,-2,1,7), (2,1,5,3), 31),
        ((1,0,0,0), (5,2,9,1), 47),
    ]
    for coeffs, roots, p in cases:
        check_case(coeffs, roots, p)
    check_a08_linear_lambda_fibre()
    print("cofactor/row-color Jacobi bridge and A08 linear-fibre boundary: PASS")

if __name__ == "__main__":
    run()
