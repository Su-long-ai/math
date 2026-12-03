#!/usr/bin/env python3
"""Sharp finite model for a shared Fourier projector in an HS pairing.

One physical delta r_left = r_right has exactly one 1/p Fourier projector.
If the full projector normalization is assigned to the left analysis map,
its squared energy gains 1/p, while the complementary synthesis side loses
p.  Cauchy gives no net p saving.

The same bookkeeping applies to one shared multiplicative-character
projector, with p-1 in place of p.
"""

import cmath
import math


def check(p: int) -> None:
    assert p >= 3

    # One-cell extremizer: u and v are both delta masses at r0.
    r0 = 1
    u = [0j] * p
    v = [0j] * p
    u[r0] = 1.0 + 0j
    v[r0] = 1.0 + 0j

    # Physical diagonal pairing.
    physical = sum(u[r] * v[r].conjugate() for r in range(p))
    assert abs(physical - 1.0) < 1e-10

    # Unnormalized Fourier transforms.
    U = []
    V = []
    for xi in range(p):
        su = 0j
        sv = 0j
        for r in range(p):
            phase = cmath.exp(2j * math.pi * xi * r / p)
            su += u[r] * phase
            sv += v[r] * phase
        U.append(su)
        V.append(sv)

    # Exact projector identity.
    reconstructed = sum(U[xi] * V[xi].conjugate() for xi in range(p)) / p
    assert abs(reconstructed - physical) < 1e-10

    # Put the full 1/p amplitude on the left side.
    left_energy = sum(abs(z / p) ** 2 for z in U)
    right_energy = sum(abs(z) ** 2 for z in V)

    assert abs(left_energy - 1.0 / p) < 1e-10
    assert abs(right_energy - p) < 1e-10

    # Cauchy is sharp: sqrt((1/p)*p)=1.
    cs = math.sqrt(left_energy * right_energy)
    assert abs(cs - 1.0) < 1e-10

    # Symmetric unitary normalization also has no saving.
    left_unit = sum(abs(z / math.sqrt(p)) ** 2 for z in U)
    right_unit = sum(abs(z / math.sqrt(p)) ** 2 for z in V)
    assert abs(left_unit - 1.0) < 1e-10
    assert abs(right_unit - 1.0) < 1e-10


if __name__ == "__main__":
    for prime in (3, 5, 7, 11, 23):
        check(prime)
    print("PASS: one shared Fourier projector gives no net HS p-saving.")
