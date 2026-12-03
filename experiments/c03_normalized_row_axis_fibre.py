#!/usr/bin/env python3
"""C03 checkpoint 90: fixed normalized-row axis is a quadratic chord curve."""

def check_prime(p: int, kappa: int) -> int:
    max_fibre = 0
    for sigma in range(1, p):
        counts = {}
        for up in range(p):
            c = 0
            for vp in range(p):
                if up == vp:
                    continue
                lhs = (up*up + up*vp + vp*vp + kappa) % p
                rhs = (sigma * (up-vp)) % p
                if lhs == rhs:
                    c += 1
            max_fibre = max(max_fibre, c)
            assert c <= 2
    return max_fibre


def main() -> None:
    for p in (11, 23, 47, 59):
        m = check_prime(p, 1)
        print("p", p, "max v' fibre for fixed (u',s1) =", m)
    print("C03 fixed-normalized-row-axis regression: PASS")


if __name__ == "__main__":
    main()
