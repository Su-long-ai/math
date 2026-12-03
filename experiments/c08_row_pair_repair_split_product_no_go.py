#!/usr/bin/env python3
"""C08 regression: equal physical split products do not survive row-pair re-pairing."""

P = 101

def run():
    alpha, beta = 1, 6
    alpha2, beta2 = 2, 3
    u, v = 1, 1

    assert alpha * beta % P == alpha2 * beta2 % P

    a = (alpha2 - alpha) % P
    b = (beta2 - beta) % P

    relation = (alpha * b + beta * a + a * b) % P
    assert relation == 0

    src = u * v % P
    tgt = (u + a) * (v + b) % P

    residual = ((u - alpha) * b + (v - beta) * a) % P

    assert src == 1
    assert tgt == (-4) % P
    assert residual == (tgt - src) % P
    assert residual != 0

    print({
        "p": P,
        "edge_product_1": alpha * beta % P,
        "edge_product_2": alpha2 * beta2 % P,
        "repaired_source_product": src,
        "repaired_target_product": tgt,
        "residual": residual,
    })
    print("PASS: physical row-pair re-pairing does not preserve split product")


if __name__ == "__main__":
    run()
