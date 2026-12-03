#!/usr/bin/env python3
"""C03 checkpoint 50 regression for the explicit joint pair-state resonances.

Standard-library only.
"""

from collections import Counter
import random


def inv(a,p):
    return pow(a % p, -1, p)


def P(t,k,p):
    return (t**3+k*t) % p


def edge_invariants(p,k,c,d):
    x,y=c
    z,w=d
    if len({x,y,z,w}) < 4:
        return None

    j=(x-y)%p
    q=(z-w)%p
    if j == 0 or q == 0 or j == q:
        return None

    G=(P(x,k,p)-P(y,k,p))%p
    Gd=(P(z,k,p)-P(w,k,p))%p
    rho=(P(z,k,p)-P(x,k,p))%p
    if G == 0 or rho == 0:
        return None

    zx=(z-x)%p
    wy=(w-y)%p
    if zx == 0 or wy == 0:
        return None

    delta=(G-Gd)%p
    alpha=j*inv(q,p)%p
    beta=zx*inv(wy,p)%p

    lam=(alpha*(1-delta*inv(G,p))-inv(alpha,p))%p
    mu=(beta*(1+delta*inv(rho,p))-inv(beta,p))%p
    if lam == 0 or mu == 0:
        return None

    theta=lam*inv(mu,p)%p
    voltage=delta*q*inv(j-q,p)%p
    return voltage,theta


def phase_constant_resonance(p,k,c,z):
    x,y=c
    return ((z+y)%p == 0
            and (k+x*x+2*y*y)%p == 0)


def pair_fibre(p,k,c1,c2,z1,z2):
    cells=Counter()
    for v in range(p):
        e1=edge_invariants(p,k,c1,(z1,v))
        if e1 is None:
            continue
        for w in range(p):
            e2=edge_invariants(p,k,c2,(z2,w))
            if e2 is None:
                continue
            W1,t1=e1
            W2,t2=e2
            cells[((W2-W1)%p,t2*inv(t1,p)%p)] += 1
    return max(cells.values(),default=0)


def check_constant_phase_formula():
    # Exhaustively verify the exact constant-phase classification by checking
    # theta(v) on every live companion for small active primes.
    for p in (11,23):
        k=1
        for x in range(p):
            for y in range(p):
                if x == y:
                    continue
                for z in range(p):
                    values=[]
                    for v in range(p):
                        e=edge_invariants(p,k,(x,y),(z,v))
                        if e is not None:
                            values.append(e[1])
                    if len(values) < 3:
                        continue
                    observed=(len(set(values)) == 1)
                    predicted=phase_constant_resonance(p,k,(x,y),z)
                    assert observed == predicted, (p,x,y,z,observed,predicted)


def stress_explicit_branches():
    rng=random.Random(0)
    out={}

    for p in (11,23,47):
        k=1
        sources=[
            (x,y)
            for x in range(p)
            for y in range(p)
            if x != y and (P(x,k,p)-P(y,k,p))%p != 0
        ]

        best_reflected_noncritical=0
        best_regular_symmetric=0

        # Reflected branch z=-y, excluding constant-phase cells.
        for _ in range(800 if p < 30 else 250):
            c1,c2=rng.sample(sources,2)
            z1=(-c1[1])%p
            z2=(-c2[1])%p
            if phase_constant_resonance(p,k,c1,z1):
                continue
            if phase_constant_resonance(p,k,c2,z2):
                continue
            best_reflected_noncritical=max(
                best_reflected_noncritical,
                pair_fibre(p,k,c1,c2,z1,z2),
            )

        # The only nontrivial regular geometry from checkpoint 50:
        # z2=-z1 and j2-j1=-3 z1/2.
        inv3=inv(3,p)
        for _ in range(800 if p < 30 else 250):
            c1,c2=rng.sample(sources,2)
            j1=(c1[0]-c1[1])%p
            j2=(c2[0]-c2[1])%p
            if j1 == j2:
                continue
            delta=(j2-j1)%p
            z1=(-2*delta*inv3)%p
            z2=(-z1)%p

            if z1 in c1 or z2 in c2:
                continue
            best_regular_symmetric=max(
                best_regular_symmetric,
                pair_fibre(p,k,c1,c2,z1,z2),
            )

        out[p]=(best_reflected_noncritical,best_regular_symmetric)

    # These are regression guards, not asymptotic proofs.
    for p,(a,b) in out.items():
        assert a <= 20
        assert b <= 20
    return out


def main():
    check_constant_phase_formula()
    out=stress_explicit_branches()
    print("C03 explicit pair-state resonance regression: PASS")
    print("reflected-noncritical / regular-symmetric maxima:",out)


if __name__ == "__main__":
    main()
