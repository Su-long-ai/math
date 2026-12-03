#!/usr/bin/env python3
"""C03 checkpoint 111: CRT lift-gradient identities.

This checks only the exact arithmetic identities.  The outer-boundary
non-telescoping statement is a typing statement: those cycle vertices are
not q-column vertices.
"""


def crt_b(C: int, p: int, q: int) -> int:
    return (p * ((C * pow(p, -1, q)) % q)) % (p * q)


def main() -> None:
    p, q = 11, 17
    N = p * q
    tau = 5

    # Arbitrary common second-lift profile.
    L = {c: c * c - 4 * c + 3 for c in range(q)}
    b = {c: crt_b(c, p, q) for c in range(q)}

    # Rational potential represented by numerator N*T = b + N L.
    NT = {c: b[c] + N * L[c] for c in range(q)}

    D = {}
    for c in range(q):
        cp = (c + tau) % q
        D[c] = NT[cp] - NT[c]

        # Exact carry is N times the discrete derivative of T.
        assert D[c] == (b[cp] - b[c]) + N * (L[cp] - L[c])

    # Pairwise carry difference equals the q-parallelogram exact defect.
    for c in range(q):
        for d in range(q):
            cp = (c + tau) % q
            dp = (d + tau) % q
            lhs = D[c] - D[d]
            rhs = NT[cp] + NT[d] - NT[c] - NT[dp]
            assert lhs == rhs
            assert lhs % N == 0

    # A generic alternating sample of gradient values need not telescope.
    sample = [0, 1, 3, 7]
    omega = D[sample[0]] - D[sample[1]] + D[sample[2]] - D[sample[3]]
    # This fixture is deliberately nonzero.
    assert omega != 0
    assert omega % N == 0

    print("C03 CRT lift-gradient regression: PASS")
    print("sample outer-cycle-style alternating carry =", omega)
    print("normalized holonomy =", omega // N)


if __name__ == "__main__":
    main()
