#!/usr/bin/env python3
"""C08 finite-field sharpness control for the center-score + two-port state.

P(X)=X^3 over F_23, with two fixed physical target chords
    d1=(1,2), d2=(7,8).

There is a fully live center-state cell (Z,Q)=(20,13) containing 18 center
triples and 13 distinct native scores C.  Completing each center to a
four-root q-native record at level 0 mod 23 is unique because cube is a
bijection on F_23.

Choosing one center per C gives 13 states of the form (C,20,13).  The
fixed native shift tau=9 occurs on 9 ordered center pairs, and every such
pair has relative two-port label (H,nu)=(0,1).  The C-difference energy is
near its Cauchy floor.

This is NOT an exact-integer-h CRT counterexample.  It proves that the
mod-q center Jacobian / finite-fibre theorem alone cannot make the final
fixed-tau synthesis strict; the missing input must use literal integer h /
CRT-lift / synchronized companion structure.
"""

from collections import Counter, defaultdict

P_MOD = 23
KAPPA = 0
D1 = (1, 2)
D2 = (7, 8)
TARGET_ZQ = (20, 13)


def inv(a, p=P_MOD):
    a %= p
    if not a:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def poly(x, p=P_MOD):
    return x**3 % p


def qdiv(a, b, p=P_MOD):
    return (a*a + a*b + b*b) % p


def voltage(c, d, p=P_MOD):
    x, y = c
    z, w = d
    j = (x-y) % p
    r = (z-w) % p
    if not j or not r or (j-r) % p == 0:
        return None
    return (
        (poly(x,p)-poly(y,p)-poly(z,p)+poly(w,p))
        * r * inv(j-r,p)
    ) % p


def theta(c, d, p=P_MOD):
    x, y = c
    z, w = d
    if len({x,y,z,w}) < 4:
        return None
    j = (x-y) % p
    r = (z-w) % p
    if not j or not r:
        return None

    qxy = qdiv(x,y,p)
    qzw = qdiv(z,w,p)
    if not qxy:
        return None
    lam = (qzw*inv(qxy,p) - r*inv(j,p)) % p

    if (z-x) % p == 0:
        return None
    qzx = qdiv(z,x,p)
    if not qzx:
        return None
    mu = (
        qdiv(w,y,p)*inv(qzx,p)
        - (w-y)*inv(z-x,p)
    ) % p
    if not lam or not mu:
        return None
    return lam*inv(mu,p) % p


def cube_root(a, p=P_MOD):
    # p == 2 mod 3, so cube is a permutation.
    e = pow(3, -1, p-1)
    x = pow(a % p, e, p)
    assert x**3 % p == a % p
    return x


def center_state(X, j1, j2, p=P_MOD):
    y1 = (X-j1) % p
    y2 = (X-j2) % p
    if 0 in (X,y1,y2) or len({X,y1,y2,*D1,*D2}) < 7:
        return None

    c1 = (X,y1)
    c2 = (X,y2)
    z1 = voltage(c1,D1,p)
    z2 = voltage(c2,D2,p)
    q1 = theta(c1,D1,p)
    q2 = theta(c2,D2,p)
    if None in (z1,z2,q1,q2):
        return None

    # Native pair-score residue used by the center-score theorem.
    C = (poly(y1,p)+poly(y2,p)) % p
    Z = (-z1+z2) % p
    Q = q2*inv(q1,p) % p

    # Complete the fourth center root at q-native level 0.
    rhs = (-poly(X,p)+poly(y1,p)+poly(y2,p)) % p
    X2 = cube_root(rhs,p)
    if X2 == 0 or len({X,X2,y1,y2,*D1,*D2}) < 8:
        return None

    # Both center source-port rows remain live/nonzero.
    g1 = (poly(X,p)-poly(y1,p)) % p
    g2 = (poly(X,p)-poly(y2,p)) % p
    if not g1 or not g2:
        return None

    assert (poly(X,p)+poly(X2,p)-poly(y1,p)-poly(y2,p)) % p == 0
    return (C,Z,Q,X2,y1,y2)


def main():
    cells = defaultdict(list)
    for X in range(1,P_MOD):
        for j1 in range(1,P_MOD):
            for j2 in range(1,P_MOD):
                if j1 == j2:
                    continue
                st = center_state(X,j1,j2)
                if st is None:
                    continue
                C,Z,Q,X2,y1,y2 = st
                cells[(Z,Q)].append((X,j1,j2,C,X2,y1,y2))

    cell = cells[TARGET_ZQ]
    assert len(cell) == 18

    by_C = {}
    for item in cell:
        by_C.setdefault(item[3], item)

    Cs = sorted(by_C)
    assert Cs == [2,5,6,8,10,11,12,14,16,17,19,20,21]
    assert len(Cs) == 13

    diffs = Counter((c2-c1) % P_MOD for c1 in Cs for c2 in Cs)
    assert diffs[0] == len(Cs)
    tau, mult = max(
        ((t,m) for t,m in diffs.items() if t != 0),
        key=lambda kv: kv[1]
    )
    assert (tau,mult) == (9,9)

    # Since all selected states have the same absolute (Z,Q), every fixed-tau
    # pair has relative (H,nu)=(0,1).
    for c1 in Cs:
        c2 = (c1+tau) % P_MOD
        if c2 in by_C:
            assert TARGET_ZQ[0]-TARGET_ZQ[0] == 0
            assert TARGET_ZQ[1]*inv(TARGET_ZQ[1]) % P_MOD == 1

    energy = sum(m*m for m in diffs.values())
    assert energy == 1301
    cauchy_floor = len(Cs)**4 / P_MOD
    assert energy >= cauchy_floor

    print("fixed_targets", D1, D2)
    print("absolute_label", TARGET_ZQ)
    print("live_centers", len(cell))
    print("distinct_native_scores", len(Cs), Cs)
    print("max_nonzero_tau", tau, mult)
    print("relative_label_on_tau", (0,1))
    print("score_difference_energy", energy)
    print("cauchy_floor", cauchy_floor)
    print("center_state_fixed_tau_residue_sharpness=PASS")


if __name__ == "__main__":
    main()
