#!/usr/bin/env python3
"""C03 checkpoint 49: generic joint pair-state fibre stress/regression.

The exact theorem is the degree/gcd argument in the checkpoint.  This script:
1. checks an exact rational specialization has gcd 1;
2. contrasts character-only fibres (~p) with joint (voltage,character)
   fibres on finite-field samples.

Standard-library finite-field part; sympy is used only for the exact gcd
regression already available in the project environment.
"""

from collections import Counter
import random
import sympy as sp


def exact_gcd_check():
    v, w = sp.symbols("v w")

    def P(t, kappa):
        return t**3 + kappa*t

    def port(x, y, z, t, kappa):
        j = sp.Integer(x-y)
        G = sp.Integer(P(x, kappa)-P(y, kappa))
        q = sp.Integer(z)-t
        Q = sp.Integer(z)**2 + sp.Integer(z)*t + t**2 + sp.Integer(kappa)
        lam = sp.expand(j*Q/G - q/j)

        rho = sp.Integer(P(z, kappa)-P(x, kappa))
        Qwy = t**2 + t*sp.Integer(y) + sp.Integer(y)**2 + sp.Integer(kappa)
        mu = sp.expand(sp.Integer(z-x)*Qwy/rho - (t-sp.Integer(y))/sp.Integer(z-x))

        N = sp.expand((G-q*Q)*q)
        D = sp.expand(j-q)
        return lam, mu, N, D

    tests = [
        (1, 1, 0, 3, 1, 4, 5, 2, 3),
        (2, 1, -1, 4, 2, 5, 7, 3, 2),
        (1, 2, 0, 5, 1, 7, 8, 1, 4),
    ]

    for kappa,x1,y1,x2,y2,z1,z2,H,C in tests:
        l1,m1,N1,D1 = port(x1,y1,z1,v,kappa)
        l2,m2,N2,D2 = port(x2,y2,z2,w,kappa)

        F = sp.Poly(
            sp.expand(N2*D1-N1*D2-sp.Rational(H)*D1*D2),
            v,w,domain=sp.QQ,
        )
        Gp = sp.Poly(
            sp.expand(sp.fraction(sp.together(l2*m1-sp.Rational(C)*l1*m2))[0]),
            v,w,domain=sp.QQ,
        )
        assert F.total_degree() <= 5
        assert Gp.total_degree() <= 4
        assert sp.gcd(F,Gp).total_degree() == 0


def inv(a,p):
    return pow(a % p, -1, p)


def edge_invariants(p,kappa,c,d):
    x,y = c
    z,w = d
    P = lambda t: (t**3+kappa*t) % p

    j = (x-y) % p
    q = (z-w) % p
    if j == 0 or q == 0 or j == q:
        return None

    G = (P(x)-P(y)) % p
    Gd = (P(z)-P(w)) % p
    rho = (P(z)-P(x)) % p
    if G == 0 or rho == 0:
        return None

    zx = (z-x) % p
    wy = (w-y) % p
    if zx == 0 or wy == 0:
        return None

    delta = (G-Gd) % p
    alpha = j*inv(q,p) % p
    beta = zx*inv(wy,p) % p

    lam = (alpha*(1-delta*inv(G,p))-inv(alpha,p)) % p
    mu = (beta*(1+delta*inv(rho,p))-inv(beta,p)) % p
    if lam == 0 or mu == 0:
        return None

    theta = lam*inv(mu,p) % p
    voltage = delta*q*inv(j-q,p) % p
    return voltage, theta


def fibres(p,kappa,c1,c2,a,b):
    phase = Counter()
    joint = Counter()

    for v in range(p):
        e1 = edge_invariants(p,kappa,c1,(a,v))
        if e1 is None:
            continue
        for w in range(p):
            e2 = edge_invariants(p,kappa,c2,(b,w))
            if e2 is None:
                continue

            W1,t1 = e1
            W2,t2 = e2
            nu = t2*inv(t1,p) % p
            phase[nu] += 1
            joint[((W2-W1) % p,nu)] += 1

    return (
        max(phase.values(), default=0),
        max(joint.values(), default=0),
    )


def finite_field_stress():
    rng = random.Random(0)
    results = {}
    for p,trials in ((11,250),(23,200),(47,100),(59,80)):
        best_phase = 0
        best_joint = 0
        for _ in range(trials):
            x,y,u,v,a,b = rng.sample(range(p),6)
            ph,jo = fibres(p,1,(x,y),(u,v),a,b)
            best_phase = max(best_phase,ph)
            best_joint = max(best_joint,jo)
        results[p] = (best_phase,best_joint)

    # The exact numeric maxima depend on the deterministic sample; the
    # important regression is the scale separation.
    for p,(ph,jo) in results.items():
        assert ph >= max(2, p//3)
        assert jo <= 20
    return results


def main():
    exact_gcd_check()
    results = finite_field_stress()
    print("C03 joint pair-state generic fibre regression: PASS")
    print("phase-only vs joint maxima:", results)


if __name__ == "__main__":
    main()
