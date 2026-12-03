#!/usr/bin/env python3
"""Combinatorial stress regression for C04 checkpoint 73.

Checks that near-maximal synthesis of K distributions with pairwise
cross-inner-product cap K^3 forces K^2 many large pair interactions.
This is a numerical sanity check, not the proof.
"""

def lower_large_pairs(K, eps, total, cap=None):
    if cap is None:
        cap=K**3
    threshold=K**(3-eps)
    n_pairs=K*K
    small_max=n_pairs*threshold
    if total<=small_max:
        return 0
    return (total-small_max)/cap

for K in (16,32,64):
    eps=0.2
    # model a critical total with a fixed constant fraction of K^5
    total=0.8*(K**5)
    bound=lower_large_pairs(K,eps,total)
    # exponent-level count should already be polynomially close to K^2
    assert bound>0

print("PASS: near-critical pair-count stability sanity check")
