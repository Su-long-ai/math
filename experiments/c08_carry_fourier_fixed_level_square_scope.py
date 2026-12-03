#!/usr/bin/env python3
"""C08 exact-level Fourier scope regression."""

def run(L=64):
    # One-dimensional coherent exact-level vectors x_T = 1.
    e_diag = L
    e_global = L * L

    # Exact fourth moment of the Dirichlet kernel:
    # number of (a,b,c,d) in [0,L)^4 with a+b=c+d.
    fourth = sum(
        min(s + 1, 2 * L - 1 - s) ** 2
        for s in range(2 * L - 1)
    )
    expected = (2 * L**3 + L) // 3

    assert fourth == expected
    assert e_global / e_diag == L

    print({
        "levels": L,
        "fixed_level_diagonal": e_diag,
        "untrimmed_HS_square": e_global,
        "loss_factor": e_global // e_diag,
        "carry_Fourier_fourth_moment": fourth,
    })
    print("PASS: linear carry Parseval does not diagonalize a later square")


if __name__ == "__main__":
    run()
