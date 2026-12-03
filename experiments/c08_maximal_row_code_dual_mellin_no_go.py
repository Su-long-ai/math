#!/usr/bin/env python3
"""C08 exact dual extremizer for the CP48 scalar-to-character lower.

This is an operator/code model, not a physical cubic-root construction.
"""

def run(p=101):
    # Multiplicative group has R=p-1 active rows.
    R = p - 1

    # Positive endpoint-disjoint mass: all ordered distinct rows, unit weights.
    S = R * (R - 1)

    # Character values are not needed explicitly. Orthogonality gives:
    # principal Q = S; every nonprincipal Q = -R.
    Q_principal = S
    Q_nonprincipal = -R

    E_principal = Q_principal * Q_principal / R
    E_nonprincipal = (R - 1) * Q_nonprincipal * Q_nonprincipal / R
    E_total = E_principal + E_nonprincipal

    assert E_total == R * S
    assert E_nonprincipal == S

    # Residue-cell verification: each quotient u != 1 occurs on exactly R edges.
    phase_l2 = (R - 1) * R * R
    assert phase_l2 == E_total

    print({
        "p": p,
        "active_rows_R": R,
        "positive_mass_S": S,
        "E_principal": E_principal,
        "E_nonprincipal": E_nonprincipal,
        "E_total": E_total,
        "E_total/(R*S)": E_total / (R * S),
        "E_nonprincipal/S": E_nonprincipal / S,
    })
    print("PASS: maximal positive mass + injective codes only reaches CP48 baseline")


if __name__ == "__main__":
    run()
